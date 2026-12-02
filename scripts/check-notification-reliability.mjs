import fs from 'node:fs/promises';
const [html,sw,pkgText]=await Promise.all([
 fs.readFile('index.html','utf8'),
 fs.readFile('sw.js','utf8'),
 fs.readFile('package.json','utf8')
]);
const pkg=JSON.parse(pkgText),fail=[];
const check=(ok,message)=>{if(!ok)fail.push(message);};
const start=html.slice(html.indexOf('function pushScheduleReconnect'),html.indexOf('function pushVersionNotice'));
const stop=html.slice(html.indexOf('function pushStop'),html.indexOf('function notify('));
check(start.includes(".on('postgres_changes',{'event':'DELETE','schema':'public','table':'app_notifications'}")&&start.includes('payload.old?.id')&&start.includes("String(item['cloud_id']||'')!==id"),'Realtime deletes from another device must remove only the matching cloud notification locally.');
const deleteHelper=html.slice(html.indexOf('async function pushDeleteAll'),html.indexOf('function pushStop'));
const deleteUi=html.slice(html.indexOf('async function ntDeleteAll'),html.indexOf('function buy'));
check(deleteHelper.includes("await pushCall('delete-all')")&&deleteHelper.includes("if(!result?.ok)throw"),'delete-all must wait for a positive server acknowledgement.');
check(deleteUi.includes('await pushDeleteAll()')&&deleteUi.indexOf('await pushDeleteAll()')<deleteUi.indexOf("S['log']['nt']=")&&deleteUi.includes('Conecte-se à internet'),'the UI must not erase local notifications before cloud deletion succeeds or when the cloud session is unavailable.');
check(start.includes("notificationChannel['subscribe']((status,error)=>"),'notification channel must observe subscription status.');
check(start.includes("status==='SUBSCRIBED'"),'successful subscription must be tracked.');
check(start.includes("setConnectionStatus('connected')")&&start.includes("setConnectionStatus('connecting')")&&start.includes("setConnectionStatus(navigator.onLine?'reconnecting':'offline')"),'notification connection state must be reflected in the bell indicator.');
check(start.includes("if(!known){window.stNotificationArrival?.();window.stNotificationSound?.play")&&!start.includes("incoming?.['created_by']!==V['cloudIdentity']?.['id']"),'every genuinely new notification must animate the bell, including system notices sent to the current user.');
check(html.includes('#bl.st-notification-arrival .ic')&&html.includes('@keyframes st-notification-arrival-wave')&&html.includes('window.stNotificationArrival=stNotificationArrival'),'incoming notification feedback must include the bell motion and expanding water-like rings.');
check(html.includes("@media(prefers-reduced-motion:reduce){#bl.st-notification-arrival .ic,#bl.st-notification-arrival .st-notification-waves i{animation:none!important}}"),'notification arrival motion must respect reduced-motion preferences.');
const catchup=html.slice(html.indexOf('async function pushSyncNotifications'),html.indexOf('async function pushEnsureSubscription'));
check(catchup.includes('Array.isArray(result?.notifications)')&&catchup.includes('rows.forEach(pushAddRemote)')&&catchup.includes('return [item]')&&!catchup.includes('remoteIds.has')&&!catchup.includes('remoteKeys.has'),'notification catch-up must merge cloud copies without deleting older local notifications merely because they are absent from a paginated or filtered cloud response.');
check(catchup.includes("Date.parse(result.clearedAt||'')")&&catchup.includes("timestamp<=cutoff")&&catchup.includes("dismissed.has(id)"),'notification catch-up must apply the server-side per-user dismissal cutoff to stale legacy copies.');
const pushFunction=await fs.readFile('supabase/functions/push-notifications/index.ts','utf8');
check(pushFunction.includes('app_notification_user_state')&&pushFunction.includes('notifications_cleared_at')&&pushFunction.includes('.lte("created_at", clearedAt)'),'the server must persist each user notification-clear timestamp and delete only notifications at or before it.');
check(pushFunction.includes('const pageSize = 500;')&&pushFunction.includes('.range(from, from + pageSize - 1)')&&pushFunction.includes('notifications.push(...(data || []))')&&pushFunction.includes('return json({ notifications, clearedAt });')&&!pushFunction.includes('.limit(100)'),'notification history must be fully paginated; a fixed 100-row limit must never silently hide older notifications.');
check(pushFunction.includes('["env", "tar"].includes(cat)')&&pushFunction.includes('query.not("cat", "in", "(env,tar)")'),'generic sync record-change notices must be suppressed at creation and excluded from notification history.');
check(!catchup.includes('stNotificationArrival'),'initial notification catch-up must not replay arrival animations.');
check(!html.includes('function syncNotice(')&&!html.includes('syncNotice(_0x3e9d29)'),'generic cloud record changes must not create local notifications.');
check(!catchup.includes("String(item['key']||'').startsWith('cloud|')")&&catchup.includes('return [item]'),'legacy cloud-backed notifications must be preserved locally and merged by their cloud ID instead of being discarded on every catch-up.');
check(start.includes("['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status)"),'channel failures must trigger recovery.');
const onlineAt=start.indexOf("window['addEventListener']('online'");
const offlineAt=start.indexOf("window['addEventListener']('offline'",onlineAt);
const onlineHandler=start.slice(onlineAt,offlineAt);
check(onlineAt>=0&&offlineAt>onlineAt&&onlineHandler.includes('pushRecover()')&&!onlineHandler.includes('pushSyncNotifications()')&&!onlineHandler.includes('pushFlushLocalNotifications()'),'online recovery must rely on pushStart catch-up without issuing duplicate list or pending-notification flush requests.');
check(start.includes("setTimeout(()=>{V['pushRetryTimer']=null;pushRecover();},3000)"),'failed channels must retry with a bounded delay.');
check(start.includes("window['addEventListener']('online'")&&start.includes("window['addEventListener']('offline'"),'network transitions must be observed.');
check(start.includes("document['addEventListener']('visibilitychange'"),'returning to the foreground must re-establish Realtime.');
check(stop.includes("clearTimeout(V['pushRetryTimer'])")&&stop.includes("V['pushRealtimeConnected']=false"),'logout must cancel retries and reset connection state.');
check(typeof pkg.version==='string'&&html.includes("const APP_VERSION='"+pkg.version+"'")&&sw.includes("super-tudo-v"+pkg.version),'release versions must be aligned.');
check(html.includes('@supabase/supabase-js@2.119.2'),'the app must use the current pinned Supabase SDK.');
check(html.includes("'realtime':{'worker':!0x0}"),'Realtime heartbeat must use the browser worker.');
check(sw.includes("self.addEventListener('push'")&&sw.includes('event.waitUntil')&&sw.includes('showNotification'),'service worker must retain background push delivery.');
const notificationStateIndexMigration=await fs.readFile('supabase/migrations/20261128144322_index_notification_user_state_user_id.sql','utf8');
const notificationStateIndexRollback=await fs.readFile('supabase/rollback/20261128144322_undo_index_notification_user_state_user_id.sql','utf8');
check(notificationStateIndexMigration.includes('CREATE INDEX IF NOT EXISTS app_notification_user_state_user_id_idx')&&notificationStateIndexMigration.includes('ON public.app_notification_user_state (user_id)'),'notification user-state auth foreign key must have its own leading-column index.');
check(notificationStateIndexRollback.includes('DROP INDEX IF EXISTS public.app_notification_user_state_user_id_idx'),'notification user-state index must have a matching rollback.');
if(fail.length){console.error(fail.join('\n'));process.exit(1);}
console.log('PASS - notification reliability: Realtime status, reconnect, lifecycle, logout and push service worker');
