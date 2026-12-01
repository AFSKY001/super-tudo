/**
 * Núcleo puro para hierarquia de setores.
 * Não depende do DOM, Supabase nem do estado global do aplicativo.
 */
const cleanId = value => String(value ?? '').trim();
const cleanName = value => String(value ?? '').trim();
const nameKey = value => cleanName(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');

export function validateSectorHierarchy(sectors) {
  const list = Array.isArray(sectors) ? sectors : [];
  const errors = [];
  const ids = new Set();
  for (const sector of list) {
    const id = cleanId(sector?.id);
    if (!id) errors.push({ code: 'missing-id', sector });
    else if (ids.has(id)) errors.push({ code: 'duplicate-id', id });
    else ids.add(id);
  }
  for (const sector of list) {
    const id = cleanId(sector?.id);
    const parentId = cleanId(sector?.parentId);
    if (!parentId) continue;
    if (parentId === id) errors.push({ code: 'self-parent', id });
    else if (!ids.has(parentId)) errors.push({ code: 'missing-parent', id, parentId });
    else {
      const parent = list.find(item => cleanId(item?.id) === parentId);
      if (cleanId(parent?.parentId)) errors.push({ code: 'unsupported-depth', id, parentId });
    }
  }
  return errors;
}

export function resolveOccurrenceSector(occurrence, sectors) {
  const list = Array.isArray(sectors) ? sectors : [];
  const explicitId = cleanId(occurrence?.sectorId ?? occurrence?.snapshot?.sectorId ?? occurrence?.value?.sectorId ?? occurrence?.value?.snapshot?.sectorId);
  if (explicitId) {
    const sector = list.find(item => cleanId(item?.id) === explicitId);
    return sector ? { status: 'assigned', sectorId: explicitId, source: 'explicit' }
      : { status: 'unassigned', reason: 'unknown-sector-id' };
  }

  // Compatibilidade conservadora: só aceita nome legado quando há uma única
  // correspondência. Nunca usa o setor/responsável da pessoa para inferir.
  const legacyName = cleanName(occurrence?.sector ?? occurrence?.sectorName);
  if (!legacyName) return { status: 'unassigned', reason: 'missing-sector' };
  const matches = list.filter(item => nameKey(item?.name) === nameKey(legacyName));
  if (matches.length === 1) return { status: 'assigned', sectorId: cleanId(matches[0].id), source: 'legacy-name' };
  return { status: 'unassigned', reason: matches.length ? 'ambiguous-legacy-name' : 'unknown-legacy-name' };
}

export function calculateSectorProgress(sectors, occurrences) {
  const list = Array.isArray(sectors) ? sectors : [];
  const items = Array.isArray(occurrences) ? occurrences : [];
  const hierarchyErrors = validateSectorHierarchy(list);
  if (hierarchyErrors.length) {
    return { valid: false, errors: hierarchyErrors, sectors: {}, total: emptyProgress(), unassigned: 0, duplicates: 0 };
  }

  const byId = new Map(list.map(sector => [cleanId(sector.id), sector]));
  const children = new Map(list.map(sector => [cleanId(sector.id), []]));
  for (const sector of list) {
    const parentId = cleanId(sector.parentId);
    if (parentId) children.get(parentId).push(cleanId(sector.id));
  }

  const seen = new Set();
  const direct = new Map(list.map(sector => [cleanId(sector.id), emptyProgress()]));
  let unassigned = 0;
  let duplicates = 0;

  for (const occurrence of items) {
    if (!occurrence || occurrence.snapshot?.mandatory === false || occurrence.status === 'dismissed') continue;
    const id = cleanId(occurrence.id);
    if (!id) { unassigned++; continue; }
    if (seen.has(id)) { duplicates++; continue; }
    seen.add(id);

    const resolved = resolveOccurrenceSector(occurrence, list);
    if (resolved.status !== 'assigned') { unassigned++; continue; }
    const bucket = direct.get(resolved.sectorId);
    bucket.total++;
    if (occurrence.status === 'done') bucket.done++;
  }

  const result = {};
  // Filhos mostram apenas as próprias ocorrências. Pais consolidam as suas
  // ocorrências diretas e as dos filhos, sem reutilizar totais agregados.
  for (const sector of list) {
    const id = cleanId(sector.id);
    const own = direct.get(id);
    const childIds = children.get(id);
    const done = own.done + childIds.reduce((sum, childId) => sum + direct.get(childId).done, 0);
    const total = own.total + childIds.reduce((sum, childId) => sum + direct.get(childId).total, 0);
    result[id] = { done, total, pending: total - done, pct: total ? Math.round(done / total * 100) : null };
  }

  const overall = [...direct.values()].reduce((sum, value) => ({
    done: sum.done + value.done,
    total: sum.total + value.total
  }), { done: 0, total: 0 });
  return {
    valid: true,
    errors: [],
    sectors: result,
    total: { ...overall, pending: overall.total - overall.done, pct: overall.total ? Math.round(overall.done / overall.total * 100) : null },
    unassigned,
    duplicates
  };
}

function emptyProgress() { return { done: 0, total: 0 }; }
