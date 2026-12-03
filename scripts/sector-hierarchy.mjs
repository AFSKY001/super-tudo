/**
 * Núcleo puro para hierarquia de setores.
 * Não depende do DOM, Supabase nem do estado global do aplicativo.
 */
const cleanId = value => String(value ?? '').trim();
const cleanName = value => String(value ?? '').trim();
const nameKey = value => cleanName(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');

const slug = value => nameKey(value).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'setor';

export function migrateLegacySectorCatalog(legacyNames, existingSectors = []) {
  const sectors = (Array.isArray(existingSectors) ? existingSectors : []).map(item => ({ ...item }));
  const unresolved = [];
  const byName = name => sectors.filter(item => nameKey(item?.name) === nameKey(name));
  const seenLegacy = new Set();
  for (const raw of Array.isArray(legacyNames) ? legacyNames : []) {
    const name = cleanName(raw), key = nameKey(name);
    if (!key || seenLegacy.has(key)) continue;
    seenLegacy.add(key);
    const matches = byName(name);
    if (matches.length === 1) continue;
    if (matches.length > 1) { unresolved.push({ name, reason: 'ambiguous-existing-name' }); continue; }
    const base = 'legacy-sector-' + slug(name);
    let id = base, suffix = 2;
    while (sectors.some(item => cleanId(item?.id) === id)) id = base + '-' + suffix++;
    sectors.push({ id, name, parentId: null, legacy: true });
  }
  return { sectors, unresolved };
}

export function migrateLegacyTeamSector(person, sectors) {
  const source = person && typeof person === 'object' ? person : {};
  const next = { ...source };
  // An explicit sectorIds array (including []) is authoritative. Only
  // migrate the legacy name when the newer field does not exist yet.
  if (Array.isArray(source.sectorIds)) {
    next.sectorIds = [...new Set(source.sectorIds.map(cleanId).filter(Boolean))];
    return next;
  }
  const legacyName = cleanName(source.s);
  const matches = legacyName ? (Array.isArray(sectors) ? sectors : []).filter(item => nameKey(item?.name) === nameKey(legacyName)) : [];
  if (matches.length === 1) {
    next.sectorIds = [cleanId(matches[0].id)];
    delete next.sectorMigrationIssue;
  } else if (legacyName) {
    next.sectorMigrationIssue = matches.length ? 'ambiguous-legacy-sector' : 'unknown-legacy-sector';
  }
  // Preserve the legacy s field for older app versions during the transition.
  return next;
}


export function normalizeTeamSectorIds(person, sectors) {
  const source = person && typeof person === 'object' ? person : {};
  const validIds = new Set((Array.isArray(sectors) ? sectors : []).map(item => cleanId(item?.id)).filter(Boolean));
  const requested = Array.isArray(source.sectorIds) ? source.sectorIds : [];
  const sectorIds = [...new Set(requested.map(cleanId).filter(id => id && validIds.has(id)))];
  const unknownSectorIds = [...new Set(requested.map(cleanId).filter(id => id && !validIds.has(id)))];
  return { ...source, sectorIds, unknownSectorIds };
}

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
  const explicitId = [occurrence?.sectorId, occurrence?.snapshot?.sectorId, occurrence?.value?.sectorId, occurrence?.value?.snapshot?.sectorId].map(cleanId).find(Boolean) || '';
  if (explicitId) {
    const sector = list.find(item => cleanId(item?.id) === explicitId);
    return sector ? { status: 'assigned', sectorId: explicitId, source: 'explicit' }
      : { status: 'unassigned', reason: 'unknown-sector-id' };
  }

  // Compatibilidade conservadora: só aceita nome legado quando há uma única
  // correspondência. Nunca usa o setor/responsável da pessoa para inferir.
  const legacyName = [occurrence?.sector, occurrence?.sectorName].map(cleanName).find(Boolean) || '';
  if (!legacyName) return { status: 'unassigned', reason: 'missing-sector' };
  const matches = list.filter(item => nameKey(item?.name) === nameKey(legacyName) || (Array.isArray(item?.legacyNames) && item.legacyNames.some(name => nameKey(name) === nameKey(legacyName))));
  if (matches.length === 1) return { status: 'assigned', sectorId: cleanId(matches[0].id), source: 'legacy-name' };
  return { status: 'unassigned', reason: matches.length ? 'ambiguous-legacy-name' : 'unknown-legacy-name' };
}

export function calculateSectorProgress(sectors, occurrences) {
  const list = Array.isArray(sectors) ? sectors : [];
  const items = Array.isArray(occurrences) ? occurrences : [];
  const hierarchyErrors = validateSectorHierarchy(list);
  if (hierarchyErrors.length) {
    return { valid: false, errors: hierarchyErrors, sectors: {}, total: emptyProgress(), unassigned: 0, unidentified: 0, duplicates: 0 };
  }

  const children = new Map(list.map(sector => [cleanId(sector.id), []]));
  for (const sector of list) {
    const parentId = cleanId(sector.parentId);
    if (parentId) children.get(parentId).push(cleanId(sector.id));
  }

  const uniqueOccurrences = new Map();
  let duplicates = 0;
  for (const occurrence of items) {
    if (!occurrence) continue;
    const id = cleanId(occurrence.id);
    if (!id) continue;
    const current = uniqueOccurrences.get(id);
    if (current) duplicates++;
    if (!current || Number(occurrence.updatedAt || 0) >= Number(current.updatedAt || 0)) {
      uniqueOccurrences.set(id, occurrence);
    }
  }

  const direct = new Map(list.map(sector => [cleanId(sector.id), emptyProgress()]));
  let unassigned = 0, unidentified = items.filter(occurrence => occurrence && !cleanId(occurrence.id) && occurrence.status !== 'dismissed' && !(occurrence.snapshot && occurrence.snapshot.mandatory === false) && !(occurrence.value && occurrence.value.snapshot && occurrence.value.snapshot.mandatory === false)).length;
  for (const occurrence of uniqueOccurrences.values()) {
    if (occurrence.snapshot?.mandatory === false || occurrence.value?.snapshot?.mandatory === false || occurrence.status === 'dismissed') continue;
    const resolved = resolveOccurrenceSector(occurrence, list);
    if (resolved.status !== 'assigned') { unassigned++; continue; }
    const bucket = direct.get(resolved.sectorId);
    bucket.total++;
    if (occurrence.status === 'done') bucket.done++;
  }

  const result = {};
  // Subsetores mantêm seus próprios números. O total do setor principal
  // é exclusivamente a soma dos subsetores; atividades diretas do pai ficam
  // disponíveis em directSectors e entram uma única vez no total geral.
  const directSectors = Object.fromEntries([...direct].map(([id, value]) => [id, {
    ...value, pending: value.total - value.done,
    pct: value.total ? Math.round(value.done / value.total * 100) : null
  }]));
  for (const sector of list) {
    const id = cleanId(sector.id);
    const own = direct.get(id);
    const childIds = children.get(id);
    const done = childIds.length
      ? childIds.reduce((sum, childId) => sum + direct.get(childId).done, 0)
      : own.done;
    const total = childIds.length
      ? childIds.reduce((sum, childId) => sum + direct.get(childId).total, 0)
      : own.total;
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
    directSectors,
    total: { ...overall, pending: overall.total - overall.done, pct: overall.total ? Math.round(overall.done / overall.total * 100) : null },
    unassigned,
    unidentified,
    duplicates
  };
}

function emptyProgress() { return { done: 0, total: 0 }; }
