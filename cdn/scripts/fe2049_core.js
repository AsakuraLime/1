{
const __feHost=(()=>{try{return window.parent&&window.parent!==window&&window.parent.document?window.parent:window;}catch(_){return window;}})();
const __feRun=String(__feHost.__FE2049_LOADER_RUN_ID__||"standalone");
const __feDone=(__feHost.__FE2049_LOADED_BUNDLES__=__feHost.__FE2049_LOADED_BUNDLES__||{});
if(__feDone["fe2049_core.js"]!==__feRun){
__feDone["fe2049_core.js"]=__feRun;
(function () {
  const hostWin = (function () {
    try { if (window.parent && window.parent.document) return window.parent; } catch (_) {}
    return window;
  })();
  const NS = (hostWin.FRONTLINE_2049 = hostWin.FRONTLINE_2049 || {});
  NS.hostWin = hostWin;
  NS.hostDoc = hostWin.document;
  NS.hostApi = function hostApi(name) {
    try { if (typeof globalThis !== 'undefined' && typeof globalThis[name] === 'function') return globalThis[name]; } catch (_) {}
    try { if (typeof window !== 'undefined' && typeof window[name] === 'function') return window[name]; } catch (_) {}
    try { if (hostWin && typeof hostWin[name] === 'function') return hostWin[name]; } catch (_) {}
    try {
      const TH = (typeof globalThis !== 'undefined' && globalThis.TavernHelper) || (typeof window !== 'undefined' && window.TavernHelper) || (hostWin && hostWin.TavernHelper);
      if (TH && typeof TH[name] === 'function') return TH[name].bind(TH);
    } catch (_) {}
    return null;
  };

  NS.hostObj = function hostObj(name) {
    try { if (typeof globalThis !== 'undefined' && globalThis[name] != null) return globalThis[name]; } catch (_) {}
    try { if (typeof window !== 'undefined' && window[name] != null) return window[name]; } catch (_) {}
    try { if (hostWin && hostWin[name] != null) return hostWin[name]; } catch (_) {}
    try {
      const TH = (typeof globalThis !== 'undefined' && globalThis.TavernHelper) || (typeof window !== 'undefined' && window.TavernHelper) || (hostWin && hostWin.TavernHelper);
      if (TH && TH[name] != null) return TH[name];
    } catch (_) {}
    return null;
  };

  NS.getMvu = function getMvu() {
    try { if (typeof window !== 'undefined' && window.Mvu) return window.Mvu; } catch (_) {}
    try { if (hostWin && hostWin.Mvu) return hostWin.Mvu; } catch (_) {}
    try { if (typeof globalThis !== 'undefined' && globalThis.Mvu) return globalThis.Mvu; } catch (_) {}
    return null;
  };

  const CHAT_CACHE_BUCKET = 'fe2049_chat_cache';
  const _memChatCache = {};
  let cacheChat;
  function scopeCache() {
    const id = currentChatKey();
    if (id !== cacheChat) {
      for (const k of Object.keys(_memChatCache)) delete _memChatCache[k];
      cacheChat = id;
    }
  }
  NS.getChatCache = function getChatCache(key) {
    scopeCache();
     
    if (Object.prototype.hasOwnProperty.call(_memChatCache, key)) return _memChatCache[key];
    try {
      const getVars = NS.hostApi('getVariables');
      if (getVars) {
        const v = getVars({ type: 'chat' });
        if (v && v[CHAT_CACHE_BUCKET] && Object.prototype.hasOwnProperty.call(v[CHAT_CACHE_BUCKET], key)) {
          return v[CHAT_CACHE_BUCKET][key];
        }
      }
    } catch (_) {}
    return Object.prototype.hasOwnProperty.call(_memChatCache, key) ? _memChatCache[key] : undefined;
  };
  NS.setChatCache = function setChatCache(key, val) {
    scopeCache();
    _memChatCache[key] = val;
    try {
      const ins = NS.hostApi('insertOrAssignVariables');
      if (ins) {
        const patch = {};
        patch[CHAT_CACHE_BUCKET] = Object.assign({}, _memChatCache);
        patch[CHAT_CACHE_BUCKET][key] = val;
        ins(patch, { type: 'chat' });
      }
    } catch (_) {}
    return val;
  };
  NS.currentChatKey = currentChatKey;
  function currentChatKey() {
    try {
      const getCid = NS.hostApi('getCurrentChatId');
      if (getCid) {
        const id = getCid();
        if (id != null && String(id)) return String(id);
      }
    } catch (_) {}
    try {
      const stCtx = NS.hostApi('getContext') || (hostWin && hostWin.SillyTavern && typeof hostWin.SillyTavern.getContext === 'function' ? hostWin.SillyTavern.getContext.bind(hostWin.SillyTavern) : null);
      if (stCtx) {
        const c = stCtx();
        if (c && c.chatId) return String(c.chatId);
      }
    } catch (_) {}
    return '__default_chat__';
  }
  function latestMessageId() {
    const last = NS.hostApi('getLastMessageId');
    const id = last && last();
    return Number.isInteger(id) && id >= 0 ? id : 'latest';
  }

  function previousProfile(M, id, needSchema) {
    if (!Number.isInteger(id)) return null;
    for (let i = id - 1; i >= 0; i--) {
      const prev = M.getMvuData({ type: 'message', message_id: i });
      if (!prev?.stat_data?.Player || !prev.stat_data.Inventory) continue;
      if (!needSchema || (prev.initialized_lorebooks && prev.schema)) return prev;
    }
    return null;
  }

  function collectionMismatch(stored, expected) {
    if (!Array.isArray(expected)) return false;
    const sc = Array.isArray(stored) ? stored : null;
    if (!sc) return true;
    if (sc.length > expected.length) return true;
    const expMap = new Map();
    for (const x of expected) {
      if (!x || !x.id) continue;
      const k = String(x.uid || x.id);
      const q = x.qty == null ? 1 : Number(x.qty);
      expMap.set(k, (expMap.get(k) || 0) + (Number.isFinite(q) ? q : 0));
    }
    const gotMap = new Map();
    for (const x of sc) {
      if (!x || !x.id) continue;
      const k = String(x.uid || x.id);
      const q = x.qty == null ? 1 : Number(x.qty);
      gotMap.set(k, (gotMap.get(k) || 0) + (Number.isFinite(q) ? q : 0));
    }
    for (const [k, q] of gotMap.entries()) {
      if (q > (expMap.get(k) || 0)) return true;
    }
    return false;
  }

  function writeProfile(M, target, snap) {
    const rawCur = M.getMvuData(target);
    const d = rawCur && typeof rawCur === 'object' ? clone(rawCur) : {};
    if (!d.initialized_lorebooks || !d.schema) {
      const prev = previousProfile(M, target.message_id, true);
      if (prev) {
        if (!d.initialized_lorebooks) d.initialized_lorebooks = clone(prev.initialized_lorebooks);
        if (!d.schema) d.schema = clone(prev.schema);
      }
    }
    const snapCopy = clone(snap);
    d.stat_data = snapCopy;
    if (d.display_data && d.display_data.Inventory && Array.isArray(snapCopy?.Inventory?.Collection)) {
      d.display_data.Inventory.Collection = clone(snapCopy.Inventory.Collection);
    }
    const expectedCol = snapCopy?.Inventory?.Collection;
    const enforceReplace = () => {
      try {
        const after = M.getMvuData(target);
        if (!collectionMismatch(after?.stat_data?.Inventory?.Collection, expectedCol)) return;
        const replaceVars = NS.hostApi('replaceVariables');
        if (replaceVars) {
          return replaceVars(clone(d), target);
        }
      } catch (e) {
        console.warn('[2049] 数组缩容兜底覆写失败', e);
      }
    };
    const res = M.replaceMvuData(d, target);
    if (res && typeof res.then === 'function') {
      return res.then(r => Promise.resolve(enforceReplace()).then(() => r));
    }
    const fixRes = enforceReplace();
    if (fixRes && typeof fixRes.then === 'function') {
      return fixRes.then(() => res);
    }
    return res;
  }

  function isAssistantMessage(id) {
    if (!Number.isInteger(id) || id < 0) return false;
    try {
      const getMsg = NS.hostApi('getChatMessages');
      if (getMsg) {
        const list = getMsg(id);
        const m = Array.isArray(list) ? list[0] : list;
        if (m) {
          if (typeof m.role === 'string') return m.role === 'assistant';
          if (typeof m.is_user === 'boolean') return !m.is_user && !m.is_system;
        }
      }
    } catch (_) {}
    try {
      const ctx = hostWin.SillyTavern && hostWin.SillyTavern.getContext && hostWin.SillyTavern.getContext();
      const m = ctx && Array.isArray(ctx.chat) ? ctx.chat[id] : null;
      if (m) return !m.is_user && !m.is_system;
    } catch (_) {}
    return false;
  }

   
  NS.getStateBeforeLatest = function getStateBeforeLatest() {
    try {
      const M = NS.getMvu();
      const lastId = latestMessageId();
      if (M && typeof M.getMvuData === 'function' && Number.isInteger(lastId) && lastId > 0 && isAssistantMessage(lastId)) {
        const prev = previousProfile(M, lastId, false);
        if (prev && prev.stat_data && prev.stat_data.Player && prev.stat_data.Inventory) {
          return ready(clone(prev.stat_data));
        }
      }
    } catch (_) {}
    return NS.getState();
  };

  const clone = x => JSON.parse(JSON.stringify(x));
  const views = new WeakSet();
  const ready = s => NS.prepareGame ? NS.prepareGame(s) : s;
  NS.isCurrentView = s => views.has(s);
  NS.latestMessageId = latestMessageId;
  NS.isAssistantMessage = isAssistantMessage;
  const listeners = new Set();
  NS.onStateChange = fn => { listeners.add(fn); return () => listeners.delete(fn); };
  NS.publish = s => {
    if (!s?.Player) return;
    for (const fn of listeners) {
      try { fn(s); } catch (e) { console.error('[2049] 界面更新失败', e); }
    }
  };
  const pending = new Map();
  const key = id => JSON.stringify([currentChatKey(),id,hostWin.SillyTavern?.getContext?.()?.chat?.[id]?.swipe_id]);
  const valid = p => p?.stat_data?.Player && p.stat_data.Inventory;
  NS.readFloor = id => {
    const m = NS.getMvu();
    if (!m?.getMvuData) return null;
    const ticket = pending.get(key(id === 'latest' ? latestMessageId() : id));
    if (ticket) return clone(ticket.snapshot);
    const p = m.getMvuData({type:'message', message_id:id});
    return valid(p) ? p.stat_data : null;
  };
  NS.maybeSeedFloor0Mvu = () => {
    const m = NS.getMvu();
    if (!NS.initialGame || !m?.replaceMvuData || !m.getMvuData || latestMessageId() > 0) return false;
    const ctx = hostWin.SillyTavern && typeof hostWin.SillyTavern.getContext === 'function' ? hostWin.SillyTavern.getContext() : null;
    const floor0 = ctx && Array.isArray(ctx.chat) ? ctx.chat[0] : null;
    const cur = NS.readFloor('latest');
    if (!floor0) {
      if (!cur) {
        NS.saveState(NS.initialGame());
        return true;
      }
      return false;
    }
    const rawText = String((floor0.mes || floor0.message) || '');
    const swipeId = (floor0.swipe_id != null && Number.isInteger(Number(floor0.swipe_id))) ? Number(floor0.swipe_id) : 0;
    const isInitGreeting = !rawText || rawText.includes('[FE2049_INIT]');
    if (isInitGreeting) {
      if (cur && !(cur.RuntimeOps && cur.RuntimeOps.预设开场白 === true)) return false;
      if (typeof NS.createBlankPreOpeningState === 'function') {
        NS.saveState(NS.createBlankPreOpeningState());
        return true;
      }
      if (!cur) {
        NS.saveState(NS.initialGame());
        return true;
      }
      return false;
    }
    const isUnseededOrBlank = !cur || !cur.RuntimeOps?.开局已完成 || cur.Career?.当前态 === '未入档';
    const isDifferentPresetSwipe = !!(cur && cur.RuntimeOps?.预设开场白 === true && cur.RuntimeOps?.预设开场索引 !== swipeId);
    if (!isUnseededOrBlank && !isDifferentPresetSwipe) return false;
    const next = NS.initialGame();
    next.RuntimeOps = next.RuntimeOps || {};
    next.RuntimeOps.预设开场白 = true;
    next.RuntimeOps.预设开场索引 = swipeId;
    NS.saveState(next);
    return true;
  };
  NS.getState = () => {
    const m = NS.getMvu();
    let s = NS.readFloor('latest');
    if (!s && m?.getMvuData) s = previousProfile(m, latestMessageId(), false)?.stat_data;
    
    if (!s) {
      if (latestMessageId() > 0 && m?.getMvuData) throw Error('当前对话没有可用的角色存档');
      return NS.initialGame?.();
    }
    const view = ready(clone(s));
    views.add(view);
    return view;
  };
   
  const writes = new Set();
  NS.flushSave = () => Promise.all([...writes]);
  NS.saveState = (next, receipt) => {
    if (!next?.Player || !next.Inventory) throw Error('存档结构不完整');
    NS.validateContacts?.(next);
    if (receipt) {
      const q = (next.RuntimeOps ||= {}).最近回执队列 ||= [];
      q.unshift(receipt);
      q.splice(12);
    }
    const m = NS.getMvu();
    
    if (!m?.replaceMvuData) throw Error('MVU 尚未就绪，未写入');
    const chat = currentChatKey(), id = latestMessageId();
    const target = {type:'message',message_id:id}, slot = key(id), previous = pending.get(slot);
    const snapshot = clone(next);
    const commit = () => writeProfile(m, target, snapshot);
    const result = previous ? previous.done.then(() => {
      if (slot === key(id) && pending.has(slot)) return commit();
    }) : commit();
    NS._lastSaveError = null;
    if (result?.then) {
      const ticket = {snapshot};
      pending.set(slot,ticket);
      ticket.done = Promise.resolve(result).catch(err => {
        if (chat === currentChatKey()) NS._lastSaveError = String(err);
        console.error('[2049] 楼层写入失败', err);
      }).finally(()=>{
        if (pending.get(slot) === ticket) pending.delete(slot);
        writes.delete(ticket.done);
      });
      writes.add(ticket.done);
    }
    views.add(next);
    NS.publish(next);
    return next;
  };
  NS.invalidateWrites = () => pending.clear();
  NS.resetChatCache = () => { for (const k of Object.keys(_memChatCache)) delete _memChatCache[k]; };
  const init = () => {
    NS.retryMvuSchemaRegistration?.();
    NS.maybeSeedFloor0Mvu();
    NS.publish(NS.readFloor('latest'));
    if (hostWin.dispatchEvent && hostWin.Event) hostWin.dispatchEvent(new hostWin.Event('fe2049:state-ready'));
  };
  NS.hostApi('eventOn')?.('global_Mvu_initialized', init);
  if (NS.getMvu()) init();
  if (hostWin.dispatchEvent && hostWin.Event) hostWin.dispatchEvent(new hostWin.Event('fe2049:access-ready'));
})();

;
(function () {
  const hostWin = (function () {
    try { if (window.parent && window.parent.document) return window.parent; } catch (_) {}
    return window;
  })();
  const NS = (hostWin.FRONTLINE_2049 = hostWin.FRONTLINE_2049 || {});
  NS.version = '3.0.0';
  const DATA_VERSION = 5;
  NS.DATA_VERSION = DATA_VERSION;
  NS.hostWin = hostWin;
  NS.hostDoc = hostWin.document;

  

  function parseLayout(dsl, prefix) {
    let n = 0;
    const columns = dsl.split('|').map(col => ({
      rows: col.split('/').map(row => ({
        pouches: row.split('+').map(tok => {
          const [w, h] = tok.trim().split('x').map(Number);
          n += 1;
          return { id: `${prefix}${n}`, w, h };
        })
      }))
    }));
    const pouches = [];
    columns.forEach(c => c.rows.forEach(r => r.pouches.forEach(p => pouches.push(p))));
    return { columns, pouches, total: pouches.reduce((s, p) => s + p.w * p.h, 0) };
  }
  NS.parseLayout = parseLayout;

  const POCKETS = parseLayout('1x1|1x1|1x1|1x1|1x1', 'k');
  const DEFAULT_MOTO_LAYOUT_DSL = '2x4|2x4';
  const TRUNK_LAYOUTS = [
    parseLayout(DEFAULT_MOTO_LAYOUT_DSL, 'v')  
  ];
  const SAFEHOUSE_LAYOUTS = [
    parseLayout('5x6|5x6', 's'),                  
    parseLayout('5x10|5x10', 's'),                
    parseLayout('4x10|4x10|4x10|4x10', 's'),      
    parseLayout('6x10|6x10|6x10|6x10', 's')       
  ];
  const ORG_LAYOUTS = {
    org: parseLayout('5x8|5x8|5x8', 'o'),                     
    pmc: parseLayout('5x10|5x10|5x10|5x10|5x10', 'o')         
  };
  const VEHICLE_TRUNK = TRUNK_LAYOUTS[0];
  const SAFEHOUSE_STORE = SAFEHOUSE_LAYOUTS[0];

  

   
  const GEAR_TABLES = {"MEDS":{"MED_HP_G":{"name":"民用野战急救袋","quality":"绿","w":1,"h":1,"price":280,"img":"assets/meds/MED_HP_G.jpg","cat":"med_hp","durKind":"hp","durMax":120,"healPerUse":45,"speed":"慢","painBeats":0,"stopsLightBleed":false,"kg":0.4},"MED_HP_B":{"name":"军规 IFAK 创伤急救包","quality":"蓝","w":1,"h":1,"price":850,"img":"assets/meds/MED_HP_B.jpg","cat":"med_hp","durKind":"hp","durMax":220,"healPerUse":65,"speed":"中","painBeats":0,"stopsLightBleed":true,"kg":0.4},"MED_HP_P":{"name":"埃癸斯速效复合急救箱","quality":"紫","w":2,"h":1,"price":2400,"img":"assets/meds/MED_HP_P.jpg","cat":"med_hp","durKind":"hp","durMax":340,"healPerUse":85,"speed":"快","painBeats":2,"stopsLightBleed":false,"kg":0.7},"MED_HP_Y":{"name":"白十字纳米凝胶急救箱","quality":"金","w":2,"h":1,"price":5600,"img":"assets/meds/MED_HP_Y.jpg","cat":"med_hp","durKind":"hp","durMax":500,"healPerUse":110,"speed":"很快","painBeats":3,"stopsLightBleed":true,"kg":0.7},"MED_SURG_G":{"name":"简易战地缝合夹板包","quality":"绿","w":2,"h":1,"price":750,"img":"assets/meds/MED_SURG_G.jpg","cat":"med_surg","durKind":"uses","durMax":2,"limbsPerUse":1,"retain":0.55,"speed":"慢","kg":0.6},"MED_SURG_B":{"name":"军规外伤手术卷包","quality":"蓝","w":2,"h":1,"price":2100,"img":"assets/meds/MED_SURG_B.jpg","cat":"med_surg","durKind":"uses","durMax":4,"limbsPerUse":1,"retain":0.7,"speed":"中","kg":0.6},"MED_SURG_P":{"name":"白十字精密微创手术箱","quality":"紫","w":2,"h":1,"price":5400,"img":"assets/meds/MED_SURG_P.jpg","cat":"med_surg","durKind":"uses","durMax":6,"limbsPerUse":2,"retain":0.85,"speed":"快","kg":0.6},"MED_BLEED_G1":{"name":"通用弹性无菌绷带","quality":"绿","w":1,"h":1,"price":60,"img":"assets/meds/MED_BLEED_G1.jpg","cat":"med_bleed","durKind":"uses","durMax":2,"heavy":false,"antiInfection":false,"arteryShield":false,"painBeats":0,"kg":0.15},"MED_BLEED_G2":{"name":"军用旋压止血带","quality":"绿","w":1,"h":1,"price":140,"img":"assets/meds/MED_BLEED_G2.jpg","cat":"med_bleed","durKind":"uses","durMax":1,"heavy":true,"antiInfection":false,"arteryShield":false,"painBeats":0,"kg":0.15},"MED_BLEED_B1":{"name":"圣棘修道院手作圣膏绷带","quality":"蓝","w":1,"h":1,"price":480,"img":"assets/meds/MED_BLEED_B1.jpg","cat":"med_bleed","durKind":"uses","durMax":3,"heavy":true,"antiInfection":true,"arteryShield":false,"painBeats":1,"kg":0.15},"MED_BLEED_B2":{"name":"白十字速凝医用止血凝胶","quality":"蓝","w":1,"h":1,"price":620,"img":"assets/meds/MED_BLEED_B2.jpg","cat":"med_bleed","durKind":"uses","durMax":3,"heavy":true,"antiInfection":false,"arteryShield":true,"painBeats":0,"kg":0.15},"MED_PAIN_G":{"name":"布洛芬片","quality":"绿","w":1,"h":1,"price":140,"img":"assets/meds/MED_PAIN_G.jpg","cat":"med_pain","durKind":"uses","durMax":4,"useSec":5,"durMin":12,"beats":6,"dehydration":10,"kg":0.15},"MED_PAIN_B":{"name":"萘普生缓释胶囊","quality":"蓝","w":1,"h":1,"price":560,"img":"assets/meds/MED_PAIN_B.jpg","cat":"med_pain","durKind":"uses","durMax":6,"useSec":3,"durMin":22,"beats":10,"dehydration":6,"kg":0.15},"MED_PAIN_P":{"name":"复合镇痛含片","quality":"紫","w":1,"h":1,"price":1680,"img":"assets/meds/MED_PAIN_P.jpg","cat":"med_pain","durKind":"uses","durMax":8,"useSec":1.5,"durMin":35,"beats":16,"dehydration":3,"kg":0.15}},"STIMS":{"STIM_HEMO_G":{"name":"速凝止血自动注射针","quality":"绿","w":1,"h":1,"kg":0.08,"price":320,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_HEMO_G.jpg","fx":{"stop_bleed":true,"instant_hp":10,"duration_beats":1,"side_effect":"无"}},"STIM_PAIN_B":{"name":"吗啡镇痛微针注射器","quality":"蓝","w":1,"h":1,"kg":0.08,"price":680,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_PAIN_B.jpg","fx":{"ignore_fracture":true,"flinch_immune":true,"duration_beats":4,"side_effect":"水分消耗加快"}},"STIM_REGEN_P":{"name":"RC66 战地再生修复针","quality":"紫","w":1,"h":1,"kg":0.08,"price":1850,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_REGEN_P.jpg","fx":{"hot_hp_per_beat":22,"duration_beats":3,"side_effect":"药效后轻微饥饿"}},"STIM_ADREN_P":{"name":"高纯肾上腺素爆发针","quality":"紫","w":1,"h":1,"kg":0.08,"price":2100,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_ADREN_P.jpg","fx":{"reflex_bonus":3,"ergo_bonus":10,"ignore_weight":true,"duration_beats":3,"side_effect":"药效结束手微抖2拍"}},"STIM_MULE_Y":{"name":"军规肌力增效承重注射针","quality":"金","w":1,"h":1,"kg":0.08,"price":3600,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_MULE_Y.jpg","fx":{"carry_bonus_kg":25,"ignore_armor_move_penalty":true,"duration_beats":6,"side_effect":"承伤微增8%"}},"STIM_ANTIREJ_Y":{"name":"「脊龙」神经抗排异稳态针","quality":"金","w":1,"h":1,"kg":0.08,"price":4200,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_ANTIREJ_Y.jpg","fx":{"clear_spine_heat":true,"clear_rejection_tremor":true,"duration_beats":5,"side_effect":"无"}},"STIM_TITAN_R":{"name":"白十字「黄金十分钟」强心凝血针","quality":"红","w":1,"h":1,"kg":0.08,"price":8500,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_TITAN_R.jpg","fx":{"stop_bleed":true,"instant_hp":50,"anti_oneshot_floor_hp":15,"duration_beats":2,"side_effect":"药效后重度脱力需休养"}},"STIM_OVERCLOCK_R":{"name":"星海「神经超频」特勤注射针","quality":"红","w":1,"h":1,"kg":0.08,"price":9200,"cat":"stim","durKind":"uses","durMax":1,"img":"assets/stims/STIM_OVERCLOCK_R.jpg","fx":{"reflex_bonus":6,"physique_bonus":4,"flinch_immune":true,"duration_beats":2,"side_effect":"积累+35脊椎热负荷并大幅脱水"}}},"REPAIRS":{"REP_ARM_B":{"name":"蓝级战地轻型甲修包","kind":"armor","quality":"蓝","w":2,"h":1,"kg":1.1,"price":1200,"cat":"repair_armor","durKind":"points","durMax":90,"kitRank":2,"baseLoss":0.14,"img":"assets/repair/REP_ARM_B.jpg"},"REP_ARM_P":{"name":"紫级专业战术甲修盒","kind":"armor","quality":"紫","w":2,"h":1,"kg":1.25,"price":2800,"cat":"repair_armor","durKind":"points","durMax":160,"kitRank":3,"baseLoss":0.1,"img":"assets/repair/REP_ARM_P.jpg"},"REP_ARM_Y":{"name":"金级高阶复合甲修箱","kind":"armor","quality":"金","w":2,"h":1,"kg":1.4,"price":6200,"cat":"repair_armor","durKind":"points","durMax":260,"kitRank":4,"baseLoss":0.07,"img":"assets/repair/REP_ARM_Y.jpg"},"REP_ARM_R":{"name":"红级军工旗舰甲修箱","kind":"armor","quality":"红","w":2,"h":1,"kg":1.55,"price":13500,"cat":"repair_armor","durKind":"points","durMax":420,"kitRank":5,"baseLoss":0.04,"img":"assets/repair/REP_ARM_R.jpg"},"REP_HELM_B":{"name":"蓝级基础头盔修补组","kind":"helmet","quality":"蓝","w":1,"h":1,"kg":0.65,"price":950,"cat":"repair_helm","durKind":"points","durMax":60,"kitRank":2,"baseLoss":0.14,"img":"assets/repair/REP_HELM_B.jpg"},"REP_HELM_P":{"name":"紫级战术头盔精修包","kind":"helmet","quality":"紫","w":1,"h":1,"kg":0.75,"price":2200,"cat":"repair_helm","durKind":"points","durMax":110,"kitRank":3,"baseLoss":0.1,"img":"assets/repair/REP_HELM_P.jpg"},"REP_HELM_Y":{"name":"金级高阶头盔修复套件","kind":"helmet","quality":"金","w":2,"h":1,"kg":0.85,"price":4900,"cat":"repair_helm","durKind":"points","durMax":180,"kitRank":4,"baseLoss":0.07,"img":"assets/repair/REP_HELM_Y.jpg"},"REP_HELM_R":{"name":"红级旗舰头盔整备套件","kind":"helmet","quality":"红","w":2,"h":1,"kg":0.95,"price":10800,"cat":"repair_helm","durKind":"points","durMax":300,"kitRank":5,"baseLoss":0.04,"img":"assets/repair/REP_HELM_R.jpg"},"REP_GUN_CLEAN":{"name":"战地清碳保养包","kind":"weapon_clean","quality":"蓝","w":1,"h":1,"kg":0.45,"price":480,"cat":"repair_weapon","durKind":"uses","durMax":4,"kitRank":2,"baseLoss":0,"img":"assets/repair/REP_GUN_CLEAN.jpg","healDur":22,"minDurNoLoss":60},"REP_GUN_KIT":{"name":"军械级精密维修包","kind":"weapon_kit","quality":"紫","w":2,"h":1,"kg":0.95,"price":1850,"cat":"repair_weapon","durKind":"uses","durMax":3,"kitRank":3,"baseLoss":0.1,"img":"assets/repair/REP_GUN_KIT.jpg"}},"ARMORS":{"ARM_AEGIS_G":{"name":"埃癸斯「羽织」轻型隐蔽防弹背心","series":"埃癸斯轻量化系","quality":"绿","w":2,"h":2,"kg":1.4,"price":2200,"cat":"armor","av":2,"tierRank":1,"durability":42,"repairLoss":0.12,"movePenalty":0,"hearing":0,"visor":false,"img":"assets/armor/ARM_AEGIS_G.jpg"},"ARM_AEGIS_B":{"name":"埃癸斯「疾风」碳纤复合轻甲","series":"埃癸斯轻量化系","quality":"蓝","w":2,"h":2,"kg":2.4,"price":5600,"cat":"armor","av":3,"tierRank":2,"durability":58,"repairLoss":0.14,"movePenalty":0.01,"hearing":0,"visor":false,"img":"assets/armor/ARM_AEGIS_B.jpg"},"ARM_AEGIS_P":{"name":"埃癸斯「流影」超轻陶瓷分体甲","series":"埃癸斯轻量化系","quality":"紫","w":2,"h":2,"kg":3.8,"price":12800,"cat":"armor","av":4,"tierRank":3,"durability":76,"repairLoss":0.17,"movePenalty":0.03,"hearing":0,"visor":false,"img":"assets/armor/ARM_AEGIS_P.jpg"},"ARM_AEGIS_Y":{"name":"埃癸斯「逐光」纳米陶瓷复合甲","series":"埃癸斯轻量化系","quality":"金","w":2,"h":2,"kg":5.3,"price":24500,"cat":"armor","av":5,"tierRank":4,"durability":94,"repairLoss":0.21,"movePenalty":0.05,"hearing":0,"visor":false,"img":"assets/armor/ARM_AEGIS_Y.jpg"},"ARM_AEGIS_R":{"name":"埃癸斯「零阻」碳化硅旗舰轻重甲","series":"埃癸斯轻量化系","quality":"红","w":2,"h":2,"kg":6.8,"price":48000,"cat":"armor","av":6,"tierRank":5,"durability":114,"repairLoss":0.25,"movePenalty":0.06,"hearing":0,"visor":false,"img":"assets/armor/ARM_AEGIS_R.jpg"},"ARM_VOLKOV_G":{"name":"沃尔科夫「铁皮」旧制钢板防破片衣","series":"沃尔科夫重工系","quality":"绿","w":2,"h":2,"kg":4.2,"price":1800,"cat":"armor","av":2,"tierRank":1,"durability":68,"repairLoss":0.05,"movePenalty":0.07,"hearing":0,"visor":false,"img":"assets/armor/ARM_VOLKOV_G.jpg"},"ARM_VOLKOV_B":{"name":"铁道护航「重锤」加厚防弹重甲","series":"沃尔科夫重工系","quality":"蓝","w":2,"h":2,"kg":6.6,"price":4800,"cat":"armor","av":3,"tierRank":2,"durability":94,"repairLoss":0.06,"movePenalty":0.11,"hearing":0,"visor":false,"img":"assets/armor/ARM_VOLKOV_B.jpg"},"ARM_VOLKOV_P":{"name":"霜狼「凛冬」钛钢复合全护重甲","series":"沃尔科夫重工系","quality":"紫","w":2,"h":2,"kg":9.4,"price":11500,"cat":"armor","av":4,"tierRank":3,"durability":122,"repairLoss":0.07,"movePenalty":0.15,"hearing":0,"visor":false,"img":"assets/armor/ARM_VOLKOV_P.jpg"},"ARM_VOLKOV_Y":{"name":"沃尔科夫「堡垒」钛钢重型防护甲","series":"沃尔科夫重工系","quality":"金","w":2,"h":2,"kg":12.6,"price":22000,"cat":"armor","av":5,"tierRank":4,"durability":148,"repairLoss":0.08,"movePenalty":0.19,"hearing":0,"visor":false,"img":"assets/armor/ARM_VOLKOV_Y.jpg"},"ARM_VOLKOV_R":{"name":"沃尔科夫「熊盾」全护领防爆坦克甲","series":"沃尔科夫重工系","quality":"红","w":2,"h":2,"kg":16,"price":43000,"cat":"armor","av":6,"tierRank":5,"durability":178,"repairLoss":0.09,"movePenalty":0.24,"hearing":0,"visor":false,"img":"assets/armor/ARM_VOLKOV_R.jpg"},"ARM_SKYLINE_G":{"name":"远东商社「哨兵」轻型传感背心","series":"天穹感知系","quality":"绿","w":2,"h":2,"kg":1.8,"price":2800,"cat":"armor","av":2,"tierRank":1,"durability":38,"repairLoss":0.16,"movePenalty":0.01,"hearing":0,"visor":false,"img":"assets/armor/ARM_SKYLINE_G.jpg"},"ARM_SKYLINE_B":{"name":"天穹「净空」抗干扰战术携板甲","series":"天穹感知系","quality":"蓝","w":2,"h":2,"kg":3,"price":7200,"cat":"armor","av":3,"tierRank":2,"durability":52,"repairLoss":0.18,"movePenalty":0.02,"hearing":0,"visor":false,"img":"assets/armor/ARM_SKYLINE_B.jpg"},"ARM_SKYLINE_P":{"name":"远东「恒温」智能温控复合胸甲","series":"天穹感知系","quality":"紫","w":2,"h":2,"kg":4.5,"price":15800,"cat":"armor","av":4,"tierRank":3,"durability":70,"repairLoss":0.21,"movePenalty":0.04,"hearing":0,"visor":false,"img":"assets/armor/ARM_SKYLINE_P.jpg"},"ARM_SKYLINE_Y":{"name":"天穹「极光」主动感知复合甲","series":"天穹感知系","quality":"金","w":2,"h":2,"kg":6.2,"price":29500,"cat":"armor","av":5,"tierRank":4,"durability":88,"repairLoss":0.24,"movePenalty":0.06,"hearing":0,"visor":false,"img":"assets/armor/ARM_SKYLINE_Y.jpg"},"ARM_SKYLINE_R":{"name":"天穹「穹顶」电磁预警碳陶旗舰甲","series":"天穹感知系","quality":"红","w":2,"h":2,"kg":8,"price":56000,"cat":"armor","av":6,"tierRank":5,"durability":106,"repairLoss":0.28,"movePenalty":0.08,"hearing":0,"visor":false,"img":"assets/armor/ARM_SKYLINE_R.jpg"},"ARM_ASHEN_G":{"name":"圣棘修道院「耕战」耐磨防弹背心","series":"圣棘实用系","quality":"绿","w":2,"h":2,"kg":2.6,"price":1600,"cat":"armor","av":2,"tierRank":1,"durability":54,"repairLoss":0.08,"movePenalty":0.03,"hearing":0,"visor":false,"img":"assets/armor/ARM_ASHEN_G.jpg"},"ARM_ASHEN_B":{"name":"黑铁工坊「铁砧」快换插板实用甲","series":"圣棘实用系","quality":"蓝","w":2,"h":2,"kg":4,"price":4200,"cat":"armor","av":3,"tierRank":2,"durability":74,"repairLoss":0.09,"movePenalty":0.05,"hearing":0,"visor":false,"img":"assets/armor/ARM_ASHEN_B.jpg"},"ARM_ASHEN_P":{"name":"圣痕「苦修」隐蔽耐酸战术胸甲","series":"圣棘实用系","quality":"紫","w":2,"h":2,"kg":5.8,"price":9800,"cat":"armor","av":4,"tierRank":3,"durability":96,"repairLoss":0.1,"movePenalty":0.08,"hearing":0,"visor":false,"img":"assets/armor/ARM_ASHEN_P.jpg"},"ARM_ASHEN_Y":{"name":"圣棘「守誓」快换插板复合甲","series":"圣棘实用系","quality":"金","w":2,"h":2,"kg":7.6,"price":18800,"cat":"armor","av":5,"tierRank":4,"durability":116,"repairLoss":0.12,"movePenalty":0.1,"hearing":0,"visor":false,"img":"assets/armor/ARM_ASHEN_Y.jpg"},"ARM_ASHEN_R":{"name":"圣棘「巡礼」祝圣复合陶瓷重甲","series":"圣棘实用系","quality":"红","w":2,"h":2,"kg":9.8,"price":36000,"cat":"armor","av":6,"tierRank":5,"durability":140,"repairLoss":0.14,"movePenalty":0.14,"hearing":0,"visor":false,"img":"assets/armor/ARM_ASHEN_R.jpg"}},"HELMETS":{"HELM_AEGIS_G":{"name":"埃癸斯「轻羽」轻量高切防弹盔","series":"埃癸斯轻量化系","quality":"绿","w":2,"h":2,"kg":0.7,"price":1800,"cat":"helmet","av":2,"tierRank":1,"durability":30,"repairLoss":0.08,"movePenalty":0,"hearing":6,"visor":false,"img":"assets/helmets/HELM_AEGIS_G.jpg"},"HELM_AEGIS_B":{"name":"埃癸斯「风切」碳纤高切战术盔","series":"埃癸斯轻量化系","quality":"蓝","w":2,"h":2,"kg":0.9,"price":4200,"cat":"helmet","av":3,"tierRank":2,"durability":40,"repairLoss":0.1,"movePenalty":0,"hearing":10,"visor":false,"img":"assets/helmets/HELM_AEGIS_B.jpg"},"HELM_AEGIS_P":{"name":"埃癸斯「静听」高切拾音集成盔","series":"埃癸斯轻量化系","quality":"紫","w":2,"h":2,"kg":1.1,"price":9600,"cat":"helmet","av":4,"tierRank":3,"durability":50,"repairLoss":0.14,"movePenalty":0,"hearing":15,"visor":false,"img":"assets/helmets/HELM_AEGIS_P.jpg"},"HELM_AEGIS_Y":{"name":"埃癸斯「掠影」碳纤拾音高切盔","series":"埃癸斯轻量化系","quality":"金","w":2,"h":2,"kg":1.3,"price":18500,"cat":"helmet","av":5,"tierRank":4,"durability":60,"repairLoss":0.2,"movePenalty":0,"hearing":19,"visor":false,"img":"assets/helmets/HELM_AEGIS_Y.jpg"},"HELM_AEGIS_R":{"name":"埃癸斯「苍穹」碳化硅零阻高切盔","series":"埃癸斯轻量化系","quality":"红","w":2,"h":2,"kg":1.5,"price":33000,"cat":"helmet","av":6,"tierRank":5,"durability":72,"repairLoss":0.24,"movePenalty":0,"hearing":24,"visor":false,"img":"assets/helmets/HELM_AEGIS_R.jpg"},"HELM_VOLKOV_G":{"name":"旧联邦制式钢质防弹盔","series":"沃尔科夫重工系","quality":"绿","w":2,"h":2,"kg":1.8,"price":1400,"cat":"helmet","av":2,"tierRank":1,"durability":48,"repairLoss":0.08,"movePenalty":0,"hearing":-10,"visor":false,"img":"assets/helmets/HELM_VOLKOV_G.jpg"},"HELM_VOLKOV_B":{"name":"沃尔科夫「焊面」钛钢防弹头盔","series":"沃尔科夫重工系","quality":"蓝","w":2,"h":2,"kg":2.3,"price":4000,"cat":"helmet","av":3,"tierRank":2,"durability":64,"repairLoss":0.1,"movePenalty":0,"hearing":-14,"visor":true,"img":"assets/helmets/HELM_VOLKOV_B.jpg"},"HELM_VOLKOV_P":{"name":"霜狼「壁垒」重型防弹面罩盔","series":"沃尔科夫重工系","quality":"紫","w":2,"h":2,"kg":2.9,"price":9800,"cat":"helmet","av":4,"tierRank":3,"durability":82,"repairLoss":0.14,"movePenalty":0,"hearing":-18,"visor":true,"img":"assets/helmets/HELM_VOLKOV_P.jpg"},"HELM_VOLKOV_Y":{"name":"沃尔科夫「铁闸」全面罩重型盔","series":"沃尔科夫重工系","quality":"金","w":2,"h":2,"kg":3.5,"price":19200,"cat":"helmet","av":5,"tierRank":4,"durability":100,"repairLoss":0.2,"movePenalty":0,"hearing":-23,"visor":true,"img":"assets/helmets/HELM_VOLKOV_Y.jpg"},"HELM_VOLKOV_R":{"name":"沃尔科夫「阿尔金改」全封闭攻坚重盔","series":"沃尔科夫重工系","quality":"红","w":2,"h":2,"kg":4.2,"price":36000,"cat":"helmet","av":6,"tierRank":5,"durability":120,"repairLoss":0.24,"movePenalty":0,"hearing":-28,"visor":true,"img":"assets/helmets/HELM_VOLKOV_R.jpg"},"HELM_SKYLINE_G":{"name":"商社「听风」轻量拾音侦察盔","series":"天穹感知系","quality":"绿","w":2,"h":2,"kg":0.8,"price":2400,"cat":"helmet","av":2,"tierRank":1,"durability":26,"repairLoss":0.08,"movePenalty":0,"hearing":12,"visor":false,"img":"assets/helmets/HELM_SKYLINE_G.jpg"},"HELM_SKYLINE_B":{"name":"天穹「声纳」广域声纹拾音盔","series":"天穹感知系","quality":"蓝","w":2,"h":2,"kg":1,"price":5800,"cat":"helmet","av":3,"tierRank":2,"durability":34,"repairLoss":0.1,"movePenalty":0,"hearing":18,"visor":false,"img":"assets/helmets/HELM_SKYLINE_B.jpg"},"HELM_SKYLINE_P":{"name":"天穹「夜枭」双目微光集成拾音盔","series":"天穹感知系","quality":"紫","w":2,"h":2,"kg":1.2,"price":13500,"cat":"helmet","av":4,"tierRank":3,"durability":44,"repairLoss":0.14,"movePenalty":0,"hearing":26,"visor":false,"img":"assets/helmets/HELM_SKYLINE_P.jpg"},"HELM_SKYLINE_Y":{"name":"天穹「鹰眼」热成像集成盔","series":"天穹感知系","quality":"金","w":2,"h":2,"kg":1.5,"price":26000,"cat":"helmet","av":5,"tierRank":4,"durability":54,"repairLoss":0.2,"movePenalty":0,"hearing":34,"visor":false,"img":"assets/helmets/HELM_SKYLINE_Y.jpg"},"HELM_SKYLINE_R":{"name":"远东「全视」四目热感声纹指挥盔","series":"天穹感知系","quality":"红","w":2,"h":2,"kg":1.8,"price":48000,"cat":"helmet","av":6,"tierRank":5,"durability":66,"repairLoss":0.24,"movePenalty":0,"hearing":44,"visor":false,"img":"assets/helmets/HELM_SKYLINE_R.jpg"},"HELM_ASHEN_G":{"name":"荒原「风沙」防风护目简易盔","series":"圣棘实用系","quality":"绿","w":2,"h":2,"kg":1.2,"price":1200,"cat":"helmet","av":2,"tierRank":1,"durability":36,"repairLoss":0.08,"movePenalty":0,"hearing":0,"visor":false,"img":"assets/helmets/HELM_ASHEN_G.jpg"},"HELM_ASHEN_B":{"name":"老城「守夜」加固实用防弹盔","series":"圣棘实用系","quality":"蓝","w":2,"h":2,"kg":1.5,"price":3400,"cat":"helmet","av":3,"tierRank":2,"durability":48,"repairLoss":0.1,"movePenalty":0,"hearing":2,"visor":false,"img":"assets/helmets/HELM_ASHEN_B.jpg"},"HELM_ASHEN_P":{"name":"圣痕「净息」防毒防闪面罩盔","series":"圣棘实用系","quality":"紫","w":2,"h":2,"kg":1.8,"price":8200,"cat":"helmet","av":4,"tierRank":3,"durability":62,"repairLoss":0.14,"movePenalty":0,"hearing":-2,"visor":false,"img":"assets/helmets/HELM_ASHEN_P.jpg"},"HELM_ASHEN_Y":{"name":"圣棘「晨祷」防化面罩盔","series":"圣棘实用系","quality":"金","w":2,"h":2,"kg":2.2,"price":16200,"cat":"helmet","av":5,"tierRank":4,"durability":78,"repairLoss":0.2,"movePenalty":0,"hearing":-5,"visor":true,"img":"assets/helmets/HELM_ASHEN_Y.jpg"},"HELM_ASHEN_R":{"name":"圣棘「铁冕」全防化复合防弹面甲盔","series":"圣棘实用系","quality":"红","w":2,"h":2,"kg":2.6,"price":29500,"cat":"helmet","av":6,"tierRank":5,"durability":94,"repairLoss":0.24,"movePenalty":0,"hearing":-8,"visor":true,"img":"assets/helmets/HELM_ASHEN_R.jpg"}}};
   
   
  const RUNTIME_CATALOG = {"weapons":{"MPL-1":{"family":"pistol","caliber":"9x19","rpm":380,"v_recoil":64,"h_recoil":66,"ergo":91,"stability":64,"hipfire":79,"range_m":50,"cells":1,"mag_cap":16,"price":2800,"tier":1,"dmgMult":0.94,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"G26-X":{"family":"pistol","caliber":"9x19","rpm":1100,"v_recoil":52,"h_recoil":50,"ergo":88,"stability":54,"hipfire":78,"range_m":45,"cells":1,"mag_cap":17,"price":3200,"tier":1,"dmgMult":0.94,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"G18C Gen6":{"family":"pistol","caliber":"9x19","rpm":1200,"v_recoil":44,"h_recoil":46,"ergo":89,"stability":48,"hipfire":80,"range_m":40,"cells":1,"mag_cap":17,"price":3800,"tier":1,"dmgMult":0.94,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":900,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"P365-Flux49":{"family":"pistol","caliber":"9x19","rpm":950,"v_recoil":62,"h_recoil":60,"ergo":85,"stability":62,"hipfire":80,"range_m":70,"cells":2,"mag_cap":21,"price":4600,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"M49-Magnum":{"family":"pistol","caliber":"44mag","rpm":180,"v_recoil":28,"h_recoil":42,"ergo":70,"stability":58,"hipfire":65,"range_m":65,"cells":2,"mag_cap":6,"price":4800,"tier":1,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"VPO-135M":{"family":"pdw","caliber":"9x19","rpm":1000,"v_recoil":56,"h_recoil":52,"ergo":76,"stability":55,"hipfire":82,"range_m":75,"cells":3,"mag_cap":35,"price":5400,"tier":1,"dmgMult":0.94,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"PP-19-01M":{"family":"pdw","caliber":"9x19","rpm":750,"v_recoil":68,"h_recoil":66,"ergo":82,"stability":64,"hipfire":78,"range_m":95,"cells":3,"mag_cap":30,"price":6800,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"OP-SKS":{"family":"dmr","caliber":"7.62x39","rpm":300,"v_recoil":54,"h_recoil":58,"ergo":64,"stability":66,"hipfire":52,"range_m":340,"cells":4,"mag_cap":10,"price":6200,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"AK-29M":{"family":"ak","caliber":"7.62x39","rpm":650,"v_recoil":52,"h_recoil":50,"ergo":60,"stability":64,"hipfire":58,"range_m":360,"cells":5,"mag_cap":30,"price":8600,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"AK-74M3":{"family":"ak","caliber":"5.45x39","rpm":650,"v_recoil":62,"h_recoil":60,"ergo":64,"stability":66,"hipfire":60,"range_m":380,"cells":5,"mag_cap":30,"price":8200,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1500,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"M700 PCR":{"family":"sniper","caliber":"7.62x51","rpm":42,"v_recoil":46,"h_recoil":62,"ergo":56,"stability":80,"hipfire":32,"range_m":820,"cells":6,"mag_cap":5,"price":10800,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":1050,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"MP-155 Ultima":{"family":"shotgun","caliber":"12g","rpm":210,"v_recoil":44,"h_recoil":56,"ergo":72,"stability":60,"hipfire":83,"range_m":42,"cells":5,"mag_cap":6,"price":7400,"tier":1,"dmgMult":0.94,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":1050,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"M4-Super90":{"family":"shotgun","caliber":"12g","rpm":260,"v_recoil":42,"h_recoil":55,"ergo":68,"stability":62,"hipfire":82,"range_m":45,"cells":5,"mag_cap":7,"price":10200,"tier":1,"dmgMult":0.94,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"KS-23M4":{"family":"shotgun","caliber":"23x75","rpm":75,"v_recoil":24,"h_recoil":40,"ergo":52,"stability":56,"hipfire":75,"range_m":35,"cells":4,"mag_cap":4,"price":11000,"tier":1,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1500,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"FN-57 Mk5":{"family":"pistol","caliber":"5.7x28","rpm":360,"v_recoil":74,"h_recoil":76,"ergo":90,"stability":68,"hipfire":76,"range_m":80,"cells":1,"mag_cap":20,"price":5400,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"HK45CT":{"family":"pistol","caliber":"45acp","rpm":340,"v_recoil":58,"h_recoil":64,"ergo":86,"stability":66,"hipfire":76,"range_m":55,"cells":1,"mag_cap":10,"price":5800,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1100,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"MP7A5":{"family":"pdw","caliber":"4.6x30","rpm":950,"v_recoil":74,"h_recoil":72,"ergo":84,"stability":68,"hipfire":82,"range_m":135,"cells":2,"mag_cap":30,"price":11200,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"QCQ-241":{"family":"pdw","caliber":"9x19","rpm":820,"v_recoil":76,"h_recoil":75,"ergo":83,"stability":68,"hipfire":81,"range_m":105,"cells":3,"mag_cap":30,"price":11600,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":820,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"MPX-SD":{"family":"pdw","caliber":"9x19","rpm":850,"v_recoil":80,"h_recoil":78,"ergo":79,"stability":72,"hipfire":79,"range_m":115,"cells":3,"mag_cap":30,"price":12800,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"MP5SD6":{"family":"pdw","caliber":"9x19","rpm":800,"v_recoil":82,"h_recoil":80,"ergo":78,"stability":74,"hipfire":80,"range_m":110,"cells":3,"mag_cap":30,"price":12400,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":680,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"FN P90 TR":{"family":"pdw","caliber":"5.7x28","rpm":900,"v_recoil":78,"h_recoil":74,"ergo":82,"stability":66,"hipfire":85,"range_m":145,"cells":3,"mag_cap":50,"price":13600,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":680,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"AK-12M2":{"family":"ak","caliber":"5.45x39","rpm":700,"v_recoil":69,"h_recoil":68,"ergo":70,"stability":70,"hipfire":64,"range_m":400,"cells":5,"mag_cap":30,"price":13400,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"M4A4-49":{"family":"ar_sig","caliber":"5.56x45","rpm":850,"v_recoil":70,"h_recoil":69,"ergo":74,"stability":68,"hipfire":66,"range_m":380,"cells":4,"mag_cap":30,"price":13800,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":760,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"MK18-49":{"family":"ar_sig","caliber":"5.56x45","rpm":880,"v_recoil":64,"h_recoil":66,"ergo":82,"stability":63,"hipfire":76,"range_m":290,"cells":3,"mag_cap":30,"price":14600,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":720,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"K16A3":{"family":"ar_sig","caliber":"5.56x45","rpm":880,"v_recoil":71,"h_recoil":72,"ergo":75,"stability":66,"hipfire":66,"range_m":350,"cells":4,"mag_cap":30,"price":14400,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":780,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"AUG A4":{"family":"ar_sig","caliber":"5.56x45","rpm":720,"v_recoil":70,"h_recoil":71,"ergo":73,"stability":72,"hipfire":74,"range_m":430,"cells":4,"mag_cap":30,"price":14800,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"QBZ-241":{"family":"qbz","caliber":"5.8x42","rpm":780,"v_recoil":66,"h_recoil":68,"ergo":72,"stability":69,"hipfire":62,"range_m":420,"cells":4,"mag_cap":30,"price":15200,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"QBZ-242C":{"family":"qbz","caliber":"5.8x42","rpm":820,"v_recoil":61,"h_recoil":63,"ergo":80,"stability":63,"hipfire":72,"range_m":310,"cells":3,"mag_cap":30,"price":14800,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":850,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"SA58 OSW":{"family":"battle_rifle","caliber":"7.62x51","rpm":700,"v_recoil":42,"h_recoil":48,"ergo":62,"stability":60,"hipfire":60,"range_m":420,"cells":4,"mag_cap":20,"price":17200,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1250,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"Saiga-12K-030":{"family":"shotgun","caliber":"12g","rpm":300,"v_recoil":48,"h_recoil":54,"ergo":66,"stability":60,"hipfire":81,"range_m":48,"cells":5,"mag_cap":8,"price":13200,"tier":2,"dmgMult":1,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1200,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"RPK-49":{"family":"ak","caliber":"7.62x39","rpm":650,"v_recoil":56,"h_recoil":54,"ergo":45,"stability":72,"hipfire":46,"range_m":520,"cells":6,"mag_cap":75,"price":16500,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1600,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"VSSM Vintorez":{"family":"dmr","caliber":"9x39","rpm":750,"v_recoil":72,"h_recoil":74,"ergo":68,"stability":76,"hipfire":60,"range_m":240,"cells":5,"mag_cap":10,"price":19800,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":400,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"QBU-241":{"family":"qbz","caliber":"5.8x42","rpm":380,"v_recoil":70,"h_recoil":73,"ergo":60,"stability":80,"hipfire":48,"range_m":680,"cells":5,"mag_cap":20,"price":21800,"tier":2,"dmgMult":1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":860,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"Vector-49":{"family":"pdw","caliber":"9x19","rpm":1250,"v_recoil":78,"h_recoil":66,"ergo":81,"stability":64,"hipfire":84,"range_m":95,"cells":3,"mag_cap":30,"price":24000,"tier":3,"dmgMult":1.08,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":540,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"HK-437":{"family":"ar_sig","caliber":"5.56x45","rpm":850,"v_recoil":72,"h_recoil":73,"ergo":73,"stability":72,"hipfire":66,"range_m":390,"cells":4,"mag_cap":30,"price":26500,"tier":3,"dmgMult":1.1,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"MCX Spear-LT":{"family":"ar_sig","caliber":"5.56x45","rpm":820,"v_recoil":74,"h_recoil":72,"ergo":78,"stability":70,"hipfire":74,"range_m":350,"cells":4,"mag_cap":30,"price":27800,"tier":3,"dmgMult":1.1,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"Mk47 Resolute":{"family":"ar_sig","caliber":"7.62x39","rpm":680,"v_recoil":62,"h_recoil":64,"ergo":68,"stability":68,"hipfire":62,"range_m":410,"cells":5,"mag_cap":30,"price":28600,"tier":3,"dmgMult":1.1,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":700,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"SIG-49 Spear-C":{"family":"ar_sig","caliber":"6.5x48","rpm":800,"v_recoil":62,"h_recoil":64,"ergo":66,"stability":70,"hipfire":60,"range_m":480,"cells":4,"mag_cap":30,"price":31500,"tier":3,"dmgMult":1.12,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"ASM Val":{"family":"ak","caliber":"9x39","rpm":900,"v_recoil":76,"h_recoil":74,"ergo":74,"stability":68,"hipfire":74,"range_m":200,"cells":4,"mag_cap":20,"price":29800,"tier":3,"dmgMult":1.1,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":380,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"SCAR-H Mk22":{"family":"battle_rifle","caliber":"7.62x51","rpm":620,"v_recoil":54,"h_recoil":60,"ergo":60,"stability":72,"hipfire":54,"range_m":560,"cells":5,"mag_cap":20,"price":32500,"tier":3,"dmgMult":1.12,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":920,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"ASH-12.7M":{"family":"ak","caliber":"12.7x55","rpm":500,"v_recoil":38,"h_recoil":46,"ergo":54,"stability":60,"hipfire":62,"range_m":190,"cells":4,"mag_cap":20,"price":52000,"tier":4,"dmgMult":1.22,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":380,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"Mk14 Mod 1 EBR":{"family":"battle_rifle","caliber":"7.62x51","rpm":680,"v_recoil":52,"h_recoil":58,"ergo":52,"stability":78,"hipfire":48,"range_m":660,"cells":6,"mag_cap":20,"price":46000,"tier":4,"dmgMult":1.18,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":420,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"SR-25M4":{"family":"ar_sig","caliber":"7.62x51","rpm":320,"v_recoil":64,"h_recoil":70,"ergo":56,"stability":80,"hipfire":44,"range_m":740,"cells":5,"mag_cap":20,"price":48500,"tier":4,"dmgMult":1.18,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"直吹精射","durLife":680,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"SVCh-49":{"family":"ak","caliber":"7.62x54R","rpm":300,"v_recoil":58,"h_recoil":62,"ergo":60,"stability":78,"hipfire":46,"range_m":780,"cells":5,"mag_cap":15,"price":44500,"tier":4,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"活塞抗碳","durLife":550,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"Mk46 Mod 2":{"family":"lmg","caliber":"5.56x45","rpm":850,"v_recoil":66,"h_recoil":62,"ergo":46,"stability":74,"hipfire":54,"range_m":560,"cells":6,"mag_cap":100,"price":35500,"tier":3,"dmgMult":1.1,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":950,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"XM250-L":{"family":"lmg","caliber":"6.5x48","rpm":750,"v_recoil":60,"h_recoil":58,"ergo":40,"stability":74,"hipfire":48,"range_m":620,"cells":6,"mag_cap":100,"price":58000,"tier":4,"dmgMult":1.2,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"ORSIS-T5000M":{"family":"sniper","caliber":"338lapua","rpm":48,"v_recoil":48,"h_recoil":68,"ergo":48,"stability":86,"hipfire":28,"range_m":1100,"cells":6,"mag_cap":5,"price":64000,"tier":4,"dmgMult":1.22,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":380,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"AXMC-49":{"family":"sniper","caliber":"338lapua","rpm":45,"v_recoil":46,"h_recoil":66,"ergo":44,"stability":88,"hipfire":25,"range_m":1180,"cells":6,"mag_cap":5,"price":70000,"tier":4,"dmgMult":1.23,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":360,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"KSVK-49":{"family":"sniper","caliber":"12.7x108","rpm":32,"v_recoil":24,"h_recoil":46,"ergo":26,"stability":84,"hipfire":15,"range_m":1400,"cells":7,"mag_cap":5,"price":82000,"tier":4,"dmgMult":1.25,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":340,"jamFloor":30,"suppWearMult":1.15,"envImmune":false}},"signature_weapons":{"W01":{"code":"W01","name":"「寒针」定制 FN-57 Mk5（陶瓷消音微声版）","holderId":"CH01","img":"assets/weapons/W01_CH01.jpg","price":45000,"platformId":"FN-57 Mk5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W02":{"code":"W02","name":"「白羽截断者」定制 M4-Super90 破门霰弹（纯白陶瓷镀层）","holderId":"CH03","img":"assets/weapons/W02_CH03.jpg","price":56000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W03":{"code":"W03","name":"「霜牙」重改 SIG-49 Spear-C（6.5mm 高压战术卡宾）","holderId":"CH05","img":"assets/weapons/W03_CH05.jpg","price":69000,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W04":{"code":"W04","name":"「镀金天平」双管袖珍左轮（手工雕花收藏防身枪）","holderId":"CH06","img":"assets/weapons/W04_CH06.jpg","price":44500,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W05":{"code":"W05","name":"「大西洋幽灵」定制 HK-437（.300 BLK 静音特勤型）","holderId":"CH07","img":"assets/weapons/W05_CH07.jpg","price":64500,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W06":{"code":"W06","name":"「沙漠玫瑰」镀金微声 P365-Flux49（珍珠母贝握把）","holderId":"CH08","img":"assets/weapons/W06_CH08.jpg","price":52500,"platformId":"P365-Flux49","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W07":{"code":"W07","name":"「黑天鹅」超薄陶瓷袖珍手枪（大腿蕾丝枪套暗藏）","holderId":"CH09","img":"assets/weapons/W07_CH09.jpg","price":44500,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W08":{"code":"W08","name":"「盐渍老炮」锯短双管战术霰弹（防锈船用涂层）","holderId":"CH11","img":"assets/weapons/W08_CH11.jpg","price":55000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W09":{"code":"W09","name":"「冷锻一号」莱茵-斯太尔原型精密步枪（未量产验证机）","holderId":"CH13","img":"assets/weapons/W09_CH13.jpg","price":65000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W10":{"code":"W10","name":"「折翼·光刃」定制 Vector-49（高频连射喷气突击版）","holderId":"CH14","img":"assets/weapons/W10_CH14.jpg","price":62000,"platformId":"Vector-49","tier":3,"dmgMult":1.12,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":540,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W11":{"code":"W11","name":"「惊蛰」定制 QBZ-242C 短管突击卡宾（有托折叠高机动作战版）","holderId":"CH15","img":"assets/weapons/W11_CH15.jpg","price":62500,"platformId":"QBZ-242C","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":850,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W12":{"code":"W12","name":"「风洞火舌」微涡轮热熔信号手枪（改制近距爆燃副武器）","holderId":"CH17","img":"assets/weapons/W12_CH17.jpg","price":46500,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W13":{"code":"W13","name":"「暖泉毒刺」微型折叠袖珍手枪（藏于高跟鞋跟暗格/浴袍腰带）","holderId":"CH21","img":"assets/weapons/W13_CH21.jpg","price":43500,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W14":{"code":"W14","name":"「止血钳」旧白十字制式 MPX-SD（磨去编号微声版）","holderId":"CH23","img":"assets/weapons/W14_CH23.jpg","price":52500,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W15":{"code":"W15","name":"「黑铁重锤」手工魔改 AK-29M（镗改非标 7.62×39M 重管版）","holderId":"CH24","img":"assets/weapons/W15_CH24.jpg","price":64000,"platformId":"AK-29M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W16":{"code":"W16","name":"「玫瑰双管」百年古董雕花双管猎枪（吧台下暗扣固定）","holderId":"CH25","img":"assets/weapons/W16_CH25.jpg","price":56500,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W17":{"code":"W17","name":"「铜秤」定制 SR-25M4 精准执法步枪（带激光身份核验瞄具）","holderId":"CH26","img":"assets/weapons/W17_CH26.jpg","price":70500,"platformId":"SR-25M4","tier":4,"dmgMult":1.22,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"直吹精射","durLife":680,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W18":{"code":"W18","name":"「破窗器」折叠托 12G 泵动防暴霰弹（挂在救护车驾驶座侧）","holderId":"CH27","img":"assets/weapons/W18_CH27.jpg","price":56000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W19":{"code":"W19","name":"「漂白」微声 P365 紧凑手枪（防酸碱特氟龙涂层）","holderId":"CH28","img":"assets/weapons/W19_CH28.jpg","price":46000,"platformId":"P365-Flux49","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W20":{"code":"W20","name":"「暗镜」微声伸缩枪托 MP7A5（便携侦察包收纳版）","holderId":"CH29","img":"assets/weapons/W20_CH29.jpg","price":51500,"platformId":"MP7A5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W21":{"code":"W21","name":"「铁笼獠牙」镀铬加长管 .44 沙漠左轮（电车帮拳王信物）","holderId":"CH30","img":"assets/weapons/W21_CH30.jpg","price":48500,"platformId":"M49-Magnum","tier":1,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W22":{"code":"W22","name":"「折骨」电击刺刀改制微冲（高利贷收债专用）","holderId":"CH31","img":"assets/weapons/W22_CH31.jpg","price":51000,"platformId":"PP-19-01M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W23":{"code":"W23","name":"「老家伙」保养极佳的前联邦制式 Makarov-49 消音手枪","holderId":"CH32","img":"assets/weapons/W23_CH32.jpg","price":46000,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W24":{"code":"W24","name":"「街坊盾」老式重管 RPK-49 轻机枪（哨卡沙袋架设）","holderId":"CH33","img":"assets/weapons/W24_CH33.jpg","price":74000,"platformId":"RPK-49","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1600,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W25":{"code":"W25","name":"「海妖之吻」黑金双色定制 G26-X 全自动手枪（配 33 发快拔弹匣）","holderId":"CH34","img":"assets/weapons/W25_CH34.jpg","price":43500,"platformId":"G26-X","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W26":{"code":"W26","name":"「浓雾火铳」防海水锈蚀改装 12G 半自动船用霰弹","holderId":"CH35","img":"assets/weapons/W26_CH35.jpg","price":56000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W27":{"code":"W27","name":"「账本」袖珍 .32 微声左轮（藏于羊毛大衣内衬）","holderId":"CH36","img":"assets/weapons/W27_CH36.jpg","price":46000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W28":{"code":"W28","name":"「天平坠」定制 K16A3 紧凑卡宾（配智能麻醉/实弹双匣）","holderId":"CH37","img":"assets/weapons/W28_CH37.jpg","price":61000,"platformId":"K16A3","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":780,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W29":{"code":"W29","name":"「电磁焊枪」改装高频电磁脉冲短步枪（EMP 辅助型）","holderId":"CH38","img":"assets/weapons/W29_CH38.jpg","price":65000,"platformId":"MK18-49","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":720,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W30":{"code":"W30","name":"「鬼秤」古董镶玉大口径 .50 改装手炮（黑市镇场孤品）","holderId":"CH39","img":"assets/weapons/W30_CH39.jpg","price":52500,"platformId":"M49-Magnum","tier":1,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W31":{"code":"W31","name":"「铁闸」重装 XM250-L 班用轻机枪（铁砧安保重火标配）","holderId":"CH40","img":"assets/weapons/W31_CH40.jpg","price":75500,"platformId":"XM250-L","tier":4,"dmgMult":1.24,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W32":{"code":"W32","name":"「黑桃K」银白雕花折叠袖珍手枪（藏于赌桌底磁吸槽与大腿吊带枪套）","holderId":"CH41","img":"assets/weapons/W32_CH41.jpg","price":44500,"platformId":"MPL-1","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W33":{"code":"W33","name":"「开箱刀」锯短版 AK-74U 折叠微冲（盲盒仓防劫专用）","holderId":"CH42","img":"assets/weapons/W33_CH42.jpg","price":50500,"platformId":"AK-74M3","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1500,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W34":{"code":"W34","name":"「毒蜂」定制黄金喷漆 MP7A5（配神经麻痹毒针下挂器）","holderId":"CH43","img":"assets/weapons/W34_CH43.jpg","price":54500,"platformId":"MP7A5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W35":{"code":"W35","name":"「沙砾之眼」轻量定制 SCAR-H Mk22（沙漠迷彩/1-6x 速瞄）","holderId":"CH44","img":"assets/weapons/W35_CH44.jpg","price":71500,"platformId":"SCAR-H Mk22","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":920,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W36":{"code":"W36","name":"「白噪音」魔改频谱一体 MPX-SD（枪身焊有无线抓包天线）","holderId":"CH45","img":"assets/weapons/W36_CH45.jpg","price":50000,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W37":{"code":"W37","name":"「枕木」军工防护版 QBZ-241 标准步枪（配工程热熔破拆枪榴弹）","holderId":"CH46","img":"assets/weapons/W37_CH46.jpg","price":65000,"platformId":"QBZ-241","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W38":{"code":"W38","name":"「道岔」重改 SVCh-49 精确射手步枪（装甲列车射击孔专用短管）","holderId":"CH47","img":"assets/weapons/W38_CH47.jpg","price":72500,"platformId":"SVCh-49","tier":4,"dmgMult":1.2,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"活塞抗碳","durLife":550,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W39":{"code":"W39","name":"「防毒面具」改装 40mm 化武烟幕/酸蚀榴弹发射器（配微声手枪）","holderId":"CH48","img":"assets/weapons/W39_CH48.jpg","price":51000,"platformId":"FN-57 Mk5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W40":{"code":"W40","name":"「剥皮锯」锯短双管霰弹+链锯刺刀（血腥改装凶器）","holderId":"CH49","img":"assets/weapons/W40_CH49.jpg","price":55000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W41":{"code":"W41","name":"「铁栏」制式重改 HK-437 检查站突击步枪（配强光爆闪灯）","holderId":"CH50","img":"assets/weapons/W41_CH50.jpg","price":66000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W42":{"code":"W42","name":"「雪鸮」伪装布缠绕 ORSIS-T5000M（.338 高寒精密狙击步枪）","holderId":"CH51","img":"assets/weapons/W42_CH51.jpg","price":85000,"platformId":"ORSIS-T5000M","tier":4,"dmgMult":1.26,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":380,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"W43":{"code":"W43","name":"「夜隼」全黑静音 SIG-49 夜间渗透卡宾（四目夜视红外协同版）","holderId":"CH52","img":"assets/weapons/W43_CH52.jpg","price":67500,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W44":{"code":"W44","name":"「铁镐王」重改大口径 12.7mm 反器材步枪（矿山炸药筒改装消焰器）","holderId":"CH53","img":"assets/weapons/W44_CH53.jpg","price":91500,"platformId":"KSVK-49","tier":4,"dmgMult":1.29,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":340,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"W45":{"code":"W45","name":"「高压电」工程特供 QBZ-241（配绝缘握把与防爆手电）","holderId":"CH54","img":"assets/weapons/W45_CH54.jpg","price":61500,"platformId":"QBZ-241","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W46":{"code":"W46","name":"「霜刃」冷锻定制 AK-29M（北方重工出口局检验官私枪）","holderId":"CH55","img":"assets/weapons/W46_CH55.jpg","price":62000,"platformId":"AK-29M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W47":{"code":"W47","name":"「牧羊人」战壕定制重枪管 AK-29M + GP-49 下挂 40mm 榴弹","holderId":"CH57","img":"assets/weapons/W47_CH57.jpg","price":62500,"platformId":"AK-29M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W48":{"code":"W48","name":"「红十字微光」旧款折叠微声手枪（藏在手术台抽屉）","holderId":"CH58","img":"assets/weapons/W48_CH58.jpg","price":44500,"platformId":"FN-57 Mk5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W49":{"code":"W49","name":"「碎桥」自制触发式遥控定向雷组 + 老式微声微冲","holderId":"CH59","img":"assets/weapons/W49_CH59.jpg","price":52000,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W50":{"code":"W50","name":"「沙狼弯刀」镀铜雕花 SCAR-H 重型沙漠战斗步枪（配长弹匣）","holderId":"CH61","img":"assets/weapons/W50_CH61.jpg","price":72500,"platformId":"SCAR-H Mk22","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":920,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W51":{"code":"W51","name":"「油阀」防爆无火花特制 HK-437 工业安保步枪","holderId":"CH62","img":"assets/weapons/W51_CH62.jpg","price":65500,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W52":{"code":"W52","name":"「荒漠玫瑰」高精短管 SVCh-49（藏在补给站柜台暗夹层）","holderId":"CH63","img":"assets/weapons/W52_CH63.jpg","price":70000,"platformId":"SVCh-49","tier":4,"dmgMult":1.2,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"活塞抗碳","durLife":550,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W53":{"code":"W53","name":"「黑曜葡萄」意大利手工雕花定制 P365-Flux49（黑曜石镶嵌握把）","holderId":"CH64","img":"assets/weapons/W53_CH64.jpg","price":52000,"platformId":"P365-Flux49","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W54":{"code":"W54","name":"「玫瑰剪」前联邦财长警卫队遗留 AXMC-49 精装狙击步枪","holderId":"CH65","img":"assets/weapons/W54_CH65.jpg","price":85000,"platformId":"AXMC-49","tier":4,"dmgMult":1.27,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":360,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"W55":{"code":"W55","name":"「暗礁」全天候防水消音 MP7A5（海蚀洞两栖防卫定制版）","holderId":"CH66","img":"assets/weapons/W55_CH66.jpg","price":53000,"platformId":"MP7A5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W56":{"code":"W56","name":"「圣母颂·白荆棘」鎏金象牙白定制 SIG-49 Spear-C（枪托嵌圣骨银匣）","holderId":"CH67","img":"assets/weapons/W56_CH67.jpg","price":69500,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W57":{"code":"W57","name":"「苦修钟声」刻经重管 RPK-49 班用机枪（配 75 发黄铜祝圣弹鼓）","holderId":"CH68","img":"assets/weapons/W57_CH68.jpg","price":74500,"platformId":"RPK-49","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1600,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W58":{"code":"W58","name":"「赤翎·断羽」定制 QBZ-241 有托模块化高压步枪（暗红哑光涂装）","holderId":"OP01","img":"assets/weapons/W58_OP01.jpg","price":62000,"platformId":"QBZ-241","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W59":{"code":"W59","name":"「黑百合·零息」特调 HK-437 亚音速微声暗杀卡宾","holderId":"OP02","img":"assets/weapons/W59_OP02.jpg","price":67000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W60":{"code":"W60","name":"「碎砧」液压稳枪定制 XM250-L 链式轻机枪","holderId":"OP03","img":"assets/weapons/W60_OP03.jpg","price":74000,"platformId":"XM250-L","tier":4,"dmgMult":1.24,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W61":{"code":"W61","name":"「红心Q」红宝石准星定制 FN-57 Mk5（隐蔽微声穿甲版）","holderId":"OP04","img":"assets/weapons/W61_OP04.jpg","price":47000,"platformId":"FN-57 Mk5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W62":{"code":"W62","name":"「青鸾」星海试作级 SIG-49 Spear-C（低噪精密突击版）","holderId":"OP05","img":"assets/weapons/W62_OP05.jpg","price":70500,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W63":{"code":"W63","name":"「沧溟」手工精调 SR-25M4（灰河反器材穿甲定制）","holderId":"OP06","img":"assets/weapons/W63_OP06.jpg","price":93000,"platformId":"SR-25M4","tier":4,"dmgMult":1.22,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"直吹精射","durLife":680,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W64":{"code":"W64","name":"「绯影」偷自天穹防务的原型 Vector-49（电磁加速短冲）","holderId":"OP07","img":"assets/weapons/W64_OP07.jpg","price":53500,"platformId":"Vector-49","tier":3,"dmgMult":1.12,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":540,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W65":{"code":"W65","name":"「响尾蛇」沙暴重改 SCAR-H Mk22（下挂三联微型榴弹筒）","holderId":"OP08","img":"assets/weapons/W65_OP08.jpg","price":74000,"platformId":"SCAR-H Mk22","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":920,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W66":{"code":"W66","name":"「海燕」两栖水下/陆地双模突击步枪（特制箭形穿甲弹）","holderId":"OP09","img":"assets/weapons/W66_OP09.jpg","price":62000,"platformId":"AK-12M2","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W67":{"code":"W67","name":"「雪白·赎罪」去标定制 MPX-SD（白十字医护精锐版）","holderId":"OP10","img":"assets/weapons/W67_OP10.jpg","price":51500,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W68":{"code":"W68","name":"「雷管」自改重管 M4-Super90（12G 破门爆裂独头弹专用）","holderId":"OP11","img":"assets/weapons/W68_OP11.jpg","price":55000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W69":{"code":"W69","name":"「跳频」轻量化赛博涂装 P365-Flux49（外挂战术解码屏）","holderId":"OP12","img":"assets/weapons/W69_OP12.jpg","price":50500,"platformId":"P365-Flux49","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W70":{"code":"W70","name":"「霜鸦」复合碳纤折叠战术弩 + 定制微声 K16A3 短步枪","holderId":"OP13","img":"assets/weapons/W70_OP13.jpg","price":63500,"platformId":"K16A3","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":780,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W71":{"code":"W71","name":"「黑豹」双持定制比赛级 G26-X（高光红黑碳纤套筒）","holderId":"OP14","img":"assets/weapons/W71_OP14.jpg","price":49500,"platformId":"G26-X","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W72":{"code":"W72","name":"「定风波」军规精改 AXMC-49（.338 Lapua-M 长程反狙击步枪）","holderId":"OP15","img":"assets/weapons/W72_OP15.jpg","price":84000,"platformId":"AXMC-49","tier":4,"dmgMult":1.27,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":360,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"W73":{"code":"W73","name":"「涡轮」单手驾驶专用锯短折叠 MP7A5（配方向盘磁吸快挂架）","holderId":"OP16","img":"assets/weapons/W73_OP16.jpg","price":50500,"platformId":"MP7A5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W74":{"code":"W74","name":"「白芍·续命」纯白陶瓷镀层定制 HK-437（下挂注射榴弹器）","holderId":"OP17","img":"assets/weapons/W74_OP17.jpg","price":65000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W75":{"code":"W75","name":"「听风」定制消音 SVCh-49（极轻量化山地精确射手步枪）","holderId":"OP18","img":"assets/weapons/W75_OP18.jpg","price":73000,"platformId":"SVCh-49","tier":4,"dmgMult":1.2,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"活塞抗碳","durLife":550,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W76":{"code":"W76","name":"「火花塞」改装高频电弧霰弹枪（M4-Super90 工程爆破改型）","holderId":"OP19","img":"assets/weapons/W76_OP19.jpg","price":55000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W77":{"code":"W77","name":"「沙暴」短管突击型 AK-29M（沙漠雕花快拆消焰版）","holderId":"OP20","img":"assets/weapons/W77_OP20.jpg","price":63000,"platformId":"AK-29M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W78":{"code":"W78","name":"「赤霄」莱茵与瓦尔哈拉联合定制 SIG-49 原型突击步枪","holderId":"OP21","img":"assets/weapons/W78_OP21.jpg","price":70500,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W79":{"code":"W79","name":"「灰烬制造者」手工重改 ORSIS-T5000M（12.7/.338 双枪管快换版）","holderId":"OP22","img":"assets/weapons/W79_OP22.jpg","price":93000,"platformId":"ORSIS-T5000M","tier":4,"dmgMult":1.26,"penBonus":3,"armorShredBonus":0.25,"reliabilityTrait":"高压玻璃炮","durLife":380,"jamFloor":30,"suppWearMult":1.15,"envImmune":false},"W80":{"code":"W80","name":"「折鹤」纯白极简握把供弹紧凑微冲（MP7A5 陶瓷静音定制）","holderId":"OP23","img":"assets/weapons/W80_OP23.jpg","price":50000,"platformId":"MP7A5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":780,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W81":{"code":"W81","name":"「红鲤」镀金短管 Vector-49 + 高频碳纤震荡双短刃","holderId":"OP24","img":"assets/weapons/W81_OP24.jpg","price":52000,"platformId":"Vector-49","tier":3,"dmgMult":1.12,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"极速娇贵","durLife":540,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W82":{"code":"W82","name":"「熊掌」全身防弹盾 + 定制大口径自动霰弹（单手稳持版）","holderId":"OP25","img":"assets/weapons/W82_OP25.jpg","price":56000,"platformId":"Saiga-12K-030","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1200,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W83":{"code":"W83","name":"「夜莺之歌」英伦手工胡桃木/钛金混搭定制 P365-Flux49","holderId":"OP26","img":"assets/weapons/W83_OP26.jpg","price":53000,"platformId":"P365-Flux49","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":950,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W84":{"code":"W84","name":"「雷公」定制短管 QBZ-241（配飞控导轨联动瞄具）","holderId":"OP27","img":"assets/weapons/W84_OP27.jpg","price":61000,"platformId":"QBZ-241","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":880,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W85":{"code":"W85","name":"「曼陀罗」特制气动毒针/实弹双管微声卡宾（MPX-SD 改型）","holderId":"OP28","img":"assets/weapons/W85_OP28.jpg","price":65000,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W86":{"code":"W86","name":"「沧澜」全钛防水涂装定制 SR-25M4（海上快艇稳射版）","holderId":"OP29","img":"assets/weapons/W86_OP29.jpg","price":74500,"platformId":"SR-25M4","tier":4,"dmgMult":1.22,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"直吹精射","durLife":680,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W87":{"code":"W87","name":"「断弦」前联邦内卫精锐遗留 AK-29M（加厚机匣+下挂破门短喷）","holderId":"OP30","img":"assets/weapons/W87_OP30.jpg","price":62500,"platformId":"AK-29M","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1450,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W88":{"code":"W88","name":"「游标」全模块化手工魔改 K16A3（5秒快换三口径枪管）","holderId":"OP31","img":"assets/weapons/W88_OP31.jpg","price":62500,"platformId":"K16A3","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":780,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W89":{"code":"W89","name":"「霓虹双星」紫金阳极氧化双持定制 G26-X（微声快拔版）","holderId":"OP32","img":"assets/weapons/W89_OP32.jpg","price":50000,"platformId":"G26-X","tier":1,"dmgMult":0.98,"penBonus":-1,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1350,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W90":{"code":"W90","name":"「秃鹫」轻量化沙漠迷彩 HK-437（1-6x 测距速瞄版）","holderId":"OP33","img":"assets/weapons/W90_OP33.jpg","price":65000,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W91":{"code":"W91","name":"「银针」定制微声 FN-57 Mk5（白银镀层防身版）","holderId":"OP34","img":"assets/weapons/W91_OP34.jpg","price":46000,"platformId":"FN-57 Mk5","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":750,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W92":{"code":"W92","name":"「铁锤」重改 M4-Super90 龙息弹专属战术霰弹","holderId":"OP35","img":"assets/weapons/W92_OP35.jpg","price":56500,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W93":{"code":"W93","name":"「极光」纯白高寒定制 SIG-49 Spear-C（极地冰蓝导光条版）","holderId":"OP36","img":"assets/weapons/W93_OP36.jpg","price":66500,"platformId":"SIG-49 Spear-C","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"高压玻璃炮","durLife":440,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W94":{"code":"W94","name":"「赦罪黑钟」纯黑镜面定制 MPX-SD 微声冲锋枪 + 高频电击破甲连枷","holderId":"OP37","img":"assets/weapons/W94_OP37.jpg","price":52500,"platformId":"MPX-SD","tier":2,"dmgMult":1.04,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"一体微声·勤擦","durLife":650,"jamFloor":70,"suppWearMult":1.15,"envImmune":false},"W95":{"code":"W95","name":"「晚钟·慈悲」黑丝绒消音布包裹定制 SR-25M4（红底十字准星版）","holderId":"OP38","img":"assets/weapons/W95_OP38.jpg","price":73000,"platformId":"SR-25M4","tier":4,"dmgMult":1.22,"penBonus":2,"armorShredBonus":0.25,"reliabilityTrait":"直吹精射","durLife":680,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W96":{"code":"W96","name":"「圣膏·救赎」白银十字镶嵌定制 K16A3 微声短卡宾","holderId":"OP39","img":"assets/weapons/W96_OP39.jpg","price":62500,"platformId":"K16A3","tier":2,"dmgMult":1.04,"penBonus":1,"armorShredBonus":0,"reliabilityTrait":"直吹精射","durLife":780,"jamFloor":60,"suppWearMult":1.25,"envImmune":false},"W97":{"code":"W97","name":"「断罪」黑钛重改 M4-Super90 半自动霰弹 + 高频碳钨合金直刀","holderId":"OP40","img":"assets/weapons/W97_OP40.jpg","price":57000,"platformId":"M4-Super90","tier":1,"dmgMult":0.98,"penBonus":0,"armorShredBonus":0,"reliabilityTrait":"耐造铁块","durLife":1400,"jamFloor":45,"suppWearMult":1.15,"envImmune":true},"W98":{"code":"W98","name":"「无影针」一体消音碳纤定制 HK-437（零金属反光版）","holderId":"OP41","img":"assets/weapons/W98_OP41.jpg","price":66500,"platformId":"HK-437","tier":3,"dmgMult":1.14,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":900,"jamFloor":60,"suppWearMult":1.08,"envImmune":false},"W99":{"code":"W99","name":"「银狼公爵」莱茵手工孤品定制 SCAR-H Mk22（拉丝银钛机匣版）","holderId":"OP42","img":"assets/weapons/W99_OP42.jpg","price":75000,"platformId":"SCAR-H Mk22","tier":3,"dmgMult":1.16,"penBonus":2,"armorShredBonus":0,"reliabilityTrait":"活塞抗碳","durLife":920,"jamFloor":60,"suppWearMult":1.08,"envImmune":false}},"ammo":{"9x19_reload":{"id":"9x19_reload","name":"9×19mm 黑坊复装铅弹","caliber":"9x19","tier":"绿","dmg":48,"pen":11,"armorDmg":8,"bleedChance":0.35,"legMult":1.15,"jamChance":0.05,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":150,"pricePerRound":5,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/9x19_reload.jpg"},"9x19_pst":{"id":"9x19_pst","name":"9×19mm PST 军规钢芯弹","caliber":"9x19","tier":"蓝","dmg":54,"pen":22,"armorDmg":12,"bleedChance":0.2,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":540,"pricePerRound":18,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/9x19_pst.jpg"},"9x19_rip":{"id":"9x19_rip","name":"9×19mm RIP 达姆空尖弹","caliber":"9x19","tier":"紫","dmg":78,"pen":12,"armorDmg":6,"bleedChance":0.65,"legMult":1.35,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1200,"pricePerRound":40,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/9x19_rip.jpg"},"9x19_7n31":{"id":"9x19_7n31","name":"9×19mm 7N31 超压钨芯弹","caliber":"9x19","tier":"金","dmg":46,"pen":39,"armorDmg":20,"bleedChance":0.2,"legMult":1,"jamChance":0.01,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":2850,"pricePerRound":95,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/9x19_7n31.jpg"},"5.7_ss197":{"id":"5.7_ss197","name":"5.7×28mm SS197 扩张空尖弹","caliber":"5.7x28","tier":"蓝","dmg":62,"pen":16,"armorDmg":10,"bleedChance":0.4,"legMult":1.2,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":660,"pricePerRound":22,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.7_ss197.jpg"},"5.7_ss190":{"id":"5.7_ss190","name":"5.7×28mm SS190 制式穿甲弹","caliber":"5.7x28","tier":"紫","dmg":49,"pen":33,"armorDmg":18,"bleedChance":0.2,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1440,"pricePerRound":48,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.7_ss190.jpg"},"pdw_tranq":{"id":"pdw_tranq","name":"神经阻滞微针麻醉弹","caliber":"5.7x28","tier":"紫","dmg":10,"pen":18,"armorDmg":2,"bleedChance":0.05,"legMult":1,"jamChance":0.01,"subsonic":false,"incendiary":false,"explosive":false,"sedation":55,"box30Price":1800,"pricePerRound":60,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/pdw_tranq.jpg"},"4.6_l191":{"id":"4.6_l191","name":"4.6×30mm L191-AP 商社钨芯弹","caliber":"4.6x30","tier":"金","dmg":45,"pen":44,"armorDmg":22,"bleedChance":0.22,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3000,"pricePerRound":100,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/4.6_l191.jpg"},"44mag_jhp":{"id":"44mag_jhp","name":".44 Magnum JHP 重型空尖弹","caliber":"44mag","tier":"紫","dmg":108,"pen":28,"armorDmg":26,"bleedChance":0.58,"legMult":1.25,"jamChance":0.003,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1560,"pricePerRound":52,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/44mag_jhp.jpg"},"45_fmj":{"id":"45_fmj","name":".45 ACP FMJ 亚音速被甲弹","caliber":"45acp","tier":"绿","dmg":68,"pen":16,"armorDmg":10,"bleedChance":0.22,"legMult":1,"jamChance":0.005,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":300,"pricePerRound":10,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"45_jhp":{"id":"45_jhp","name":".45 ACP JHP 重型空尖弹","caliber":"45acp","tier":"蓝","dmg":88,"pen":12,"armorDmg":7,"bleedChance":0.58,"legMult":1.25,"jamChance":0.005,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":690,"pricePerRound":23,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"45_match":{"id":"45_match","name":".45 ACP Match +P 竞赛重弹","caliber":"45acp","tier":"紫","dmg":74,"pen":25,"armorDmg":16,"bleedChance":0.32,"legMult":1,"jamChance":0.004,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1350,"pricePerRound":45,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"45_ap":{"id":"45_ap","name":".45 ACP AP 钢芯穿甲弹","caliber":"45acp","tier":"金","dmg":62,"pen":38,"armorDmg":24,"bleedChance":0.28,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":2940,"pricePerRound":98,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"5.8_civil":{"id":"5.8_civil","name":"5.8×42mm 民用翻新弹","caliber":"5.8x42","tier":"绿","dmg":55,"pen":22,"armorDmg":12,"bleedChance":0.2,"legMult":1,"jamChance":0.03,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":300,"pricePerRound":10,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.8_civil.jpg"},"5.8_dbp191":{"id":"5.8_dbp191","name":"5.8×42mm DBP-191 制式钢芯重弹","caliber":"5.8x42","tier":"紫","dmg":60,"pen":42,"armorDmg":22,"bleedChance":0.25,"legMult":1,"jamChance":0.004,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1500,"pricePerRound":50,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.8_dbp191.jpg"},"5.8_dbp45":{"id":"5.8_dbp45","name":"5.8×42mm DBP-45 特种钨合金高穿弹","caliber":"5.8x42","tier":"金","dmg":55,"pen":53,"armorDmg":28,"bleedChance":0.28,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3450,"pricePerRound":115,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.8_dbp45.jpg"},"5.8_dbu_sub":{"id":"5.8_dbu_sub","name":"5.8×42mm DBU-Sub 微声亚音速穿甲弹","caliber":"5.8x42","tier":"紫","dmg":63,"pen":36,"armorDmg":18,"bleedChance":0.25,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1680,"pricePerRound":56,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.8_dbu_sub.jpg"},"5.56_kratovo":{"id":"5.56_kratovo","name":"5.56×45mm 克拉托沃复装弹","caliber":"5.56x45","tier":"绿","dmg":51,"pen":20,"armorDmg":10,"bleedChance":0.18,"legMult":1,"jamChance":0.04,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":270,"pricePerRound":9,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.56_kratovo.jpg"},"5.56_m855a1":{"id":"5.56_m855a1","name":"5.56×45mm M855A1 军规钢尖弹","caliber":"5.56x45","tier":"紫","dmg":54,"pen":41,"armorDmg":21,"bleedChance":0.25,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1560,"pricePerRound":52,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.56_m855a1.jpg"},"300blk_ap_sub":{"id":"300blk_ap_sub","name":".300 BLK AP-Sub 静音穿甲弹","caliber":"300blk","tier":"紫","dmg":60,"pen":38,"armorDmg":20,"bleedChance":0.3,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1740,"pricePerRound":58,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/300blk_ap_sub.jpg"},"5.56_m995":{"id":"5.56_m995","name":"5.56×45mm M995 钨芯高穿弹","caliber":"5.56x45","tier":"金","dmg":47,"pen":52,"armorDmg":28,"bleedChance":0.25,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3600,"pricePerRound":120,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/5.56_m995.jpg"},"5.56_ssa_ap":{"id":"5.56_ssa_ap","name":"5.56×45mm SSA AP 钨合金穿甲弹","caliber":"5.56x45","tier":"红","dmg":44,"pen":58,"armorDmg":34,"bleedChance":0.3,"legMult":1,"jamChance":0.008,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":6600,"pricePerRound":220,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"6.5_steel":{"id":"6.5_steel","name":"6.5×48mm 普通钢芯标弹","caliber":"6.5x48","tier":"蓝","dmg":58,"pen":36,"armorDmg":20,"bleedChance":0.25,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":900,"pricePerRound":30,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/6.5_steel.jpg"},"6.5_dual_ap":{"id":"6.5_dual_ap","name":"6.5×48mm 双基高能破甲弹","caliber":"6.5x48","tier":"紫","dmg":56,"pen":46,"armorDmg":26,"bleedChance":0.28,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1950,"pricePerRound":65,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/6.5_dual_ap.jpg"},"6.5_ap_hv":{"id":"6.5_ap_hv","name":"6.5×48mm AP-HV 钨芯高穿弹","caliber":"6.5x48","tier":"金","dmg":54,"pen":56,"armorDmg":32,"bleedChance":0.3,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3900,"pricePerRound":130,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/6.5_ap_hv.jpg"},"6.5_blessed_silver":{"id":"6.5_blessed_silver","name":"6.5×48mm M1189 镀银铜被甲穿甲弹","caliber":"6.5x48","tier":"红","dmg":59,"pen":58,"armorDmg":34,"bleedChance":0.35,"legMult":1,"jamChance":0.004,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":5400,"pricePerRound":180,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/6.5_blessed_silver.jpg"},"7.62x39_junk":{"id":"7.62x39_junk","name":"7.62×39mmM 锈锚劣质复装弹","caliber":"7.62x39","tier":"绿","dmg":60,"pen":19,"armorDmg":12,"bleedChance":0.25,"legMult":1,"jamChance":0.07,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":210,"pricePerRound":7,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x39_junk.jpg"},"7.62x39_ps":{"id":"7.62x39_ps","name":"7.62×39mmM PS 制式钢芯弹","caliber":"7.62x39","tier":"蓝","dmg":62,"pen":33,"armorDmg":18,"bleedChance":0.25,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":720,"pricePerRound":24,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x39_ps.jpg"},"7.62x39_us":{"id":"7.62x39_us","name":"7.62×39mmM US 亚音速重弹","caliber":"7.62x39","tier":"紫","dmg":66,"pen":29,"armorDmg":16,"bleedChance":0.28,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1320,"pricePerRound":44,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x39_us.jpg"},"7.62x39_mai_ap":{"id":"7.62x39_mai_ap","name":"7.62×39mmM MAI-AP 钨芯高穿弹","caliber":"7.62x39","tier":"金","dmg":57,"pen":51,"armorDmg":28,"bleedChance":0.28,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3300,"pricePerRound":110,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x39_mai_ap.jpg"},"5.45_hp":{"id":"5.45_hp","name":"5.45×39mm HP 空尖扩张弹","caliber":"5.45x39","tier":"绿","dmg":74,"pen":11,"armorDmg":6,"bleedChance":0.55,"legMult":1.28,"jamChance":0.015,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":240,"pricePerRound":8,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"5.45_ps":{"id":"5.45_ps","name":"5.45×39mm PS 制式钢芯弹","caliber":"5.45x39","tier":"蓝","dmg":54,"pen":28,"armorDmg":14,"bleedChance":0.22,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":630,"pricePerRound":21,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"5.45_bp":{"id":"5.45_bp","name":"5.45×39mm BP 强化穿甲弹","caliber":"5.45x39","tier":"紫","dmg":49,"pen":39,"armorDmg":21,"bleedChance":0.24,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1470,"pricePerRound":49,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"5.45_bs":{"id":"5.45_bs","name":"5.45×39mm BS 碳化钨高穿弹","caliber":"5.45x39","tier":"金","dmg":44,"pen":51,"armorDmg":28,"bleedChance":0.26,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3360,"pricePerRound":112,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"5.45_7n39":{"id":"5.45_7n39","name":"5.45×39mm 7N39 针尖钨芯弹","caliber":"5.45x39","tier":"红","dmg":42,"pen":60,"armorDmg":36,"bleedChance":0.3,"legMult":1,"jamChance":0.007,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":6900,"pricePerRound":230,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"9x39_sp5":{"id":"9x39_sp5","name":"9×39mm SP-5 亚音速重弹","caliber":"9x39","tier":"蓝","dmg":70,"pen":30,"armorDmg":18,"bleedChance":0.3,"legMult":1,"jamChance":0.005,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":960,"pricePerRound":32,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"9x39_sp6":{"id":"9x39_sp6","name":"9×39mm SP-6 亚音速穿甲弹","caliber":"9x39","tier":"紫","dmg":66,"pen":44,"armorDmg":26,"bleedChance":0.32,"legMult":1,"jamChance":0.005,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1920,"pricePerRound":64,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"9x39_spp":{"id":"9x39_spp","name":"9×39mm SPP 强化亚音速穿甲弹","caliber":"9x39","tier":"金","dmg":64,"pen":50,"armorDmg":32,"bleedChance":0.35,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3750,"pricePerRound":125,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"9x39_7n12":{"id":"9x39_7n12","name":"9×39mm 7N12 BP 亚音速重穿弹","caliber":"9x39","tier":"红","dmg":62,"pen":55,"armorDmg":38,"bleedChance":0.38,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":6300,"pricePerRound":210,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"7.62x51_fmj":{"id":"7.62x51_fmj","name":"7.62×51mm 狩猎全被甲弹","caliber":"7.62x51","tier":"蓝","dmg":82,"pen":31,"armorDmg":20,"bleedChance":0.35,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":960,"pricePerRound":32,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x51_fmj.jpg"},"7.62x51_m80a1":{"id":"7.62x51_m80a1","name":"7.62×51mm M80A1 军规穿甲弹","caliber":"7.62x51","tier":"紫","dmg":78,"pen":45,"armorDmg":28,"bleedChance":0.35,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1860,"pricePerRound":62,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x51_m80a1.jpg"},"7.62x51_m61":{"id":"7.62x51_m61","name":"7.62×51mm M61 高穿钨芯弹","caliber":"7.62x51","tier":"金","dmg":72,"pen":59,"armorDmg":36,"bleedChance":0.38,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":4050,"pricePerRound":135,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x51_m61.jpg"},"7.62x51_rhein_hv":{"id":"7.62x51_rhein_hv","name":"7.62×51mm 莱茵高膛压测绘弹","caliber":"7.62x51","tier":"红","dmg":85,"pen":62,"armorDmg":40,"bleedChance":0.4,"legMult":1,"jamChance":0.01,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":6000,"pricePerRound":200,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x51_rhein_hv.jpg"},"7.62x54r_snB":{"id":"7.62x54r_snB","name":"7.62×54mmR SNB 钨钢狙击穿甲弹","caliber":"7.62x54R","tier":"金","dmg":84,"pen":61,"armorDmg":38,"bleedChance":0.42,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3900,"pricePerRound":130,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/7.62x54r_snB.jpg"},"7.62x54r_7n37":{"id":"7.62x54r_7n37","name":"7.62×54mmR 7N37 碳化钨狙击穿甲弹","caliber":"7.62x54R","tier":"红","dmg":86,"pen":68,"armorDmg":44,"bleedChance":0.48,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":7500,"pricePerRound":250,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":""},"12.7x55_ps12b":{"id":"12.7x55_ps12b","name":"12.7×55mm PS12B 亚音速穿甲重弹","caliber":"12.7x55","tier":"金","dmg":112,"pen":48,"armorDmg":38,"bleedChance":0.48,"legMult":1,"jamChance":0.006,"subsonic":true,"incendiary":false,"explosive":false,"sedation":0,"box30Price":3750,"pricePerRound":125,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/12.7x55_ps12b.jpg"},"338_ap":{"id":"338_ap","name":".338 Lapua-M AP 穿甲弹","caliber":"338lapua","tier":"红","dmg":115,"pen":66,"armorDmg":48,"bleedChance":0.65,"legMult":1,"jamChance":0.004,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":7800,"pricePerRound":260,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/338_ap.jpg"},"12.7_b32":{"id":"12.7_b32","name":"12.7×108mm B-32 穿甲燃烧弹","caliber":"12.7x108","tier":"红","dmg":165,"pen":72,"armorDmg":70,"bleedChance":0.85,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":9600,"pricePerRound":320,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/12.7_b32.jpg"},"12g_buck":{"id":"12g_buck","name":"12G 8.5mm 鹿弹","caliber":"12g","tier":"绿","dmg":128,"pen":10,"armorDmg":14,"bleedChance":0.6,"legMult":1.3,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":360,"pricePerRound":12,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/12g_buck.jpg"},"12g_ap20":{"id":"12g_ap20","name":"12G AP-20 穿甲独头弹","caliber":"12g","tier":"紫","dmg":145,"pen":38,"armorDmg":34,"bleedChance":0.45,"legMult":1,"jamChance":0.006,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1620,"pricePerRound":54,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/12g_ap20.jpg"},"12g_dragon":{"id":"12g_dragon","name":"12G 龙息镁粉燃烧霰弹","caliber":"12g","tier":"金","dmg":138,"pen":16,"armorDmg":22,"bleedChance":0.55,"legMult":1.2,"jamChance":0.012,"subsonic":false,"incendiary":true,"explosive":false,"sedation":0,"box30Price":3000,"pricePerRound":100,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/12g_dragon.jpg"},"23x75_shrap10":{"id":"23x75_shrap10","name":"23×75mm Shrapnel-10 重型霰弹","caliber":"23x75","tier":"紫","dmg":185,"pen":14,"armorDmg":24,"bleedChance":0.65,"legMult":1.35,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":false,"sedation":0,"box30Price":1740,"pricePerRound":58,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/23x75_shrap10.jpg"},"40mm_he":{"id":"40mm_he","name":"40mm 高爆破片榴弹","caliber":"40mm","tier":"金","dmg":220,"pen":35,"armorDmg":55,"bleedChance":0.85,"legMult":1,"jamChance":0.005,"subsonic":false,"incendiary":false,"explosive":true,"sedation":0,"box30Price":4200,"pricePerRound":140,"w":1,"h":1,"kg":0.012,"cat":"ammo","img":"assets/ammo/40mm_he.jpg"}},"rigs":{"RIG_G1":{"name":"民用四联轻便胸挂","tier":"绿","total_cells":8,"layout":{"1x2":4},"dsl":"1x2|1x2|1x2|1x2","layout_desc":"四列并排 1×2 竖仓","weight_kg":0.6,"stealth_penalty":0,"price":850},"RIG_G2":{"name":"老城民兵帆布携行胸挂","tier":"绿","total_cells":10,"layout":{"1x2":2,"1x1":6},"dsl":"1x1/1x1|1x2|1x1/1x1|1x2|1x1/1x1","layout_desc":"五列对称：两侧与中轴各叠两个 1×1，内侧两列各 1×2","weight_kg":0.9,"stealth_penalty":0,"price":1050},"RIG_G3":{"name":"冲锋枪快拔微胸挂","tier":"绿","total_cells":12,"layout":{"1x3":4},"dsl":"1x3|1x3|1x3|1x3","layout_desc":"四列并排 1×3 长匣竖仓","weight_kg":0.8,"stealth_penalty":0,"price":1350},"RIG_G4":{"name":"荒原皮带式挂包胸挂","tier":"绿","total_cells":10,"layout":{"2x2":1,"1x2":2,"1x1":2},"dsl":"1x2/1x1|2x2|1x2/1x1","layout_desc":"三列对称：中置 2×2 大袋，两侧各上 1×2 下 1×1","weight_kg":1,"stealth_penalty":0,"price":1250},"RIG_B1":{"name":"铁砧标准步枪战术胸挂","tier":"蓝","total_cells":14,"layout":{"1x2":5,"1x1":4},"dsl":"1x2/1x1|1x2/1x1|1x2|1x2/1x1|1x2/1x1","layout_desc":"五列对称：上排五列 1×2，外侧四列下方各配 1×1","weight_kg":1.2,"stealth_penalty":0,"price":2400},"RIG_B2":{"name":"北岸长匣突击胸挂","tier":"蓝","total_cells":14,"layout":{"1x3":2,"1x2":2,"1x1":4},"dsl":"1x3|1x2/1x1|1x1/1x1|1x2/1x1|1x3","layout_desc":"五列对称：最外侧 1×3 长匣，内侧各上 1×2 下 1×1，中轴叠两个 1×1","weight_kg":1.3,"stealth_penalty":0,"price":2700},"RIG_B3":{"name":"医护外勤分格胸挂","tier":"蓝","total_cells":16,"layout":{"2x2":1,"1x2":2,"2x1":1,"1x1":6},"dsl":"1x1/1x1|1x2/1x1|2x2/2x1|1x2/1x1|1x1/1x1","layout_desc":"五列对称：中置上 2×2 下 2×1 横袋，内侧各上 1×2 下 1×1，外侧各叠两个 1×1","weight_kg":1.4,"stealth_penalty":0,"price":2950},"RIG_B4":{"name":"车轮护航多用途胸挂","tier":"蓝","total_cells":16,"layout":{"1x2":6,"1x1":4},"dsl":"1x2/1x1|1x2/1x1|1x2|1x2|1x2/1x1|1x2/1x1","layout_desc":"六列对称：上排六列 1×2，外侧四列下方各配 1×1","weight_kg":1.5,"stealth_penalty":-1,"price":2800},"RIG_P1":{"name":"埃癸斯激光切割全能胸挂","tier":"紫","total_cells":18,"layout":{"1x3":2,"1x2":4,"1x1":4},"dsl":"1x3|1x2/1x1|1x2/1x1|1x2/1x1|1x2/1x1|1x3","layout_desc":"六列对称：最外侧 1×3 长匣，中间四列各上 1×2 下 1×1","weight_kg":1.1,"stealth_penalty":0,"price":5800},"RIG_P2":{"name":"霜狼重火弹鼓携行胸挂","tier":"紫","total_cells":20,"layout":{"2x2":2,"1x2":4,"1x1":4},"dsl":"1x2/1x2|2x2/1x1+1x1|2x2/1x1+1x1|1x2/1x2","layout_desc":"四列对称：两侧各上下叠两组 1×2，中置双 2×2 弹鼓仓且下各配两个并排 1×1","weight_kg":2,"stealth_penalty":-1,"price":6600},"RIG_P3":{"name":"夜枭静音微声渗透胸挂","tier":"紫","total_cells":19,"layout":{"1x3":2,"3x1":1,"2x2":1,"1x2":2,"1x1":2},"dsl":"1x3|1x2/1x1|2x2/3x1|1x2/1x1|1x3","layout_desc":"五列对称：最外侧 1×3 长匣，内侧各上 1×2 下 1×1，中置上 2×2 下 3×1 横长仓","weight_kg":1.4,"stealth_penalty":1,"price":6400},"RIG_P4":{"name":"天穹指挥官大容量胸挂","tier":"紫","total_cells":22,"layout":{"2x2":2,"1x2":3,"2x1":2,"1x1":4},"dsl":"1x2/1x1|2x2/2x1|1x1/1x2/1x1|2x2/2x1|1x2/1x1","layout_desc":"五列对称：中轴 1×1/1×2/1×1，内侧双 2×2 下各配 2×1 横袋，外侧各上 1×2 下 1×1","weight_kg":1.9,"stealth_penalty":-1,"price":7800}},"backpacks":{"BAG_G1":{"name":"20L 老城民用通勤双肩包","tier":"绿","cells":12,"weight_kg":0.7,"quick_drop":false,"price":900,"dsl":"2x3|2x3","layout":"两列 2×3 竖仓"},"BAG_G2":{"name":"24L 拾荒折叠尼龙突击包","tier":"绿","cells":16,"weight_kg":0.9,"quick_drop":false,"price":1300,"dsl":"4x4","layout":"单仓 4×4 敞口方仓"},"BAG_B1":{"name":"32L 铁砧战术巡逻背包","tier":"蓝","cells":20,"weight_kg":1.4,"quick_drop":true,"price":3200,"dsl":"2x5|2x5","layout":"两列 2×5 竖仓"},"BAG_B2":{"name":"38L 克拉托沃工兵装备包","tier":"蓝","cells":24,"weight_kg":1.8,"quick_drop":true,"price":4100,"dsl":"4x6","layout":"单仓 4×6 无隔板竖主仓"},"BAG_P1":{"name":"48L 霜狼山地重装行军包","tier":"紫","cells":28,"weight_kg":2.5,"quick_drop":true,"price":8500,"dsl":"2x7|2x7","layout":"两列 2×7 深竖仓"},"BAG_P2":{"name":"52L 埃癸斯减重快拆突击背囊","tier":"紫","cells":30,"weight_kg":1.7,"quick_drop":true,"price":11200,"dsl":"2x6|1x6|2x6","layout":"两侧 2×6 主竖仓 + 中间 1×6 窄竖仓"},"BAG_Y1":{"name":"65L 瓦尔哈拉外骨骼兼容巨型背囊","tier":"金","cells":40,"weight_kg":3,"quick_drop":true,"price":21000,"dsl":"5x8","layout":"单仓 5×8 无隔板巨型竖主仓"},"BAG_Y2":{"name":"58L 黑曜石法拉第屏蔽走私背囊","tier":"金","cells":36,"weight_kg":2.8,"quick_drop":true,"faraday_lined":true,"price":26500,"dsl":"2x6|2x6|2x6","layout":"三列 2×6 屏蔽竖仓"}},"terminal_system":{"functional_parity":true,"no_quality_tier":true,"loot_intact_probability":0.75,"material_aliases":{"MAT_TERM_CHIP_B":"M114"},"repair_recipe":{"materials":["M114"],"aliases":{"M114":"MAT_TERM_CHIP_B"},"fee_sdu":800},"craft_recipe":{"label":"老城平价拼装终端","materials":["M114","MAT_TERM_CABLE_G","MAT_TERM_CELL_G"],"aliases":{"M114":"MAT_TERM_CHIP_B"},"fee_sdu":800},"milspec_craft_recipe":{"label":"军规全件装配终端","materials":["M112","M113","M114","M115"],"fee_sdu":1800},"models":[{"id":"TERM_CORP","name":"天穹 T-9 军规三防手持终端","type":"军工制式手持机"},{"id":"TERM_MERCURY","name":"水星 M-4 加密商务终端","type":"紧凑商务便携机"},{"id":"TERM_FIELD","name":"欧亚联营 FT-7 野外工程终端","type":"工业防尘防水平板机"},{"id":"TERM_OLDTOWN","name":"老城组装型三防手持终端","type":"民用工坊拼装机"},{"id":"TERM_DARKBOX","name":"改制去标加密手持终端","type":"地下改装机"}]},"market_events":[{"id":"EV_AMMO_THEFT_762","title":"北岸弹药库失窃：大批 7.62 弹药流入黑市","duration_days":9,"effects":{"ammo_762":0.55,"weapon_ak":0.88}},{"id":"EV_DAM_BLACKOUT","title":"喀拉铁门大坝覆冰跳闸：能源与冷链抗排异药紧缺","duration_days":10,"effects":{"battery":1.55,"antirej":1.6,"fuel":1.45}},{"id":"EV_CONVOY_AMBUSH","title":"白鲸湾护航车队遇袭：高阶陶瓷插板与金红甲修大涨","duration_days":8,"effects":{"armor_high":1.4,"repair_high":1.42}},{"id":"EV_HARBOR_FOG","title":"红锚海峡平流浓雾封港：西式进口弹与高阶医疗上浮","duration_days":6,"effects":{"ammo_west":1.3,"med_high":1.32,"boat_fee":2}},{"id":"EV_CHEM_LEAK","title":"第四石化残罐二次泄漏：防毒盔、滤罐与止痛药飙升","duration_days":7,"effects":{"helmet_hazmat":1.55,"painkiller":1.48}},{"id":"EV_ABBEY_HARVEST","title":"圣棘河谷丰收义诊：圣膏绷带与基础医疗平价回落","duration_days":8,"effects":{"bleed":0.72,"med_basic":0.75}},{"id":"EV_ASHEN_ARTILLERY","title":"灰河停火线炮战升级：高穿弹与手术箱价格跳涨","duration_days":10,"effects":{"ammo_ap":1.4,"surgery":1.45,"stim":1.35}},{"id":"EV_LIBRA_CLEARANCE","title":"天平座旧盐仓折价清仓：二手步枪与蓝紫胸挂背包打折","duration_days":6,"effects":{"rig":0.72,"backpack":0.74,"weapon_mid":0.78}},{"id":"EV_PIPELINE_RAID","title":"萨尔马特油管遇袭：油料、汽修件与手雷价格走高","duration_days":9,"effects":{"fuel":1.45,"throwable":1.38}},{"id":"EV_MERCURY_AUCTION","title":"水星季度绝密专场大拍前夕：地区红金藏品溢价","duration_days":5,"effects":{"collectible_high":1.25,"launder_fee":1.2}},{"id":"EV_CARGO_ARRIVAL","title":"欧亚与沃尔科夫补给船靠泊：5.8 弹药与重工甲平价放量","duration_days":7,"effects":{"ammo_58":0.75,"armor_volkov":0.78}},{"id":"EV_BELUGA_LOCKDOWN","title":"白鲸湾反渗透清查：电子芯片与感知系头甲短期紧俏","duration_days":7,"effects":{"electronics":1.35,"armor_skyline":1.32}},{"id":"EV_ACADEMY_RAID","title":"学生自卫团海燕分队夜袭电诈分窝点：大批查抄电子通讯件流入老城","duration_days":7,"effects":{"electronics":0.75,"medical":0.85},"news_summary":"科尔基斯学生自卫团海燕分队昨夜突袭一处专骗学生的高仿实习电诈分窝点，救出十余名被困学生，查获的大批通讯基带与电子配件经拆解流入老城维修市面，近期芯片与电子杂件价格明显回落。"}],"loot_320":{"M001":{"id":"M001","name":"十月崩盘前央行黄金压印纪念金砖","tier":"红","w":2,"h":1,"kg":2,"price":50000,"img":"assets/loot/M001.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R1"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M002":{"id":"M002","name":"新科尔基斯议会纯金珐琅国徽权杖首","tier":"红","w":2,"h":2,"kg":2.6,"price":72000,"img":"assets/loot/M002.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R1"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M003":{"id":"M003","name":"未拆封 4 纳米光刻反射镜组模块","tier":"红","w":2,"h":2,"kg":3.2,"price":75000,"img":"assets/loot/M003.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R2"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M004":{"id":"M004","name":"星海神经图谱全息晶圆母盘","tier":"红","w":1,"h":1,"kg":0.45,"price":66000,"img":"assets/loot/M004.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R2"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M005":{"id":"M005","name":"格奥尔基百年地下金库银质浮雕圣像匣","tier":"红","w":2,"h":2,"kg":2.4,"price":56000,"img":"assets/loot/M005.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R3"],"tags":["collectible","collectible_high","luxury","religious"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M006":{"id":"M006","name":"旧市政档案馆海峡地契铅封金属卷筒","tier":"红","w":2,"h":1,"kg":1.6,"price":54000,"img":"assets/loot/M006.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R3"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M007":{"id":"M007","name":"前代冷战潜艇特种声呐阵列核心","tier":"红","w":2,"h":2,"kg":4.2,"price":48000,"img":"assets/loot/M007.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R4"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M008":{"id":"M008","name":"红锚海盗王初代纯金海象牙烟斗匣","tier":"红","w":2,"h":1,"kg":0.85,"price":58000,"img":"assets/loot/M008.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R4"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M009":{"id":"M009","name":"瓦尔哈拉微型矢量涡轮核心原型机","tier":"红","w":2,"h":2,"kg":4.8,"price":62000,"img":"assets/loot/M009.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R5"],"tags":["collectible","collectible_high","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","blacksite_upgrade","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M010":{"id":"M010","name":"冷战军工铱-铂超导合金标准棒","tier":"红","w":2,"h":1,"kg":7.5,"price":53000,"img":"assets/loot/M010.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R5"],"tags":["collectible","collectible_high","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M011":{"id":"M011","name":"坠毁隐身机飞行与火控黑匣子","tier":"红","w":2,"h":2,"kg":3.8,"price":68000,"img":"assets/loot/M011.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R6"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M012":{"id":"M012","name":"高加索沙皇时期镀金珐琅镶宝仪式军刀","tier":"红","w":3,"h":1,"kg":1.6,"price":64000,"img":"assets/loot/M012.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R6"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M013":{"id":"M013","name":"灰河前线未引爆战术核电池同位素芯体","tier":"红","w":2,"h":2,"kg":6.8,"price":78000,"img":"assets/loot/M013.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R7"],"tags":["collectible","collectible_high","luxury","fuel"],"sinks":["mercury_exchange","faction_gift","org_liquidation","blacksite_upgrade","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M014":{"id":"M014","name":"北方第4师团纯金加密司令印鉴盒","tier":"红","w":1,"h":1,"kg":0.9,"price":59000,"img":"assets/loot/M014.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R7"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M015":{"id":"M015","name":"萨尔马特古油田深井金刚石钻头钻石芯","tier":"红","w":2,"h":1,"kg":3.4,"price":51000,"img":"assets/loot/M015.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R8"],"tags":["collectible","collectible_high","luxury","industrial","fuel"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M016":{"id":"M016","name":"欧亚跨海输油管网总控加密密钥盘","tier":"红","w":2,"h":1,"kg":1.8,"price":63000,"img":"assets/loot/M016.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R8"],"tags":["collectible","collectible_high","luxury","electronics","fuel"],"sinks":["mercury_exchange","faction_gift","org_liquidation","faction_contract","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M017":{"id":"M017","name":"瓦尔迪家族 18 世纪红宝石金丝怀表与家族徽印","tier":"红","w":1,"h":1,"kg":0.35,"price":61000,"img":"assets/loot/M017.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R9"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","black_market_hot"],"blackMarketMult":0.88,"storageClass":"grid"},"M018":{"id":"M018","name":"「圣棘」修女会初代纯银荆棘圣骨匣","tier":"红","w":2,"h":2,"kg":2.6,"price":55000,"img":"assets/loot/M018.jpg","cat":"collectible","funcClass":"treasure_red","regions":["R9"],"tags":["collectible","collectible_high","luxury","religious"],"sinks":["mercury_exchange","faction_gift","org_liquidation"],"blackMarketMult":0.5,"storageClass":"grid"},"M019":{"id":"M019","name":"军工级便携式卫星加密终端手提箱","tier":"红","w":3,"h":2,"kg":5.2,"price":62000,"img":"assets/loot/M019.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R6"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.72,"storageClass":"grid"},"M020":{"id":"M020","name":"星海高纯度神经元桥接原浆罐","tier":"红","w":1,"h":2,"kg":1.4,"price":54000,"img":"assets/loot/M020.jpg","cat":"medical","funcClass":"medical_high","regions":["R2","R1"],"tags":["medical","med_high"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M021":{"id":"M021","name":"「白帆」离岸私钥硬钱包与寡头黑金总账","tier":"红","w":1,"h":1,"kg":0.25,"price":49000,"img":"assets/loot/M021.jpg","cat":"industrial","funcClass":"industrial","regions":["R1","R9"],"tags":["industrial","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.92,"dirty":true,"storageClass":"grid"},"M022":{"id":"M022","name":"白十字特级干细胞速生创伤救护箱","tier":"红","w":2,"h":2,"kg":2.2,"price":42000,"img":"assets/loot/M022.jpg","cat":"medical","funcClass":"medical_high","regions":["R1","R9"],"tags":["medical","med_high"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"fullRevive":true,"healHp":140,"stopAllBleed":true,"cureFracture":true},"storageClass":"grid"},"M023":{"id":"M023","name":"「天平座」未激活高阶赏金空白黑卡","tier":"红","w":1,"h":1,"kg":0.06,"price":46000,"img":"assets/loot/M023.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R7"],"tags":["industrial","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.92,"dirty":true,"storageClass":"grid"},"M024":{"id":"M024","name":"莱茵-斯太尔下一代激光测距弹道火控仪","tier":"红","w":2,"h":1,"kg":0.95,"price":47000,"img":"assets/loot/M024.jpg","cat":"electronics","funcClass":"optics_module","regions":["R2","R7"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.72,"storageClass":"grid"},"M025":{"id":"M025","name":"海风 AI 深伪电诈园母盘与全量肉鸡库","tier":"红","w":2,"h":1,"kg":1.2,"price":41000,"img":"assets/loot/M025.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R7"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.92,"dirty":true,"storageClass":"grid"},"M026":{"id":"M026","name":"「脊龙-III」军工级全脊柱神经主控匣","tier":"红","w":2,"h":2,"kg":2.4,"price":65000,"img":"assets/loot/M026.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R1"],"tags":["electronics","antirej"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.72,"storageClass":"grid"},"M027":{"id":"M027","name":"高浓缩武器级铀-钛穿甲合金坯料块","tier":"红","w":2,"h":1,"kg":8,"price":43000,"img":"assets/loot/M027.jpg","cat":"ammo_mat","funcClass":"ammo_mat","regions":["R6","R8"],"tags":["industrial","ammo_ap"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","blacksite_upgrade"],"blackMarketMult":0.78,"storageClass":"grid"},"M028":{"id":"M028","name":"十月前国防部全境地下掩体总工程图纸微缩胶片箱","tier":"红","w":2,"h":1,"kg":1.5,"price":57000,"img":"assets/loot/M028.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R7"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.68,"storageClass":"grid"},"M029":{"id":"M029","name":"白帆暗盘行金库总控生物磁卡","tier":"红","w":1,"h":1,"kg":0.03,"price":45000,"img":"assets/loot/M029.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R1","R4"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M029"},"storageClass":"collection","gridless":true},"M030":{"id":"M030","name":"星海白塔负三层神经核心室黑卡","tier":"红","w":1,"h":1,"kg":0.03,"price":52000,"img":"assets/loot/M030.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R2","R1"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M030"},"storageClass":"collection","gridless":true},"M031":{"id":"M031","name":"莱茵-斯太尔原型军械试验库红卡","tier":"红","w":1,"h":1,"kg":0.03,"price":49000,"img":"assets/loot/M031.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R2","R5"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M031"},"storageClass":"collection","gridless":true},"M032":{"id":"M032","name":"半淹潜艇洞库鱼雷舱封存门禁卡","tier":"红","w":1,"h":1,"kg":0.03,"price":44000,"img":"assets/loot/M032.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R5","R4"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M032"},"storageClass":"collection","gridless":true},"M033":{"id":"M033","name":"盾构-12 战略同位素冷库主门卡","tier":"红","w":1,"h":1,"kg":0.03,"price":56000,"img":"assets/loot/M033.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R6","R7"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M033"},"storageClass":"collection","gridless":true},"M034":{"id":"M034","name":"盾构-07 深层指挥掩体核爆门磁卡","tier":"红","w":1,"h":1,"kg":0.03,"price":48000,"img":"assets/loot/M034.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R6"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M034"},"storageClass":"collection","gridless":true},"M035":{"id":"M035","name":"北方内卫军前线地下指挥部密码红卡","tier":"红","w":1,"h":1,"kg":0.03,"price":46000,"img":"assets/loot/M035.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R7"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M035"},"storageClass":"collection","gridless":true},"M036":{"id":"M036","name":"白十字总院特级移植冷库管理员卡","tier":"红","w":1,"h":1,"kg":0.03,"price":43000,"img":"assets/loot/M036.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R1","R3"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M036"},"storageClass":"collection","gridless":true},"M037":{"id":"M037","name":"海妖宫顶层水下贵宾暗房贵宾黑卡","tier":"红","w":1,"h":1,"kg":0.03,"price":41000,"img":"assets/loot/M037.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R4","R9"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M037"},"storageClass":"collection","gridless":true},"M038":{"id":"M038","name":"瓦尔迪酒庄地下密室与潜艇闸口卡","tier":"红","w":1,"h":1,"kg":0.03,"price":47000,"img":"assets/loot/M038.jpg","cat":"keycard","funcClass":"keycard_red","regions":["R9","R1"],"tags":["keycard","keycard_red","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":3,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"red","keycardId":"M038"},"storageClass":"collection","gridless":true},"M039":{"id":"M039","name":"「凤凰」全效再生与瞬间止血军工注射笔","tier":"红","w":1,"h":1,"kg":0.08,"price":36000,"img":"assets/loot/M039.jpg","cat":"stim","funcClass":"stim_red","regions":["R1","R2","R7"],"tags":["stim","medical","med_high","bleed"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":10,"hotHpPerBeat":35,"stopAllBleed":true,"cureFracture":true,"afterEffect":"脱力虚弱30分钟"},"storageClass":"grid"},"M040":{"id":"M040","name":"「阿瑞斯」神经极速超频与痛觉剥离剂","tier":"红","w":1,"h":1,"kg":0.08,"price":32000,"img":"assets/loot/M040.jpg","cat":"stim","funcClass":"stim_red","regions":["R2","R7"],"tags":["stim","medical","med_high","painkiller"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":5,"aimBonus":2,"mobilityBonus":2,"ignoreHeavyWound":true,"afterEffect":"神经剧痛与视力模糊45分钟"},"storageClass":"grid"},"M041":{"id":"M041","name":"星海「零排异」全脊柱基因稳定针剂","tier":"红","w":1,"h":1,"kg":0.08,"price":34000,"img":"assets/loot/M041.jpg","cat":"stim","funcClass":"stim_red","regions":["R2","R1"],"tags":["stim","medical","med_high","antirej"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearSpineHeat":true,"clearRejection":true,"boostSyncCap":true},"storageClass":"grid"},"M042":{"id":"M042","name":"「幽灵」红外热特征压制与心率降频剂","tier":"红","w":1,"h":1,"kg":0.08,"price":29000,"img":"assets/loot/M042.jpg","cat":"stim","funcClass":"stim_red","regions":["R2","R6","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":15,"thermalSuppress":true,"stealthBonus":3,"afterEffect":"畏寒20分钟"},"storageClass":"grid"},"M043":{"id":"M043","name":"「泰坦-X」极限骨骼肌肉瞬时增压针","tier":"红","w":1,"h":1,"kg":0.08,"price":31000,"img":"assets/loot/M043.jpg","cat":"stim","funcClass":"stim_red","regions":["R5","R6","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":12,"carryBonusKg":25,"afterEffect":"肌肉拉伤风险+30%"},"storageClass":"grid"},"M044":{"id":"M044","name":"白十字「起死回生」强心电激活急救液","tier":"红","w":1,"h":1,"kg":0.08,"price":38000,"img":"assets/loot/M044.jpg","cat":"stim","funcClass":"stim_red","regions":["R1","R9"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"reviveDownedAlly":true,"windowBeats":2,"instantHp":45},"storageClass":"grid"},"M045":{"id":"M045","name":"「夜隼」暗夜视觉神经敏化微针剂","tier":"红","w":1,"h":1,"kg":0.08,"price":28000,"img":"assets/loot/M045.jpg","cat":"stim","funcClass":"stim_red","regions":["R4","R6","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":20,"nightVision":true,"afterEffect":"强光直射短暂致盲"},"storageClass":"grid"},"M046":{"id":"M046","name":"加密战术信息终端（完好成品）","tier":"金","w":1,"h":1,"kg":0.45,"price":14500,"img":"assets/loot/M046.jpg","cat":"terminal","funcClass":"terminal_intact","regions":["R1","R2","R7"],"tags":["electronics","terminal","intel"],"sinks":["field_use","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.8,"useEffect":{"unlockTerminalUi":true},"storageClass":"grid"},"M047":{"id":"M047","name":"黑曜石自动化母港 B 区保税仓金卡","tier":"金","w":1,"h":1,"kg":0.03,"price":19000,"img":"assets/loot/M047.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R1","R4"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M047"},"storageClass":"collection","gridless":true},"M048":{"id":"M048","name":"瓦尔哈拉风洞整备厂动力组件库门卡","tier":"金","w":1,"h":1,"kg":0.03,"price":22000,"img":"assets/loot/M048.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R2","R5"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M048"},"storageClass":"collection","gridless":true},"M049":{"id":"M049","name":"天穹频谱测试塔机房电子卡","tier":"金","w":1,"h":1,"kg":0.03,"price":20500,"img":"assets/loot/M049.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R2"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M049"},"storageClass":"collection","gridless":true},"M050":{"id":"M050","name":"埃癸斯特种材料织造厂插板检验室卡","tier":"金","w":1,"h":1,"kg":0.03,"price":21000,"img":"assets/loot/M050.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R2","R1"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M050"},"storageClass":"collection","gridless":true},"M051":{"id":"M051","name":"水星交易所白鲸湾分店 VIP 保管箱卡","tier":"金","w":1,"h":1,"kg":0.03,"price":24000,"img":"assets/loot/M051.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R2","R1"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M051"},"storageClass":"collection","gridless":true},"M052":{"id":"M052","name":"红锚无主集装箱暗拍仓锁库金卡","tier":"金","w":1,"h":1,"kg":0.03,"price":18000,"img":"assets/loot/M052.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R4"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M052"},"storageClass":"collection","gridless":true},"M053":{"id":"M053","name":"天平座清算行物证封存库权限卡","tier":"金","w":1,"h":1,"kg":0.03,"price":19500,"img":"assets/loot/M053.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R4","R3"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M053"},"storageClass":"collection","gridless":true},"M054":{"id":"M054","name":"沃尔科夫石化地下防爆总控室门卡","tier":"金","w":1,"h":1,"kg":0.03,"price":20000,"img":"assets/loot/M054.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R5","R8"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M054"},"storageClass":"collection","gridless":true},"M055":{"id":"M055","name":"铁门水电大坝机房与暗网矿场通道卡","tier":"金","w":1,"h":1,"kg":0.03,"price":21500,"img":"assets/loot/M055.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R6"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M055"},"storageClass":"collection","gridless":true},"M056":{"id":"M056","name":"巨人之眼雷达站地库核心门禁卡","tier":"金","w":1,"h":1,"kg":0.03,"price":23000,"img":"assets/loot/M056.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R6","R7"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M056"},"storageClass":"collection","gridless":true},"M057":{"id":"M057","name":"三号洲际输油堡垒物资库通行卡","tier":"金","w":1,"h":1,"kg":0.03,"price":18500,"img":"assets/loot/M057.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R8"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M057"},"storageClass":"collection","gridless":true},"M058":{"id":"M058","name":"长生泉再生公馆贵宾加密档案室卡","tier":"金","w":1,"h":1,"kg":0.03,"price":25000,"img":"assets/loot/M058.jpg","cat":"keycard","funcClass":"keycard_gold","regions":["R1","R9"],"tags":["keycard","keycard_gold","intel","electronics"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.82,"useEffect":{"unlockDoorTier":"gold","keycardId":"M058"},"storageClass":"collection","gridless":true},"M059":{"id":"M059","name":"「猛犸」重型脊柱耐受与稳枪注射剂","tier":"金","w":1,"h":1,"kg":0.08,"price":9800,"img":"assets/loot/M059.jpg","cat":"stim","funcClass":"stim_gold","regions":["R2","R5","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":15,"recoilControlBonus":2,"spineHeatReduce":20,"afterEffect":"手臂微酸"},"storageClass":"grid"},"M060":{"id":"M060","name":"「凝血皇」战地快速血管封堵针","tier":"金","w":1,"h":1,"kg":0.08,"price":8600,"img":"assets/loot/M060.jpg","cat":"stim","funcClass":"stim_gold","regions":["R1","R3","R7"],"tags":["stim","medical","med_high","bleed"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"stopAllBleed":true,"clearShock":true},"storageClass":"grid"},"M061":{"id":"M061","name":"「猎豹」高频反应与肾上腺素合剂","tier":"金","w":1,"h":1,"kg":0.08,"price":9200,"img":"assets/loot/M061.jpg","cat":"stim","funcClass":"stim_gold","regions":["R3","R4","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":6,"reflexBonus":1.5,"mobilityBonus":1.5,"afterEffect":"心率过速与饥饿骤增"},"storageClass":"grid"},"M062":{"id":"M062","name":"「清醒梦」高浓镇定与神经防震荡针","tier":"金","w":1,"h":1,"kg":0.08,"price":8400,"img":"assets/loot/M062.jpg","cat":"stim","funcClass":"stim_gold","regions":["R2","R6","R7"],"tags":["stim","medical","med_high","painkiller"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":20,"immuneFlash":true,"immuneConcussion":true},"storageClass":"grid"},"M063":{"id":"M063","name":"「铁壁」肌肉痛阈值锁死止痛针","tier":"金","w":1,"h":1,"kg":0.08,"price":7900,"img":"assets/loot/M063.jpg","cat":"stim","funcClass":"stim_gold","regions":["R3","R7","R9"],"tags":["stim","medical","med_high","painkiller"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":12,"ignoreFracture":true,"painkiller":true},"storageClass":"grid"},"M064":{"id":"M064","name":"星海「脊龙」长效神经抗排异针剂盒（4支）","tier":"金","w":1,"h":1,"kg":0.08,"price":7200,"img":"assets/loot/M064.jpg","cat":"stim","funcClass":"stim_gold","regions":["R1","R2","R3"],"tags":["stim","medical","med_high","antirej"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":4,"blackMarketMult":0.76,"useEffect":{"spineHeatReduce":60,"clearRejectionTremor":true},"storageClass":"grid"},"M065":{"id":"M065","name":"「清道夫」抗辐射与重金属排毒螯合针","tier":"金","w":1,"h":1,"kg":0.08,"price":8100,"img":"assets/loot/M065.jpg","cat":"stim","funcClass":"stim_gold","regions":["R5","R6","R8"],"tags":["stim","medical","med_high","hazmat"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearRadiation":true,"clearHeavyMetal":true},"storageClass":"grid"},"M066":{"id":"M066","name":"「雪橇犬」极地抗寒与微循环防冻针","tier":"金","w":1,"h":1,"kg":0.08,"price":6900,"img":"assets/loot/M066.jpg","cat":"stim","funcClass":"stim_gold","regions":["R6","R7"],"tags":["stim","medical","med_high"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":240,"immuneFrostbite":true},"storageClass":"grid"},"M067":{"id":"M067","name":"「破雾」高压支气管扩张抗毒气针剂","tier":"金","w":1,"h":1,"kg":0.08,"price":7600,"img":"assets/loot/M067.jpg","cat":"stim","funcClass":"stim_gold","regions":["R5","R7","R8"],"tags":["stim","medical","med_high","hazmat"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearGas":true,"clearSmokeChoke":true},"storageClass":"grid"},"M068":{"id":"M068","name":"「白银之血」人工合成代用血浆扩容剂","tier":"金","w":2,"h":1,"kg":0.08,"price":10500,"img":"assets/loot/M068.jpg","cat":"stim","funcClass":"stim_gold","regions":["R1","R3","R7"],"tags":["stim","medical","med_high","bleed"],"sinks":["field_use","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"restoreBloodVolume":true,"clearBlackout":true,"instantHp":35},"storageClass":"grid"},"M069":{"id":"M069","name":"瑞士崩盘前典藏机械飞返计时腕表","tier":"金","w":1,"h":1,"kg":0.95,"price":19500,"img":"assets/loot/M069.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R1"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M070":{"id":"M070","name":"新科尔基斯央行银质纪念币礼盒（12枚）","tier":"金","w":2,"h":1,"kg":1.6,"price":18000,"img":"assets/loot/M070.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R1"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M071":{"id":"M071","name":"瓦尔哈拉风洞钛合金精密压气机叶盘","tier":"金","w":2,"h":2,"kg":2.9,"price":22500,"img":"assets/loot/M071.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R2"],"tags":["collectible","collectible_high","luxury","electronics","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M072":{"id":"M072","name":"星海实验室 18K 镀金单晶神经晶棒","tier":"金","w":1,"h":2,"kg":1.6,"price":21000,"img":"assets/loot/M072.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R2"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M073":{"id":"M073","name":"格奥尔基百年老酒馆手绘纯铜蒸馏酒壶","tier":"金","w":2,"h":2,"kg":2.9,"price":14800,"img":"assets/loot/M073.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R3"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M074":{"id":"M074","name":"前代市政厅失窃镀金雕花青铜座钟","tier":"金","w":2,"h":2,"kg":3.8,"price":16500,"img":"assets/loot/M074.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R3"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M075":{"id":"M075","name":"红锚走私船长镀金六分仪航海礼盒","tier":"金","w":2,"h":2,"kg":2.9,"price":17200,"img":"assets/loot/M075.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R4"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M076":{"id":"M076","name":"黑曜石远洋巨轮纯银船铃纪念徽章箱","tier":"金","w":2,"h":1,"kg":1.6,"price":15600,"img":"assets/loot/M076.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R4"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M077":{"id":"M077","name":"沃尔科夫首席总工纯金游标卡尺礼盒","tier":"金","w":2,"h":1,"kg":1.6,"price":16800,"img":"assets/loot/M077.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R5"],"tags":["collectible","collectible_high","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M078":{"id":"M078","name":"高精密数控五轴微雕刀头与膛线拉刀组","tier":"金","w":2,"h":1,"kg":1.6,"price":15200,"img":"assets/loot/M078.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R5"],"tags":["collectible","collectible_high","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","faction_contract","blacksite_upgrade","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M079":{"id":"M079","name":"喀拉山冷战雷达站纯银高纯度波导管","tier":"金","w":2,"h":1,"kg":1.6,"price":18400,"img":"assets/loot/M079.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R6"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","faction_contract","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M080":{"id":"M080","name":"前代机械式精密潜望防空测距经纬仪","tier":"金","w":2,"h":2,"kg":2.9,"price":19200,"img":"assets/loot/M080.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R6"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M081":{"id":"M081","name":"灰河前线未拆封金印高级军官慰问勋章盒","tier":"金","w":2,"h":1,"kg":1.6,"price":16000,"img":"assets/loot/M081.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R7"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M082":{"id":"M082","name":"前联邦加密机械转轮密码机残本","tier":"金","w":2,"h":2,"kg":2.9,"price":23500,"img":"assets/loot/M082.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R7"],"tags":["collectible","collectible_high","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M083":{"id":"M083","name":"萨尔马特油原初代井喷纯金钻头模型","tier":"金","w":2,"h":2,"kg":2.9,"price":17600,"img":"assets/loot/M083.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R8"],"tags":["collectible","collectible_high","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M084":{"id":"M084","name":"戈壁古驿站出土镶银青铜波斯星盘","tier":"金","w":2,"h":2,"kg":2.9,"price":20800,"img":"assets/loot/M084.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R8"],"tags":["collectible","collectible_high","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M085":{"id":"M085","name":"瓦尔迪庄园 1998 年份珍藏级铂金封口白兰地","tier":"金","w":1,"h":2,"kg":1.6,"price":18800,"img":"assets/loot/M085.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R9"],"tags":["collectible","collectible_high","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M086":{"id":"M086","name":"南岸修道院手抄羊皮纸鎏金插画诗集箱","tier":"金","w":2,"h":2,"kg":2.9,"price":17500,"img":"assets/loot/M086.jpg","cat":"collectible","funcClass":"collectible_gold","regions":["R9"],"tags":["collectible","collectible_high","luxury","religious"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter"],"blackMarketMult":0.5,"storageClass":"grid"},"M087":{"id":"M087","name":"法拉第全频段电磁屏蔽收纳袋（军规）","tier":"金","w":2,"h":1,"kg":0.45,"price":6800,"img":"assets/loot/M087.jpg","cat":"tactical_gear","funcClass":"anti_track","regions":["R2","R4","R7"],"tags":["electronics","anti_track","tactical"],"sinks":["field_use","dept_barter","blacksite_craft","mercury_exchange","black_market_hot"],"blackMarketMult":0.9,"useEffect":{"shieldDirtyItems":true},"storageClass":"grid"},"M088":{"id":"M088","name":"高纯度矢量喷气微涡轮合成推进剂罐（双联）","tier":"金","w":1,"h":2,"kg":1.4,"price":4800,"img":"assets/loot/M088.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R2","R5","R7"],"tags":["industrial","fuel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M088"},"storageClass":"grid"},"M089":{"id":"M089","name":"双目军规热成像与低光融合核心组件","tier":"金","w":2,"h":1,"kg":0.9,"price":18500,"img":"assets/loot/M089.jpg","cat":"electronics","funcClass":"optics_module","regions":["R2","R7","R6"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.72,"storageClass":"grid"},"M090":{"id":"M090","name":"跳频加密军用战术电台主机","tier":"金","w":2,"h":1,"kg":0.9,"price":11200,"img":"assets/loot/M090.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R6","R7","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M090"},"storageClass":"grid"},"M091":{"id":"M091","name":"埃癸斯 6 级碳化硅陶瓷独立防弹插板（全新）","tier":"金","w":2,"h":2,"kg":2.6,"price":16000,"img":"assets/loot/M091.jpg","cat":"armor_mat","funcClass":"armor_mat","regions":["R1","R2","R7"],"tags":["industrial","armor_high","ammo_ap","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","blacksite_upgrade","field_use"],"blackMarketMult":0.78,"useEffect":{"gearMaintenance":"M091"},"storageClass":"grid"},"M092":{"id":"M092","name":"军用无声热熔破门切割焊枪套装","tier":"金","w":2,"h":2,"kg":3.6,"price":9600,"img":"assets/loot/M092.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R5","R6","R8"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M092"},"storageClass":"grid"},"M093":{"id":"M093","name":"空投高精度 GPS 测绘陀螺稳定单元","tier":"金","w":2,"h":2,"kg":3.6,"price":17400,"img":"assets/loot/M093.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R5"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.68,"storageClass":"grid"},"M094":{"id":"M094","name":"黑曜石航运特批全境电子清关通行卡","tier":"金","w":1,"h":1,"kg":0.55,"price":12000,"img":"assets/loot/M094.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R4","R1","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.72,"storageClass":"grid"},"M095":{"id":"M095","name":"军规无烟低温高速发射药密封桶","tier":"金","w":2,"h":2,"kg":3.2,"price":10500,"img":"assets/loot/M095.jpg","cat":"ammo_mat","funcClass":"ammo_mat","regions":["R5","R7"],"tags":["industrial","ammo_ap"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","blacksite_upgrade"],"blackMarketMult":0.78,"storageClass":"grid"},"M096":{"id":"M096","name":"特种高纯氟化制冷压缩机芯","tier":"金","w":2,"h":2,"kg":4.5,"price":11800,"img":"assets/loot/M096.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.68,"storageClass":"grid"},"M097":{"id":"M097","name":"外籍高管空白可写入加密指纹假证件包","tier":"金","w":1,"h":1,"kg":0.55,"price":8400,"img":"assets/loot/M097.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R4","R3"],"tags":["electronics","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":1.15,"dirty":true,"storageClass":"grid"},"M098":{"id":"M098","name":"「黑血」高硫重质原油提纯催化柱","tier":"金","w":1,"h":2,"kg":0.9,"price":12600,"img":"assets/loot/M098.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R8","R5"],"tags":["industrial","fuel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.68,"storageClass":"grid"},"M099":{"id":"M099","name":"军用宽带频谱扫频与针孔窃听探测器","tier":"金","w":2,"h":1,"kg":0.9,"price":9200,"img":"assets/loot/M099.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R1","R3","R4"],"tags":["electronics","intel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M099"},"storageClass":"grid"},"M100":{"id":"M100","name":"冷链封存未污染高纯度战地血清凝血包","tier":"金","w":2,"h":1,"kg":0.55,"price":8800,"img":"assets/loot/M100.jpg","cat":"medical","funcClass":"medical_high","regions":["R1","R3","R7"],"tags":["medical","med_high","bleed"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"stopBleed":true,"heavy":true},"storageClass":"grid"},"M101":{"id":"M101","name":"地下算力矿场水冷超频加密算力板","tier":"金","w":2,"h":1,"kg":0.9,"price":14000,"img":"assets/loot/M101.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R6","R4","R7"],"tags":["electronics","intel","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":1.15,"dirty":true,"storageClass":"grid"},"M102":{"id":"M102","name":"莱茵高精度激光弹道风速测定微站","tier":"金","w":2,"h":1,"kg":2,"price":11500,"img":"assets/loot/M102.jpg","cat":"industrial","funcClass":"industrial","regions":["R2","R6","R7"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.68,"storageClass":"grid"},"M103":{"id":"M103","name":"重型静音液压破门顶撑器","tier":"金","w":3,"h":1,"kg":5.4,"price":10200,"img":"assets/loot/M103.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R5","R7","R8"],"tags":["industrial","tool","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M103"},"storageClass":"grid"},"M104":{"id":"M104","name":"便携式野战便携无人机反制干扰枪芯模块","tier":"金","w":2,"h":2,"kg":1.6,"price":15500,"img":"assets/loot/M104.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R6","R7"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M104"},"storageClass":"grid"},"M105":{"id":"M105","name":"黑市未登记高密军用电池阵列箱","tier":"金","w":2,"h":2,"kg":4.2,"price":9400,"img":"assets/loot/M105.jpg","cat":"electronics","funcClass":"power_cell","regions":["R5","R8","R6"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":1.15,"dirty":true,"storageClass":"grid"},"M106":{"id":"M106","name":"红锚地下赌场高面额纯钛防伪筹码盒","tier":"金","w":2,"h":1,"kg":1.05,"price":13200,"img":"assets/loot/M106.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R4","R3"],"tags":["contraband","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","black_market_hot"],"blackMarketMult":0.95,"dirty":true,"storageClass":"grid"},"M107":{"id":"M107","name":"星海生物微型神经修复纳米缝合仪","tier":"金","w":2,"h":1,"kg":0.55,"price":14800,"img":"assets/loot/M107.jpg","cat":"medical","funcClass":"medical_high","regions":["R1","R2"],"tags":["medical","med_high","surgery"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"repairLimb":true},"storageClass":"grid"},"M108":{"id":"M108","name":"前代防核生化正压空气滤清核心罐（金标）","tier":"金","w":2,"h":2,"kg":0.55,"price":8900,"img":"assets/loot/M108.jpg","cat":"medical","funcClass":"medical_high","regions":["R5","R6"],"tags":["medical","med_high","hazmat"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M109":{"id":"M109","name":"跨海隐身走私快艇卫星导航与消磁控制盒","tier":"金","w":2,"h":1,"kg":0.9,"price":12400,"img":"assets/loot/M109.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R4","R9"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":1.15,"dirty":true,"storageClass":"grid"},"M110":{"id":"M110","name":"白十字特批空运医疗急救信标强效增程器","tier":"金","w":1,"h":1,"kg":0.22,"price":11000,"img":"assets/loot/M110.jpg","cat":"medical","funcClass":"medical_high","regions":["R1","R6","R7"],"tags":["medical","med_high"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M111":{"id":"M111","name":"破损碎屏信息终端（损坏待修）","tier":"紫","w":1,"h":1,"kg":0.45,"price":2200,"img":"assets/loot/M111.jpg","cat":"terminal_mat","funcClass":"terminal_broken","regions":["R3","R4","R5","R7"],"tags":["electronics","terminal_mat"],"sinks":["blacksite_craft","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M112":{"id":"M112","name":"高精度微电路主板（终端材料 1/4）","tier":"紫","w":1,"h":1,"kg":0.25,"price":1850,"img":"assets/loot/M112.jpg","cat":"terminal_mat","funcClass":"terminal_component","regions":["R2","R3","R5"],"tags":["electronics","terminal_mat"],"sinks":["blacksite_craft","blacksite_upgrade","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.76,"storageClass":"grid"},"M113":{"id":"M113","name":"抗眩光防弹触控屏模组（终端材料 2/4）","tier":"紫","w":1,"h":1,"kg":0.25,"price":1650,"img":"assets/loot/M113.jpg","cat":"terminal_mat","funcClass":"terminal_component","regions":["R1","R2","R3"],"tags":["electronics","terminal_mat"],"sinks":["blacksite_craft","blacksite_upgrade","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.76,"storageClass":"grid"},"M114":{"id":"M114","name":"加密基带通讯芯片（终端材料 3/4）","tier":"紫","w":1,"h":1,"kg":0.25,"price":2400,"img":"assets/loot/M114.jpg","cat":"terminal_mat","funcClass":"terminal_component","regions":["R1","R4","R7"],"tags":["electronics","terminal_mat"],"sinks":["blacksite_craft","blacksite_upgrade","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.76,"storageClass":"grid"},"M115":{"id":"M115","name":"军规固态高密电池组（终端材料 4/4）","tier":"紫","w":1,"h":1,"kg":0.25,"price":1500,"img":"assets/loot/M115.jpg","cat":"terminal_mat","funcClass":"terminal_component","regions":["R5","R6","R8"],"tags":["electronics","terminal_mat","battery"],"sinks":["blacksite_craft","blacksite_upgrade","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.76,"storageClass":"grid"},"M116":{"id":"M116","name":"天鹅绒私人游艇码头 3 号锚泊库铜钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6400,"img":"assets/loot/M116.jpg","cat":"key","funcClass":"key_purple","regions":["R1"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M116"},"storageClass":"collection","gridless":true},"M117":{"id":"M117","name":"圣索菲亚歌剧院后台贵宾化妆间钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6200,"img":"assets/loot/M117.jpg","cat":"key","funcClass":"key_purple","regions":["R1"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M117"},"storageClass":"collection","gridless":true},"M118":{"id":"M118","name":"白鲸湾外包大厅 204 档案铁门钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6800,"img":"assets/loot/M118.jpg","cat":"key","funcClass":"key_purple","regions":["R2"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M118"},"storageClass":"collection","gridless":true},"M119":{"id":"M119","name":"折翼天使备勤基地整备二库挂锁钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":7500,"img":"assets/loot/M119.jpg","cat":"key","funcClass":"key_purple","regions":["R2"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M119"},"storageClass":"collection","gridless":true},"M120":{"id":"M120","name":"弹壳与玫瑰地下酒吧酒窖暗门钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":5400,"img":"assets/loot/M120.jpg","cat":"key","funcClass":"key_purple","regions":["R3"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M120"},"storageClass":"collection","gridless":true},"M121":{"id":"M121","name":"黑铁私人改枪工坊地下零件库房钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6100,"img":"assets/loot/M121.jpg","cat":"key","funcClass":"key_purple","regions":["R3"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M121"},"storageClass":"collection","gridless":true},"M122":{"id":"M122","name":"红锚三号浮船坞轮机舱重铁门钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":5900,"img":"assets/loot/M122.jpg","cat":"key","funcClass":"key_purple","regions":["R4"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M122"},"storageClass":"collection","gridless":true},"M123":{"id":"M123","name":"红锚鬼市地下三号暗格储物箱钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6600,"img":"assets/loot/M123.jpg","cat":"key","funcClass":"key_purple","regions":["R4"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M123"},"storageClass":"collection","gridless":true},"M124":{"id":"M124","name":"三号十万吨干船坞吊车控制塔钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6300,"img":"assets/loot/M124.jpg","cat":"key","funcClass":"key_purple","regions":["R5"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M124"},"storageClass":"collection","gridless":true},"M125":{"id":"M125","name":"封存精密冶金车间工具库防盗钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6900,"img":"assets/loot/M125.jpg","cat":"key","funcClass":"key_purple","regions":["R5"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M125"},"storageClass":"collection","gridless":true},"M126":{"id":"M126","name":"白桦高山矿业镇爆破器材库钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":7100,"img":"assets/loot/M126.jpg","cat":"key","funcClass":"key_purple","regions":["R6"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M126"},"storageClass":"collection","gridless":true},"M127":{"id":"M127","name":"北方重工局山地转运库 4 号铁门钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":7400,"img":"assets/loot/M127.jpg","cat":"key","funcClass":"key_purple","regions":["R6"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M127"},"storageClass":"collection","gridless":true},"M128":{"id":"M128","name":"半塌市立第一医院地下药房铁栅钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":7200,"img":"assets/loot/M128.jpg","cat":"key","funcClass":"key_purple","regions":["R7"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M128"},"storageClass":"collection","gridless":true},"M129":{"id":"M129","name":"灰河折骨签单行地下暗牢与物证箱钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6500,"img":"assets/loot/M129.jpg","cat":"key","funcClass":"key_purple","regions":["R7"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M129"},"storageClass":"collection","gridless":true},"M130":{"id":"M130","name":"戈壁十里铺油罐车维修库后门钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":5800,"img":"assets/loot/M130.jpg","cat":"key","funcClass":"key_purple","regions":["R8"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M130"},"storageClass":"collection","gridless":true},"M131":{"id":"M131","name":"黑血谷土炼镇账房铁皮柜钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6000,"img":"assets/loot/M131.jpg","cat":"key","funcClass":"key_purple","regions":["R8"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M131"},"storageClass":"collection","gridless":true},"M132":{"id":"M132","name":"玫瑰山庄地下酒窖与保安室通行钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":6700,"img":"assets/loot/M132.jpg","cat":"key","funcClass":"key_purple","regions":["R9"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M132"},"storageClass":"collection","gridless":true},"M133":{"id":"M133","name":"蔚蓝悬崖疗养院海蚀洞秘库钥匙","tier":"紫","w":1,"h":1,"kg":0.06,"price":7000,"img":"assets/loot/M133.jpg","cat":"key","funcClass":"key_purple","regions":["R9"],"tags":["key","key_purple","intel"],"sinks":["keycard_unlock","dept_barter","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":10,"blackMarketMult":0.78,"useEffect":{"unlockDoorTier":"purple","keyId":"M133"},"storageClass":"collection","gridless":true},"M134":{"id":"M134","name":"军规吗啡-合成强效镇痛自动注射笔","tier":"紫","w":1,"h":1,"kg":0.08,"price":3400,"img":"assets/loot/M134.jpg","cat":"stim","funcClass":"stim_purple","regions":["R3","R7","R9"],"tags":["stim","medical","med_basic","painkiller"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":10,"painkiller":true},"storageClass":"grid"},"M135":{"id":"M135","name":"黑市走私未标号神经兴奋剂安瓿组","tier":"紫","w":1,"h":1,"kg":0.08,"price":3500,"img":"assets/loot/M135.jpg","cat":"stim","funcClass":"stim_purple","regions":["R4","R3"],"tags":["stim","medical","med_basic","painkiller"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.95,"dirty":true,"useEffect":{"durationBeats":3,"ignoreParalysis":true,"reflexBonus":2,"afterEffect":"虚弱反噬20分钟"},"storageClass":"grid"},"M136":{"id":"M136","name":"便携速效内出血止血凝胶注射针","tier":"紫","w":1,"h":1,"kg":0.08,"price":3800,"img":"assets/loot/M136.jpg","cat":"stim","funcClass":"stim_purple","regions":["R3","R7"],"tags":["stim","medical","med_basic","bleed"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"stopHeavyBleed":true},"storageClass":"grid"},"M137":{"id":"M137","name":"高压战场抗破伤风与广谱抗菌强力针","tier":"紫","w":1,"h":1,"kg":0.08,"price":3100,"img":"assets/loot/M137.jpg","cat":"stim","funcClass":"stim_purple","regions":["R3","R6","R9"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearInfection":true},"storageClass":"grid"},"M138":{"id":"M138","name":"战术高纯度葡萄糖-电解质快速恢复液针","tier":"紫","w":1,"h":1,"kg":0.08,"price":2600,"img":"assets/loot/M138.jpg","cat":"stim","funcClass":"stim_purple","regions":["R5","R6","R8"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearHunger":true,"clearDehydration":true,"restoreStamina":60},"storageClass":"grid"},"M139":{"id":"M139","name":"低阶神经抗排异应急缓冲微针（单支）","tier":"紫","w":1,"h":1,"kg":0.08,"price":3300,"img":"assets/loot/M139.jpg","cat":"stim","funcClass":"stim_purple","regions":["R3","R4"],"tags":["stim","medical","med_basic","antirej"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"spineHeatReduce":35},"storageClass":"grid"},"M140":{"id":"M140","name":"防晕动与高空/快艇抗眩晕稳定注射剂","tier":"紫","w":1,"h":1,"kg":0.08,"price":2500,"img":"assets/loot/M140.jpg","cat":"stim","funcClass":"stim_purple","regions":["R4","R9"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearVertigo":true,"clearConcussion":true},"storageClass":"grid"},"M141":{"id":"M141","name":"骨膜局部麻醉与接骨辅助微针管","tier":"紫","w":1,"h":1,"kg":0.08,"price":3200,"img":"assets/loot/M141.jpg","cat":"stim","funcClass":"stim_purple","regions":["R3","R7"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"assistFractureSurgery":true,"preventShock":true},"storageClass":"grid"},"M142":{"id":"M142","name":"黑市「狂犬」廉价肾上腺素暴走针","tier":"紫","w":1,"h":1,"kg":0.08,"price":3700,"img":"assets/loot/M142.jpg","cat":"stim","funcClass":"stim_purple","regions":["R4","R8"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange","black_market_hot"],"durKind":"uses","durMax":1,"blackMarketMult":0.95,"dirty":true,"useEffect":{"durationMin":4,"meleeBonus":1,"reflexBonus":1,"afterEffect":"心跳乱颤与准星晃动"},"storageClass":"grid"},"M143":{"id":"M143","name":"强效抗过敏与毒虫蛇咬应急中和针","tier":"紫","w":1,"h":1,"kg":0.08,"price":2700,"img":"assets/loot/M143.jpg","cat":"stim","funcClass":"stim_purple","regions":["R6","R8","R9"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearVenom":true,"clearAllergy":true},"storageClass":"grid"},"M144":{"id":"M144","name":"「夜枭」强效咖啡因-莫达非尼长效清醒针","tier":"紫","w":1,"h":1,"kg":0.08,"price":2900,"img":"assets/loot/M144.jpg","cat":"stim","funcClass":"stim_purple","regions":["R6","R7"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":360,"clearFatigue":true,"alertBonus":1},"storageClass":"grid"},"M145":{"id":"M145","name":"低温热损伤与电弧灼伤表皮修护凝胶针","tier":"紫","w":1,"h":1,"kg":0.08,"price":3400,"img":"assets/loot/M145.jpg","cat":"stim","funcClass":"stim_purple","regions":["R5","R7"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearBurn":true,"clearEmpArcPain":true},"storageClass":"grid"},"M146":{"id":"M146","name":"新科尔基斯旧市政厅黄铜镀银拆信刀匣","tier":"紫","w":2,"h":1,"kg":1.6,"price":5100,"img":"assets/loot/M146.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R1"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M147":{"id":"M147","name":"圣索菲亚歌剧院绝版纯铜歌剧望远镜","tier":"紫","w":1,"h":1,"kg":0.95,"price":5600,"img":"assets/loot/M147.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R1"],"tags":["collectible","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M148":{"id":"M148","name":"瓦尔哈拉航空学院退役纯银机身徽章盒","tier":"紫","w":1,"h":1,"kg":0.95,"price":5900,"img":"assets/loot/M148.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R2"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M149":{"id":"M149","name":"星海研发早期微型硅晶圆艺术镇纸","tier":"紫","w":1,"h":1,"kg":0.95,"price":5500,"img":"assets/loot/M149.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R2"],"tags":["collectible","luxury","electronics"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M150":{"id":"M150","name":"格奥尔基百年手工鎏金铜质咖啡磨豆机","tier":"紫","w":1,"h":2,"kg":1.6,"price":4600,"img":"assets/loot/M150.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R3"],"tags":["collectible","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M151":{"id":"M151","name":"老电车厂 1986 年份铜制站台机械打票机","tier":"紫","w":2,"h":2,"kg":2.9,"price":5200,"img":"assets/loot/M151.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R3"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M152":{"id":"M152","name":"红锚老渔港红珊瑚镶银指南针盒","tier":"紫","w":1,"h":1,"kg":0.95,"price":5800,"img":"assets/loot/M152.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R4"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M153":{"id":"M153","name":"前海事法庭绝版青铜船锚墨水台","tier":"紫","w":2,"h":1,"kg":1.6,"price":4900,"img":"assets/loot/M153.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R4"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M154":{"id":"M154","name":"沃尔科夫重工劳模纪念纯银蒸汽机车模型","tier":"紫","w":2,"h":1,"kg":1.6,"price":6100,"img":"assets/loot/M154.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R5"],"tags":["collectible","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M155":{"id":"M155","name":"前代冶金实验室天然晶体钛矿石标本匣","tier":"紫","w":2,"h":1,"kg":1.6,"price":5400,"img":"assets/loot/M155.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R5"],"tags":["collectible","luxury","industrial"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M156":{"id":"M156","name":"喀拉山高加索手工镶银号角酒器","tier":"紫","w":2,"h":1,"kg":1.6,"price":5700,"img":"assets/loot/M156.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R6"],"tags":["collectible","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M157":{"id":"M157","name":"铁门水坝落成纯铜浮雕纪念碑牌","tier":"紫","w":2,"h":2,"kg":2.9,"price":5300,"img":"assets/loot/M157.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R6"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M158":{"id":"M158","name":"灰河老战地记者残损纯铜旁轴相机","tier":"紫","w":2,"h":1,"kg":1.6,"price":6200,"img":"assets/loot/M158.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R7"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M159":{"id":"M159","name":"前内卫军军官镀银折叠便携象棋铁盒","tier":"紫","w":2,"h":1,"kg":1.6,"price":5000,"img":"assets/loot/M159.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R7"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M160":{"id":"M160","name":"萨尔马特沙岩风蚀天然沙漠玫瑰石标本","tier":"紫","w":2,"h":2,"kg":2.9,"price":4800,"img":"assets/loot/M160.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R8"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M161":{"id":"M161","name":"前波斯商队遗留手工黄铜驼铃串","tier":"紫","w":2,"h":1,"kg":1.6,"price":4700,"img":"assets/loot/M161.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R8"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M162":{"id":"M162","name":"瓦尔迪庄园私藏 2018 年份红酒与银海马刀","tier":"紫","w":1,"h":2,"kg":1.6,"price":5200,"img":"assets/loot/M162.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R9"],"tags":["collectible","luxury","gift_high"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M163":{"id":"M163","name":"南岸海蚀洞古老罗马沉船银币小陶罐","tier":"紫","w":1,"h":1,"kg":0.95,"price":6300,"img":"assets/loot/M163.jpg","cat":"collectible","funcClass":"collectible_purple","regions":["R9"],"tags":["collectible","luxury"],"sinks":["mercury_exchange","faction_gift","org_liquidation","dept_barter","black_market_hot"],"blackMarketMult":0.78,"storageClass":"grid"},"M164":{"id":"M164","name":"无声液压便携破门断线钳","tier":"紫","w":2,"h":1,"kg":0.9,"price":3400,"img":"assets/loot/M164.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R3","R5","R8"],"tags":["industrial","tool","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M164"},"storageClass":"grid"},"M165":{"id":"M165","name":"5 级氧化铝陶瓷独立防弹插板（80%完整）","tier":"紫","w":2,"h":2,"kg":2.8,"price":4800,"img":"assets/loot/M165.jpg","cat":"armor_mat","funcClass":"armor_mat","regions":["R3","R5","R7"],"tags":["industrial","armor_high","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","blacksite_upgrade","field_use"],"blackMarketMult":0.78,"useEffect":{"gearMaintenance":"M165"},"storageClass":"grid"},"M166":{"id":"M166","name":"军规便携野外外科清创缝合箱","tier":"紫","w":2,"h":1,"kg":0.55,"price":3600,"img":"assets/loot/M166.jpg","cat":"medical","funcClass":"medical_mid","regions":["R3","R7","R9"],"tags":["medical","med_high","surgery"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"repairLimb":true},"storageClass":"grid"},"M167":{"id":"M167","name":"一次性伪造防伪车辆翻牌组件","tier":"紫","w":2,"h":1,"kg":0.9,"price":2900,"img":"assets/loot/M167.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R3","R4","R8"],"tags":["industrial","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":0.92,"dirty":true,"useEffect":{"fieldTool":"M167"},"storageClass":"grid"},"M168":{"id":"M168","name":"耐极端严寒航空级密封轴承与齿轮箱件","tier":"紫","w":2,"h":1,"kg":2,"price":4200,"img":"assets/loot/M168.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R6"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M169":{"id":"M169","name":"高压输油管路合金智能压力阀芯","tier":"紫","w":1,"h":2,"kg":0.9,"price":4600,"img":"assets/loot/M169.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R8","R5"],"tags":["industrial","fuel","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M170":{"id":"M170","name":"精密光电导引头红外滤光镜片组","tier":"紫","w":1,"h":1,"kg":0.55,"price":3900,"img":"assets/loot/M170.jpg","cat":"electronics","funcClass":"optics_module","regions":["R2","R7"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M171":{"id":"M171","name":"高密度无线电伪装诱饵信标（3枚装）","tier":"紫","w":1,"h":1,"kg":0.55,"price":2600,"img":"assets/loot/M171.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R4","R7"],"tags":["electronics","intel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M171"},"storageClass":"grid"},"M172":{"id":"M172","name":"高纯度工业级镀金电子触点废料盒","tier":"紫","w":2,"h":1,"kg":0.9,"price":3800,"img":"assets/loot/M172.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R3","R4"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M173":{"id":"M173","name":"高纯钨铜合金枪管精密毛坯钢棒","tier":"紫","w":3,"h":1,"kg":5.5,"price":5400,"img":"assets/loot/M173.jpg","cat":"gunsmith_mat","funcClass":"gunsmith_mat","regions":["R5","R6"],"tags":["industrial","gunsmith"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.78,"storageClass":"grid"},"M174":{"id":"M174","name":"走私真空压缩高能军用自热口粮整箱（6份）","tier":"紫","w":2,"h":2,"kg":2.4,"price":1900,"img":"assets/loot/M174.jpg","cat":"food","funcClass":"ration_supply","regions":["R3","R6","R9"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":6,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":45,"restoreHydration":10},"storageClass":"grid"},"M175":{"id":"M175","name":"「圣棘」修女会手工精制浓缩止痛圣膏罐","tier":"紫","w":1,"h":1,"kg":0.22,"price":2800,"img":"assets/loot/M175.jpg","cat":"medical","funcClass":"medical_mid","regions":["R9","R3"],"tags":["medical","med_basic","painkiller"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"painkiller":true},"storageClass":"grid"},"M176":{"id":"M176","name":"军用级超长续航锂硫防爆战术电源块","tier":"紫","w":2,"h":1,"kg":0.9,"price":3100,"img":"assets/loot/M176.jpg","cat":"electronics","funcClass":"power_cell","regions":["R5","R8"],"tags":["electronics","battery","intel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M177":{"id":"M177","name":"高精度激光测距仪单筒模块（散件）","tier":"紫","w":1,"h":1,"kg":0.55,"price":4100,"img":"assets/loot/M177.jpg","cat":"electronics","funcClass":"optics_module","regions":["R2","R7"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M178":{"id":"M178","name":"未开封精密液压缓冲器修理包","tier":"紫","w":2,"h":1,"kg":2,"price":2700,"img":"assets/loot/M178.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M179":{"id":"M179","name":"涉密企业旧楼层纸质门禁布防蓝图卷筒","tier":"紫","w":2,"h":1,"kg":2,"price":4900,"img":"assets/loot/M179.jpg","cat":"industrial","funcClass":"industrial","regions":["R1","R2","R3"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M180":{"id":"M180","name":"高品质船用耐盐雾钢缆绞盘与静音滑轮组","tier":"紫","w":2,"h":2,"kg":3.6,"price":3300,"img":"assets/loot/M180.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M181":{"id":"M181","name":"「脊龙」外接散热硅胶导热管替换包","tier":"紫","w":1,"h":1,"kg":0.55,"price":3000,"img":"assets/loot/M181.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R3"],"tags":["electronics","antirej"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M182":{"id":"M182","name":"军规多接口枪械膛压与初速检测测速仪","tier":"紫","w":2,"h":1,"kg":0.9,"price":4400,"img":"assets/loot/M182.jpg","cat":"gunsmith_mat","funcClass":"gunsmith_mat","regions":["R2","R5"],"tags":["industrial","gunsmith"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.78,"storageClass":"grid"},"M183":{"id":"M183","name":"无烟碳纤微型无人机折叠电池与桨叶盒","tier":"紫","w":2,"h":1,"kg":0.9,"price":3700,"img":"assets/loot/M183.jpg","cat":"electronics","funcClass":"power_cell","regions":["R2","R6","R7"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M184":{"id":"M184","name":"军标 40mm 玻璃钢加密电子数据黑盒空壳","tier":"紫","w":1,"h":1,"kg":0.55,"price":2800,"img":"assets/loot/M184.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R2","R4"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M185":{"id":"M185","name":"北方矿业高纯稀土永磁钕铁硼块组","tier":"紫","w":2,"h":1,"kg":2,"price":4700,"img":"assets/loot/M185.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M186":{"id":"M186","name":"前代军用机械式夜视仪增像管核心（二代+）","tier":"紫","w":1,"h":1,"kg":0.55,"price":4900,"img":"assets/loot/M186.jpg","cat":"electronics","funcClass":"optics_module","regions":["R6","R7"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M187":{"id":"M187","name":"便携式电子锁密码暴力穷举解码器（旧款）","tier":"紫","w":1,"h":1,"kg":0.55,"price":5100,"img":"assets/loot/M187.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R3","R4"],"tags":["electronics","intel","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot","field_use"],"blackMarketMult":1.15,"dirty":true,"useEffect":{"tacticalUtility":"M187"},"storageClass":"grid"},"M188":{"id":"M188","name":"重型工业金刚石电动无齿锯片（3片装）","tier":"紫","w":2,"h":2,"kg":1.8,"price":3500,"img":"assets/loot/M188.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R5","R8"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M188"},"storageClass":"grid"},"M189":{"id":"M189","name":"白十字非处方级高纯度冻干白蛋白瓶","tier":"紫","w":1,"h":1,"kg":0.22,"price":4300,"img":"assets/loot/M189.jpg","cat":"medical","funcClass":"medical_mid","regions":["R1","R3","R9"],"tags":["medical","med_high"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M190":{"id":"M190","name":"红锚走私油库双联防爆手摇抽油泵组件","tier":"紫","w":2,"h":2,"kg":1.6,"price":3200,"img":"assets/loot/M190.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R8","R4"],"tags":["industrial","fuel","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M190"},"storageClass":"grid"},"M191":{"id":"M191","name":"工业级高纯度液态氮微型压力保鲜瓶","tier":"紫","w":1,"h":2,"kg":0.55,"price":4000,"img":"assets/loot/M191.jpg","cat":"medical","funcClass":"medical_mid","regions":["R2","R1"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","blacksite_upgrade","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M192":{"id":"M192","name":"黑市拆解 7.62mm 军用穿甲弹钨合金弹芯盒（100颗）","tier":"紫","w":1,"h":1,"kg":1.6,"price":4500,"img":"assets/loot/M192.jpg","cat":"ammo_mat","funcClass":"ammo_mat","regions":["R5","R7"],"tags":["industrial","ammo_ap"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.78,"dirty":true,"storageClass":"grid"},"M193":{"id":"M193","name":"精密防暴汽车轮毂锁与自动扎胎钉带组","tier":"紫","w":3,"h":1,"kg":1.25,"price":2900,"img":"assets/loot/M193.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R4","R8"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M193"},"storageClass":"grid"},"M194":{"id":"M194","name":"前代军区保密碎纸机未彻底销毁拼贴密件袋","tier":"紫","w":2,"h":1,"kg":0.9,"price":3900,"img":"assets/loot/M194.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R1","R3","R7"],"tags":["electronics","intel","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M195":{"id":"M195","name":"高压无线电电磁干扰微型诱爆器（半成品）","tier":"紫","w":1,"h":1,"kg":0.55,"price":3600,"img":"assets/loot/M195.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R7"],"tags":["electronics","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":1.15,"dirty":true,"storageClass":"grid"},"M196":{"id":"M196","name":"常规氯胺酮局部镇痛应急针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":1200,"img":"assets/loot/M196.jpg","cat":"stim","funcClass":"stim_blue","regions":["R1","R3","R9"],"tags":["stim","medical","med_basic","painkiller"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"durationMin":5,"painkillerLight":true,"afterEffect":"轻微头昏5分钟"},"storageClass":"grid"},"M197":{"id":"M197","name":"便携式野战肾上腺素抗休克基础针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":1450,"img":"assets/loot/M197.jpg","cat":"stim","funcClass":"stim_blue","regions":["R3","R7"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearShock":true,"preventFaint":true},"storageClass":"grid"},"M198":{"id":"M198","name":"廉价复方维生素-能量快速提神针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":950,"img":"assets/loot/M198.jpg","cat":"stim","funcClass":"stim_blue","regions":["R3","R4","R8"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearFatigueLight":true,"restoreStamina":30},"storageClass":"grid"},"M199":{"id":"M199","name":"老城黑诊所自制廉价凝血促凝针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":1100,"img":"assets/loot/M199.jpg","cat":"stim","funcClass":"stim_blue","regions":["R3","R4"],"tags":["stim","medical","med_basic","bleed"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"stopLightBleed":true},"storageClass":"grid"},"M200":{"id":"M200","name":"常规抗组胺与防吸入微尘舒缓针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":900,"img":"assets/loot/M200.jpg","cat":"stim","funcClass":"stim_blue","regions":["R5","R8"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearDustCough":true},"storageClass":"grid"},"M201":{"id":"M201","name":"基础解痉抗抽筋肌肉松弛针","tier":"蓝","w":1,"h":1,"kg":0.08,"price":1050,"img":"assets/loot/M201.jpg","cat":"stim","funcClass":"stim_blue","regions":["R6","R8"],"tags":["stim","medical","med_basic"],"sinks":["field_use","dept_barter","blacksite_craft","faction_contract","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.76,"useEffect":{"clearCramp":true},"storageClass":"grid"},"M202":{"id":"M202","name":"以色列军规加压止血绷带卷（2个装）","tier":"蓝","w":1,"h":1,"kg":0.22,"price":850,"img":"assets/loot/M202.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R7","R9"],"tags":["medical","med_basic","bleed"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":2,"blackMarketMult":0.74,"useEffect":{"stopBleed":true,"heavy":false},"storageClass":"grid"},"M203":{"id":"M203","name":"可塑铝芯战术骨折应急固定夹板","tier":"蓝","w":2,"h":1,"kg":0.55,"price":1150,"img":"assets/loot/M203.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R6","R7"],"tags":["medical","med_basic","surgery"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"repairLimb":true},"storageClass":"grid"},"M204":{"id":"M204","name":"CAT 旋转式单手战地动脉止血带","tier":"蓝","w":1,"h":1,"kg":0.22,"price":980,"img":"assets/loot/M204.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R4","R7"],"tags":["medical","med_basic","bleed"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"stopBleed":true,"heavy":true},"storageClass":"grid"},"M205":{"id":"M205","name":"防毒滤芯标准通用替换过滤罐（蓝标）","tier":"蓝","w":1,"h":1,"kg":0.22,"price":1300,"img":"assets/loot/M205.jpg","cat":"medical","funcClass":"medical_basic","regions":["R5","R8"],"tags":["medical","med_basic","hazmat"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M206":{"id":"M206","name":"军用碘伏与无菌酒精消毒湿巾大盒","tier":"蓝","w":1,"h":1,"kg":0.22,"price":650,"img":"assets/loot/M206.jpg","cat":"medical","funcClass":"medical_basic","regions":["R1","R3","R9"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M207":{"id":"M207","name":"便携式冷敷冰袋与扭伤加压胶布卷","tier":"蓝","w":1,"h":1,"kg":0.22,"price":600,"img":"assets/loot/M207.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R6","R9"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M208":{"id":"M208","name":"医用钛合金镊子与迷你清创手术剪套装","tier":"蓝","w":1,"h":1,"kg":0.22,"price":1400,"img":"assets/loot/M208.jpg","cat":"medical","funcClass":"medical_basic","regions":["R1","R3","R7"],"tags":["medical","med_basic","bleed","surgery"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"stopBleed":true,"heavy":false},"storageClass":"grid"},"M209":{"id":"M209","name":"老式玻璃瓶装高浓度医用过氧化氢溶液","tier":"蓝","w":1,"h":2,"kg":0.55,"price":780,"img":"assets/loot/M209.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R5"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M210":{"id":"M210","name":"便携式战地烧伤降温敷料贴片盒（4片）","tier":"蓝","w":1,"h":1,"kg":0.22,"price":1250,"img":"assets/loot/M210.jpg","cat":"medical","funcClass":"medical_basic","regions":["R5","R7"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":4,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M211":{"id":"M211","name":"民用加密双频手持对讲机（二手完好）","tier":"蓝","w":1,"h":2,"kg":0.9,"price":1650,"img":"assets/loot/M211.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R4","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M211"},"storageClass":"grid"},"M212":{"id":"M212","name":"高容量 20000mAh 三防太阳能应急充电宝","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1100,"img":"assets/loot/M212.jpg","cat":"electronics","funcClass":"power_cell","regions":["R3","R6","R8"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M212"},"storageClass":"grid"},"M213":{"id":"M213","name":"精密光纤熔接器备用电极与剥线钳盒","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1800,"img":"assets/loot/M213.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R3","R5"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M214":{"id":"M214","name":"工业级高抗扰网线测线仪与压线钳套组","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1400,"img":"assets/loot/M214.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R3","R4"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M215":{"id":"M215","name":"退役军用笔记本电脑固态硬盘（未解锁）","tier":"蓝","w":1,"h":1,"kg":0.55,"price":2100,"img":"assets/loot/M215.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R1","R2","R7"],"tags":["electronics","intel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M216":{"id":"M216","name":"便携式微型高清内窥镜蛇管探头","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1950,"img":"assets/loot/M216.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R3","R7"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M216"},"storageClass":"grid"},"M217":{"id":"M217","name":"老式电子万用表与精密电烙铁便携包","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1350,"img":"assets/loot/M217.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M218":{"id":"M218","name":"废弃监测站高敏红外人体感应探头模块","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1550,"img":"assets/loot/M218.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R5","R6"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M218"},"storageClass":"grid"},"M219":{"id":"M219","name":"船用高流明防水手摇/磁吸强光战术手电","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1200,"img":"assets/loot/M219.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R4","R6","R7"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M219"},"storageClass":"grid"},"M220":{"id":"M220","name":"拆解笔记本锂电芯与稳压降压主板模块","tier":"蓝","w":1,"h":1,"kg":0.55,"price":980,"img":"assets/loot/M220.jpg","cat":"electronics","funcClass":"power_cell","regions":["R3","R5"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M221":{"id":"M221","name":"耐高温屏蔽双绞线铜缆整盘（20米）","tier":"蓝","w":2,"h":2,"kg":1.6,"price":1150,"img":"assets/loot/M221.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M222":{"id":"M222","name":"报废无人机云台微型双轴高清摄像头","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1700,"img":"assets/loot/M222.jpg","cat":"electronics","funcClass":"optics_module","regions":["R2","R7"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M223":{"id":"M223","name":"军标 12V 车载点烟器逆变稳压转接盒","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1300,"img":"assets/loot/M223.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M224":{"id":"M224","name":"退役雷达面板纯铜镀银高频同轴接插件盒","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1600,"img":"assets/loot/M224.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R6"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M225":{"id":"M225","name":"通用型防尘防水强磁吸蓝牙信标追踪贴（无权限版）","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1500,"img":"assets/loot/M225.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R3","R4"],"tags":["electronics","intel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M225"},"storageClass":"grid"},"M226":{"id":"M226","name":"小型便携式 USB 硬件加密密钥狗","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1750,"img":"assets/loot/M226.jpg","cat":"electronics","funcClass":"intel_hardware","regions":["R1","R2"],"tags":["electronics","intel","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M227":{"id":"M227","name":"废墟搜出完整未损的工业级电容与晶振盒","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1050,"img":"assets/loot/M227.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M228":{"id":"M228","name":"高抗干扰车载磁吸长鞭通信天线","tier":"蓝","w":3,"h":1,"kg":1.25,"price":1450,"img":"assets/loot/M228.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R6","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M229":{"id":"M229","name":"军用枪管全口径通条与黄铜刷清洁工具箱","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1400,"img":"assets/loot/M229.jpg","cat":"gunsmith_mat","funcClass":"gunsmith_mat","regions":["R3","R5","R7"],"tags":["industrial","gunsmith","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.78,"useEffect":{"gearMaintenance":"M229"},"storageClass":"grid"},"M230":{"id":"M230","name":"高粘度耐高温枪械与导轨合成润滑脂罐","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1100,"img":"assets/loot/M230.jpg","cat":"gunsmith_mat","funcClass":"gunsmith_mat","regions":["R5","R7"],"tags":["industrial","gunsmith","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.78,"useEffect":{"gearMaintenance":"M230"},"storageClass":"grid"},"M231":{"id":"M231","name":"车载防爆快速补胎胶条与便携气泵套装","tier":"蓝","w":2,"h":2,"kg":3.6,"price":1600,"img":"assets/loot/M231.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M231"},"storageClass":"grid"},"M232":{"id":"M232","name":"精密内六角与梅花军用枪械专用扭力螺丝刀组","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1500,"img":"assets/loot/M232.jpg","cat":"gunsmith_mat","funcClass":"gunsmith_mat","regions":["R2","R3","R5"],"tags":["industrial","gunsmith","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.78,"storageClass":"grid"},"M233":{"id":"M233","name":"耐高压氟橡胶 O 型密封圈与弹簧备件箱","tier":"蓝","w":1,"h":1,"kg":0.55,"price":950,"img":"assets/loot/M233.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R5","R8"],"tags":["industrial","fuel","tool","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M234":{"id":"M234","name":"高强度冷焊 AB 金属修补泥（快干抗压）","tier":"蓝","w":1,"h":1,"kg":0.55,"price":880,"img":"assets/loot/M234.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M235":{"id":"M235","name":"轻型液压千斤顶与汽车应急搭火线袋","tier":"蓝","w":2,"h":2,"kg":4.6,"price":1550,"img":"assets/loot/M235.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M236":{"id":"M236","name":"高纯度白钨铜精密电火花加工电极棒","tier":"蓝","w":2,"h":1,"kg":2,"price":1850,"img":"assets/loot/M236.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R6"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M237":{"id":"M237","name":"便携式手持迷你砂轮磨光机（电池款）","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1700,"img":"assets/loot/M237.jpg","cat":"electronics","funcClass":"power_cell","regions":["R3","R5"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M238":{"id":"M238","name":"高标号航空煤油与重型引擎积碳清洗剂罐","tier":"蓝","w":1,"h":2,"kg":0.9,"price":1100,"img":"assets/loot/M238.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R2","R5","R8"],"tags":["industrial","fuel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M239":{"id":"M239","name":"不锈钢微型高强度棘轮捆扎带与钢扣（4套）","tier":"蓝","w":2,"h":1,"kg":2,"price":920,"img":"assets/loot/M239.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M240":{"id":"M240","name":"耐腐蚀船舶用高纯锌阳极防锈牺牲块","tier":"蓝","w":2,"h":1,"kg":2,"price":1350,"img":"assets/loot/M240.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R9"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M241":{"id":"M241","name":"军标 5L 可折叠便携加厚应急防爆油袋","tier":"蓝","w":2,"h":2,"kg":0.8,"price":1200,"img":"assets/loot/M241.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R6","R8"],"tags":["industrial","fuel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M241"},"storageClass":"grid"},"M242":{"id":"M242","name":"高精度工业数显游标卡尺（民用完好）","tier":"蓝","w":2,"h":1,"kg":2,"price":1250,"img":"assets/loot/M242.jpg","cat":"industrial","funcClass":"industrial","regions":["R2","R3","R5"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M243":{"id":"M243","name":"防爆型便携式煤油/气体微型喷灯头与气罐","tier":"蓝","w":1,"h":2,"kg":0.9,"price":1050,"img":"assets/loot/M243.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R6","R8"],"tags":["industrial","fuel","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M244":{"id":"M244","name":"优质高碳钢备用折叠多功能工兵铲头（无长柄）","tier":"蓝","w":2,"h":2,"kg":3.6,"price":1150,"img":"assets/loot/M244.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R7"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M244"},"storageClass":"grid"},"M245":{"id":"M245","name":"纯铜散热片与导热硅脂维修小套装","tier":"蓝","w":1,"h":1,"kg":0.55,"price":990,"img":"assets/loot/M245.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R2","R3"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M246":{"id":"M246","name":"双头高碳钢撬棍与防滑重型锤（短款）","tier":"蓝","w":3,"h":1,"kg":2.6,"price":1300,"img":"assets/loot/M246.jpg","cat":"tactical_tool","funcClass":"tactical_tool","regions":["R3","R5","R7"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M246"},"storageClass":"grid"},"M247":{"id":"M247","name":"耐酸碱玻璃钢化学试验密封采样瓶组（4只）","tier":"蓝","w":2,"h":1,"kg":0.9,"price":1180,"img":"assets/loot/M247.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R5","R8"],"tags":["industrial","fuel","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M248":{"id":"M248","name":"大型货运铁皮箱液压剪封钳（封条压制钳）","tier":"蓝","w":2,"h":1,"kg":2,"price":1650,"img":"assets/loot/M248.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R8"],"tags":["industrial","tool","hardware","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","black_market_hot"],"blackMarketMult":0.92,"dirty":true,"storageClass":"grid"},"M249":{"id":"M249","name":"高韧性凯夫拉防割修补补丁片与强力胶管","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1450,"img":"assets/loot/M249.jpg","cat":"armor_mat","funcClass":"armor_mat","regions":["R3","R7"],"tags":["industrial","armor_high","repair_high"],"sinks":["blacksite_craft","dept_barter","faction_contract","mercury_exchange","blacksite_upgrade","field_use"],"blackMarketMult":0.78,"useEffect":{"gearMaintenance":"M249"},"storageClass":"grid"},"M250":{"id":"M250","name":"优质精密小型气动喷漆枪与消光黑模型漆罐","tier":"蓝","w":2,"h":1,"kg":2,"price":1350,"img":"assets/loot/M250.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M251":{"id":"M251","name":"新科尔基斯免税店正装苏格兰单一麦芽威士忌","tier":"蓝","w":1,"h":2,"kg":1.05,"price":2400,"img":"assets/loot/M251.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R1"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":true,"moraleBoost":true},"storageClass":"grid"},"M252":{"id":"M252","name":"银湾金融街手冲精品极浅烘咖啡豆铝罐","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1350,"img":"assets/loot/M252.jpg","cat":"food","funcClass":"ration_supply","regions":["R1","R2"],"tags":["food","luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreHydration":25,"clearFatigue":true,"moraleBoost":true,"alertBonus":1,"durationMin":120},"storageClass":"grid"},"M253":{"id":"M253","name":"白鲸湾企业食堂真空浓缩营养高蛋白代餐棒箱","tier":"蓝","w":2,"h":1,"kg":0.85,"price":1200,"img":"assets/loot/M253.jpg","cat":"food","funcClass":"ration_supply","regions":["R2"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":32},"storageClass":"grid"},"M254":{"id":"M254","name":"老城「大胡子」手工调配浓缩薄荷烟油与铜打火机","tier":"蓝","w":1,"h":1,"kg":0.65,"price":1550,"img":"assets/loot/M254.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R3"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M255":{"id":"M255","name":"格奥尔基百年糖果作坊铁盒装黑榛子巧克力","tier":"蓝","w":2,"h":1,"kg":1.05,"price":1150,"img":"assets/loot/M255.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R3","R9"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":22,"moraleBoost":true},"storageClass":"grid"},"M256":{"id":"M256","name":"红锚水手特供烈性朗姆酒陶土扁瓶","tier":"蓝","w":1,"h":2,"kg":1.05,"price":1600,"img":"assets/loot/M256.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R4"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreHydration":-5,"moraleBoost":true,"painkillerLight":true,"durationMin":30,"afterEffect":"烈酒轻度利尿（口渴 -5）"},"storageClass":"grid"},"M257":{"id":"M257","name":"海峡深水捕捞烟熏海鳟鱼金属大罐头（3罐）","tier":"蓝","w":2,"h":1,"kg":0.85,"price":1100,"img":"assets/loot/M257.jpg","cat":"food","funcClass":"ration_supply","regions":["R4","R9"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":3,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":35},"storageClass":"grid"},"M258":{"id":"M258","name":"沃尔科夫工人老牌浓郁黑麦烈性啤酒整组（4罐）","tier":"蓝","w":2,"h":1,"kg":1.05,"price":980,"img":"assets/loot/M258.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R5"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":4,"blackMarketMult":0.72,"useEffect":{"restoreHydration":20,"restoreEnergy":10,"moraleBoost":true},"storageClass":"grid"},"M259":{"id":"M259","name":"废墟车间搜出的苏联时期机械发条桌面闹钟","tier":"蓝","w":1,"h":1,"kg":0.55,"price":1750,"img":"assets/loot/M259.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R7"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M260":{"id":"M260","name":"喀拉山牧民风干高盐腌牦牛肉干真空大包","tier":"蓝","w":2,"h":1,"kg":0.85,"price":1300,"img":"assets/loot/M260.jpg","cat":"food","funcClass":"ration_supply","regions":["R6"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":38,"restoreHydration":-5},"storageClass":"grid"},"M261":{"id":"M261","name":"北境野生雪松针叶浓缩润喉维C草药糖罐","tier":"蓝","w":1,"h":1,"kg":0.65,"price":1050,"img":"assets/loot/M261.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R6"],"tags":["regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":true,"moraleBoost":false},"storageClass":"grid"},"M262":{"id":"M262","name":"灰河前线士兵私藏手工黄铜雕刻火柴盒","tier":"蓝","w":1,"h":1,"kg":0.65,"price":1900,"img":"assets/loot/M262.jpg","cat":"vintage","funcClass":"vintage_collectible","regions":["R7"],"tags":["collectible","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M263":{"id":"M263","name":"前线配发真空无烟红茶砖与便携金属滤茶球","tier":"蓝","w":1,"h":1,"kg":0.65,"price":1150,"img":"assets/loot/M263.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R7","R6"],"tags":["regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreHydration":30,"moraleBoost":true},"storageClass":"grid"},"M264":{"id":"M264","name":"萨尔马特油原牧区特制咸味骆驼奶干礼盒","tier":"蓝","w":2,"h":1,"kg":1.05,"price":1250,"img":"assets/loot/M264.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R8"],"tags":["regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":26},"storageClass":"grid"},"M265":{"id":"M265","name":"戈壁集市手工锤打紫铜小茶壶与托盘","tier":"蓝","w":2,"h":2,"kg":1.85,"price":2200,"img":"assets/loot/M265.jpg","cat":"vintage","funcClass":"vintage_collectible","regions":["R8"],"tags":["collectible","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M266":{"id":"M266","name":"科尔基斯南岸庄园初榨特级黑松露橄榄油瓶","tier":"蓝","w":1,"h":2,"kg":0.85,"price":1950,"img":"assets/loot/M266.jpg","cat":"food","funcClass":"ration_supply","regions":["R9","R1"],"tags":["food","luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M267":{"id":"M267","name":"「圣棘」修女会烘焙无添加核桃黑麦压缩面包","tier":"蓝","w":2,"h":1,"kg":0.85,"price":900,"img":"assets/loot/M267.jpg","cat":"food","funcClass":"ration_supply","regions":["R9"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":32},"storageClass":"grid"},"M268":{"id":"M268","name":"战前黑胶唱片（阿斯帕拉交响乐团绝版盒装）","tier":"蓝","w":2,"h":2,"kg":1.85,"price":2300,"img":"assets/loot/M268.jpg","cat":"vintage","funcClass":"vintage_collectible","regions":["R1","R3","R9"],"tags":["luxury","collectible","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M269":{"id":"M269","name":"前代军用纯铜机械防水指针气压计（老式）","tier":"蓝","w":1,"h":1,"kg":0.65,"price":1800,"img":"assets/loot/M269.jpg","cat":"vintage","funcClass":"vintage_collectible","regions":["R6","R4"],"tags":["collectible","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M270":{"id":"M270","name":"高档红木小盒装手卷古巴走私雪茄（5支）","tier":"蓝","w":2,"h":1,"kg":1.05,"price":2600,"img":"assets/loot/M270.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R4","R9","R1"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use","black_market_hot"],"durKind":"uses","durMax":5,"blackMarketMult":0.72,"dirty":true,"useEffect":{"restoreEnergy":true,"moraleBoost":true},"storageClass":"grid"},"M271":{"id":"M271","name":"高粘性工业银灰布基管道胶带卷","tier":"绿","w":1,"h":1,"kg":0.55,"price":280,"img":"assets/loot/M271.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5","R8","R2"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M272":{"id":"M272","name":"重型黑色尼龙自锁战术扎带（50根捆）","tier":"绿","w":1,"h":1,"kg":1.2,"price":220,"img":"assets/loot/M272.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R4","R7","R2"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M273":{"id":"M273","name":"防锈公制不锈钢内六角螺丝螺母杂件盒","tier":"绿","w":1,"h":1,"kg":1.2,"price":310,"img":"assets/loot/M273.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M274":{"id":"M274","name":"废弃拆机高纯度多股细铜线团","tier":"绿","w":1,"h":1,"kg":0.55,"price":350,"img":"assets/loot/M274.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5","R6","R2"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M275":{"id":"M275","name":"常见 5 号碱性干电池排装（8节）","tier":"绿","w":1,"h":1,"kg":0.55,"price":240,"img":"assets/loot/M275.jpg","cat":"electronics","funcClass":"power_cell","regions":["R3","R6","R9","R2"],"tags":["electronics","battery"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M276":{"id":"M276","name":"过期不久但仍可食用的军用高密度压缩饼干块","tier":"绿","w":1,"h":1,"kg":0.55,"price":180,"img":"assets/loot/M276.jpg","cat":"food","funcClass":"ration_supply","regions":["R3","R6","R7"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":28},"storageClass":"grid"},"M277":{"id":"M277","name":"军标二氧化氯野外紧急饮水净化药片板（20片）","tier":"绿","w":1,"h":1,"kg":0.55,"price":260,"img":"assets/loot/M277.jpg","cat":"food","funcClass":"ration_supply","regions":["R6","R7","R8"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid","useEffect":{"restoreHydration":35,"purifyWater":true}},"M278":{"id":"M278","name":"普通卷装医用脱脂无菌纱布卷（2卷）","tier":"绿","w":1,"h":1,"kg":0.22,"price":210,"img":"assets/loot/M278.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R7","R9"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":2,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M279":{"id":"M279","name":"非处方普通布洛芬止痛胶囊铝箔板","tier":"绿","w":1,"h":1,"kg":0.22,"price":190,"img":"assets/loot/M279.jpg","cat":"medical","funcClass":"medical_basic","regions":["R1","R3","R9","R2"],"tags":["medical","med_basic","painkiller"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":4,"blackMarketMult":0.74,"useEffect":{"painkiller":true},"storageClass":"grid"},"M280":{"id":"M280","name":"通用汽车发动机火花塞（2枚全新盒装）","tier":"绿","w":1,"h":1,"kg":1.2,"price":380,"img":"assets/loot/M280.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M281":{"id":"M281","name":"1L 塑料壶装半合成汽车机油（未拆封）","tier":"绿","w":1,"h":2,"kg":1.05,"price":420,"img":"assets/loot/M281.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R5","R8"],"tags":["industrial","fuel","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M282":{"id":"M282","name":"廉价本土红旗牌过滤嘴硬盒香烟（整条未拆？单盒x3）","tier":"绿","w":1,"h":1,"kg":0.65,"price":320,"img":"assets/loot/M282.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R3","R4","R7"],"tags":["luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":true,"moraleBoost":true},"storageClass":"grid"},"M283":{"id":"M283","name":"一次性防风砂轮打火机（2枚装）","tier":"绿","w":1,"h":1,"kg":1.2,"price":120,"img":"assets/loot/M283.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R8","R9"],"tags":["industrial","tool","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M283"},"storageClass":"grid"},"M284":{"id":"M284","name":"军用 12 小时夜间化学荧光棒（红绿双色 4 支）","tier":"绿","w":1,"h":1,"kg":0.55,"price":290,"img":"assets/loot/M284.jpg","cat":"electronics","funcClass":"optics_module","regions":["R4","R6","R7","R2"],"tags":["electronics","optics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.72,"useEffect":{"tacticalUtility":"M284"},"storageClass":"grid"},"M285":{"id":"M285","name":"大卷工业加厚黑色防刺穿垃圾袋（10枚装）","tier":"绿","w":1,"h":1,"kg":1.2,"price":160,"img":"assets/loot/M285.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M286":{"id":"M286","name":"耐用全钢折叠小美工刀与备用刀片盒","tier":"绿","w":1,"h":1,"kg":1.2,"price":340,"img":"assets/loot/M286.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5","R8","R2"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M286"},"storageClass":"grid"},"M287":{"id":"M287","name":"500ml 密封塑料瓶装干净矿泉水（2瓶）","tier":"绿","w":1,"h":2,"kg":1.05,"price":150,"img":"assets/loot/M287.jpg","cat":"food","funcClass":"ration_supply","regions":["R1","R3","R9","R2"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":2,"blackMarketMult":0.72,"useEffect":{"restoreHydration":45},"storageClass":"grid"},"M288":{"id":"M288","name":"耐高温棕色电工绝缘胶布（3卷装）","tier":"绿","w":1,"h":1,"kg":0.55,"price":230,"img":"assets/loot/M288.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5","R2"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M289":{"id":"M289","name":"生锈但可用的大号重型开口扳手","tier":"绿","w":2,"h":1,"kg":1.2,"price":390,"img":"assets/loot/M289.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R5","R8"],"tags":["industrial","fuel","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M290":{"id":"M290","name":"废弃冰箱拆出的铜质毛细制冷细管盘","tier":"绿","w":2,"h":1,"kg":2,"price":460,"img":"assets/loot/M290.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M291":{"id":"M291","name":"罐装高能量速溶黑咖啡铁罐（小罐）","tier":"绿","w":1,"h":1,"kg":0.55,"price":300,"img":"assets/loot/M291.jpg","cat":"food","funcClass":"ration_supply","regions":["R1","R3","R4","R2"],"tags":["food","luxury","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreHydration":20,"clearFatigueLight":true,"moraleBoost":true,"alertBonus":1,"durationMin":90},"storageClass":"grid"},"M292":{"id":"M292","name":"塑料壳 10 米耐拉钢尺卷尺","tier":"绿","w":1,"h":1,"kg":1.2,"price":220,"img":"assets/loot/M292.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M293":{"id":"M293","name":"老式便携折叠不锈钢固体酒精炉与燃料块（4块）","tier":"绿","w":1,"h":1,"kg":1.2,"price":360,"img":"assets/loot/M293.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R7"],"tags":["industrial","fuel"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M293"},"storageClass":"grid"},"M294":{"id":"M294","name":"工业级强力透明 502 快干瞬粘胶水（3支盒装）","tier":"绿","w":1,"h":1,"kg":1.2,"price":270,"img":"assets/loot/M294.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5","R2"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M295":{"id":"M295","name":"老式防水塑料火柴盒与粗砂擦纸","tier":"绿","w":1,"h":1,"kg":0.65,"price":150,"img":"assets/loot/M295.jpg","cat":"specialty","funcClass":"social_luxury","regions":["R4","R6"],"tags":["collectible","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation"],"blackMarketMult":0.72,"storageClass":"grid"},"M296":{"id":"M296","name":"散装 10 克装高纯度焊接松香助焊膏盒","tier":"绿","w":1,"h":1,"kg":0.55,"price":250,"img":"assets/loot/M296.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R3","R5","R2"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M297":{"id":"M297","name":"普通黑色塑料双面网格空零件收纳盒","tier":"绿","w":2,"h":1,"kg":2,"price":240,"img":"assets/loot/M297.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5","R2"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M298":{"id":"M298","name":"无标号廉价肉类混杂红油午餐肉方罐头","tier":"绿","w":1,"h":1,"kg":0.55,"price":210,"img":"assets/loot/M298.jpg","cat":"food","funcClass":"ration_supply","regions":["R3","R7","R8"],"tags":["food","regional_specialty"],"sinks":["faction_gift","dept_barter","mercury_exchange","org_liquidation","field_use"],"durKind":"uses","durMax":1,"blackMarketMult":0.72,"useEffect":{"restoreEnergy":30},"storageClass":"grid"},"M299":{"id":"M299","name":"工业级砂纸与细目钢丝球擦拭包","tier":"绿","w":1,"h":1,"kg":1.2,"price":180,"img":"assets/loot/M299.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M300":{"id":"M300","name":"耐寒橡胶高弹力弹弓与钢珠小布袋","tier":"绿","w":1,"h":1,"kg":1.2,"price":280,"img":"assets/loot/M300.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R6"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M300"},"storageClass":"grid"},"M301":{"id":"M301","name":"便携塑料壳老式指南针（基础民用）","tier":"绿","w":1,"h":1,"kg":1.2,"price":290,"img":"assets/loot/M301.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R8"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M301"},"storageClass":"grid"},"M302":{"id":"M302","name":"瓶装强效工业级除锈防松渗透喷剂","tier":"绿","w":1,"h":2,"kg":2,"price":410,"img":"assets/loot/M302.jpg","cat":"industrial","funcClass":"industrial","regions":["R5","R6","R8"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M303":{"id":"M303","name":"家用小型 8GB 老式 USB-A 塑料优盘","tier":"绿","w":1,"h":1,"kg":0.55,"price":330,"img":"assets/loot/M303.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R1","R3","R2"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M304":{"id":"M304","name":"双头强力铝制高频金属求生口哨","tier":"绿","w":1,"h":1,"kg":1.2,"price":190,"img":"assets/loot/M304.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R4"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M304"},"storageClass":"grid"},"M305":{"id":"M305","name":"工业级蓝色厚玻璃真空保险管一排（10支）","tier":"绿","w":1,"h":1,"kg":0.55,"price":260,"img":"assets/loot/M305.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R6","R2"],"tags":["electronics","contraband"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M306":{"id":"M306","name":"废弃办公室搜出的高强度不锈钢裁纸剪刀","tier":"绿","w":1,"h":1,"kg":0.22,"price":200,"img":"assets/loot/M306.jpg","cat":"medical","funcClass":"medical_basic","regions":["R1","R3","R2"],"tags":["medical","med_basic","bleed"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"stopBleed":true,"heavy":false},"storageClass":"grid"},"M307":{"id":"M307","name":"3 米长高强度防滑编织荧光伞绳卷","tier":"绿","w":1,"h":1,"kg":1.2,"price":310,"img":"assets/loot/M307.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R7"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M307"},"storageClass":"grid"},"M308":{"id":"M308","name":"超市搜出的廉价高度伏特加塑料扁壶（350ml）","tier":"绿","w":1,"h":1,"kg":0.22,"price":360,"img":"assets/loot/M308.jpg","cat":"medical","funcClass":"medical_basic","regions":["R3","R5","R7"],"tags":["medical","med_basic"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M309":{"id":"M309","name":"未开封纯棉压缩一次性毛巾方块（10粒装）","tier":"绿","w":1,"h":1,"kg":1.2,"price":170,"img":"assets/loot/M309.jpg","cat":"industrial","funcClass":"industrial","regions":["R1","R3","R9","R2"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M310":{"id":"M310","name":"高亮度红色折叠反光路障三角警示牌（便携小号）","tier":"绿","w":2,"h":1,"kg":2,"price":250,"img":"assets/loot/M310.jpg","cat":"industrial","funcClass":"industrial","regions":["R8","R4"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M311":{"id":"M311","name":"粗制黑铁铸造机械门插销与重型挂锁体（无原配钥匙）","tier":"绿","w":1,"h":1,"kg":1.2,"price":370,"img":"assets/loot/M311.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M312":{"id":"M312","name":"普通带刻度玻璃量杯与塑料漏斗组合","tier":"绿","w":1,"h":1,"kg":0.55,"price":210,"img":"assets/loot/M312.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R8","R5"],"tags":["industrial","fuel","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M313":{"id":"M313","name":"单支独立包装高浓度葡萄糖口服液安瓿（5支）","tier":"绿","w":1,"h":1,"kg":1.2,"price":280,"img":"assets/loot/M313.jpg","cat":"industrial","funcClass":"industrial","regions":["R1","R3","R9","R2"],"tags":["industrial"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M314":{"id":"M314","name":"汽车拆下来的铜芯直流继电器方盒（2个）","tier":"绿","w":1,"h":1,"kg":0.55,"price":320,"img":"assets/loot/M314.jpg","cat":"electronics","funcClass":"electronics_part","regions":["R5","R8"],"tags":["electronics"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.72,"storageClass":"grid"},"M315":{"id":"M315","name":"普通帆布小号腰间通用工具收纳卷包（空包，非穿搭）","tier":"绿","w":2,"h":1,"kg":2,"price":350,"img":"assets/loot/M315.jpg","cat":"industrial","funcClass":"industrial","regions":["R3","R5"],"tags":["industrial","tool","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M316":{"id":"M316","name":"瓶装工业级强力去油污洗手磨砂膏罐","tier":"绿","w":1,"h":1,"kg":0.55,"price":230,"img":"assets/loot/M316.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R5","R8"],"tags":["industrial","fuel","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M317":{"id":"M317","name":"普通老式弹簧机械拉力秤（最大称重 25kg）","tier":"绿","w":1,"h":1,"kg":1.2,"price":260,"img":"assets/loot/M317.jpg","cat":"industrial","funcClass":"industrial","regions":["R4","R5"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange"],"blackMarketMult":0.68,"storageClass":"grid"},"M318":{"id":"M318","name":"未拆封民用级高效活性炭防尘鼻塞滤棉盒","tier":"绿","w":1,"h":1,"kg":0.22,"price":220,"img":"assets/loot/M318.jpg","cat":"medical","funcClass":"medical_basic","regions":["R5","R8"],"tags":["medical","med_basic","hazmat"],"sinks":["field_use","blacksite_craft","faction_contract","dept_barter","mercury_exchange"],"durKind":"uses","durMax":1,"blackMarketMult":0.74,"useEffect":{"medicalSupport":true},"storageClass":"grid"},"M319":{"id":"M319","name":"高强度陶瓷研磨小磨石与修刃油石块","tier":"绿","w":1,"h":1,"kg":0.55,"price":310,"img":"assets/loot/M319.jpg","cat":"fuel_chem","funcClass":"fuel_chem","regions":["R6","R7"],"tags":["industrial","fuel","tool"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M319"},"storageClass":"grid"},"M320":{"id":"M320","name":"黑市散装未印刷金属军用铝饭盒（带扣）","tier":"绿","w":2,"h":1,"kg":2,"price":340,"img":"assets/loot/M320.jpg","cat":"industrial","funcClass":"industrial","regions":["R6","R7"],"tags":["industrial","hardware"],"sinks":["blacksite_upgrade","blacksite_craft","dept_barter","faction_contract","mercury_exchange","field_use"],"blackMarketMult":0.68,"useEffect":{"fieldTool":"M320"},"storageClass":"grid"}},"throwables":{"THROW_FRAG":{"id":"THROW_FRAG","name":"破片手雷","tier":"蓝","w":1,"h":1,"kg":0.42,"price":480,"cat":"throwable","durKind":"uses","durMax":1,"dmg":145,"pen":22,"blastRadiusM":5,"bleedChance":0.75,"tags":["throwable","explosive"],"img":"assets/throwables/THROW_FRAG.jpg"},"THROW_SMOKE":{"id":"THROW_SMOKE","name":"战术烟雾弹","tier":"绿","w":1,"h":1,"kg":0.38,"price":320,"cat":"throwable","durKind":"uses","durMax":1,"smokeDurationBeats":3,"smokeRadiusM":8,"tags":["throwable","smoke"],"img":"assets/throwables/THROW_SMOKE.jpg"},"THROW_FLASH":{"id":"THROW_FLASH","name":"震撼闪光弹","tier":"蓝","w":1,"h":1,"kg":0.35,"price":390,"cat":"throwable","durKind":"uses","durMax":1,"stunBeats":2,"flashRadiusM":7,"tags":["throwable","flash"],"img":"assets/throwables/THROW_FLASH.jpg"}},"special_items":{"MAINT_PACK":{"id":"MAINT_PACK","name":"设施维护包","tier":"蓝","w":1,"h":1,"kg":0.8,"price":520,"cat":"facility_mat","tags":["facility_mat","industrial","electronics"],"description":"由屏蔽排线与高容锂电芯组装的通用据点维护耗材，可用于设施升级、后勤服务槽与老城维护委托。","img":"assets/terminals_vouchers/MAINT_PACK.jpg","storageClass":"grid","gridless":false},"SERVICE_VOUCHER":{"id":"SERVICE_VOUCHER","name":"后勤服务券","tier":"蓝","w":2,"h":1,"kg":0.02,"price":600,"cat":"service_voucher","gridless":true,"tags":["voucher","service_voucher"],"description":"存放在凭证栏不占背包格位，可抵扣一次后勤服务槽的设施维护包与 60 SDU 费用。","img":"assets/terminals_vouchers/SERVICE_VOUCHER.jpg","storageClass":"collection"},"ATT_CR_OILCAN":{"id":"ATT_CR_OILCAN","name":"机油滤清器消音罐","tier":"绿","w":2,"h":1,"kg":0.38,"price":650,"cat":"attachment","partId":"cr_muz_oilcan","glyph":"muzzle","storageClass":"grid","gridless":false},"ATT_CR_SOUP":{"id":"ATT_CR_SOUP","name":"罐头制退器","tier":"绿","w":1,"h":1,"kg":0.1,"price":280,"cat":"attachment","partId":"cr_muz_soup","glyph":"muzzle","storageClass":"grid","gridless":false},"ATT_CR_BINOC":{"id":"ATT_CR_BINOC","name":"半边望远镜改瞄镜","tier":"绿","w":2,"h":1,"kg":0.5,"price":420,"cat":"attachment","partId":"cr_opt_binoc","glyph":"optic","storageClass":"grid","gridless":false},"ATT_CR_PIPE_HG":{"id":"ATT_CR_PIPE_HG","name":"水管喉箍护木","tier":"绿","w":3,"h":1,"kg":0.25,"price":180,"cat":"attachment","partId":"cr_hg_pipe","glyph":"handguard","storageClass":"grid","gridless":false},"ATT_CR_STOCK":{"id":"ATT_CR_STOCK","name":"钢管焊接枪托","tier":"绿","w":3,"h":1,"kg":0.6,"price":220,"cat":"attachment","partId":"cr_stock_pipe","glyph":"stock","storageClass":"grid","gridless":false},"ATT_OPT_THERM":{"id":"ATT_OPT_THERM","name":"复合热成像瞄具","tier":"金","w":2,"h":1,"kg":0.62,"price":9800,"cat":"attachment","partId":"op_therm","glyph":"optic","storageClass":"grid","gridless":false},"ATT_PEQ":{"id":"ATT_PEQ","name":"PEQ 红外激光指示器","tier":"紫","w":2,"h":1,"kg":0.2,"price":1650,"cat":"attachment","partId":"ar_dev_peq","glyph":"side","storageClass":"grid","gridless":false},"ATT_M4_SUPP":{"id":"ATT_M4_SUPP","name":"5.56 战术快拆消音筒","tier":"紫","w":2,"h":1,"kg":0.44,"price":2400,"cat":"attachment","partId":"mz_556_supp","glyph":"muzzle","storageClass":"grid","gridless":false}},"meta_economy":{"organizations":[{"id":"M01","name":"霜狼国际","shortName":"霜狼","region":"R5","specialtyDepts":["combat","logistics"],"extraDiscount":0.1,"description":"重火力与山地防务起家的硬派雇佣兵团，偏爱重甲、7.62/6.5 高穿弹与车队护航合同。","ranks":[{"rank":1,"code":"R1","title":"合同步兵","meritReq":0,"repReq":0,"weeklySalary":6400,"insuranceTier":"basic","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"突击组长","meritReq":250,"repReq":20,"weeklySalary":13400,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"重装骨干","meritReq":750,"repReq":50,"weeklySalary":29000,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"战区队长","meritReq":1800,"repReq":80,"weeklySalary":52800,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"M02","name":"折翼天使","shortName":"折翼","region":"R2","specialtyDepts":["tactical","rnd"],"extraDiscount":0.1,"description":"驻扎白鲸湾外围的高机动特种外勤团，精于推进机动、精准渗透与先进光电装备测试。","ranks":[{"rank":1,"code":"R1","title":"外勤见习","meritReq":0,"repReq":0,"weeklySalary":7200,"insuranceTier":"basic","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"机动干员","meritReq":280,"repReq":22,"weeklySalary":15100,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"特勤先锋","meritReq":820,"repReq":52,"weeklySalary":32000,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"翼长","meritReq":1950,"repReq":82,"weeklySalary":59400,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"M03","name":"铁砧安保","shortName":"铁砧","region":"R3","specialtyDepts":["combat","logistics"],"extraDiscount":0.08,"description":"扎根格奥尔基老城与克拉托沃公路网的务实安保公会，以稳健押运、耐用装具与高性价比著称。","ranks":[{"rank":1,"code":"R1","title":"押运员","meritReq":0,"repReq":0,"weeklySalary":5800,"insuranceTier":"basic","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"护航班长","meritReq":220,"repReq":18,"weeklySalary":12200,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"防务主管","meritReq":680,"repReq":45,"weeklySalary":26000,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"铁砧执事","meritReq":1600,"repReq":75,"weeklySalary":48400,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"M04","name":"夜枭战术组","shortName":"夜枭","region":"R6","specialtyDepts":["tactical","rnd"],"extraDiscount":0.1,"description":"专攻夜间渗透、电子对抗、门禁情报与微声作战的小规模精锐战术组。","ranks":[{"rank":1,"code":"R1","title":"哨探","meritReq":0,"repReq":0,"weeklySalary":6800,"insuranceTier":"basic","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"渗透手","meritReq":260,"repReq":20,"weeklySalary":14300,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"暗夜特工","meritReq":780,"repReq":50,"weeklySalary":30500,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"夜枭指挥","meritReq":1850,"repReq":80,"weeklySalary":56100,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"M05","name":"红锚船帮","shortName":"红锚","region":"R4","specialtyDepts":["logistics","tactical"],"extraDiscount":0.09,"description":"盘踞红锚港区与海峡航线的走私航运帮会，掌握水路转运、反追踪器材与暗盘销赃网络。","ranks":[{"rank":1,"code":"R1","title":"码头跑手","meritReq":0,"repReq":0,"weeklySalary":6000,"insuranceTier":"none","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"夜航舵手","meritReq":240,"repReq":20,"weeklySalary":13000,"insuranceTier":"basic","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"船坞管事","meritReq":720,"repReq":48,"weeklySalary":28000,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"红锚大副","meritReq":1700,"repReq":78,"weeklySalary":51700,"insuranceTier":"priority","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"W06","name":"荆棘圣母修道会","shortName":"圣棘","region":"R9","specialtyDepts":["medical","logistics"],"extraDiscount":0.12,"description":"扼守圣棘山与南岸医疗救济通道的武装修会，以手作圣膏绷带、平价医护与耕战防具闻名。","ranks":[{"rank":1,"code":"R1","title":"护路义工","meritReq":0,"repReq":0,"weeklySalary":5400,"insuranceTier":"basic","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"圣膏救护员","meritReq":220,"repReq":20,"weeklySalary":11800,"insuranceTier":"standard","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"守誓护卫","meritReq":660,"repReq":48,"weeklySalary":25000,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"荆棘巡礼官","meritReq":1550,"repReq":76,"weeklySalary":46200,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]},{"id":"C_CORP","name":"巨企外勤编","shortName":"巨企","region":"R1","specialtyDepts":["rnd","combat","medical"],"extraDiscount":0.1,"description":"新科尔基斯与白鲸湾五大企业联合签发的正式外勤合同编，待遇优厚但纪律严苛，直通尖端军工研发线。","ranks":[{"rank":1,"code":"R1","title":"C 级外包干员","meritReq":0,"repReq":0,"weeklySalary":8000,"insuranceTier":"standard","maxBlackSiteBorrowLv":1,"voucherGrant":"VOUCHER_G"},{"rank":2,"code":"R2","title":"B 级特勤专员","meritReq":320,"repReq":25,"weeklySalary":16800,"insuranceTier":"priority","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_B"},{"rank":3,"code":"R3","title":"A 级响应主管","meritReq":900,"repReq":55,"weeklySalary":36000,"insuranceTier":"platinum","maxBlackSiteBorrowLv":2,"voucherGrant":"VOUCHER_P"},{"rank":4,"code":"R4","title":"S 级首席外勤","meritReq":2200,"repReq":85,"weeklySalary":68200,"insuranceTier":"platinum","maxBlackSiteBorrowLv":3,"voucherGrant":"VOUCHER_Y"}]}],"departments":{"combat":{"id":"combat","name":"战斗部门","director":"军械军需处","description":"负责制式枪械、各口径穿甲弹药、防弹护甲与进攻型投掷物的配发与以物易物。","directItems":[{"id":"AMMO:9x19_pst","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:5.56_kratovo","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:5.8_civil","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:7.62x39_ps","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:12g_buck","rankReq":1,"discount":0.15,"cycleHours":6,"limit":3},{"id":"AMMO:6.5_steel","rankReq":2,"discount":0.15,"cycleHours":8,"limit":3},{"id":"AMMO:7.62x51_fmj","rankReq":2,"discount":0.15,"cycleHours":8,"limit":3},{"id":"THROW_FRAG","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"ARM_ASHEN_B","rankReq":1,"discount":0.12,"cycleHours":12,"limit":1},{"id":"HELM_ASHEN_B","rankReq":1,"discount":0.12,"cycleHours":12,"limit":1}],"barterOffers":[{"id":"CBT_BARTER_AK29M","rankReq":1,"cycleHours":12,"limit":1,"output":{"kind":"weapon","id":"AK-29M","qty":1},"inputs":[{"id":"M229","qty":1,"label":"军用枪管清洁工具箱"},{"id":"M273","qty":2,"label":"不锈钢螺丝螺母杂件盒"}],"cashFee":1800,"note":"战斗部门翻新制式 7.62 突击步枪。"},{"id":"CBT_BARTER_QBZ241","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"weapon","id":"QBZ-241","qty":1},"inputs":[{"id":"M232","qty":1,"label":"军用枪械扭力螺丝刀组"},{"id":"M236","qty":1,"label":"白钨铜电火花电极棒"}],"cashFee":3600,"note":"欧亚系 5.8 制式步枪军需置换。"},{"id":"CBT_BARTER_HK437","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"HK-437","qty":1},"inputs":[{"id":"M173","qty":1,"label":"钨铜合金枪管毛坯钢棒"},{"id":"M182","qty":1,"label":"枪械膛压与初速测速仪"}],"cashFee":4200,"note":"高精度西式 5.56 突击步枪限量换购。"},{"id":"CBT_BARTER_SCARH","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"SCAR-H Mk22","qty":1},"inputs":[{"id":"M173","qty":1,"label":"钨铜合金枪管毛坯钢棒"},{"tag":"gunsmith","tier":"蓝","qty":2,"label":"任意3级修枪耗材"}],"cashFee":5600,"note":"全威力 7.62×51 战斗步枪。"},{"id":"CBT_BARTER_ASH127","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"ASH-12.7M","qty":1},"inputs":[{"id":"M168","qty":1,"label":"航空级密封轴承与齿轮箱件"},{"id":"M192","qty":1,"label":"7.62 穿甲弹钨合金弹芯盒"}],"cashFee":6500,"note":"近距重口径亚音速破甲突击步枪。"},{"id":"CBT_BARTER_AXMC49","rankReq":4,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"AXMC-49","qty":1},"inputs":[{"id":"M078","qty":1,"label":"数控五轴微雕刀头与膛线拉刀组"},{"id":"M102","qty":1,"label":"莱茵激光弹道风速测定微站"}],"cashFee":7200,"note":".338 远距精密栓动狙击步枪。"},{"id":"CBT_BARTER_556_M995","rankReq":3,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"AMMO:5.56_m995","qty":30},"inputs":[{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"}],"cashFee":450,"note":"5.56 M995 5级穿甲弹 30 发箱。"},{"id":"CBT_BARTER_58_DBP45","rankReq":3,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"AMMO:5.8_dbp45","qty":30},"inputs":[{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"}],"cashFee":380,"note":"5.8 DBP-45 钨芯高穿弹 30 发箱。"},{"id":"CBT_BARTER_762_MAI","rankReq":3,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"AMMO:7.62x39_mai_ap","qty":30},"inputs":[{"id":"M236","qty":1,"label":"白钨铜电极棒"},{"id":"M274","qty":2,"label":"高纯度细铜线团"}],"cashFee":650,"note":"7.62×39 MAI-AP 钨芯弹 30 发箱。"},{"id":"CBT_BARTER_762N_M61","rankReq":4,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"AMMO:7.62x51_m61","qty":30},"inputs":[{"id":"M095","qty":1,"label":"军规无烟高速发射药密封桶"}],"cashFee":600,"note":"7.62×51 M61 5级穿甲弹 30 发箱。"},{"id":"CBT_BARTER_65_APHV","rankReq":4,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"AMMO:6.5_ap_hv","qty":30},"inputs":[{"id":"M095","qty":1,"label":"军规无烟高速发射药密封桶"}],"cashFee":500,"note":"6.5×48 AP-HV 钨芯弹 30 发箱。"},{"id":"CBT_BARTER_127_PS12B","rankReq":3,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"AMMO:12.7x55_ps12b","qty":30},"inputs":[{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"}],"cashFee":520,"note":"ASH-12.7M 专用 12.7×55 PS12B 亚音速穿甲弹。"},{"id":"CBT_BARTER_76254_SNB","rankReq":4,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"AMMO:7.62x54r_snB","qty":30},"inputs":[{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"}],"cashFee":600,"note":"SVCh-49 专用 7.62×54R SNB 狙击穿甲弹。"},{"id":"CBT_BARTER_ARM_VOLKOV_P","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"ARM_VOLKOV_P","qty":1},"inputs":[{"id":"M165","qty":1,"label":"5级氧化铝陶瓷插板"},{"id":"M249","qty":2,"label":"凯夫拉防割修补片"}],"cashFee":2400,"note":"AV4 霜狼「凛冬」钛钢重甲。"},{"id":"CBT_BARTER_ARM_AEGIS_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"ARM_AEGIS_Y","qty":1},"inputs":[{"id":"M091","qty":1,"label":"埃癸斯 6 级碳化硅插板"},{"id":"M249","qty":2,"label":"凯夫拉防割修补片"}],"cashFee":4200,"note":"AV5 埃癸斯「逐光」5级甲。"},{"id":"CBT_BARTER_ARM_VOLKOV_R","rankReq":4,"cycleHours":48,"limit":1,"output":{"kind":"item","id":"ARM_VOLKOV_R","qty":1},"inputs":[{"id":"M091","qty":1,"label":"埃癸斯 6 级碳化硅插板"},{"id":"M027","qty":1,"label":"铀-钛穿甲合金坯料块"}],"cashFee":6000,"note":"AV6 沃尔科夫「熊盾」防爆坦克重甲。"},{"id":"CBT_BARTER_HELM_VOLKOV_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"HELM_VOLKOV_Y","qty":1},"inputs":[{"id":"M165","qty":1,"label":"5级氧化铝陶瓷插板"},{"id":"M185","qty":1,"label":"高纯稀土永磁块组"}],"cashFee":4500,"note":"AV5 沃尔科夫「铁闸」全面罩重盔。"},{"id":"CBT_BARTER_VOUCHER_P","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"collection","id":"VOUCHER_P","qty":1},"inputs":[{"tag":"collectible","tier":"紫","qty":2,"label":"任意 2 件4级藏品"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"cashFee":3000,"note":"4级精锐制式装备配发券（存凭证栏）。"}]},"medical":{"id":"medical","name":"医疗部门","director":"战地医务与抗排异处","description":"供应战地急救包、外科微创手术箱、抗排异药剂与战斗强效针剂。","directItems":[{"id":"MED_HP_G","rankReq":1,"discount":0.18,"cycleHours":6,"limit":4},{"id":"MED_HP_B","rankReq":1,"discount":0.15,"cycleHours":6,"limit":3},{"id":"MED_BLEED_G1","rankReq":1,"discount":0.2,"cycleHours":6,"limit":6},{"id":"MED_BLEED_G2","rankReq":1,"discount":0.18,"cycleHours":6,"limit":4},{"id":"MED_BLEED_B1","rankReq":1,"discount":0.15,"cycleHours":6,"limit":3},{"id":"MED_PAIN_G","rankReq":1,"discount":0.18,"cycleHours":6,"limit":4},{"id":"MED_PAIN_B","rankReq":2,"discount":0.15,"cycleHours":8,"limit":3},{"id":"MED_SURG_G","rankReq":1,"discount":0.15,"cycleHours":8,"limit":2},{"id":"STIM_HEMO_G","rankReq":1,"discount":0.15,"cycleHours":8,"limit":3},{"id":"STIM_PAIN_B","rankReq":2,"discount":0.15,"cycleHours":8,"limit":2}],"barterOffers":[{"id":"MED_BARTER_HP_P","rankReq":2,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"MED_HP_P","qty":1},"inputs":[{"id":"M202","qty":1,"label":"以色列军规加压止血绷带"},{"id":"M206","qty":1,"label":"碘伏与酒精消毒湿巾大盒"}],"cashFee":450,"note":"埃癸斯速效复合急救箱。"},{"id":"MED_BARTER_HP_Y","rankReq":3,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"MED_HP_Y","qty":1},"inputs":[{"id":"M189","qty":1,"label":"白十字冻干白蛋白瓶"},{"id":"M208","qty":1,"label":"医用钛合金镊子与手术剪"}],"cashFee":700,"note":"白十字纳米凝胶急救箱（500 点急救池）。"},{"id":"MED_BARTER_SURG_P","rankReq":3,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"MED_SURG_P","qty":1},"inputs":[{"id":"M166","qty":1,"label":"便携野外外科清创缝合箱"},{"id":"M203","qty":1,"label":"战术骨折固定夹板"}],"cashFee":650,"note":"白十字精密微创手术箱（6 次，85% 保留）。"},{"id":"MED_BARTER_STIM_REGEN","rankReq":2,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"STIM_REGEN_P","qty":1},"inputs":[{"id":"M198","qty":1,"label":"复方维生素提神针"},{"id":"M313","qty":2,"label":"高浓度葡萄糖口服液安瓿"}],"cashFee":300,"note":"RC66 战地再生修复针。"},{"id":"MED_BARTER_STIM_ADREN","rankReq":2,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"STIM_ADREN_P","qty":1},"inputs":[{"id":"M197","qty":1,"label":"野战肾上腺素抗休克基础针"},{"id":"M291","qty":2,"label":"速溶黑咖啡铁罐"}],"cashFee":350,"note":"高纯肾上腺素爆发针。"},{"id":"MED_BARTER_STIM_ANTIREJ","rankReq":3,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"STIM_ANTIREJ_Y","qty":1},"inputs":[{"id":"M139","qty":1,"label":"低阶神经抗排异应急微针"},{"id":"M181","qty":1,"label":"脊龙外接散热硅胶导热管"}],"cashFee":400,"note":"脊龙神经抗排异稳态针。"},{"id":"MED_BARTER_STIM_MULE","rankReq":3,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"STIM_MULE_Y","qty":1},"inputs":[{"id":"M138","qty":1,"label":"高纯葡萄糖电解质恢复液针"},{"id":"M201","qty":1,"label":"基础解痉肌肉松弛针"}],"cashFee":350,"note":"军规肌力增效承重注射针（+25kg）。"},{"id":"MED_BARTER_STIM_TITAN","rankReq":4,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"STIM_TITAN_R","qty":1},"inputs":[{"id":"M100","qty":1,"label":"冷链高纯战地血清凝血包"}],"cashFee":1200,"note":"白十字「黄金十分钟」强心凝血针。"},{"id":"MED_BARTER_HELM_ASHEN_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"HELM_ASHEN_Y","qty":1},"inputs":[{"id":"M108","qty":1,"label":"防核生化正压空气滤清核心罐"},{"id":"M205","qty":2,"label":"防毒滤芯替换过滤罐"}],"cashFee":3200,"note":"AV5 圣棘「晨祷」防化面罩盔。"}]},"logistics":{"id":"logistics","name":"后勤部门","director":"仓配、携行与维护处","description":"掌管胸挂、背包、护甲头盔维修包、设施维护包、服务券与组织制式配发券。","directItems":[{"id":"RIG_G2","rankReq":1,"discount":0.15,"cycleHours":8,"limit":2},{"id":"RIG_B1","rankReq":1,"discount":0.12,"cycleHours":12,"limit":1},{"id":"BAG_G2","rankReq":1,"discount":0.15,"cycleHours":8,"limit":2},{"id":"BAG_B1","rankReq":1,"discount":0.12,"cycleHours":12,"limit":1},{"id":"REP_ARM_B","rankReq":1,"discount":0.15,"cycleHours":6,"limit":2},{"id":"REP_HELM_B","rankReq":1,"discount":0.15,"cycleHours":6,"limit":2},{"id":"MAT_TERM_CABLE_G","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"MAT_TERM_CELL_G","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"THROW_SMOKE","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4}],"barterOffers":[{"id":"LOG_BARTER_RIG_P1","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"RIG_P1","qty":1},"inputs":[{"id":"M239","qty":2,"label":"高强度棘轮捆扎带与钢扣"},{"id":"M249","qty":1,"label":"凯夫拉防割修补片"}],"cashFee":1400,"note":"埃癸斯激光切割全能胸挂（18 格）。"},{"id":"LOG_BARTER_RIG_P4","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"RIG_P4","qty":1},"inputs":[{"id":"M176","qty":1,"label":"军用锂硫防爆战术电源块"},{"id":"M249","qty":2,"label":"凯夫拉防割修补片"}],"cashFee":1600,"note":"天穹指挥官大容量胸挂（22 格）。"},{"id":"LOG_BARTER_BAG_P2","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"BAG_P2","qty":1},"inputs":[{"id":"M180","qty":1,"label":"耐盐雾钢缆绞盘与静音滑轮组"},{"id":"M239","qty":2,"label":"高强度棘轮捆扎带"}],"cashFee":3200,"note":"52L 埃癸斯减重快拆突击背囊（30 格）。"},{"id":"LOG_BARTER_BAG_Y1","rankReq":4,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"BAG_Y1","qty":1},"inputs":[{"id":"M088","qty":2,"label":"矢量微涡轮推进剂罐"},{"id":"M168","qty":1,"label":"航空级密封轴承"}],"cashFee":4500,"note":"65L 瓦尔哈拉巨型背囊（40 格）。"},{"id":"LOG_BARTER_BAG_Y2","rankReq":4,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"BAG_Y2","qty":1},"inputs":[{"id":"M087","qty":2,"label":"法拉第全频段屏蔽收纳袋"},{"id":"M184","qty":2,"label":"加密电子数据黑盒空壳"}],"cashFee":4200,"note":"58L 黑曜石法拉第屏蔽走私背囊（36 格，内衬反追踪）。"},{"id":"LOG_BARTER_SERVICE_VOUCHER","rankReq":1,"cycleHours":8,"limit":2,"output":{"kind":"collection","id":"SERVICE_VOUCHER","qty":1},"inputs":[{"id":"MAINT_PACK","qty":1,"label":"设施维护包"},{"id":"M271","qty":1,"label":"工业银灰布基胶带卷"}],"cashFee":0,"note":"免现钞调用一次后勤加速或出击整备服务。"},{"id":"LOG_BARTER_VOUCHER_G","rankReq":1,"cycleHours":12,"limit":2,"output":{"kind":"collection","id":"VOUCHER_G","qty":1},"inputs":[{"tag":"regional_specialty","tier":"蓝","qty":2,"label":"任意 2 件3级地区特产"}],"cashFee":400,"note":"2级组织制式装备配发券。"},{"id":"LOG_BARTER_VOUCHER_B","rankReq":2,"cycleHours":18,"limit":1,"output":{"kind":"collection","id":"VOUCHER_B","qty":1},"inputs":[{"tag":"industrial","tier":"蓝","qty":3,"label":"任意 3 件3级工业配件"},{"id":"MAINT_PACK","qty":1,"label":"设施维护包"}],"cashFee":1800,"note":"3级组织制式装备配发券。"},{"id":"LOG_BARTER_VOUCHER_Y","rankReq":4,"cycleHours":48,"limit":1,"output":{"kind":"collection","id":"VOUCHER_Y","qty":1},"inputs":[{"tag":"collectible_high","tier":"金","qty":1,"label":"任意 1 件5级地区藏品"},{"id":"MAINT_PACK","qty":3,"label":"设施维护包"}],"cashFee":8500,"note":"5级王牌特勤装备配发券。"},{"id":"LOG_BARTER_REP_ARM_Y","rankReq":3,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"REP_ARM_Y","qty":1},"inputs":[{"id":"M234","qty":2,"label":"高强度冷焊 AB 金属修补泥"},{"id":"M249","qty":2,"label":"凯夫拉防割修补片"}],"cashFee":1400,"note":"精英护甲维修包（260 点）。"}]},"tactical":{"id":"tactical","name":"战术部门","director":"渗透、钥匙与工坊改装处","description":"负责微声武器、地区钥匙与门禁卡、法拉第屏蔽袋、闪光弹与老城/鬼市工坊自制战术改件。","directItems":[{"id":"THROW_FLASH","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:5.7_ss197","rankReq":1,"discount":0.15,"cycleHours":6,"limit":4},{"id":"AMMO:7.62x39_us","rankReq":2,"discount":0.12,"cycleHours":8,"limit":3},{"id":"AMMO:5.8_dbu_sub","rankReq":2,"discount":0.12,"cycleHours":8,"limit":3},{"id":"ATT_AR_AFG","rankReq":1,"discount":0.15,"cycleHours":12,"limit":2},{"id":"ATT_AK_MOUNT","rankReq":1,"discount":0.15,"cycleHours":12,"limit":2}],"barterOffers":[{"id":"TAC_BARTER_M087","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"M087","qty":1},"inputs":[{"id":"M184","qty":1,"label":"加密电子数据黑盒空壳"},{"id":"M221","qty":1,"label":"屏蔽双绞线铜缆整盘"},{"id":"M271","qty":2,"label":"工业银灰布基胶带卷"}],"cashFee":800,"note":"法拉第全频段电磁屏蔽收纳袋（军规5级，阻断热货信标）。"},{"id":"TAC_BARTER_MPXSD","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"weapon","id":"MPX-SD","qty":1},"inputs":[{"id":"M216","qty":1,"label":"微型高清内窥镜蛇管"},{"id":"M233","qty":2,"label":"氟橡胶 O 型密封圈备件箱"}],"cashFee":3200,"note":"一体微声 9mm 渗透冲锋枪。"},{"id":"TAC_BARTER_9MM_7N31","rankReq":3,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"AMMO:9x19_7n31","qty":30},"inputs":[{"id":"M172","qty":1,"label":"镀金电子触点废料盒"}],"cashFee":300,"note":"9×19mm 7N31 超压钨芯弹 30 发箱。"},{"id":"TAC_BARTER_RIG_P3","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"RIG_P3","qty":1},"inputs":[{"id":"M171","qty":1,"label":"无线电伪装诱饵信标"},{"id":"M249","qty":1,"label":"凯夫拉防割修补片"}],"cashFee":1500,"note":"夜枭静音微声渗透胸挂（潜行+1）。"},{"id":"TAC_BARTER_HELM_AEGIS_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"HELM_AEGIS_Y","qty":1},"inputs":[{"id":"M170","qty":1,"label":"光电导引头滤光镜片组"},{"id":"M186","qty":1,"label":"夜视仪增像管核心"}],"cashFee":4200,"note":"AV5 埃癸斯「掠影」碳纤拾音高切盔。"},{"id":"TAC_BARTER_KEY_M121","rankReq":1,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"M121","qty":1},"inputs":[{"id":"M254","qty":1,"label":"老城薄荷烟油与铜打火机"},{"id":"M282","qty":3,"label":"红旗牌香烟"}],"cashFee":1800,"note":"黑铁工坊地下零件库房机械钥匙（10 次）。"},{"id":"TAC_BARTER_KEY_M118","rankReq":2,"cycleHours":18,"limit":1,"output":{"kind":"item","id":"M118","qty":1},"inputs":[{"id":"M226","qty":2,"label":"USB 硬件加密密钥狗"},{"id":"M252","qty":1,"label":"银湾手冲咖啡豆铝罐"}],"cashFee":1600,"note":"白鲸湾外包大厅 204 档案铁门钥匙（10 次）。"},{"id":"TAC_BARTER_CARD_M052","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"M052","qty":1},"inputs":[{"id":"M179","qty":1,"label":"涉密企业旧楼层布防蓝图"},{"id":"M194","qty":1,"label":"碎纸机拼贴密件袋"}],"cashFee":4500,"note":"红锚无主集装箱暗拍仓锁库金卡（5 次）。"},{"id":"TAC_BARTER_CARD_M055","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"M055","qty":1},"inputs":[{"id":"M101","qty":1,"label":"矿场水冷超频算力板"}],"cashFee":4800,"note":"铁门水电大坝机房与暗网矿场通道金卡（5 次）。"},{"id":"TAC_BARTER_CR_OILCAN","rankReq":1,"cycleHours":6,"limit":2,"output":{"kind":"item","id":"ATT_CR_OILCAN","qty":1},"inputs":[{"id":"M281","qty":1,"label":"半合成汽车机油"},{"id":"M286","qty":1,"label":"折叠美工刀"}],"cashFee":120,"note":"黑铁工坊自制机油滤清器消音罐（可装配于 07 改枪台）。"},{"id":"TAC_BARTER_CR_BINOC","rankReq":1,"cycleHours":8,"limit":2,"output":{"kind":"item","id":"ATT_CR_BINOC","qty":1},"inputs":[{"id":"M271","qty":1,"label":"工业银灰布基胶带卷"},{"id":"M273","qty":1,"label":"不锈钢螺丝杂件盒"}],"cashFee":80,"note":"自制半边望远镜改瞄镜。"},{"id":"TAC_BARTER_QBZ_SUPP","rankReq":2,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"ATT_QBZ_SUPP","qty":1},"inputs":[{"id":"M233","qty":1,"label":"氟橡胶 O 型密封圈"},{"id":"M236","qty":1,"label":"白钨铜电极棒"}],"cashFee":400,"note":"5.8 战术快拆消音筒。"}]},"rnd":{"id":"rnd","name":"研发部门","director":"光电、终端与神经工程处","description":"掌管天穹感知系头甲、精密光学热成像瞄具、加密终端与尖端神经超频针剂及6级门禁卡换购。","directItems":[{"id":"MAT_TERM_CHIP_B","rankReq":1,"discount":0.12,"cycleHours":12,"limit":1},{"id":"AMMO:5.56_m855a1","rankReq":2,"discount":0.12,"cycleHours":8,"limit":3},{"id":"AMMO:5.8_dbp191","rankReq":2,"discount":0.12,"cycleHours":8,"limit":3},{"id":"ARM_SKYLINE_B","rankReq":2,"discount":0.12,"cycleHours":12,"limit":1},{"id":"HELM_SKYLINE_B","rankReq":2,"discount":0.12,"cycleHours":12,"limit":1}],"barterOffers":[{"id":"RND_BARTER_SIG_SPEAR","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"SIG-49 Spear-C","qty":1},"inputs":[{"id":"M089","qty":1,"label":"双目热成像与低光融合组件"},{"id":"M112","qty":1,"label":"高精度微电路主板"}],"cashFee":4200,"note":"6.5×48 下一代高精度突击步枪。"},{"id":"RND_BARTER_SR25M4","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"weapon","id":"SR-25M4","qty":1},"inputs":[{"id":"M102","qty":1,"label":"莱茵激光弹道风速测定微站"},{"id":"M177","qty":1,"label":"激光测距仪单筒模块"}],"cashFee":5400,"note":"7.62×51 半自动精准射手步枪。"},{"id":"RND_BARTER_OPT_THERM","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"ATT_OPT_THERM","qty":1},"inputs":[{"id":"M170","qty":1,"label":"红外滤光镜片组"},{"id":"M186","qty":1,"label":"夜视仪增像管核心"}],"cashFee":1800,"note":"复合热成像瞄具（可透视普通烟幕）。"},{"id":"RND_BARTER_LPVO18","rankReq":2,"cycleHours":12,"limit":1,"output":{"kind":"item","id":"ATT_AR_LPVO","qty":1},"inputs":[{"id":"M222","qty":1,"label":"无人机双轴高清摄像头"},{"id":"M242","qty":1,"label":"数显游标卡尺"}],"cashFee":750,"note":"1-8x LPVO 速瞄镜。"},{"id":"RND_BARTER_PEQ","rankReq":2,"cycleHours":12,"limit":2,"output":{"kind":"item","id":"ATT_PEQ","qty":1},"inputs":[{"id":"M218","qty":1,"label":"高敏红外人体感应探头"}],"cashFee":300,"note":"PEQ 红外激光指示器。"},{"id":"RND_BARTER_ARM_SKYLINE_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"ARM_SKYLINE_Y","qty":1},"inputs":[{"id":"M091","qty":1,"label":"埃癸斯 6 级碳化硅插板"},{"id":"M112","qty":2,"label":"高精度微电路主板"}],"cashFee":5200,"note":"AV5 天穹「极光」主动感知复合甲。"},{"id":"RND_BARTER_HELM_SKYLINE_Y","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"HELM_SKYLINE_Y","qty":1},"inputs":[{"id":"M089","qty":1,"label":"双目热成像与低光融合组件"},{"id":"M113","qty":1,"label":"抗眩光防弹触控屏模组"}],"cashFee":3800,"note":"AV5 天穹「鹰眼」热成像集成盔。"},{"id":"RND_BARTER_HELM_SKYLINE_R","rankReq":4,"cycleHours":48,"limit":1,"output":{"kind":"item","id":"HELM_SKYLINE_R","qty":1},"inputs":[{"id":"M024","qty":1,"label":"莱茵激光测距弹道火控仪"},{"id":"M089","qty":1,"label":"双目热成像与低光融合组件"}],"cashFee":4500,"note":"AV6 远东「全视」四目热感声纹指挥盔。"},{"id":"RND_BARTER_STIM_OVERCLOCK","rankReq":4,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"STIM_OVERCLOCK_R","qty":1},"inputs":[{"id":"M041","qty":1,"label":"星海零排异全脊柱基因稳定针"}],"cashFee":0,"note":"星海「神经超频」特勤注射针（研发部定向置换）。"},{"id":"RND_BARTER_CARD_M030","rankReq":4,"cycleHours":48,"limit":1,"output":{"kind":"item","id":"M030","qty":1},"inputs":[{"id":"M049","qty":1,"label":"天穹频谱测试塔机房金卡"},{"id":"M050","qty":1,"label":"埃癸斯插板检验室金卡"}],"cashFee":6000,"note":"星海白塔负三层神经核心室绝密黑卡（3 次）。"},{"id":"RND_BARTER_CARD_M049","rankReq":3,"cycleHours":24,"limit":1,"output":{"kind":"item","id":"M049","qty":1},"inputs":[{"id":"M090","qty":1,"label":"跳频加密军用战术电台主机"},{"id":"M215","qty":2,"label":"退役军用笔记本固态硬盘"}],"cashFee":3600,"note":"天穹频谱测试塔机房金卡（5 次）。"}]}},"blackSite":{"bench_ammo":{"id":"bench_ammo","name":"弹药压装与军械台","description":"复装3/4/5级穿甲弹药与自制投掷物。","levels":[{"level":1,"name":"简易手工压弹架","requireCareer":"org_or_pmc","feeSdu":1200,"hours":4,"inputs":[{"id":"M273","qty":2,"label":"不锈钢螺丝杂件盒"},{"id":"M289","qty":1,"label":"重型开口扳手"},{"id":"M299","qty":1,"label":"工业砂纸与钢丝球"}],"perks":["解锁3级制式弹药与基础烟雾/闪光弹组装","弹药生产槽位 1"]},{"level":2,"name":"精密定量装药工作台","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":4800,"hours":12,"inputs":[{"id":"M229","qty":1,"label":"枪管清洁工具箱"},{"id":"M232","qty":1,"label":"枪械扭力螺丝刀组"},{"id":"M242","qty":1,"label":"数显游标卡尺"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"perks":["解锁4级高穿/亚音速弹药与破片手雷组装","制造耗时 -10%"]},{"level":3,"name":"钨芯高膛压特种产线","requireCareer":"org_r4_borrow_or_pmc","feeSdu":14500,"hours":24,"inputs":[{"id":"M095","qty":1,"label":"军规无烟高速发射药桶"},{"id":"M182","qty":1,"label":"枪械膛压与初速测速仪"},{"id":"M192","qty":2,"label":"穿甲弹钨合金弹芯盒"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["解锁5级钨芯 AP 弹药量产","制造耗时 -20%"]}]},"bench_armor":{"id":"bench_armor","name":"防具整备与改件工坊","description":"制作各级头甲维修包、防弹插板与工坊自制战术改件。","levels":[{"level":1,"name":"铁皮修补钳台","requireCareer":"org_or_pmc","feeSdu":1200,"hours":4,"inputs":[{"id":"M271","qty":2,"label":"工业银灰布基胶带卷"},{"id":"M286","qty":1,"label":"折叠美工刀"},{"id":"M294","qty":1,"label":"强力 502 快干胶"}],"perks":["解锁3级护甲/头盔维修包与简易自制基础改件"]},{"level":2,"name":"复合插板压制台","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":5200,"hours":12,"inputs":[{"id":"M234","qty":2,"label":"冷焊 AB 金属修补泥"},{"id":"M237","qty":1,"label":"手持迷你砂轮磨光机"},{"id":"M249","qty":2,"label":"凯夫拉防割修补片"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"perks":["解锁4级维修包与 5 级陶瓷插板翻新","自修护甲耐久上限损耗 -15%"]},{"level":3,"name":"碳化硅热压精校工坊","requireCareer":"org_r4_borrow_or_pmc","feeSdu":15000,"hours":24,"inputs":[{"id":"M078","qty":1,"label":"数控五轴微雕刀头与膛线拉刀组"},{"id":"M165","qty":1,"label":"5级氧化铝陶瓷插板"},{"id":"M178","qty":2,"label":"精密液压缓冲器修理包"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["解锁5级头甲维修包与 6 级插板制造","自修护甲耐久上限损耗 -25%"]}]},"station_med":{"id":"station_med","name":"无菌医务与配药站","description":"配制复合急救箱、微创手术包、抗排异药剂与高阶战斗针剂。","levels":[{"level":1,"name":"基础消毒处理台","requireCareer":"org_or_pmc","feeSdu":1000,"hours":4,"inputs":[{"id":"M278","qty":2,"label":"医用脱脂无菌纱布卷"},{"id":"M279","qty":2,"label":"布洛芬止痛胶囊"},{"id":"M309","qty":1,"label":"压缩一次性毛巾"}],"perks":["解锁3级急救包、圣膏绷带与基础手术卷包组装","据点休整回血速度 +20%"]},{"level":2,"name":"战地微创处置室","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":4600,"hours":12,"inputs":[{"id":"M206","qty":2,"label":"碘伏与酒精消毒湿巾大盒"},{"id":"M208","qty":1,"label":"医用钛合金镊子与手术剪"},{"id":"M209","qty":2,"label":"高浓度医用过氧化氢溶液"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"perks":["解锁4级复合急救箱、手术箱与4级战斗针剂配制"]},{"level":3,"name":"冷链神经稳态实验室","requireCareer":"org_r4_borrow_or_pmc","feeSdu":14000,"hours":24,"inputs":[{"id":"M096","qty":1,"label":"高纯氟化制冷压缩机芯"},{"id":"M107","qty":1,"label":"微型神经修复纳米缝合仪"},{"id":"M191","qty":2,"label":"液态氮微型压力保鲜瓶"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["解锁5级纳米凝胶急救箱与抗排异稳态针合成","战后脊椎排异自动衰减 +40%"]}]},"center_intel":{"id":"center_intel","name":"电子通讯与情报中心","description":"修复与装配加密信息终端、制造法拉第屏蔽袋并接入深度行情。","levels":[{"level":1,"name":"老城电烙铁维修台","requireCareer":"org_or_pmc","feeSdu":1100,"hours":4,"inputs":[{"id":"M274","qty":2,"label":"多股细铜线团"},{"id":"M288","qty":2,"label":"电工绝缘胶布"},{"id":"M296","qty":1,"label":"焊接松香助焊膏盒"}],"perks":["解锁损坏终端修复与老城平价拼装终端","水星交易所挂牌手续费 -2%"]},{"level":2,"name":"加密频谱监听站","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":5400,"hours":12,"inputs":[{"id":"M214","qty":1,"label":"网线测线仪与压线钳"},{"id":"M217","qty":1,"label":"电子万用表与电烙铁包"},{"id":"M220","qty":2,"label":"稳压降压主板模块"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"perks":["解锁军规终端全件装配与法拉第屏蔽袋制造","提前 24h 预警次日市场波动事件"]},{"level":3,"name":"卫星链路加密指挥节点","requireCareer":"org_r4_borrow_or_pmc","feeSdu":16500,"hours":24,"inputs":[{"id":"M090","qty":1,"label":"跳频加密军用战术电台主机"},{"id":"M099","qty":1,"label":"宽带频谱扫频探测器"},{"id":"M112","qty":2,"label":"高精度微电路主板"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["委托违约金减免 30%","黑市脏货洗白手续费 -4%"]}]},"vault_stash":{"id":"vault_stash","name":"防盗储物金库","description":"扩容公司库或组织库，并提升防摸门与法拉第屏蔽防护等级。","levels":[{"level":1,"name":"加固铁皮储物柜","requireCareer":"org_or_pmc","feeSdu":1500,"hours":4,"inputs":[{"id":"M272","qty":2,"label":"重型尼龙战术扎带"},{"id":"M297","qty":2,"label":"双面网格零件收纳盒"},{"id":"M311","qty":1,"label":"黑铁门插销与重型挂锁"}],"perks":["公司库或组织库 +30 格","防盗警戒值 +15"]},{"level":2,"name":"暗门监控物资库","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":6200,"hours":14,"inputs":[{"id":"M218","qty":2,"label":"红外人体感应探头模块"},{"id":"M239","qty":2,"label":"高强度棘轮捆扎带"},{"id":"MAINT_PACK","qty":3,"label":"设施维护包"}],"perks":["公司库或组织库 +60 格","防盗警戒值 +35"]},{"level":3,"name":"法拉第屏蔽防爆金库","requireCareer":"org_r4_borrow_or_pmc","feeSdu":18000,"hours":24,"inputs":[{"id":"M087","qty":2,"label":"法拉第屏蔽收纳袋"},{"id":"M105","qty":1,"label":"高密军用电池阵列箱"},{"id":"M185","qty":2,"label":"高纯稀土永磁块组"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["公司库或组织库 +120 格","仓内热货自动屏蔽防追踪"]}]},"bay_logistics":{"id":"bay_logistics","name":"后勤整备与维护泊位","description":"生产设施维护包，并驱动后勤服务槽（制造提速 / 费用减免与战前精校）。","levels":[{"level":1,"name":"基础保养工具泊位","requireCareer":"org_or_pmc","feeSdu":900,"hours":3,"inputs":[{"id":"M271","qty":1,"label":"工业银灰布基胶带卷"},{"id":"M275","qty":2,"label":"5号碱性干电池排装"},{"id":"M305","qty":1,"label":"玻璃真空保险管一排"}],"perks":["解锁设施维护包（maintenance.v1）量产","开启 1 个互斥后勤服务槽"]},{"level":2,"name":"半自动整备维修泊位","requireCareer":"safehouse_or_org_r2_or_pmc","feeSdu":4500,"hours":10,"inputs":[{"id":"M223","qty":1,"label":"12V 车载逆变稳压转接盒"},{"id":"M231","qty":1,"label":"车载补胎与便携气泵套装"},{"id":"M241","qty":1,"label":"5L 折叠应急防爆油袋"},{"id":"MAINT_PACK","qty":2,"label":"设施维护包"}],"perks":["后勤服务耗时 -25%","载具货箱维护费 -20%"]},{"level":3,"name":"全境机动整备调度舱","requireCareer":"org_r4_borrow_or_pmc","feeSdu":13500,"hours":20,"inputs":[{"id":"M093","qty":1,"label":"高精度 GPS 测绘陀螺稳定单元"},{"id":"M176","qty":2,"label":"军用锂硫防爆战术电源块"},{"id":"MAINT_PACK","qty":4,"label":"设施维护包"}],"perks":["后勤服务现钞费减半","同时兼容 PMC 外派小队补给回血"]}]}},"craftRecipes":[{"id":"maintenance.v1","name":"设施维护包组装","facility":"bay_logistics","levelReq":1,"inputs":[{"id":"MAT_TERM_CABLE_G","qty":1,"label":"工业屏蔽排线与散热硅脂"},{"id":"MAT_TERM_CELL_G","qty":1,"label":"高容锂电芯组"}],"feeSdu":80,"hours":4,"output":{"kind":"item","id":"MAINT_PACK","qty":2},"note":"后勤循环核心耗材：用于设施升级、后勤服务槽与老城基地维护委托。"},{"id":"ammo.762_ps.v1","name":"7.62×39 PS 钢芯弹压装","facility":"bench_ammo","levelReq":1,"inputs":[{"id":"M274","qty":1,"label":"多股细铜线团"},{"id":"M273","qty":1,"label":"不锈钢螺丝杂件盒"}],"feeSdu":240,"hours":3,"output":{"kind":"item","id":"AMMO:7.62x39_ps","qty":60}},{"id":"ammo.556_m855a1.v1","name":"5.56 M855A1 钢尖弹复装","facility":"bench_ammo","levelReq":2,"inputs":[{"id":"M236","qty":1,"label":"白钨铜电极棒"},{"id":"M299","qty":1,"label":"工业砂纸与钢丝球"}],"feeSdu":420,"hours":5,"output":{"kind":"item","id":"AMMO:5.56_m855a1","qty":60}},{"id":"ammo.58_dbp191.v1","name":"5.8 DBP-191 钢芯重弹复装","facility":"bench_ammo","levelReq":2,"inputs":[{"id":"M236","qty":1,"label":"白钨铜电极棒"},{"id":"M274","qty":1,"label":"多股细铜线团"}],"feeSdu":380,"hours":5,"output":{"kind":"item","id":"AMMO:5.8_dbp191","qty":60}},{"id":"ammo.556_m995.v1","name":"5.56 M995 钨芯高穿弹精装","facility":"bench_ammo","levelReq":3,"inputs":[{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"},{"id":"M238","qty":1,"label":"航空煤油与积碳清洗剂"}],"feeSdu":950,"hours":8,"output":{"kind":"item","id":"AMMO:5.56_m995","qty":60}},{"id":"ammo.762n_m61.v1","name":"7.62×51 M61 高穿钨芯弹精装","facility":"bench_ammo","levelReq":3,"inputs":[{"id":"M095","qty":1,"label":"军规无烟高速发射药密封桶"},{"id":"M192","qty":1,"label":"穿甲弹钨合金弹芯盒"}],"feeSdu":1100,"hours":10,"output":{"kind":"item","id":"AMMO:7.62x51_m61","qty":60}},{"id":"throw.frag.v1","name":"破片手雷组装","facility":"bench_ammo","levelReq":2,"inputs":[{"id":"M273","qty":1,"label":"不锈钢螺丝杂件盒"},{"id":"M295","qty":1,"label":"防水火柴盒"}],"feeSdu":280,"hours":3,"output":{"kind":"item","id":"THROW_FRAG","qty":2}},{"id":"throw.smoke.v1","name":"战术烟雾弹配装","facility":"bench_ammo","levelReq":1,"inputs":[{"id":"M284","qty":1,"label":"夜间化学荧光棒"},{"id":"M293","qty":1,"label":"固体酒精炉与燃料块"}],"feeSdu":150,"hours":2,"output":{"kind":"item","id":"THROW_SMOKE","qty":2}},{"id":"repair.arm_b.v1","name":"标准护甲维修包组装","facility":"bench_armor","levelReq":1,"inputs":[{"id":"M234","qty":1,"label":"冷焊 AB 金属修补泥"},{"id":"M271","qty":1,"label":"工业银灰布基胶带卷"}],"feeSdu":180,"hours":3,"output":{"kind":"item","id":"REP_ARM_B","qty":1}},{"id":"repair.arm_p.v1","name":"高级护甲维修包组装","facility":"bench_armor","levelReq":2,"inputs":[{"id":"M249","qty":1,"label":"凯夫拉防割修补片"},{"id":"M234","qty":1,"label":"冷焊 AB 金属修补泥"}],"feeSdu":420,"hours":6,"output":{"kind":"item","id":"REP_ARM_P","qty":1}},{"id":"repair.helm_p.v1","name":"高级头盔维修包组装","facility":"bench_armor","levelReq":2,"inputs":[{"id":"M249","qty":1,"label":"凯夫拉防割修补片"},{"id":"M294","qty":1,"label":"502 快干瞬粘胶水"}],"feeSdu":360,"hours":5,"output":{"kind":"item","id":"REP_HELM_P","qty":1}},{"id":"repair.arm_y.v1","name":"精英护甲维修包精装","facility":"bench_armor","levelReq":3,"inputs":[{"id":"M165","qty":1,"label":"5级氧化铝陶瓷插板"},{"id":"M249","qty":1,"label":"凯夫拉防割修补片"}],"feeSdu":900,"hours":8,"output":{"kind":"item","id":"REP_ARM_Y","qty":1}},{"id":"plate.lv5.v1","name":"5 级陶瓷插板翻新压制","facility":"bench_armor","levelReq":2,"inputs":[{"id":"M249","qty":2,"label":"凯夫拉防割修补片"},{"id":"M234","qty":2,"label":"冷焊 AB 金属修补泥"}],"feeSdu":650,"hours":7,"output":{"kind":"item","id":"M165","qty":1}},{"id":"med.hp_b.v1","name":"军规 IFAK 创伤急救包配装","facility":"station_med","levelReq":1,"inputs":[{"id":"M278","qty":2,"label":"医用脱脂无菌纱布卷"},{"id":"M279","qty":1,"label":"布洛芬止痛胶囊"}],"feeSdu":140,"hours":2,"output":{"kind":"item","id":"MED_HP_B","qty":1}},{"id":"med.hp_p.v1","name":"埃癸斯速效复合急救箱合成","facility":"station_med","levelReq":2,"inputs":[{"id":"M202","qty":1,"label":"以色列军规加压止血绷带"},{"id":"M206","qty":1,"label":"碘伏与酒精消毒湿巾大盒"},{"id":"M209","qty":1,"label":"高浓度医用过氧化氢溶液"}],"feeSdu":320,"hours":5,"output":{"kind":"item","id":"MED_HP_P","qty":1}},{"id":"med.surg_p.v1","name":"白十字精密微创手术箱组装","facility":"station_med","levelReq":2,"inputs":[{"id":"M166","qty":1,"label":"便携野外外科清创缝合箱"},{"id":"M208","qty":1,"label":"医用钛合金镊子与手术剪"}],"feeSdu":550,"hours":7,"output":{"kind":"item","id":"MED_SURG_P","qty":1}},{"id":"med.stim_antirej.v1","name":"脊龙神经抗排异稳态针精配","facility":"station_med","levelReq":3,"inputs":[{"id":"M139","qty":1,"label":"低阶神经抗排异应急微针"},{"id":"M189","qty":1,"label":"白十字冻干白蛋白瓶"}],"feeSdu":600,"hours":8,"output":{"kind":"item","id":"STIM_ANTIREJ_Y","qty":2}},{"id":"terminal.repair.v1","name":"破损信息终端换芯修复","facility":"center_intel","levelReq":1,"inputs":[{"id":"M111","qty":1,"label":"破损碎屏信息终端"},{"id":"M114","qty":1,"label":"加密基带通讯芯片（可由 MAT_TERM_CHIP_B 替代）"}],"feeSdu":800,"hours":4,"output":{"kind":"item","id":"M046","qty":1},"note":"与 economy_and_loadout_tables.json terminal_system.repair_recipe 严格一致。"},{"id":"terminal.oldtown_craft.v1","name":"老城平价拼装终端","facility":"center_intel","levelReq":1,"inputs":[{"id":"M114","qty":1,"label":"加密基带通讯芯片（可由 MAT_TERM_CHIP_B 替代）"},{"id":"MAT_TERM_CABLE_G","qty":1,"label":"工业屏蔽排线与散热硅脂"},{"id":"MAT_TERM_CELL_G","qty":1,"label":"高容锂电芯组"}],"feeSdu":800,"hours":5,"output":{"kind":"item","id":"TERM_OLDTOWN","qty":1},"note":"与 economy_and_loadout_tables.json terminal_system.craft_recipe 严格一致。"},{"id":"terminal.milspec_craft.v1","name":"军规全件装配信息终端","facility":"center_intel","levelReq":2,"inputs":[{"id":"M112","qty":1,"label":"高精度微电路主板"},{"id":"M113","qty":1,"label":"抗眩光防弹触控屏模组"},{"id":"M114","qty":1,"label":"加密基带通讯芯片"},{"id":"M115","qty":1,"label":"军规固态高密电池组"}],"feeSdu":1800,"hours":8,"output":{"kind":"item","id":"M046","qty":1},"note":"与 economy_and_loadout_tables.json terminal_system.milspec_craft_recipe 严格一致。"},{"id":"intel.faraday_bag.v1","name":"法拉第全频段屏蔽收纳袋缝制","facility":"center_intel","levelReq":2,"inputs":[{"id":"M184","qty":1,"label":"加密电子数据黑盒空壳"},{"id":"M221","qty":1,"label":"耐高温屏蔽双绞线铜缆"},{"id":"M249","qty":1,"label":"凯夫拉防割修补片"}],"feeSdu":600,"hours":6,"output":{"kind":"item","id":"M087","qty":1}}],"logisticsServices":[{"id":"speed_boost","name":"工位加班提速","slotGroup":"logistics_primary","exclusive":true,"inputs":[{"id":"MAINT_PACK","qty":1,"label":"设施维护包"}],"feeSdu":60,"altVoucher":{"id":"SERVICE_VOUCHER","qty":1,"label":"后勤服务券"},"hours":2,"effect":{"nextCraftTimeMult":0.5},"description":"消耗 1 个设施维护包 + 60 SDU（或 1 张后勤服务券），2 小时后生效：下一次工坊制造耗时减半（-50%）。"},{"id":"prep_tune","name":"战前整备与工位预调","slotGroup":"logistics_primary","exclusive":true,"inputs":[{"id":"MAINT_PACK","qty":1,"label":"设施维护包"}],"feeSdu":60,"altVoucher":{"id":"SERVICE_VOUCHER","qty":1,"label":"后勤服务券"},"hours":2,"effect":{"nextCraftFeeDiscountSdu":80,"preRaidWeaponTune":true,"ergoBonus":3,"jamResist":0.5},"description":"消耗 1 个设施维护包 + 60 SDU（或 1 张后勤服务券），2 小时后生效：下一次工坊制造加工费减免 80 SDU，并为出击主武器完成清膛与零位预调。"}],"contractTemplates":[]}};
   

   
  const TOP_RIFLES = {
    'MCX Spear-LT': { price: 39500, dmgMult: 1.16 },
    'ASM Val': { price: 41000, dmgMult: 1.16 },
    'SIG-49 Spear-C': { price: 46500, dmgMult: 1.18 }
  };
  Object.keys(TOP_RIFLES).forEach(k => {
    const w = (RUNTIME_CATALOG.weapons || {})[k];
    if (w) Object.assign(w, { tier: 4, penBonus: 3, armorShredBonus: 0.25 }, TOP_RIFLES[k]);
  });
   
  Object.values(RUNTIME_CATALOG.signature_weapons || {}).forEach(x => {
    if (!x || !TOP_RIFLES[x.platformId] || !(Number(x.tier) < 4)) return;
    const w = RUNTIME_CATALOG.weapons[x.platformId];
    Object.assign(x, { tier: 4, dmgMult: +(w.dmgMult + 0.04).toFixed(2), penBonus: w.penBonus, armorShredBonus: w.armorShredBonus });
  });

   
  const RIGS = {};
  Object.keys(RUNTIME_CATALOG.rigs || {}).forEach(k => {
    const r = RUNTIME_CATALOG.rigs[k];
    RIGS[k] = Object.assign({
      name: r.name,
      tier: r.tier,
      weightKg: r.weight_kg,
      dsl: r.dsl,
      price: r.price,
      stealthPenalty: r.stealth_penalty || 0,
      img: `assets/rigs/${k}.jpg`
    }, parseLayout(r.dsl, 'r'));
  });
  const BAGS = {};
  Object.keys(RUNTIME_CATALOG.backpacks || {}).forEach(k => {
    const b = RUNTIME_CATALOG.backpacks[k];
    BAGS[k] = Object.assign({
      name: b.name,
      tier: b.tier,
      weightKg: b.weight_kg,
      dsl: b.dsl,
      price: b.price,
      quickDrop: !!b.quick_drop,
      img: `assets/backpacks/${k}.jpg`
    }, parseLayout(b.dsl, 'b'));
  });

   
  const ITEM_DB = (NS.CATALOG && NS.CATALOG.ITEM_DB && typeof NS.CATALOG.ITEM_DB === 'object') ? NS.CATALOG.ITEM_DB : {};
  Object.assign(ITEM_DB, {
    VOUCHER_G: { name: '基础装备配发券', quality: '绿', w: 2, h: 1, kg: 0.05, cat: 'voucher', gridless: true, img: 'assets/terminals_vouchers/VOUCHER_G.jpg', price: 3000 },
    VOUCHER_B: { name: '标准装备配发券', quality: '蓝', w: 2, h: 1, kg: 0.05, cat: 'voucher', gridless: true, img: 'assets/terminals_vouchers/VOUCHER_B.jpg', price: 9000 },
    VOUCHER_P: { name: '高级装备配发券', quality: '紫', w: 2, h: 1, kg: 0.05, cat: 'voucher', gridless: true, img: 'assets/terminals_vouchers/VOUCHER_P.jpg', price: 22000 },
    VOUCHER_Y: { name: '精英装备配发券', quality: '金', w: 2, h: 1, kg: 0.05, cat: 'voucher', gridless: true, img: 'assets/terminals_vouchers/VOUCHER_Y.jpg', price: 48000 },
    MAT_TERM_CHIP_B:  { name: '加密基带芯片', quality: '蓝', w: 1, h: 1, kg: 0.15, cat: 'terminal_mat', img: 'assets/terminals_vouchers/MAT_TERM_CHIP_B.jpg', price: 1450 },
    MAT_TERM_CABLE_G: { name: '屏蔽排线与硅脂', quality: '绿', w: 1, h: 1, kg: 0.2, cat: 'terminal_mat', img: 'assets/terminals_vouchers/MAT_TERM_CABLE_G.jpg', price: 380 },
    MAT_TERM_CELL_G:  { name: '高容锂电芯组', quality: '绿', w: 1, h: 1, kg: 0.35, cat: 'terminal_mat', img: 'assets/terminals_vouchers/MAT_TERM_CELL_G.jpg', price: 420 },
     
    ATT_AR_LPVO:  { name: '1-8x LPVO 速瞄镜', quality: '紫', w: 2, h: 1, kg: 0.52, cat: 'attachment', partId: 'ar_optic_lpvo18', glyph: 'optic', price: 3400 },
    ATT_AR_AFG:   { name: 'M-LOK 斜角握把', quality: '蓝', w: 1, h: 1, kg: 0.12, cat: 'attachment', partId: 'ar_fore_afg', glyph: 'fore', price: 420 },
    ATT_QBZ_SUPP: { name: '5.8 快拆消音筒', quality: '紫', w: 2, h: 1, kg: 0.42, cat: 'attachment', partId: 'qbz_muzzle_supp', glyph: 'muzzle', price: 2400 },
    ATT_AK_MOUNT: { name: '华约燕尾转皮轨镜桥', quality: '蓝', w: 1, h: 1, kg: 0.18, cat: 'attachment', partId: 'ak_mount_dovetail', glyph: 'mount', price: 520 }
  });

  const MEDS = GEAR_TABLES.MEDS, STIMS = GEAR_TABLES.STIMS, REPAIRS = GEAR_TABLES.REPAIRS;
  const HELMETS = GEAR_TABLES.HELMETS, ARMORS = GEAR_TABLES.ARMORS;
  [MEDS, STIMS, REPAIRS, HELMETS, ARMORS].forEach(t => Object.keys(t).forEach(k => { ITEM_DB[k] = t[k]; }));

   
  Object.keys(RIGS).forEach(k => {
    ITEM_DB[k] = { name: RIGS[k].name, quality: RIGS[k].tier, w: 2, h: 2, kg: RIGS[k].weightKg, cat: 'rig', img: `assets/rigs/${k}.jpg`, price: RIGS[k].price };
  });
  Object.keys(BAGS).forEach(k => {
    ITEM_DB[k] = { name: BAGS[k].name, quality: BAGS[k].tier, w: 2, h: 2, kg: BAGS[k].weightKg, cat: 'bag', img: `assets/backpacks/${k}.jpg`, price: BAGS[k].price };
  });

   
   
   
  const AP_ROUNDS = {
    '9x39_sp6': 6, '9x39_spp': 7, '9x39_7n12': 8, '5.45_bp': 4,
    ...Object.fromEntries(['9x19_7n31', '5.7_ss190', '4.6_l191', '45_ap', '5.8_dbp45', '5.8_dbu_sub', '300blk_ap_sub', '5.56_m995', '5.56_ssa_ap', '6.5_dual_ap', '6.5_ap_hv', '6.5_blessed_silver',
      '7.62x39_mai_ap', '5.45_bs', '5.45_7n39', '7.62x51_m80a1', '7.62x51_m61', '7.62x51_rhein_hv', '7.62x54r_snB', '7.62x54r_7n37', '12.7x55_ps12b', '338_ap', '12.7_b32', '12g_ap20'].map(k => [k, 3]))
  };

  const VOUCHERS = {
    VOUCHER_G: { pool: ['AK-29M', 'AK-74M3', 'PP-19-01M', 'VPO-135M', 'OP-SKS', 'MP-155 Ultima'], gun: 'AK-29M', grade: '轻改', build: { barrel: 'ak_barrel_16', handguard: 'ak_hg_poly', stock: 'ak_stock_fold', muzzle: 'mz_762R_comp' }, meds: ['MED_HP_G', 'MED_BLEED_G1', 'MED_PAIN_G'], repair: null, mags: 3 },
    VOUCHER_B: { pool: ['M4A4-49', 'MK18-49', 'K16A3', 'AK-12M2', 'QBZ-241', 'AUG A4', 'MP7A5', 'MPX-SD'], gun: 'M4A4-49', grade: '轻改', build: { barrel: 'ar_barrel_145', gas: 'ar_gas_low', handguard: 'ar_hg_ris', underbarrel: 'ub_vfg', optic: 'op_holo', stock: 'st_sopmod' }, meds: ['MED_HP_B', 'MED_SURG_B', 'MED_BLEED_G2', 'MED_PAIN_B'], repair: 'B', mags: 4 },
    VOUCHER_P: { pool: ['HK-437', 'Mk47 Resolute', 'Vector-49', 'SA58 OSW', 'VSSM Vintorez', 'QBU-241'], gun: 'HK-437', grade: '半改', build: { barrel: 'ar_barrel_145', gas: 'ar_gas_adj', handguard: 'ar_hg_mlok', underbarrel: 'ub_vfg', side: 'ar_dev_peq', optic: 'op_acog', grip: 'gp_k2', stock: 'st_sopmod', muzzle: 'mz_556_supp' }, meds: ['MED_HP_P', 'MED_SURG_P', 'MED_BLEED_B1', 'MED_PAIN_P'], repair: 'P', mags: 4 },
    VOUCHER_Y: { pool: ['SIG-49 Spear-C', 'MCX Spear-LT', 'ASM Val', 'SCAR-H Mk22', 'Mk46 Mod 2', 'SR-25M4', 'SVCh-49', 'Mk14 Mod 1 EBR'], gun: 'SIG-49 Spear-C', grade: '半改', build: { barrel: 'ar_barrel_16fl', gas: 'ar_gas_adj', handguard: 'ar_hg_mlok', underbarrel: 'ub_se5', side: 'ar_dev_peq', optic: 'op_lpvo16', stock: 'st_sopmod', muzzle: 'mz_65_supp', mag: 'mg_65_30' }, meds: ['MED_HP_Y', 'MED_SURG_P', 'MED_BLEED_B2', 'MED_PAIN_P'], repair: 'Y', mags: 4, stim: 'STIM_ADREN_P' }
  };

   
  const AMMO_DB = {};
  Object.keys(RUNTIME_CATALOG.ammo || {}).forEach(k => {
    const a = RUNTIME_CATALOG.ammo[k];
    AMMO_DB[k] = {
      name: a.name,
      cal: a.caliber,
      flesh: a.dmg,
      pen: a.pen,
      ap: AP_ROUNDS[k] || 0,
      armorDmg: a.armorDmg,
      bleed: a.bleedChance || 0,
      legMult: a.legMult != null ? a.legMult : 1,
      jamChance: a.jamChance || 0,
      subsonic: !!a.subsonic,
      incendiary: !!a.incendiary,
      explosive: !!a.explosive,
      sedation: a.sedation || 0,
      quality: a.tier,
      price: a.box30Price,
      pricePerRound: a.pricePerRound,
      img: a.img || ''
    };
    ITEM_DB['AMMO:' + k] = {
      name: a.name,
      quality: a.tier,
      w: a.w || 1,
      h: a.h || 1,
      kg: a.kg || 0.012,
      perRound: true,
      cat: 'ammo',
      ammoId: k,
      cal: a.caliber,
      img: a.img || '',
      price: a.box30Price,
      pricePerRound: a.pricePerRound
    };
  });

   
  Object.keys(RUNTIME_CATALOG.loot_320 || {}).forEach(id => {
    const d = RUNTIME_CATALOG.loot_320[id];
    const row = {
      name: d.name,
      quality: d.tier,
      w: d.w,
      h: d.h,
      kg: d.kg,
      price: d.price,
      img: d.img,
      cat: d.cat,
      funcClass: d.funcClass,
      regions: d.regions,
      tags: d.tags,
      sinks: d.sinks,
      blackMarketMult: d.blackMarketMult,
      dirty: !!d.dirty
    };
    if (d.durKind) row.durKind = d.durKind;
    if (d.durMax != null) row.durMax = d.durMax;
    if (d.useEffect) row.useEffect = d.useEffect;
    if (d.storageClass) row.storageClass = d.storageClass;
    if (d.gridless != null) row.gridless = !!d.gridless;
    ITEM_DB[id] = row;
  });

   
  const THROW_KIND = { THROW_FRAG: 'frag', THROW_SMOKE: 'smoke', THROW_FLASH: 'flash' };
  Object.keys(RUNTIME_CATALOG.throwables || {}).forEach(id => {
    const d = RUNTIME_CATALOG.throwables[id];
    ITEM_DB[id] = Object.assign({}, d, {
      quality: d.tier || '蓝',
      cat: 'throwable',
      throwKind: THROW_KIND[id] || 'frag'
    });
  });

   
  Object.keys(RUNTIME_CATALOG.special_items || {}).forEach(id => {
    const d = RUNTIME_CATALOG.special_items[id];
    ITEM_DB[id] = Object.assign({}, d, {
      quality: d.tier || '蓝'
    });
  });

   
  const TERM_ACCENT = {
    TERM_CORP: '#C9A227',
    TERM_MERCURY: '#D08A2E',
    TERM_FIELD: '#D9662B',
    TERM_OLDTOWN: '#7FB069',
    TERM_DARKBOX: '#9B7FD4'
  };
  const TERM_PRICE = {
    TERM_CORP: 4800,
    TERM_MERCURY: 4200,
    TERM_FIELD: 3600,
    TERM_OLDTOWN: 2400,
    TERM_DARKBOX: 3900
  };
  const TERMINAL_MODELS = {
    TERM_CORP:    { name: '天穹 T-9 军规三防终端', accent: '#C9A227', img: 'assets/terminals_vouchers/TERM_CORP.jpg', price: 4800 },
    TERM_MERCURY: { name: '水星 M-4 加密商务终端', accent: '#D08A2E', img: 'assets/terminals_vouchers/TERM_MERCURY.jpg', price: 4200 },
    TERM_FIELD:   { name: '欧亚联营 FT-7 野外工程终端', accent: '#D9662B', img: 'assets/terminals_vouchers/TERM_FIELD.jpg', price: 3600 },
    TERM_OLDTOWN: { name: '老城组装型三防终端', accent: '#7FB069', img: 'assets/terminals_vouchers/TERM_OLDTOWN.jpg', price: 2400 },
    TERM_DARKBOX: { name: '改制去标加密终端', accent: '#9B7FD4', img: 'assets/terminals_vouchers/TERM_DARKBOX.jpg', price: 3900 }
  };
  ((RUNTIME_CATALOG.terminal_system && RUNTIME_CATALOG.terminal_system.models) || []).forEach(m => {
    const k = m.id;
    const price = TERM_PRICE[k] || 3600;
    const img = `assets/terminals_vouchers/${k}.jpg`;
    TERMINAL_MODELS[k] = {
      name: m.name,
      accent: TERM_ACCENT[k] || '#7FB069',
      type: m.type || '',
      img,
      price
    };
    ITEM_DB[k] = {
      name: m.name,
      quality: '蓝',
      w: 2,
      h: 1,
      kg: 0.45,
      cat: 'terminal',
      type: m.type || '',
      img,
      price
    };
  });
  Object.keys(TERMINAL_MODELS).forEach(k => {
    if (!ITEM_DB[k]) {
      const m = TERMINAL_MODELS[k];
      ITEM_DB[k] = { name: m.name, quality: '蓝', w: 2, h: 1, kg: 0.45, cat: 'terminal', img: m.img, price: m.price };
    }
  });
  if (ITEM_DB.M046 && !TERMINAL_MODELS.M046) {
    TERMINAL_MODELS.M046 = { name: ITEM_DB.M046.name, accent: '#D99B38', img: ITEM_DB.M046.img, price: ITEM_DB.M046.price || 14500 };
  }

   
  Object.keys(ITEM_DB).forEach(k => {
    const d = ITEM_DB[k];
    if (!d) return;
    const isCol = !!(
      d.storageClass === 'collection' ||
      d.gridless === true ||
      d.cat === 'voucher' ||
      d.cat === 'service_voucher' ||
      d.cat === 'keycard' ||
      d.cat === 'key'
    );
    d.storageClass = isCol ? 'collection' : 'grid';
    d.gridless = isCol;
  });

  NS.isCollectionItem = function isCollectionItem(idOrDef) {
    const def = typeof idOrDef === 'string' ? ITEM_DB[idOrDef] : idOrDef;
    return !!(def && (
      def.storageClass === 'collection' ||
      def.gridless === true ||
      def.cat === 'voucher' ||
      def.cat === 'service_voucher' ||
      def.cat === 'keycard' ||
      def.cat === 'key'
    ));
  };

  NS.CATALOG = {
    RIGS,
    BAGS,
    POCKETS,
    VEHICLE_TRUNK,
    SAFEHOUSE_STORE,
    ITEM_DB,
    AMMO_DB,
    WEAPONS: RUNTIME_CATALOG.weapons || {},
    SIG_WEAPONS: RUNTIME_CATALOG.signature_weapons || {},
    LOOT_320: RUNTIME_CATALOG.loot_320 || {},
    MARKET_EVENTS: RUNTIME_CATALOG.market_events || [],
    META: RUNTIME_CATALOG.meta_economy || {},
    TERMINAL_MODELS,
    TERMINAL_SYSTEM: RUNTIME_CATALOG.terminal_system || {},
    HELMETS,
    ARMORS,
    MEDS,
    STIMS,
    REPAIRS,
    VOUCHERS
  };
  NS.TERMINAL_MODELS = TERMINAL_MODELS;
   
  try {
    if (NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') NS.gunsmith.registerItems();
    if (hostWin.dispatchEvent && hostWin.Event) hostWin.dispatchEvent(new hostWin.Event('fe2049:catalog-ready'));
  } catch (_) {}

  

  const CARRY = ['战术胸挂', '腰封腿包', '战术背包'];
  NS.CARRY = CARRY;
  const _vehicleLayoutCache = new Map();
  const VEHICLE_LAYOUT_RULES = [
    [/滑板|平衡车|旱冰/, '2x2'],
    [/自行车|单车|脚踏/, '2x2|2x2'],
    [/电摩|摩托|机车|踏板|轻骑/, '2x4|2x4'],
    [/三轮|挎斗|边三轮|沙滩车|全地形/, '4x6'],
    [/轿车|跑车|出租|轿跑|掀背/, '8x6'],
    [/越野|SUV|吉普|皮卡|巡逻车/i, '8x8'],
    [/面包|商务|厢式|厢货|救护|押运|中巴|依维柯/, '6x8|6x8'],
    [/卡车|重卡|货车|半挂|大巴|装甲车|步战|快艇|渔船|游艇|驳船|汽艇/, '8x8|8x8']
  ];
  const VEHICLE_TOTAL_PRESETS = {
    4: '2x2',
    6: '2x3',
    8: '2x2|2x2',
    9: '3x3',
    12: '2x3|2x3',
    16: '2x4|2x4',
    20: '4x5',
    24: '4x6',
    32: '4x8',
    36: '6x6',
    40: '8x5',
    48: '8x6',
    56: '8x7',
    64: '8x8',
    72: '6x6|6x6',
    80: '8x5|8x5',
    96: '6x8|6x8',
    128: '8x8|8x8'
  };

  function validateVehicleDsl(rawDsl) {
    if (typeof rawDsl !== 'string') return null;
    const cleaned = rawDsl.trim().toLowerCase().replace(/×/g, 'x').replace(/\s+/g, '');
    if (!cleaned || cleaned.length > 64) return null;
    if (!/^\d{1,2}x\d{1,2}([+/|]\d{1,2}x\d{1,2})*$/.test(cleaned)) return null;
    let tokens = 0;
    let total = 0;
    for (const part of cleaned.split(/[+/|]/)) {
      const [w, h] = part.split('x').map(Number);
      if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || w > 12 || h < 1 || h > 12) return null;
      tokens += 1;
      total += w * h;
      if (tokens > 8 || total > 160) return null;
    }
    if (total < 1) return null;
    return cleaned;
  }

  function layoutFromTotalCells(total, modelName) {
    const t = Math.max(1, Math.min(160, Math.round(Number(total) || 0)));
    if (t === 16 && !/电摩|摩托|机车|踏板|轻骑/.test(String(modelName || ''))) return '4x4';
    if (VEHICLE_TOTAL_PRESETS[t]) return VEHICLE_TOTAL_PRESETS[t];
    let best = null;
    for (let w = Math.min(10, t); w >= 2; w--) {
      if (t % w === 0) {
        const h = t / w;
        if (h >= 1 && h <= 10) {
          const diff = Math.abs(w - h);
          if (!best || diff < best.diff) best = { dsl: `${w}x${h}`, diff };
        }
      }
    }
    if (best) return best.dsl;
    const halfA = Math.min(100, Math.ceil(t / 2));
    const halfB = t - halfA;
    if (halfB > 0 && halfB <= 100) {
      const a = halfA <= 10 ? `${halfA}x1` : layoutFromTotalCells(halfA, '');
      const b = halfB <= 10 ? `${halfB}x1` : layoutFromTotalCells(halfB, '');
      const merged = `${a}|${b}`;
      if (validateVehicleDsl(merged)) return merged;
    }
    const cols = Math.max(1, Math.min(10, Math.round(Math.sqrt(t))));
    const rows = Math.floor(t / cols);
    const rem = t - cols * rows;
    if (rem > 0 && rows >= 1 && cols <= 10 && rows <= 10 && rem <= 10) return `${cols}x${rows}|${rem}x1`;
    return `${Math.min(12, Math.max(1, cols))}x${Math.min(12, Math.max(1, Math.ceil(t / Math.max(1, cols))))}`;
  }

  function getCachedVehicleLayout(dsl) {
    if (!dsl) return null;
    if (_vehicleLayoutCache.has(dsl)) return _vehicleLayoutCache.get(dsl);
    const lay = parseLayout(dsl, 'v');
    if (_vehicleLayoutCache.size > 64) _vehicleLayoutCache.clear();
    _vehicleLayoutCache.set(dsl, lay);
    return lay;
  }

  function resolveVehicleSpec(model, rawDsl, rawTotal) {
    const m = model == null ? '' : String(model).trim();
    if (!m || m === '无') return { hasVehicle: false, dsl: '', total: 0, layout: null };
    let dsl = validateVehicleDsl(rawDsl);
    if (!dsl) {
      const numTotal = Number(rawTotal);
      if (rawTotal !== '' && rawTotal !== null && rawTotal !== undefined && Number.isFinite(numTotal) && numTotal >= 1) {
        dsl = layoutFromTotalCells(Math.min(160, Math.round(numTotal)), m);
      } else {
        const hit = VEHICLE_LAYOUT_RULES.find(([re]) => re.test(m));
        dsl = hit ? hit[1] : '4x4';
      }
    }
    const layout = getCachedVehicleLayout(dsl);
    return { hasVehicle: true, dsl, total: layout ? layout.total : 0, layout };
  }
  NS.resolveVehicleSpec = resolveVehicleSpec;

  const _safehouseLayoutCache = new Map();
  const VAULT_STASH_BONUS = [0, 30, 60, 120];
  const vaultBonusOf = state => VAULT_STASH_BONUS[Math.max(0, Math.min(3, Math.floor(Number(state?.BlackSite?.facilities?.vault_stash?.level) || 0)))] || 0;
  const _orgLayoutCache = new Map();
   
  function orgLayoutOf(state) {
    const base = state?.PMC?.已注册 ? ORG_LAYOUTS.pmc : state?.Career?.当前态 === '编内干员' ? ORG_LAYOUTS.org : null, plus = base ? vaultBonusOf(state) : 0;
    if (!plus) return base;
    const dsl = base.pouches.map(p => `${p.w}x${p.h}`).concat(splitCellsToGridPairs(plus).map(([w, h]) => `${w}x${h}`)).join('|');
    if (!_orgLayoutCache.has(dsl)) _orgLayoutCache.set(dsl, parseLayout(dsl, 'o'));
    return _orgLayoutCache.get(dsl);
  }
   
  NS.mainStash = state => orgLayoutOf(state) ? '组织或公司库' : '安全屋储物';

  function hasSafehouse(state) {
    const sf = state && state.Player && state.Player.财务与保障 && state.Player.财务与保障.安全屋;
    if (!sf || typeof sf !== 'object') return false;
    const sfId = String(sf.节点ID || '').trim();
    const sfTier = String(sf.档位 || '').trim();
    const sfPos = String(sf.位置 || '').trim();
    return !!((sfId && sfId !== '无') || (sfTier && sfTier !== '无') || (sfPos && sfPos !== '无'));
  }
  NS.hasSafehouse = hasSafehouse;

  function splitCellsToGridPairs(totalCells) {
    const t = Math.max(1, Math.min(400, Math.round(Number(totalCells) || 0)));
    const pairs = [];
    let rem = t;
    while (rem > 100) {
      if (rem <= 160 && rem % 20 === 0) {
        const h = rem / 20;
        pairs.push([10, h], [10, h]);
        rem = 0;
        break;
      }
      pairs.push([10, 10]);
      rem -= 100;
    }
    if (rem > 0) {
      if (rem % 10 === 0) {
        pairs.push([10, rem / 10]);
      } else if (rem < 10) {
        pairs.push([rem, 1]);
      } else {
        let exact = null;
        for (const w of [10, 9, 8, 7, 6, 5]) {
          if (rem % w === 0) {
            const h = rem / w;
            if (h >= 2 && h <= 10) { exact = [w, h]; break; }
          }
        }
        if (exact) {
          pairs.push(exact);
        } else {
          const fullRows = Math.floor(rem / 10);
          const tail = rem % 10;
          if (fullRows > 0) pairs.push([10, fullRows]);
          if (tail > 0) pairs.push([tail, 1]);
        }
      }
    }
    return pairs;
  }
  NS.safehouseLayoutFromCells = splitCellsToGridPairs;

  function parseSafehouseLayoutPairs(rawLayout) {
    if (Array.isArray(rawLayout) && rawLayout.length) {
      const pairs = [];
      let total = 0;
      for (const entry of rawLayout) {
        if (!Array.isArray(entry) || entry.length < 2) return null;
        const w = Math.floor(Number(entry[0]));
        const h = Math.floor(Number(entry[1]));
        if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || w > 12 || h < 1 || h > 16) return null;
        pairs.push([w, h]);
        total += w * h;
        if (pairs.length > 12 || total > 600) return null;
      }
      return total > 0 ? pairs : null;
    }
    if (typeof rawLayout === 'string') {
      const cleaned = rawLayout.trim().toLowerCase().replace(/×/g, 'x').replace(/\s+/g, '');
      if (!cleaned || !/^\d{1,2}x\d{1,2}([+/|]\d{1,2}x\d{1,2})*$/.test(cleaned)) return null;
      const pairs = [];
      let total = 0;
      for (const part of cleaned.split(/[+/|]/)) {
        const [w, h] = part.split('x').map(Number);
        if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || w > 12 || h < 1 || h > 16) return null;
        pairs.push([w, h]);
        total += w * h;
        if (pairs.length > 12 || total > 600) return null;
      }
      return total > 0 ? pairs : null;
    }
    return null;
  }

  function resolveSafehouseSpec(state) {
    const sf = state && state.Player && state.Player.财务与保障 && state.Player.财务与保障.安全屋;
    const explicitLayout = sf ? parseSafehouseLayoutPairs(sf.容量布局) : null;
    const rawTotal = sf ? Number(sf.总容量) : NaN;
    const hasExplicitTotal = sf && sf.总容量 !== '' && sf.总容量 !== null && sf.总容量 !== undefined && Number.isFinite(rawTotal) && rawTotal >= 1;
    const owned = hasSafehouse(state) || NS.ownBases(state).length > 0;
    if (!owned && !explicitLayout && !hasExplicitTotal) {
      return { hasSafehouse: false, baseCells: 0, vaultBonus: 0, total: 0, dsl: '', pairs: [], layout: null };
    }
    let basePairs;
    if (explicitLayout) basePairs = explicitLayout.slice();
    else if (hasExplicitTotal) basePairs = splitCellsToGridPairs(Math.min(400, Math.round(rawTotal)));
    else basePairs = [[5, 6], [5, 6]];  

    const baseCells = basePairs.reduce((acc, [w, h]) => acc + w * h, 0);
    const vaultBonus = orgLayoutOf(state) ? 0 : vaultBonusOf(state);
    const allPairs = vaultBonus > 0 ? basePairs.concat(splitCellsToGridPairs(vaultBonus)) : basePairs;
    const dsl = allPairs.map(([w, h]) => `${w}x${h}`).join('|');
    let layout = _safehouseLayoutCache.get(dsl);
    if (!layout) {
      layout = parseLayout(dsl, 's');
      if (_safehouseLayoutCache.size > 64) _safehouseLayoutCache.clear();
      _safehouseLayoutCache.set(dsl, layout);
    }
    return { hasSafehouse: true, baseCells, vaultBonus, total: layout.total, dsl, pairs: allPairs, layout };
  }
  NS.resolveSafehouseSpec = resolveSafehouseSpec;

  NS.containerLayout = function containerLayout(state, container) {
    const p = state && state.Player;
    if (!p) return null;
    if (container === '战术胸挂') return p.装备 && p.装备.胸挂 ? RIGS[p.装备.胸挂] || null : null;
    if (container === '战术背包') return p.装备 && p.装备.背包 ? BAGS[p.装备.背包] || null : null;
    if (container === '腰封腿包') return POCKETS;
    if (container === '载具货箱') {
      const veh = p.财务与保障 && p.财务与保障.载具;
      if (!veh) return null;
      return resolveVehicleSpec(veh.型号, veh.容量布局, veh.总容量).layout;
    }
    if (container === '安全屋储物') {
      return resolveSafehouseSpec(state).layout;
    }
    if (container === '组织或公司库') {
      return orgLayoutOf(state);
    }
    return null;
  };

   
  const BASE_WEAPON_FOOTPRINT = {
    'MPL-1': [2, 1], 'G26-X': [2, 1], 'G18C Gen6': [2, 1], 'P365-Flux49': [2, 1], 'FN-57 Mk5': [2, 1], 'HK45CT': [2, 1], 'M49-Magnum': [2, 1],
    'MP7A5': [3, 2], 'Vector-49': [3, 2], 'MPX-SD': [3, 2], 'VPO-135M': [3, 2], 'MP5SD6': [3, 2], 'PP-19-01M': [3, 2], 'QCQ-241': [3, 2], 'FN P90 TR': [3, 2],
    'MK18-49': [4, 2], 'QBZ-242C': [4, 2], 'ASH-12.7M': [4, 2], 'OP-SKS': [4, 2], 'AUG A4': [4, 2], 'SA58 OSW': [4, 2], 'MCX Spear-LT': [4, 2], 'ASM Val': [4, 2],
    'HK-437': [5, 2], 'M4A4-49': [5, 2], 'K16A3': [5, 2], 'QBZ-241': [5, 2], 'AK-29M': [5, 2], 'AK-74M3': [5, 2], 'AK-12M2': [5, 2], 'Mk47 Resolute': [5, 2],
    'SIG-49 Spear-C': [5, 2], 'SCAR-H Mk22': [5, 2], 'VSSM Vintorez': [5, 2], 'MP-155 Ultima': [5, 2], 'Saiga-12K-030': [5, 2], 'M4-Super90': [5, 2], 'KS-23M4': [5, 2],
    'QBU-241': [6, 2], 'SR-25M4': [6, 2], 'SVCh-49': [6, 2], 'Mk14 Mod 1 EBR': [6, 2], 'RPK-49': [6, 2], 'Mk46 Mod 2': [6, 2],
    'XM250-L': [6, 2], 'M700 PCR': [6, 2], 'AXMC-49': [6, 2], 'ORSIS-T5000M': [6, 2],
    'KSVK-49': [7, 2]
  };
  const SORTED_PLATFORM_KEYS = Object.keys(BASE_WEAPON_FOOTPRINT).sort((a, b) => b.length - a.length);

  function resolvePlatformForFootprint(w) {
    if (!w) return null;
    if (typeof w === 'string') {
      if (BASE_WEAPON_FOOTPRINT[w]) return w;
      const sig = (NS.CATALOG && NS.CATALOG.SIG_WEAPONS && NS.CATALOG.SIG_WEAPONS[w]) || null;
      const txt = sig ? sig.name : w;
      return SORTED_PLATFORM_KEYS.find(pid => txt.includes(pid)) || null;
    }
    if (w.platformId && BASE_WEAPON_FOOTPRINT[w.platformId]) return w.platformId;
    const sig = w.sigCode && NS.CATALOG && NS.CATALOG.SIG_WEAPONS && NS.CATALOG.SIG_WEAPONS[w.sigCode];
    const txt = String((sig && sig.name) || w.name || w.platformId || '');
    return SORTED_PLATFORM_KEYS.find(pid => txt.includes(pid)) || null;
  }

  NS.weaponFootprint = function weaponFootprint(w) {
    if (w && typeof w === 'object' && (w.family === 'MELEE' || w.platformId === 'KNIFE-TAC' || w.platformId === 'KNIFE-HF' || w.archetype === 'melee')) {
      return { w: 1, h: 2, cells: 2 };
    }
    if (typeof w === 'string' && (w === 'KNIFE-TAC' || w === 'KNIFE-HF')) return { w: 1, h: 2, cells: 2 };
    if (NS.gunsmith && typeof NS.gunsmith.calcFootprint === 'function') {
      const fp = NS.gunsmith.calcFootprint(w);
      if (fp && fp.w > 0 && fp.h > 0) return { w: fp.w, h: fp.h, cells: fp.w * fp.h };
    }
    const pid = resolvePlatformForFootprint(w);
    const att = (w && typeof w === 'object' && w.attachments && typeof w.attachments === 'object' && Object.keys(w.attachments).length) ? w.attachments : null;
    let fw = 5, fh = 2;
    let isPistol = false, hasBrace = false, isPdw = false;
    if (pid) {
      if (pid === 'P365-Flux49') {
        hasBrace = att ? att.stock !== 'pis_brace_none' : true;
        [fw, fh] = hasBrace ? [3, 2] : [2, 1];
        isPistol = !hasBrace;
      } else {
        [fw, fh] = BASE_WEAPON_FOOTPRINT[pid];
        isPistol = pid === 'G26-X' || pid === 'FN-57 Mk5' || pid === 'M49-Magnum';
        isPdw = pid === 'MP7A5' || pid === 'Vector-49' || pid === 'MPX-SD';
      }
    } else {
      const arch = String((w && w.archetype) || '').toLowerCase();
      const nm = String((typeof w === 'string' ? w : (w && w.name)) || '');
      if (arch === 'pistol' || arch === 'revolver' || /手枪|左轮|P365|Makarov|手炮/.test(nm)) { fw = 2; fh = 1; isPistol = true; }
      else if (arch === 'smg' || /微冲|冲锋|AK-74U|弩/.test(nm)) { fw = 3; fh = 2; isPdw = true; }
      else if (/反器材/.test(nm)) { fw = 7; fh = 2; }
      else if (arch === 'dmr' || arch === 'lmg' || arch === 'sniper' || /狙击|机枪/.test(nm)) { fw = 6; fh = 2; }
      else { fw = 5; fh = 2; }
    }
    if (att) {
      let wDelta = 0;
      const mzId = String(att.muzzle || '');
      if (/(supp|heavy|oilcan)/i.test(mzId)) wDelta += 1;
      const brId = String(att.barrel || '');
      if (/(185|190|22|20|30|65|8)/.test(brId) && !/(105|115|13|14|16|45|55|short|saw|std|thread|comp|8sd)/i.test(brId)) {
        if (pid !== 'QBU-241' && pid !== 'RPK-49' && pid !== 'ORSIS-T5000M' && pid !== 'SR-25M4' && pid !== 'XM250-L') wDelta += 1;
      } else if (/(105|115|10|short|saw)/i.test(brId)) {
        if (pid !== 'MK18-49' && pid !== 'QBZ-242C') wDelta -= 1;
      }
      const stId = String(att.stock || '');
      if (pid !== 'P365-Flux49' && stId) {
        if (/(cap|skel|fold)/i.test(stId) && stId !== 'smg_stock_fold' && stId !== 'scar_stock_std') wDelta -= 1;
      }
      const magId = String(att.mag || '');
      const ubId = String(att.underbarrel || '');
      const effMag = Number(w && w.magMax) || 0;
      if (effMag >= 60 || /(drum|100|200|_75|_50)/i.test(magId) || ubId === 'ub_m320' || ubId === 'ub_gp49') {
        fh = Math.min(3, fh + 1);
      }
      const minW = isPistol ? 2 : hasBrace ? 3 : isPdw ? 2 : 3;
      const maxW = isPistol ? 3 : hasBrace ? 4 : isPdw ? 5 : 7;
      fw = Math.max(minW, Math.min(maxW, fw + wDelta));
      fh = Math.max(1, Math.min(3, fh));
    }
    return { w: fw, h: fh, cells: fw * fh };
  };

  function weaponAllowedInContainer(w, container) {
    if (!w) return false;
    if (w.family === 'MELEE' || w.platformId === 'KNIFE-TAC' || w.platformId === 'KNIFE-HF' || w.archetype === 'melee') return false;
    if (container === '战术背包' || container === '载具货箱' || container === '安全屋储物' || container === '组织或公司库') return true;
    const fp = NS.weaponFootprint(w);
    const isCompactPistol = fp.h === 1 && fp.w <= 3;
    if (container === '战术胸挂') return isCompactPistol;
    return false;
  }

  const REGION_NAMES = {
    R1: '新科尔基斯特区', R2: '白鲸湾科工半岛', R3: '格奥尔基老城区',
    R4: '红锚自由港湾', R5: '沃尔科夫工业带', R6: '北境喀拉山脉',
    R7: '灰河停火战区', R8: '萨尔马特油原', R9: '科尔基斯南岸'
  };
  const NODE_NAMES = {
    L01: '水星联合交易所总行大厦',
    L05: '白十字国际创伤医疗总院',
    L07: '银湾樱松馆',
    L20: '水星交易所白鲸湾分店',
    L22: '弹壳酒吧',
    L23: '水星交易所格奥尔基分店',
    L26: '黑铁私人军械与改枪工坊',
    L27: '克拉拉私人创伤外科诊室',
    L30: '海鸥公寓安全屋',
    L31: '老城拳场',
    L33: '三号浮船坞',
    L35: '暗拍仓',
    L38: '红锚地下军火鬼市',
    L39: '水星交易所红锚分店',
    L40: '暗箱芯片伪造洗码房',
    L41: '红锚深水港货运区',
    L43: '克拉托沃车轮驿站',
    L49: '灰港石化',
    L61: '灰河盐滩',
    L63: '河滩无人区',
    L77: '圣棘山要塞大修道院',
    L80: '南岸营救分队据点'
  };
  const NODE_KEYWORD_CODES = [
    [/水星.*总行|总行大厦/, 'L01'],
    [/水星.*白鲸/, 'L20'],
    [/水星.*(?:格奥尔基|老城)/, 'L23'],
    [/水星.*红锚/, 'L39'],
    [/白十字.*总院|使馆山总院/, 'L05'],
    [/樱松馆/, 'L07'],
    [/弹壳酒吧/, 'L22'],
    [/黑铁.*(?:工坊|军械)/, 'L26'],
    [/克拉拉.*诊/, 'L27'],
    [/海鸥公寓/, 'L30'],
    [/老城拳场/, 'L31'],
    [/三号浮船坞/, 'L33'],
    [/暗拍仓/, 'L35'],
    [/红锚.*鬼市|地下军火鬼市/, 'L38'],
    [/暗箱.*(?:洗码|芯片)/, 'L40'],
    [/红锚.*(?:深水港|自由港|旧货栈|货栈|货运区)|三号旧货栈/, 'L41'],
    [/克拉托沃|车轮.*驿站/, 'L43'],
    [/灰港石化/, 'L49'],
    [/灰河盐滩/, 'L61'],
    [/河滩无人区|十里铺/, 'L63'],
    [/圣棘山/, 'L77'],
    [/南岸营救/, 'L80']
  ];
  const MERCURY_BRANCH_CODES = new Set(['L01', 'L20', 'L23', 'L39']);
  const WORKSHOP_NODE_CODES = new Set(['L26', 'L38', 'L40']);

  function isLeavingNode(raw) {
    return /(?:前往|去往|门外|途中|路上|赶往)/.test(String(raw || ''));
  }
  NS.isLeavingNode = isLeavingNode;

  function resolveNodeCode(raw) {
    const text = String(raw || '').trim();
    if (!text) return '';
    const m = text.toUpperCase().match(/(?:^|[^A-Z0-9])([LJ]\d{2})(?=$|[\s\-·（(]|[^\dA-Za-z])/);
    if (m) return m[1];
    for (const [re, code] of NODE_KEYWORD_CODES) {
      if (re.test(text)) return code;
    }
    return '';
  }
  NS.resolveNodeCode = resolveNodeCode;

  const REGION_KEYWORD_CODES = [
    [/银湾|使馆山|白塔|白十字总院|水星总行/, 'R1'],
    [/白鲸|科工|风洞|外包大厅|天穹/, 'R2'],
    [/格奥尔基|老城|黑铁|克拉拉|海鸥公寓|弹壳酒吧|老电车/, 'R3'],
    [/红锚|自由港|浮船坞|鬼市|暗箱|暗拍仓|海妖宫/, 'R4'],
    [/沃尔科夫|克拉托沃|车轮驿站|矿业镇|北方重工|白桦/, 'R5'],
    [/卡拉|灰港石化|冶金|干船坞|黑曜石/, 'R6'],
    [/灰河|盐滩|河滩无人区|十里铺|铁门大坝/, 'R7'],
    [/萨尔马特|油原|输油堡垒|黑血谷|土炼镇/, 'R8'],
    [/科尔基斯|南岸|圣棘|长生泉|蔚蓝|玫瑰山庄/, 'R9']
  ];
  function resolveRegionCode(raw) {
    const text = String(raw || '').trim();
    if (!text) return '';
    const m = text.toUpperCase().match(/(?:^|[^A-Z0-9])(R[1-9])(?=$|[\s\-·（(]|[^\dA-Za-z])/);
    if (m) return m[1];
    for (const [re, code] of REGION_KEYWORD_CODES) {
      if (re.test(text)) return code;
    }
    return '';
  }
  NS.resolveRegionCode = resolveRegionCode;

  const NODE_META = {
    L01: { region: 'R1', tier: 'Tier 1 安全区' },
    L05: { region: 'R1', tier: 'Tier 1 安全区' },
    L07: { region: 'R1', tier: 'Tier 1 安全区' },
    L19: { region: 'R2', tier: 'Tier 1 安全区' },
    L20: { region: 'R2', tier: 'Tier 1 安全区' },
    L22: { region: 'R3', tier: 'Tier 2 缓冲灰带' },
    L23: { region: 'R3', tier: 'Tier 2 缓冲灰带' },
    L26: { region: 'R3', tier: 'Tier 2 秩序' },
    L27: { region: 'R3', tier: 'Tier 2 缓冲灰带' },
    L30: { region: 'R3', tier: 'Tier 2 秩序' },
    L31: { region: 'R3', tier: 'Tier 2 缓冲灰带' },
    L33: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L35: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L38: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L39: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L40: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L41: { region: 'R4', tier: 'Tier 2 缓冲灰带' },
    L43: { region: 'R5', tier: 'Tier 2 缓冲灰带' },
    L49: { region: 'R6', tier: 'Tier 2 缓冲灰带' },
    L61: { region: 'R7', tier: 'Tier 3 高危战区' },
    L63: { region: 'R7', tier: 'Tier 3 高危战区' },
    L77: { region: 'R9', tier: 'Tier 3 高危战区' },
    L80: { region: 'R9', tier: 'Tier 3 高危战区' }
  };
  NS.resolveNodeMeta = function resolveNodeMeta(raw) {
    const code = resolveNodeCode(raw);
    if (!code) return null;
    const base = NODE_META[code];
    if (!base) return null;
    return {
      code,
      name: NODE_NAMES[code] || String(raw || '').trim(),
      region: base.region,
      regionLabel: `${base.region} ${REGION_NAMES[base.region] || ''}`.trim(),
      tier: base.tier
    };
  };

  function cleanNodeLabel(raw) {
    return String(raw || '')
      .trim()
      .replace(/^[LJ]\d{2}[\s\-·]*/i, '')
      .replace(/[（(][^（）()]*[）)]/g, '')
      .trim();
  }

   
  NS.sceneCan = function (state, what) {
    const list = state?.FieldState?.现场条件?.可办;
    return Array.isArray(list) ? list.includes(what) : null;
  };
  NS.isAtMercuryBranch = function isAtMercuryBranch(state) {
    const s = state || (NS.getState && NS.getState());
    const F = s && s.FieldState;
    if (!F || F.行踪状态 === '交火中') return false;
    const told = NS.sceneCan(s, '水星柜台');
    if (told !== null) return told;
    const raw = String(F.所在节点 || '').trim();
    if (!raw || isLeavingNode(raw)) return false;
    const code = resolveNodeCode(raw);
    if (code && MERCURY_BRANCH_CODES.has(code)) return true;
    return /水星.{0,12}(?:交易所|总行|分店|交易行|柜台|网点|大厅|交割|营业部)/.test(raw);
  };

  NS.isAtWorkshopNode = function isAtWorkshopNode(raw, state) {
    const told = NS.sceneCan(state, '工坊');
    if (told !== null) return told;
    const text = String(raw || '').trim();
    if (!text || isLeavingNode(text)) return false;
    const code = resolveNodeCode(text);
    if (code && WORKSHOP_NODE_CODES.has(code)) return true;
    return /(?:工坊|电台铺|维修|修配|修理|暗箱|铁匠巷|无线电铺|电子铺|技师|修机|军械|枪匠|改枪|机械铺|装配|机房|老K)/.test(text);
  };

   
  NS.ownBases = state => {
    const list = state?.PMC?.据点;
    return (Array.isArray(list) ? list : []).map(b => typeof b === 'string'
      ? { name: b.trim(), spots: [b] }
      : { name: String(b?.名称 || b?.name || b?.位置 || b?.节点ID || b?.nodeId || b?.id || '').trim(), spots: [b?.节点ID, b?.nodeId, b?.位置, b?.名称, b?.name, b?.id] })
      .filter(b => b.name && b.name !== '无');
  };
  NS.baseHere = function baseHere(state, curNodeRaw) {
    const cur = String(curNodeRaw ?? state?.FieldState?.所在节点 ?? '').trim();
    if (!cur || isLeavingNode(cur)) return null;
    const code = resolveNodeCode(cur), here = cleanNodeLabel(cur);
    return NS.ownBases(state).find(b => b.spots.some(x => {
      const spot = String(x || '').trim(), c = resolveNodeCode(spot), t = cleanNodeLabel(spot);
      if (!spot) return false;
      if (code && c) return code === c;
      return here === t || (t.length >= 3 && here.includes(t));
    })) || null;
  };
   
  NS.stashHere = state => NS.sceneCan(state, '仓库') === true || NS.matchesSafehouse(state) || !!NS.baseHere(state);

  NS.matchesSafehouse = function matchesSafehouse(state, curNodeRaw) {
    const fin = state && state.Player && state.Player.财务与保障;
    const sf = fin && fin.安全屋;
    if (!sf || typeof sf !== 'object') return false;
    const sfId = String(sf.节点ID || '').trim();
    const sfTier = String(sf.档位 || '').trim();
    const sfPos = String(sf.位置 || '').trim();
    const hasHome = !!((sfId && sfId !== '无') || (sfTier && sfTier !== '无') || (sfPos && sfPos !== '无'));
    if (!hasHome) return false;
    const curRaw = String(curNodeRaw != null ? curNodeRaw : (state.FieldState && state.FieldState.所在节点) || '').trim();
    if (curRaw && sf.当前在屋内 === true && sf.在屋节点 === curRaw) return true;
    if (!curRaw || isLeavingNode(curRaw)) return false;
    const curCode = resolveNodeCode(curRaw);
    const safeCode = resolveNodeCode(sfId) || resolveNodeCode(sfPos) || resolveNodeCode(sfTier);
    if (curCode && safeCode) return curCode === safeCode;
    const curClean = cleanNodeLabel(curRaw);
    const safeIdClean = cleanNodeLabel(sfId);
    const safePosClean = cleanNodeLabel(sfPos);
    const tierClean = cleanNodeLabel(sfTier);
    const tierCore = tierClean.replace(/(?:\d+[A-Z]?室|\d+号楼|单间|套间|套房|公寓房|安全屋|藏身处)$/g, '').trim();
    if (safeIdClean.length >= 2 && (curClean.includes(safeIdClean) || safeIdClean.includes(curClean))) return true;
    if (safePosClean.length >= 2 && (curClean.includes(safePosClean) || safePosClean.includes(curClean))) return true;
    if (tierCore.length >= 2 && (curClean.includes(tierCore) || tierCore.includes(curClean))) return true;
    return false;
  };
  function formatRegionLabel(region) {
    const k = String(region || '').trim();
    return REGION_NAMES[k] || k;
  }
  function formatNodeLabel(node, fallbackFullNode) {
    const raw = String(node || '').trim();
    if (!raw) return '未知地点';
    const stripped = raw.replace(/^[LJ]\d{2}[\s\-·]*/i, '').trim();
    if (stripped) return stripped;
    const code = resolveNodeCode(raw) || raw.split(/\s+/)[0];
    if (fallbackFullNode) {
      const fullStr = String(fallbackFullNode).trim();
      if (fullStr.startsWith(code)) {
        const fromFull = fullStr.replace(/^[LJ]\d{2}[\s\-·]*/i, '').trim();
        if (fromFull) return fromFull;
      }
    }
    return NODE_NAMES[code] || raw;
  }

  NS.vehicleStatus = function vehicleStatus(state) {
    const s = state || NS.getState();
    const curNodeFull = String((s && s.FieldState && s.FieldState.所在节点) || '');
    const curCode = resolveNodeCode(curNodeFull);
    const curNode = curCode || curNodeFull.split(' ')[0];
    const veh = s && s.Player && s.Player.财务与保障 && s.Player.财务与保障.载具;
    const model = veh && veh.型号 ? String(veh.型号).trim() : '';
    const spec = resolveVehicleSpec(model, veh && veh.容量布局, veh && veh.总容量);
    const hasVehicle = spec.hasVehicle;
    if (!hasVehicle) {
      return {
        hasVehicle: false,
        model: '',
        layoutDsl: '',
        totalCells: 0,
        parkedNode: '',
        curNode,
        sameNode: false,
        atVehicle: false,
        distanceState: '无载具',
        reason: '当前没有可用载具'
      };
    }
    const parkedRaw = String(veh.当前停放节点 || '').trim();
    const parkedCode = resolveNodeCode(parkedRaw);
    const parkedNode = parkedCode || parkedRaw.split(' ')[0];
    let sameNode = false;
    if (curCode && parkedCode) sameNode = curCode === parkedCode;
    else if (curNode && parkedNode && curNode === parkedNode) sameNode = true;
    else if (!curCode || !parkedCode) {
      const curClean = cleanNodeLabel(curNodeFull);
      const parkedClean = cleanNodeLabel(parkedRaw);
      if (curClean.length >= 2 && parkedClean.length >= 2 && !isLeavingNode(curNodeFull)) {
        sameNode = curClean === parkedClean || curClean.includes(parkedClean) || parkedClean.includes(curClean);
      }
    }
    let atVehicle = false;
    let distanceState = '异地';
    if (!sameNode) {
      atVehicle = false;
      distanceState = '异地';
    } else if (veh.人物在旁 === false || veh.距离态 === '同节点远离') {
      atVehicle = false;
      distanceState = '同节点远离';
    } else {
      atVehicle = true;
      distanceState = '车旁';
    }
    const parkedLabel = formatNodeLabel(veh.当前停放节点, curNodeFull);
    const curLabel = formatNodeLabel(curNodeFull);
    const reason = atVehicle
      ? `载具停放在${parkedLabel}且人物就在车旁，可存取货箱`
      : sameNode
        ? `载具停放在${parkedLabel}，但人物已远离车旁进入室内/目标区，无法直接存取货箱`
        : `载具停放在${parkedLabel || '其他地点'}，不在当前位置（${curLabel || '未知'}），无法存取货箱`;
    return { hasVehicle, model, layoutDsl: spec.dsl, totalCells: spec.total, parkedNode, curNode, sameNode, atVehicle, distanceState, reason };
  };

  NS.setVehicleProximity = function setVehicleProximity(stateOrNull, distanceState, parkedNode) {
    const explicit = stateOrNull && typeof stateOrNull === 'object' ? stateOrNull : null;
    const s = explicit || NS.getState();
    const fin = s && s.Player && s.Player.财务与保障;
    const veh = fin && fin.载具;
    if (!veh || !veh.型号 || veh.型号 === '无') {
      return { ok: false, msg: '当前没有可用载具。' };
    }
    const curNodeFull = String((s.FieldState && s.FieldState.所在节点) || '');
    const curNode = resolveNodeCode(curNodeFull) || curNodeFull.split(' ')[0];
    const cleanParked = parkedNode ? (resolveNodeCode(parkedNode) || String(parkedNode).split(' ')[0]) : '';
    if (distanceState === '车旁') {
      veh.当前停放节点 = cleanParked || curNode || veh.当前停放节点;
      veh.人物在旁 = true;
      veh.距离态 = '车旁';
    } else if (distanceState === '同节点远离') {
      veh.当前停放节点 = cleanParked || curNode || veh.当前停放节点;
      veh.人物在旁 = false;
      veh.距离态 = '同节点远离';
    } else if (distanceState === '异地') {
      veh.当前停放节点 = cleanParked || (curNode === 'L26' ? 'L30' : 'L26');
      veh.人物在旁 = false;
      veh.距离态 = '异地';
    } else {
      return { ok: false, msg: '无效的载具距离态，仅支持：车旁、同节点远离、异地。' };
    }
    const vs = NS.vehicleStatus(s);
    const parkedLabel = formatNodeLabel(veh.当前停放节点, curNodeFull);
    const msg = `载具状态已更新：${veh.型号} 停放于${parkedLabel}（${vs.distanceState}）。`;
    if (!explicit || NS.isCurrentView?.(explicit)) NS.saveState(s, msg);
    return { ok: true, msg };
  };

  NS.containerAccessible = function containerAccessible(state, container) {
    if (!state || !state.Player || !state.FieldState) return false;
    const node = String(state.FieldState.所在节点 || '').split(' ')[0];
    const fin = state.Player.财务与保障 || {};
    if (container === '载具货箱') {
      const vs = NS.vehicleStatus(state);
      if (!vs.hasVehicle || !vs.atVehicle) return false;
      return true;
    }
    if (container === '安全屋储物') return NS.stashHere(state);
    if (container === '组织或公司库') return !!((state.Career && state.Career.当前态 === '编内干员') || (state.PMC && state.PMC.已注册));
    return true;
  };

  function pouchOf(layout, pouchId) {
    return layout ? layout.pouches.find(p => p.id === pouchId) : null;
  }

  function occupancy(state, container, pouchId, ignoreKey) {
    const layout = NS.containerLayout(state, container);
    const pouch = pouchOf(layout, pouchId);
    if (!pouch) return null;
    const grid = Array.from({ length: pouch.h }, () => Array(pouch.w).fill(null));
    (state.Inventory.Items || []).forEach(it => {
      if (!it || it.uid === ignoreKey || it.container !== container || it.pouch !== pouchId) return;
      for (let dy = 0; dy < it.h; dy++) for (let dx = 0; dx < it.w; dx++) {
        if (grid[it.y + dy] && it.x + dx < pouch.w) grid[it.y + dy][it.x + dx] = it.uid;
      }
    });
    (state.Inventory.Weapons || []).forEach(wp => {
      if (!wp || wp.wId === ignoreKey || wp.位置 !== container || !wp.pouch || wp.pouch !== pouchId) return;
      const fp = (wp.w && wp.h) ? { w: wp.w, h: wp.h } : NS.weaponFootprint(wp);
      const ww = wp.w || (wp.rot ? fp.h : fp.w);
      const wh = wp.h || (wp.rot ? fp.w : fp.h);
      const wx = Number(wp.x) || 0, wy = Number(wp.y) || 0;
      for (let dy = 0; dy < wh; dy++) for (let dx = 0; dx < ww; dx++) {
        if (grid[wy + dy] && wx + dx < pouch.w) grid[wy + dy][wx + dx] = wp.wId;
      }
    });
    return { grid, pouch };
  }

  function fits(occ, x, y, w, h) {
    if (!occ) return false;
    if (x < 0 || y < 0 || x + w > occ.pouch.w || y + h > occ.pouch.h) return false;
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) if (occ.grid[y + dy][x + dx]) return false;
    return true;
  }

  NS.canPlace = function canPlace(state, uid, container, pouchId, x, y, w, h) {
    return fits(occupancy(state, container, pouchId, uid), x, y, w, h);
  };

  NS.canPlaceWeapon = function canPlaceWeapon(state, wId, container, pouchId, x, y, w, h) {
    const s = state || NS.getState();
    const wp = s && s.Inventory && (s.Inventory.Weapons || []).find(item => item && item.wId === wId);
    if (wp) {
      if (!weaponAllowedInContainer(wp, container)) return false;
    } else if (container === '腰封腿包' || (container === '战术胸挂' && !(Math.min(w, h) === 1 && Math.max(w, h) <= 3))) {
      return false;
    }
    return fits(occupancy(s, container, pouchId, wId), x, y, w, h);
  };

  function tryPlaceAt(state, ignoreKey, container, pouchId, x, y, baseW, baseH, preferRot) {
    const layout = NS.containerLayout(state, container);
    const pouch = pouchOf(layout, pouchId);
    if (!pouch) return null;
    const occ = occupancy(state, container, pouchId, ignoreKey);
    const r1 = !!preferRot;
    const w1 = r1 ? baseH : baseW, h1 = r1 ? baseW : baseH;
    const r2 = !r1;
    const w2 = r2 ? baseH : baseW, h2 = r2 ? baseW : baseH;
    const orients = baseW === baseH ? [[w1, h1, r1]] : [[w1, h1, r1], [w2, h2, r2]];
    const tx = Math.max(0, Number(x) || 0);
    const ty = Math.max(0, Number(y) || 0);
    for (const [tw, th, trot] of orients) {
      if (pouch.w < tw || pouch.h < th) continue;
      if (fits(occ, tx, ty, tw, th)) {
        return { pouch: pouchId, x: tx, y: ty, w: tw, h: th, rot: trot, autoRotated: trot !== r1 };
      }
      const cx = Math.max(0, Math.min(tx, pouch.w - tw));
      const cy = Math.max(0, Math.min(ty, pouch.h - th));
      if ((cx !== tx || cy !== ty) && fits(occ, cx, cy, tw, th)) {
        return { pouch: pouchId, x: cx, y: cy, w: tw, h: th, rot: trot, autoRotated: trot !== r1 };
      }
    }
    return null;
  }

   
  NS.findSlot = function findSlot(state, container, baseW, baseH, ignoreKey) {
    const layout = NS.containerLayout(state, container);
    if (!layout) return null;
    const orients = baseW === baseH ? [[baseW, baseH, false]] : [[baseW, baseH, false], [baseH, baseW, true]];
    for (const p of layout.pouches) {
      const occ = occupancy(state, container, p.id, ignoreKey);
      for (const [w, h, rot] of orients) {
        for (let y = 0; y <= p.h - h; y++) for (let x = 0; x <= p.w - w; x++) {
          if (fits(occ, x, y, w, h)) return { pouch: p.id, x, y, w, h, rot };
        }
      }
    }
    return null;
  };

   
  function findSlotIn(state, order, w, h, ignoreKey) {
    for (const c of order) {
      if (!NS.containerAccessible(state, c)) continue;
      const slot = NS.findSlot(state, c, w, h, ignoreKey);
      if (slot) return Object.assign({ container: c }, slot);
    }
    return null;
  }
  NS.findSlotIn = findSlotIn;

  

  let uidSeq = 1;
  function nextUid(prefix) { return (prefix || 'it') + (Date.now() % 1e7).toString(36) + (uidSeq++).toString(36); }
  const clone = o => JSON.parse(JSON.stringify(o));
  NS.cloneState = clone;

   
  function fullDur(def) {
    if (!def) return null;
    if (def.durMax) return def.durMax;
    if (def.cat === 'armor' || def.cat === 'helmet') return def.durability;
    return null;
  }

  function makeItem(id, container, qty, extra) {
    let def = ITEM_DB[id];
    if (!def && typeof id === 'string' && id.startsWith('ATT:') && NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') {
      try { NS.gunsmith.registerItems(); } catch (_) {}
      def = ITEM_DB[id];
    }
    if (!def) throw new Error('未知物品 ' + id);
    const it = Object.assign({ uid: nextUid(), id, qty: qty || 1, container, pouch: null, x: 0, y: 0, w: def.w, h: def.h, rot: false }, extra || {});
    const full = fullDur(def);
    if (full) {
      it.qty = 1;  
      if (def.cat === 'armor' || def.cat === 'helmet') {
        it.durMax = Math.min(full, it.durMax != null ? it.durMax : full);
        it.dur = Math.max(0, Math.min(it.durMax, it.dur != null ? it.dur : it.durMax));
      } else {
        it.dur = Math.max(0, Math.min(full, it.dur != null ? it.dur : full));
      }
    }
    return it;
  }
  NS.makeItem = makeItem;

  function autoPlaceAll(state) {
    const pending = (state.Inventory.Items || []).filter(it => !it.pouch);
    pending.sort((a, b) => (b.w * b.h) - (a.w * a.h));
    pending.forEach(it => {
      const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1 };
      const slot = NS.findSlot(state, it.container, def.w, def.h, it.uid);
      if (slot) Object.assign(it, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot });
    });
    state.Inventory.Items = (state.Inventory.Items || []).filter(it => it.pouch);
  }

  function createBlackSiteDefaults() {
    return {
      facilities: {
        bench_ammo: { level: 0, upgrading: null },
        bench_armor: { level: 0, upgrading: null },
        station_med: { level: 0, upgrading: null },
        center_intel: { level: 0, upgrading: null },
        vault_stash: { level: 0, upgrading: null },
        bay_logistics: { level: 0, upgrading: null }
      }
    };
  }

  function createEconomyDefaults(nowMin) {
    const t = Number.isFinite(nowMin) ? nowMin : 149615;
    return {
      version: 1,
      lastProcessedAt: t,
      jobs: [],
      pendingPickups: [],
      contracts: [],
      factionBudgets: {},
      contractRep: {},
      quotaUsed: {},
      consignments: [],
      serviceSlots: [],
      activeBuffs: [],
      receipts: {},
      exchangeWindowKey: '',
      exchangeOverrides: {},
      lastBudgetDay: '',
      委托板: [],
      委托板刷新时间: 0
    };
  }

  function deepFill(target, defaults) {
    if (!target || typeof target !== 'object' || Array.isArray(target)) return target;
    Object.keys(defaults).forEach(k => {
      const dv = defaults[k];
      const tv = target[k];
      if (tv === undefined || tv === null) {
        target[k] = clone(dv);
      } else if (dv && typeof dv === 'object' && !Array.isArray(dv) && typeof tv === 'object' && !Array.isArray(tv)) {
        deepFill(tv, dv);
      }
    });
    return target;
  }

  

  function _svg40(inner) {
    return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }

  const SKILL_ICON_CORE = {
    ult_breach_thermo: _svg40('<path d="M18 6v28"/><path d="M5 17h9l4 3-4 3H5z"/><path d="M8 17v6M11 17v6"/><path d="M21 20l13-7M21 20l14 0M21 20l13 7"/><path d="M25 14c3 2 3 10 0 12" stroke-opacity=".75"/>'),
    ult_chain_flash: _svg40('<path d="M7 31L19 20L32 9" stroke-dasharray="2.5 2"/><circle cx="10" cy="28" r="3.5"/><circle cx="20" cy="19" r="3.5"/><circle cx="30" cy="10" r="3.5"/><path d="M20 12v-3M27 19h3M13 19h-3M20 26v3"/>'),
    ult_adren_pump: _svg40('<rect x="8" y="8" width="9" height="19" rx="2"/><rect x="23" y="8" width="9" height="19" rx="2"/><path d="M12.5 5v3M27.5 5v3M12.5 27v4h15v-4"/><path d="M6 34h8l3-5 4 8 3-6 2 3h8"/>'),
    ult_zipline_gun: _svg40('<path d="M6 28l9-6 3 4-9 6z"/><path d="M15 22l18-13"/><path d="M29 7l5 2-2 5"/><circle cx="23" cy="16" r="2.2"/><path d="M23 18.5v7l-3 3"/>'),
    ult_shock_bolt: _svg40('<path d="M6 32L29 9"/><path d="M23 8h7v7"/><path d="M6 27l5 5M10 23l5 5"/><path d="M22 21l5-2-3 6 6-2M14 14l4-4 1 5 4-3" stroke-width="1.4"/>'),
    ult_sonic_decoy: _svg40('<polygon points="11,29 16,17 21,29"/><circle cx="16" cy="25" r="1.5"/><path d="M24 12a9 9 0 0 1 0 16M28 9a14 14 0 0 1 0 22"/><circle cx="28" cy="15" r="2.5"/><path d="M25 25c0-3 6-3 6 0"/>'),
    ult_rail_rifle: _svg40('<path d="M4 17h18v6H4z"/><path d="M8 14v9M13 14v9M18 14v9"/><path d="M26 7v26" stroke-width="2"/><path d="M22 20h14"/><path d="M32 16l4 4-4 4"/>'),
    ult_spec_hijack: _svg40('<rect x="6" y="10" width="13" height="22" rx="1.5"/><path d="M9 15h7M9 19h5"/><path d="M10 10V6M15 10V7"/><path d="M23 11h11v11H23z" stroke-dasharray="3 2"/><path d="M25 17h3l2-3 2 6 2-3"/>'),
    ult_rc_demo: _svg40('<rect x="7" y="22" width="26" height="8" rx="4"/><circle cx="12" cy="26" r="2"/><circle cx="20" cy="26" r="2"/><circle cx="28" cy="26" r="2"/><path d="M12 22l4-7h9l4 7"/><path d="M26 15V7M23 9a5 5 0 0 1 6 0"/>'),
    ult_aps_turret: _svg40('<path d="M20 20l-9 13M20 20l9 13M20 20v13"/><rect x="15" y="15" width="10" height="6" rx="1"/><path d="M8 18a12 12 0 0 1 24 0" stroke-dasharray="3 2"/><path d="M28 8l-4 4M24 8l4 4"/>'),
    ult_foam_wall: _svg40('<path d="M5 24h10l3-4H5zM9 24l-2 7"/><polygon points="22,12 27,9 32,12 32,18 27,21 22,18"/><polygon points="22,22 27,19 32,22 32,28 27,31 22,28"/><path d="M18 20h4"/>'),
    ult_loiter_at: _svg40('<path d="M9 10l12 12"/><path d="M6 17l13-5M17 6l-5 13"/><circle cx="27" cy="27" r="7"/><path d="M27 17v4M27 33v4M17 27h4M33 27h4"/>'),
    ult_med_drone: _svg40('<path d="M8 12h8M24 12h8M12 12l4 6M28 12l-4 6"/><rect x="14" y="16" width="12" height="8" rx="2"/><path d="M20 18v4M18 20h4"/><path d="M16 26l-3 7M20 26v8M24 26l3 7" stroke-dasharray="2 2"/>'),
    ult_dual_smoke: _svg40('<path d="M8 29c-2-4 1-9 5-9 1-4 6-6 10-4 4-2 9 1 9 6 2 2 1 7-3 7H8z"/><path d="M6 12h28M10 16h20" stroke-dasharray="4 2"/><path d="M14 25l12-8"/>'),
    ult_stim_pistol: _svg40('<path d="M6 18h14l2 4H10l-2 9H5l2-9"/><path d="M10 15h8v3h-8z"/><path d="M23 20h11M30 17l4 3-4 3"/><path d="M29 10v5M26.5 12.5h5"/>'),
    ult_cs_smoke: _svg40('<rect x="14" y="13" width="12" height="19" rx="2"/><path d="M17 13V9h6v4M14 19h12"/><path d="M8 18a12 12 0 0 1 4-9M32 18a12 12 0 0 0-4-9M7 25c2 4 5 6 7 7M33 25c-2 4-5 6-7 7" stroke-dasharray="2.5 2"/>'),
    custom: _svg40('<polygon points="20,6 24,15 34,16 26,23 28,33 20,28 12,33 14,23 6,16 16,15"/><circle cx="20" cy="20" r="3"/>'),
    none: _svg40('<circle cx="20" cy="20" r="12" stroke-dasharray="3 2"/><path d="M12 28L28 12"/>')
  };

  const AUG_ICON_CORE = {
    aug_none: _svg40('<path d="M12 8h5l3 4 3-4h5l3 7-3 3v14H12V18l-3-3z"/><path d="M15 21h10M15 26h10"/>'),
    aug_jetpack: _svg40('<rect x="11" y="9" width="7" height="16" rx="2"/><rect x="22" y="9" width="7" height="16" rx="2"/><path d="M18 14h4M18 20h4"/><path d="M12 28l2.5 5 2.5-5M23 28l2.5 5 2.5-5"/>'),
    aug_servo_brace: _svg40('<path d="M7 26l9-9h14"/><circle cx="16" cy="17" r="3"/><path d="M10 30l8-8h13"/><path d="M26 11v12M31 13v8"/>'),
    aug_spine_dragon: _svg40('<rect x="16" y="6" width="8" height="4" rx="1"/><rect x="15" y="12" width="10" height="4" rx="1"/><rect x="15" y="18" width="10" height="4" rx="1"/><rect x="16" y="24" width="8" height="4" rx="1"/><rect x="17" y="30" width="6" height="4" rx="1"/><path d="M11 14l4 0M25 14l4 0M11 20l4 0M25 20l4 0"/>'),
    aug_laser_trip: _svg40('<rect x="6" y="13" width="8" height="14" rx="1"/><circle cx="10" cy="17" r="1.5"/><circle cx="10" cy="23" r="1.5"/><path d="M14 17h20M14 23h20" stroke-dasharray="3 2"/><path d="M34 11v18"/>'),
    aug_thermal_cloak: _svg40('<path d="M20 7l9 6 4 19H7l4-19z"/><path d="M15 15c2 2 8 2 10 0"/><path d="M9 22h7M24 22h7M11 27h18" stroke-dasharray="3 2"/>'),
    aug_fake_beacon: _svg40('<rect x="13" y="18" width="14" height="14" rx="2"/><path d="M17 18v-5M23 18v-5"/><path d="M11 12a7 7 0 0 1 6-5M29 12a7 7 0 0 0-6-5"/><circle cx="20" cy="25" r="2.5"/>'),
    aug_hydro_legs: _svg40('<path d="M13 7v11l-3 15M27 7v11l3 15"/><rect x="11" y="14" width="4" height="9"/><rect x="25" y="14" width="4" height="9"/><path d="M13 10h14M17 25h6M20 22v6"/>'),
    aug_thermite_cut: _svg40('<path d="M7 29l12-12 4 4-12 12z"/><path d="M19 17l6-6 4 4-6 6"/><path d="M29 11l4-4M31 15h4M25 7V4M30 21l3 3"/>'),
    aug_arm_shield: _svg40('<path d="M11 8h18v15c0 6-9 10-9 10s-9-4-9-10z"/><rect x="15" y="13" width="10" height="3.5" rx=".5"/><path d="M15 21h10"/>'),
    aug_auto_tq: _svg40('<rect x="8" y="14" width="24" height="12" rx="3"/><path d="M15 14v12M25 14v12"/><path d="M20 17v6M17 20h6"/><path d="M13 9h14M20 9v5"/>'),
    aug_rescue_winch: _svg40('<circle cx="14" cy="14" r="7"/><circle cx="14" cy="14" r="2.5"/><path d="M19 19l9 9"/><path d="M28 24c4 0 5 4 2 7-2 2-5 1-5-2"/>'),
    aug_faraday_box: _svg40('<rect x="8" y="10" width="24" height="20" rx="1.5"/><path d="M14 10v20M20 10v20M26 10v20M8 17h24M8 23h24" stroke-opacity=".55"/><path d="M6 34L34 6" stroke-width="2"/>'),
    custom: _svg40('<polygon points="20,6 32,13 32,27 20,34 8,27 8,13"/><circle cx="20" cy="20" r="4"/><path d="M20 11v3M20 26v3M11 20h3M26 20h3"/>')
  };

  const SKILL_ICONS = {
    role: {
      突击: _svg40('<path d="M20 6l12 10-4 3-8-6-8 6-4-3z"/><path d="M20 16l10 8-3 3-7-5-7 5-3-3z"/><path d="M20 25v9"/>'),
      侦察: _svg40('<path d="M6 20c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S10 27 6 20z"/><circle cx="20" cy="20" r="4.5"/><path d="M20 5v4M20 31v4M5 20h4M31 20h4"/>'),
      工程: _svg40('<polygon points="20,6 31,12 31,26 20,34 9,26 9,12"/><path d="M15 24l10-10"/><path d="M16 14h4v4M24 26h-4v-4"/>'),
      支援: _svg40('<path d="M20 6l12 5v10c0 7-5 11-12 13-7-2-12-6-12-13V11z"/><path d="M20 13v12M14 19h12"/>'),
      均衡: _svg40('<polygon points="20,6 34,20 20,34 6,20"/><circle cx="20" cy="20" r="4"/><path d="M20 10v6M20 24v6M10 20h6M24 20h6"/>')
    },
    skill: Object.assign({}, SKILL_ICON_CORE, {
       
      ult_thermite: SKILL_ICON_CORE.ult_breach_thermo,
      ult_stun_chain: SKILL_ICON_CORE.ult_chain_flash,
      ult_zipline: SKILL_ICON_CORE.ult_zipline_gun,
      ult_shock_arrow: SKILL_ICON_CORE.ult_shock_bolt,
      ult_decoy_squad: SKILL_ICON_CORE.ult_sonic_decoy,
      ult_railgun: SKILL_ICON_CORE.ult_rail_rifle,
      ult_ecm_hijack: SKILL_ICON_CORE.ult_spec_hijack,
      ult_ads_turret: SKILL_ICON_CORE.ult_aps_turret,
      ult_turret: SKILL_ICON_CORE.ult_aps_turret,
      ult_loiter_drone: SKILL_ICON_CORE.ult_loiter_at,
      ult_med_pistol: SKILL_ICON_CORE.ult_stim_pistol,
      ult_tear_smoke: SKILL_ICON_CORE.ult_cs_smoke
    }),
    augment: Object.assign({}, AUG_ICON_CORE, {
      aug_arm_brace: AUG_ICON_CORE.aug_servo_brace,
      aug_spine: AUG_ICON_CORE.aug_spine_dragon,
      aug_tripwire: AUG_ICON_CORE.aug_laser_trip,
      aug_signal_lure: AUG_ICON_CORE.aug_fake_beacon,
      aug_hydraulics: AUG_ICON_CORE.aug_hydro_legs,
      aug_torch: AUG_ICON_CORE.aug_thermite_cut,
      aug_auto_tourniquet: AUG_ICON_CORE.aug_auto_tq,
      aug_winch: AUG_ICON_CORE.aug_rescue_winch
    })
  };
  NS.SKILL_ICONS = SKILL_ICONS;

  const SKILL_TIMINGS = {
     
    ult_breach_thermo: { cdSec: 30, durSec: 2 },
    ult_thermite: { cdSec: 30, durSec: 2 },
    ult_chain_flash: { cdSec: 22, durSec: 4 },
    ult_stun_chain: { cdSec: 22, durSec: 4 },
    ult_adren_pump: { cdSec: 25, durSec: 10 },
    ult_zipline_gun: { cdSec: 20, durSec: 0 },
    ult_zipline: { cdSec: 20, durSec: 0 },
    ult_shock_bolt: { cdSec: 18, durSec: 8 },
    ult_shock_arrow: { cdSec: 18, durSec: 8 },
    ult_sonic_decoy: { cdSec: 20, durSec: 12 },
    ult_decoy_squad: { cdSec: 20, durSec: 12 },
    ult_rail_rifle: { cdSec: 35, durSec: 0 },
    ult_railgun: { cdSec: 35, durSec: 0 },
    ult_spec_hijack: { cdSec: 30, durSec: 10 },
    ult_ecm_hijack: { cdSec: 30, durSec: 10 },
    ult_rc_demo: { cdSec: 30, durSec: 15 },
    ult_aps_turret: { cdSec: 28, durSec: 15 },
    ult_ads_turret: { cdSec: 28, durSec: 15 },
    ult_turret: { cdSec: 28, durSec: 15 },
    ult_foam_wall: { cdSec: 22, durSec: 0 },
    ult_loiter_at: { cdSec: 35, durSec: 12 },
    ult_loiter_drone: { cdSec: 35, durSec: 12 },
    ult_med_drone: { cdSec: 28, durSec: 12 },
    ult_dual_smoke: { cdSec: 20, durSec: 12 },
    ult_stim_pistol: { cdSec: 18, durSec: 8 },
    ult_med_pistol: { cdSec: 18, durSec: 8 },
    ult_cs_smoke: { cdSec: 22, durSec: 10 },
    ult_tear_smoke: { cdSec: 22, durSec: 10 },
     
    aug_none: { cdSec: 0, durSec: 0 },
    aug_jetpack: { cdSec: 12, durSec: 2 },
    aug_servo_brace: { cdSec: 14, durSec: 8 },
    aug_arm_brace: { cdSec: 14, durSec: 8 },
    aug_spine_dragon: { cdSec: 25, durSec: 6 },
    aug_spine: { cdSec: 25, durSec: 6 },
    aug_laser_trip: { cdSec: 18, durSec: 0 },
    aug_tripwire: { cdSec: 18, durSec: 0 },
    aug_thermal_cloak: { cdSec: 16, durSec: 10 },
    aug_fake_beacon: { cdSec: 20, durSec: 15 },
    aug_signal_lure: { cdSec: 20, durSec: 15 },
    aug_hydro_legs: { cdSec: 15, durSec: 4 },
    aug_hydraulics: { cdSec: 15, durSec: 4 },
    aug_thermite_cut: { cdSec: 15, durSec: 3 },
    aug_torch: { cdSec: 15, durSec: 3 },
    aug_arm_shield: { cdSec: 12, durSec: 8 },
    aug_auto_tq: { cdSec: 20, durSec: 6 },
    aug_auto_tourniquet: { cdSec: 20, durSec: 6 },
    aug_rescue_winch: { cdSec: 14, durSec: 6 },
    aug_winch: { cdSec: 14, durSec: 6 },
    aug_faraday_box: { cdSec: 24, durSec: 12 }
  };
  NS.SKILL_TIMINGS = SKILL_TIMINGS;

  function resolveSkillTiming(id, kind) {
    if (id && Object.prototype.hasOwnProperty.call(SKILL_TIMINGS, id)) {
      return SKILL_TIMINGS[id];
    }
    return kind === 'augmentGear' ? { cdSec: 18, durSec: 6 } : { cdSec: 24, durSec: 0 };
  }

  function ensureSkillCooldownFields(sk, kind) {
    if (!sk || typeof sk !== 'object') return sk;
    const timing = resolveSkillTiming(sk.id, kind);
    const cdSec = Number.isFinite(Number(sk.cdSec)) ? Math.max(0, Math.round(Number(sk.cdSec))) : timing.cdSec;
    const durSec = Number.isFinite(Number(sk.durSec)) ? Math.max(0, Math.round(Number(sk.durSec))) : timing.durSec;
    const state = (typeof sk.state === 'string' && sk.state.trim()) ? sk.state.trim() : '就绪';
    let cdElapsedSec = Number.isFinite(Number(sk.cdElapsedSec))
      ? Math.max(0, Math.min(cdSec, Number(sk.cdElapsedSec)))
      : (state === '就绪' ? cdSec : 0);
    let activeRemainSec = Number.isFinite(Number(sk.activeRemainSec))
      ? Math.max(0, Math.min(durSec > 0 ? durSec : Number(sk.activeRemainSec), Number(sk.activeRemainSec)))
      : (state === '生效中' ? durSec : 0);
    if (state === '就绪') {
      cdElapsedSec = cdSec;
      activeRemainSec = 0;
    }
    const iconBucket = kind === 'augmentGear' ? SKILL_ICONS.augment : SKILL_ICONS.skill;
    const iconKey = (sk.iconKey && iconBucket[sk.iconKey])
      ? sk.iconKey
      : (sk.id && iconBucket[sk.id] ? sk.id : 'custom');
    sk.iconKey = iconKey;
    sk.cdSec = cdSec;
    sk.durSec = durSec;
    sk.cdElapsedSec = cdElapsedSec;
    sk.activeRemainSec = activeRemainSec;
    sk.state = state;
    return sk;
  }

  NS.triggerBuildSkill = function triggerBuildSkill(stateOrNull, kind) {
    const useLive = !stateOrNull;
    const s = stateOrNull || NS.getState();
    const bld = s && s.Player && s.Player.角色构建;
    if (!bld) return { ok: false, msg: '未找到干员构建档案。' };
    const isAug = kind === 'augment' || kind === 'augmentGear';
    const sk = isAug ? bld.强化装具 : (bld.特殊技能 || bld.大招);
    if (!sk || !sk.name) {
      return { ok: false, msg: isAug ? '当前未装备强化装具技能。' : '当前未配置特殊技能。' };
    }
    ensureSkillCooldownFields(sk, isAug ? 'augmentGear' : 'special');
    if (sk.state === '生效中') {
      return { ok: false, msg: `${sk.name}正在生效中（剩余 ${sk.activeRemainSec} 秒）。`, skill: sk };
    }
    if (sk.state === '冷却中') {
      return { ok: false, msg: `${sk.name}冷却中（${sk.cdElapsedSec}/${sk.cdSec} 秒）。`, skill: sk };
    }
    if (sk.cdSec <= 0 && sk.durSec <= 0) {
      return { ok: true, msg: `${sk.name}为常驻被动装具，无需冷却触发。`, skill: sk, state: s };
    }
    if (sk.durSec > 0) {
      sk.state = '生效中';
      sk.activeRemainSec = sk.durSec;
      sk.cdElapsedSec = 0;
    } else {
      sk.state = '冷却中';
      sk.activeRemainSec = 0;
      sk.cdElapsedSec = 0;
    }
    const msg = sk.state === '生效中'
      ? `已启动「${sk.name}」（生效中 ${sk.activeRemainSec} 秒，结束后进入 ${sk.cdSec} 秒冷却）。`
      : `已触发「${sk.name}」（进入冷却 0/${sk.cdSec} 秒）。`;
    if (useLive) NS.saveState(s, msg);
    return { ok: true, msg, skill: sk, state: s };
  };

  NS.advanceCombatSeconds = function advanceCombatSeconds(state, elapsedSec, opts) {
    const sec = Math.max(0, Number(elapsedSec) || 0);
    if (!state || sec <= 0) return { advanced: 0, totalCombatSec: Number(state && state.FieldState && state.FieldState.战斗累计秒) || 0, changes: [] };
    state.FieldState = state.FieldState || {};
    state.FieldState.战斗累计秒 = +(Math.max(0, Number(state.FieldState.战斗累计秒) || 0) + sec).toFixed(2);
    const changes = [];
    const bld = state.Player && state.Player.角色构建;
    const skipSkills = !!(opts && opts.skipSkills);
    const stepSkill = (sk, kind) => {
      if (!sk || typeof sk !== 'object' || !sk.name) return;
      ensureSkillCooldownFields(sk, kind);
      if (sk.state === '就绪' || (sk.cdSec <= 0 && sk.durSec <= 0)) return;
      let rem = sec;
      if (sk.state === '生效中') {
        if (rem < sk.activeRemainSec) {
          sk.activeRemainSec = Math.max(0, +(sk.activeRemainSec - rem).toFixed(2));
          rem = 0;
        } else {
          rem = +(rem - sk.activeRemainSec).toFixed(2);
          sk.activeRemainSec = 0;
          if (sk.cdSec > 0) {
            sk.state = '冷却中';
            sk.cdElapsedSec = 0;
            changes.push(`${sk.name}效果结束，转入冷却`);
          } else {
            sk.state = '就绪';
            sk.cdElapsedSec = 0;
            rem = 0;
            changes.push(`${sk.name}已就绪`);
          }
        }
      }
      if (rem > 0 && sk.state === '冷却中') {
        sk.cdElapsedSec = Math.min(sk.cdSec, +(sk.cdElapsedSec + rem).toFixed(2));
        if (sk.cdElapsedSec >= sk.cdSec) {
          sk.cdElapsedSec = sk.cdSec;
          sk.activeRemainSec = 0;
          sk.state = '就绪';
          changes.push(`${sk.name}冷却完成，已就绪`);
        }
      }
    };
    if (bld && !skipSkills) {
      stepSkill(bld.特殊技能 || bld.大招, 'special');
      stepSkill(bld.强化装具, 'augmentGear');
    }
    if (state.Player && Array.isArray(state.Player.身体状况)) {
      const nowMin = Number(state.World?.绝对时间?.累计分钟);
      state.Player.身体状况.forEach(x => {
        if (x && typeof x.剩余秒 === 'number') {
          x.剩余秒 = Math.max(0, +(x.剩余秒 - sec).toFixed(2));
          if (Object.prototype.hasOwnProperty.call(x, '剩余拍')) delete x.剩余拍;
        }
      });
      state.Player.身体状况 = state.Player.身体状况.filter(x => {
        if (x && typeof x.剩余秒 === 'number' && x.剩余秒 <= 0) return false;
        if (x && x.结束方式 === '计时' && Number.isFinite(x.到期分钟) && Number.isFinite(nowMin) && nowMin >= x.到期分钟) return false;
        return true;
      });
    }
    return { advanced: sec, totalCombatSec: state.FieldState.战斗累计秒, changes };
  };

  NS.resetSkillsOutOfCombat = function resetSkillsOutOfCombat(state) {
    if (!state || !state.Player || !state.Player.角色构建) return false;
    const bld = state.Player.角色构建;
    let changed = false;
    [
      [bld.特殊技能 || bld.大招, 'special'],
      [bld.强化装具, 'augmentGear']
    ].forEach(([sk, kind]) => {
      if (!sk || typeof sk !== 'object' || !sk.name) return;
      ensureSkillCooldownFields(sk, kind);
      const cd = Number(sk.cdSec) || 0;
      if (sk.state !== '就绪' || sk.cdElapsedSec !== cd || sk.activeRemainSec !== 0) {
        sk.state = '就绪';
        sk.cdElapsedSec = cd;
        sk.activeRemainSec = 0;
        changed = true;
      }
    });
    return changed;
  };

  const OPENING_CONFIG = {
    DIFFICULTIES: {
      宽裕外派: { attrPts: 42, prepPts: 32, luck: 4, baseCash: 20000, dcShift: -1 },
      常规外勤: { attrPts: 34, prepPts: 24, luck: 3, baseCash: 12000, dcShift: 0 },
      残酷求生: { attrPts: 26, prepPts: 16, luck: 2, baseCash: 6000, dcShift: 0 },
      孤狼绝境: { attrPts: 20, prepPts: 10, luck: 1, baseCash: 2500, dcShift: 1 }
    },
    DEFAULT_DIFFICULTY: '常规外勤',
    PREP_CASH_RATE: 1000,
    ATTR_BASE: 10,
    ATTR_MIN: 8,
    ATTR_MAX: 24,
    CUSTOM_TIER_COSTS: [2, 3, 5],
    MAX_TRAITS: 3,
    MAX_NEGATIVES: 2,
    MAX_RELATIONSHIPS: 5,
    MAX_TEAMMATES: 3
  };
  NS.OPENING_CONFIG = OPENING_CONFIG;

  function openingRelationships(p) {
    const list = [], ids = new Set(), names = new Set();
    let squad = 0;
    for (const r of Array.isArray(p.relationships) ? p.relationships : []) {
      if (list.length >= OPENING_CONFIG.MAX_RELATIONSHIPS) break;
      if (!r || typeof r !== 'object') continue;
      const id = cleanOpeningText(r.id || '');
      const name = cleanOpeningText(r.name || '');
      if (!name || names.has(name) || (id && ids.has(id))) continue;
      names.add(name);
      if (id) ids.add(id);
      const captive = !r.isCustom && id.toUpperCase() === 'EX104';
      const civilian = !r.isCustom && id.toUpperCase() === 'EX12';
      const isTeammate = !!r.isTeammate && !captive && !civilian && squad < OPENING_CONFIG.MAX_TEAMMATES;
      if (isTeammate) squad++;
      list.push({ ...r, id, name, isTeammate, unavailable: captive, civilian,
        ...(civilian ? { role: '主播', weapon: '', specialty: '', faction: '灰区独立主播' } : {}) });
    }
    return list;
  }

  function normalizeDifficulty(d) {
    return Object.prototype.hasOwnProperty.call(OPENING_CONFIG.DIFFICULTIES, d) ? d : OPENING_CONFIG.DEFAULT_DIFFICULTY;
  }

  function createDefaultBuild() {
    return {
      兵种: '均衡',
      特殊技能: null,
      强化装具: null,
      特长: [],
      负面特质: [],
      开局场景备注: ''
    };
  }

  NS.createDefaultState = function createDefaultState() {
    const s = {
      World: {
        绝对时间: { 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35, 累计分钟: 149615 },
        难度: OPENING_CONFIG.DEFAULT_DIFFICULTY,
        天气: '浓雾',
        热点事件: [{ 区域: 'R4', 标题: '红锚海峡平流浓雾封港：西式进口弹与高阶医疗上浮', 倍率: 1.32, 过期累计分钟: 158255 }],
        传闻队列: [],
        搜刮衰减字典: {},
        地区搜索记忆: {},
        内网缓存: {},
        异动账本: []
      },
      FieldState: {
        所在大区: 'R3',
        所在节点: 'L26 黑铁私人军械与改枪工坊',
        秩序层级: 'Tier 2 秩序',
        行踪状态: '安全日常',
        追踪前置: { 已触犯核心或势力行动: false, 对方已获线索: [], 追踪方: [] },
        战斗信息: {},
        战斗进度: { 场次: 0, 拍: 0, 轮次: 0 },
        本回合耗时秒: 0,
        办理事项: [], 战斗累计秒: 0
      },
      Career: {
        当前态: '独身单兵',
        编内档案: { 组织ID: null, 职级: '无', 职衔: '', 周薪SDU: 0, 功绩: 0, 雇主代缴保单: false, 权限等级: 0, 公发装备ID列表: [], 上次发薪分钟: 149615 },
        退隐与托管: { 托管中公司: null, 叛逃通缉记录: [] }
      },
      Player: {
        身份: { 呼号: '', 本名: '', 性别: '男', 年龄: '', 出身: '格奥尔基老城退役技术兵', 出身类型: '独身单兵', 背景备注: '' },
        外貌与穿搭: { 面部: '', 身材: '', 上装: '', 下装: '', 鞋履: '', 饰品: '', 外貌: '', 穿搭: '', 强化外显: '' },
        角色构建: createDefaultBuild(),
        倒地裁定: null,
        六维能力: { 枪械掌控: 18, 战术机动: 17, 潜入隐蔽: 15, 工程医疗: 18, 情报交涉: 14, 抗压意志: 17 },
        气运: 3,
        生命与防护: {
          HP: { 当前: 88, 最大: 100 },
          饱食度: 100,
          口渴度: 100,
           
          头盔: { id: 'HELM_SKYLINE_P', 等级: 4, 耐久: 31, 上限: 44 },
          护甲: { id: 'ARM_AEGIS_P', 等级: 4, 耐久: 52, 上限: 72 },
          部位健康: {
            head:     { name: '头部', cur: 35, max: 35, status: '正常' },
            thorax:   { name: '胸腔', cur: 78, max: 85, status: '正常' },
            stomach:  { name: '腹部', cur: 66, max: 70, status: '正常' },
            leftArm:  { name: '左臂', cur: 26, max: 60, status: '流血' },
            rightArm: { name: '右臂', cur: 58, max: 60, status: '正常' },
            leftLeg:  { name: '左腿', cur: 42, max: 65, status: '轻伤' },
            rightLeg: { name: '右腿', cur: 65, max: 65, status: '正常' }
          }
        },
        装备: { 胸挂: 'RIG_P1', 背包: 'BAG_P2' },
        强化与负荷: { 喷气燃料: 82, 脊柱型号: '脊龙-II', 脊柱负荷: 24, 排异度: 16 },
        信息终端: { 状态: '完好', 型号: 'TERM_CORP', 入手途径: '购买或配发' },
        身体状况: [{ id: 'BLEED_leftArm', 名称: '左臂开放性出血', 性质: '减益', 结束方式: '治疗', 说明: '持续出血，每轮交锋失血 3 点' }],
        临时作战修正: [],
        近期注射记录: [],
        财务与保障: {
          个人现金SDU: 28450,
          商业信用: 24,
          街头恶名: 6,
          白十字保单: { 档位: '基础后送档', 生效中: true, 到期日: '2049-04-21' },
          安全屋: { 档位: '海鸥公寓 402 单间', 节点ID: 'L30', 位置: 'L30 海鸥公寓 402 单间', 容量布局: [[5, 6], [5, 6]], 总容量: 60, 备注: '示例安全屋', 当前在屋内: false },
          载具: { 型号: '改装防弹静音电摩', 容量布局: DEFAULT_MOTO_LAYOUT_DSL, 总容量: 16, 当前停放节点: 'L26', 人物在旁: true, 距离态: '车旁', 停放备注: '' }
        }
      },
      Inventory: {
         
        Collection: [{ id: 'VOUCHER_B', qty: 1 }],
        Weapons: [
          { wId: 'W_MAIN_1', 槽位: '主武器1', 位置: '持握', platformId: 'HK-437', name: 'HK-437 模块化突击卡宾', tier: 3, archetype: 'ar', family: 'WEST_AR', classTag: '压制', caliber: '5.56x45', ammoId: '5.56_m855a1', magCur: 27, magMax: 30, dur: 100, durMax: 100, roundsFired: 0, attachments: null, calib: { fore: 0, weight: 0, cheek: 0, gas: 0 } },
          { wId: 'W_MAIN_2', 槽位: '主武器2', 位置: '持握', platformId: 'MPX-SD', name: 'MPX-SD 微声冲锋枪', tier: 2, archetype: 'smg', family: 'INDEP', classTag: '缠斗', caliber: '9x19', ammoId: '9x19_7n31', magCur: 30, magMax: 30, dur: 100, durMax: 100, roundsFired: 0, attachments: null, calib: { fore: 0, weight: 0, cheek: 0, gas: 0 } },
          { wId: 'W_SIDE_1', 槽位: '副武器', 位置: '持握', platformId: 'FN-57 Mk5', name: 'FN-57 Mk5 陶瓷消音手枪', tier: 2, archetype: 'pistol', family: 'INDEP', classTag: '快拔', caliber: '5.7x28', ammoId: '5.7_ss190', magCur: 20, magMax: 20, dur: 100, durMax: 100, roundsFired: 0, attachments: null, calib: { fore: 0, weight: 0, cheek: 0, gas: 0 } },
          { wId: 'W_MELEE_1', 槽位: '近战', 位置: '持握', platformId: 'KNIFE-TAC', name: '战术匕首', archetype: 'melee', family: 'MELEE', classTag: '近战', caliber: '', ammoId: '', magCur: 0, magMax: 0, dur: 100, durMax: 100, roundsFired: 0, attachments: {}, calib: null },
          { wId: 'W_RACK_1', 槽位: '枪架', 位置: '载具货箱', platformId: 'QBZ-242C', name: 'QBZ-242C 有托短管卡宾', tier: 2, archetype: 'qbz', family: 'EAST_QBZ', classTag: '压制', caliber: '5.8x42', ammoId: '5.8_dbp191', magCur: 30, magMax: 30, dur: 100, durMax: 100, roundsFired: 0, attachments: null, calib: { fore: 0, weight: 0, cheek: 0, gas: 0 } },
          { wId: 'W_RACK_2', 槽位: '枪架', 位置: '载具货箱', platformId: 'AK-29M', name: 'AK-29M 黑铁重管步枪', tier: 1, archetype: 'ak', family: 'WARSAW_AK', classTag: '压制', caliber: '7.62x39', ammoId: '7.62x39_ps', magCur: 30, magMax: 30, dur: 100, durMax: 100, roundsFired: 0, attachments: null, calib: { fore: 0, weight: 0, cheek: 0, gas: 0 } }
        ],
        Items: []
      },
      Social: {
        通讯录: [
          { id: 'CH24', name: '梁峭（老黑铁）', faction: '黑铁私人改枪工坊', relation: '友善 +38', note: '格奥尔基老城黑铁工坊街区的老师傅，手艺扎实，既能车膛改枪，也能帮忙重刷战术终端。' },
          { id: 'CH23', name: '克拉拉·诺瓦克', faction: '克拉拉私人创伤诊室', relation: '熟识 +22', note: '在格奥尔基老城开了间私人外科诊室，擅长战伤清创和取弹手术，从不向白十字或官方联网报备。' },
          { id: 'CH71', name: '达里娅·索科洛娃', faction: '科尔基斯学生自卫团', relation: '中立偏友 +15', note: '科尔基斯南岸营救分队的队长，熟悉学院区和旧港周边的暗道，对平民与独行佣兵态度尚可。' },
          { id: 'CH01', name: '尹瑞雅（卡尺）', faction: '远东精密商社联合会', relation: '商务中立 +8', note: '银湾樱松馆的对外联络官，负责精密军工器件与高阶合同对接，办事只认筹码和信誉。' }
        ],
        势力声望: {},
        动态势力: {}
      },
      Squad: { 成员: [{ id: 'OP12', name: '维克托（雷管）', role: '爆破工程', status: '待命', dailyPay: 1400, loyalty: 74, hp: '100/100' }] },
      PMC: {
        已注册: false,
        托管中: false,
        名称: '未注册',
        牌照号: '',
        经营资金池SDU: 0,
        据点: [],
        活跃合同: [],
        批发订单队列: [],
        兵源池: [],
        外派队列: [],
        上次发薪分钟: 149615
      },
      BlackSite: createBlackSiteDefaults(),
      Economy: createEconomyDefaults(149615),
      RuntimeOps: {
        最近回执队列: ['区域中继握手完成，工坊局域网已接入。'],
        结算锁: null,
        数据版本: DATA_VERSION,
        交易记录: [],
        改装记录: [],
        已归档情报: [],
        已搜寻容器: {},
        搜寻记录: [],
        开局已完成: true
      }
    };

    const I = s.Inventory.Items;
     
    I.push(makeItem('MED_HP_P', '战术胸挂', 1, { dur: 255 }));
    I.push(makeItem('MED_SURG_B', '战术胸挂', 1, { dur: 3 }));
    I.push(makeItem('REP_ARM_P', '战术胸挂', 1));
    I.push(makeItem('STIM_ADREN_P', '战术胸挂', 1));
    I.push(makeItem('MED_BLEED_B1', '战术胸挂', 1, { dur: 2 }));
    I.push(makeItem('MED_PAIN_B', '战术胸挂', 1, { dur: 4 }));
    I.push(makeItem('AMMO:5.56_m855a1', '战术胸挂', 60));
    I.push(makeItem('AMMO:5.56_m995', '战术胸挂', 30));
    I.push(makeItem('AMMO:9x19_7n31', '战术胸挂', 30));
     
    I.push(makeItem('MED_BLEED_G2', '腰封腿包', 1));
    I.push(makeItem('AMMO:5.7_ss190', '腰封腿包', 40));
     
    ['M087', 'ATT_AR_LPVO', 'ATT_QBZ_SUPP', 'REP_HELM_B', 'MAT_TERM_CHIP_B', 'MAT_TERM_CABLE_G', 'MAT_TERM_CELL_G', 'ATT_AR_AFG', 'ATT_AK_MOUNT'].forEach(id => I.push(makeItem(id, '战术背包', 1)));
    I.push(makeItem('HELM_VOLKOV_B', '战术背包', 1, { dur: 51, durMax: 60 }));
     
    I.push(makeItem('ARM_ASHEN_B', '载具货箱', 1, { dur: 74 }));
    I.push(makeItem('RIG_B3', '载具货箱', 1));
    I.push(makeItem('AMMO:5.8_dbp191', '载具货箱', 60));
    I.push(makeItem('AMMO:7.62x39_ps', '载具货箱', 60));
     
    I.push(makeItem('MED_HP_B', '安全屋储物', 1));
    I.push(makeItem('MED_HP_B', '安全屋储物', 1, { dur: 140 }));
    I.push(makeItem('BAG_Y2', '安全屋储物', 1));
    autoPlaceAll(s);

    if (NS.gunsmith && NS.gunsmith.ensureBuild) s.Inventory.Weapons.forEach(w => NS.gunsmith.ensureBuild(w));
    return s;
  };

   
  NS.createCleanOpeningState = function createCleanOpeningState(opts) {
    const o = opts || {};
    const absTime = Object.assign({ 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35, 累计分钟: 149615 }, o.time || {});
    const nowMin = Number.isFinite(+absTime.累计分钟) ? +absTime.累计分钟 : 149615;
    absTime.累计分钟 = nowMin;
    const diffKey = normalizeDifficulty(o.difficulty);
    const diffCfg = OPENING_CONFIG.DIFFICULTIES[diffKey];
    const defaultRig = RIGS.RIG_B1 ? 'RIG_B1' : (RIGS.RIG_G1 ? 'RIG_G1' : Object.keys(RIGS)[0] || null);
    const defaultBag = BAGS.BAG_B1 ? 'BAG_B1' : (BAGS.BAG_G1 ? 'BAG_G1' : Object.keys(BAGS)[0] || null);
    const s = {
      World: {
        绝对时间: absTime,
        难度: diffKey,
        天气: o.weather || '微雾',
        热点事件: [],
        传闻队列: [],
        搜刮衰减字典: {},
        地区搜索记忆: {},
        内网缓存: {},
        异动账本: []
      },
      FieldState: {
        所在大区: o.region || 'R3',
        所在节点: o.node || 'L26 黑铁私人军械与改枪工坊',
        秩序层级: o.tier || 'Tier2',
        行踪状态: '安全日常',
        追踪前置: { 已触犯核心或势力行动: false, 对方已获线索: [], 追踪方: [] },
        战斗信息: {},
        战斗进度: { 场次: 0, 拍: 0, 轮次: 0 },
        本回合耗时秒: 0,
        办理事项: [], 战斗累计秒: 0
      },
      Career: {
        当前态: '独身单兵',
        编内档案: { 组织ID: null, 职级: '无', 职衔: '', 周薪SDU: 0, 功绩: 0, 雇主代缴保单: false, 权限等级: 0, 公发装备ID列表: [], 上次发薪分钟: nowMin },
        退隐与托管: { 托管中公司: null, 叛逃通缉记录: [] }
      },
      Player: {
        身份: { 呼号: '', 本名: '', 性别: '男', 年龄: '', 出身: '独立战术干员', 出身类型: '独身单兵', 背景备注: '' },
        外貌与穿搭: { 面部: '', 身材: '', 上装: '', 下装: '', 鞋履: '', 饰品: '', 外貌: '', 穿搭: '', 强化外显: '' },
        角色构建: createDefaultBuild(),
        倒地裁定: null,
        六维能力: { 枪械掌控: 15, 战术机动: 15, 潜入隐蔽: 15, 工程医疗: 15, 情报交涉: 15, 抗压意志: 15 },
        气运: diffCfg.luck,
        生命与防护: {
          HP: { 当前: 100, 最大: 100 },
          饱食度: 100,
          口渴度: 100,
          头盔: { id: null, 等级: 0, 耐久: 0, 上限: 0 },
          护甲: { id: null, 等级: 0, 耐久: 0, 上限: 0 },
          部位健康: {
            head:     { name: '头部', cur: 35, max: 35, status: '正常' },
            thorax:   { name: '胸腔', cur: 85, max: 85, status: '正常' },
            stomach:  { name: '腹部', cur: 70, max: 70, status: '正常' },
            leftArm:  { name: '左臂', cur: 60, max: 60, status: '正常' },
            rightArm: { name: '右臂', cur: 60, max: 60, status: '正常' },
            leftLeg:  { name: '左腿', cur: 65, max: 65, status: '正常' },
            rightLeg: { name: '右腿', cur: 65, max: 65, status: '正常' }
          }
        },
        装备: { 胸挂: defaultRig, 背包: defaultBag },
        强化与负荷: { 喷气燃料: 100, 脊柱型号: '无', 脊柱负荷: 0, 排异度: 0 },
        信息终端: { 状态: '完好', 型号: 'TERM_OLDTOWN', 入手途径: '开局配置' },
        身体状况: [],
        临时作战修正: [],
        近期注射记录: [],
        财务与保障: {
          个人现金SDU: 15000,
          商业信用: 15,
          街头恶名: 0,
          白十字保单: { 档位: '无', 生效中: false, 到期日: '' },
          安全屋: o.safehouse && typeof o.safehouse === 'object'
            ? Object.assign({ 档位: '无', 节点ID: '', 位置: '', 容量布局: null, 总容量: 0, 备注: '', 当前在屋内: false }, o.safehouse)
            : { 档位: '无', 节点ID: '', 位置: '', 容量布局: null, 总容量: 0, 备注: '', 当前在屋内: false },
          载具: { 型号: '改装防弹静音电摩', 容量布局: DEFAULT_MOTO_LAYOUT_DSL, 总容量: 16, 当前停放节点: 'L26', 人物在旁: true, 距离态: '车旁', 停放备注: '' }
        }
      },
      Inventory: {
        Collection: [],
        Weapons: [
          { wId: 'W_MELEE_1', 槽位: '近战', 位置: '持握', platformId: 'KNIFE-TAC', name: '战术匕首', archetype: 'melee', family: 'MELEE', classTag: '近战', caliber: '', ammoId: '', magCur: 0, magMax: 0, dur: 100, durMax: 100, roundsFired: 0, attachments: {}, calib: null }
        ],
        Items: []
      },
      Social: {
        通讯录: [],
        势力声望: {},
        动态势力: {}
      },
      Squad: { 成员: [] },
      PMC: {
        已注册: false,
        托管中: false,
        名称: '未注册',
        牌照号: '',
        经营资金池SDU: 0,
        据点: [],
        活跃合同: [],
        批发订单队列: [],
        兵源池: [],
        外派队列: [],
        上次发薪分钟: nowMin
      },
      BlackSite: createBlackSiteDefaults(),
      Economy: createEconomyDefaults(nowMin),
      RuntimeOps: {
        最近回执队列: [],
        结算锁: null,
        数据版本: DATA_VERSION,
        交易记录: [],
        改装记录: [],
        已归档情报: [],
        已搜寻容器: {},
        搜寻记录: [],
        开局已完成: false
      }
    };
    return s;
  };

  function cleanOpeningText(str) {
    return String(str == null ? '' : str)
      .replace(/——+/g, '，')
      .replace(/\u624b\u6413/g, '自制')
      .trim();
  }

  function normalizeBuildItem(raw, kind) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '').trim();
    const name = cleanOpeningText(raw.name || raw.名称 || '');
    if (!name || id === 'none' || id === 'aug_none' || id === 'ult_none') return null;
    if (kind === 'special' || kind === 'ultimate') {
      const item = {
        id: id || ('ult_custom_' + name),
        name,
        role: cleanOpeningText(raw.role || raw.兵种 || '通用'),
        iconKey: String(raw.iconKey || '').trim(),
        cost: Number.isFinite(Number(raw.cost)) ? Math.max(0, Math.floor(Number(raw.cost))) : 0,
        desc: cleanOpeningText(raw.desc || raw.说明 || ''),
        cdSec: raw.cdSec,
        durSec: raw.durSec,
        cdElapsedSec: raw.cdElapsedSec,
        activeRemainSec: raw.activeRemainSec,
        state: raw.state,
        custom: !!raw.custom,
        aiPending: !!raw.aiPending
      };
      return ensureSkillCooldownFields(item, 'special');
    }
    if (kind === 'augmentGear') {
      const item = {
        id: id || ('aug_custom_' + name),
        name,
        role: cleanOpeningText(raw.role || raw.兵种 || '通用'),
        iconKey: String(raw.iconKey || '').trim(),
        miniSkill: cleanOpeningText(raw.miniSkill || raw.skillName || raw.小技能 || ''),
        cost: Number.isFinite(Number(raw.cost)) ? Math.max(0, Math.floor(Number(raw.cost))) : 0,
        desc: cleanOpeningText(raw.desc || raw.skillDesc || raw.说明 || ''),
        cdSec: raw.cdSec,
        durSec: raw.durSec,
        cdElapsedSec: raw.cdElapsedSec,
        activeRemainSec: raw.activeRemainSec,
        state: raw.state,
        custom: !!raw.custom,
        aiPending: !!raw.aiPending
      };
      return ensureSkillCooldownFields(item, 'augmentGear');
    }
    if (kind === 'trait') {
      const sb = raw.statBonus && typeof raw.statBonus === 'object' ? Object.assign({}, raw.statBonus) : null;
      return {
        id: id || ('tr_custom_' + name),
        name,
        cost: Number.isFinite(Number(raw.cost)) ? Math.max(0, Math.floor(Number(raw.cost))) : 0,
        statBonus: sb,
        checkBonus: cleanOpeningText(raw.checkBonus || ''),
        desc: cleanOpeningText(raw.desc || raw.说明 || ''),
        custom: !!raw.custom,
        aiPending: !!raw.aiPending
      };
    }
    if (kind === 'negative') {
      return {
        id: id || ('neg_custom_' + name),
        name,
        refund: Number.isFinite(Number(raw.refund)) ? Math.max(0, Math.floor(Number(raw.refund))) : 0,
        desc: cleanOpeningText(raw.desc || raw.说明 || '')
      };
    }
    return null;
  }

  

  NS.applyOpeningProfile = function applyOpeningProfile(payload, { persist = true } = {}) {
    const p = payload && typeof payload === 'object' ? payload : {};
    const clampNum = (v, lo, hi, fallback) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(lo, Math.min(hi, Math.round(n))) : fallback;
    };
    const diffKey = normalizeDifficulty(p.difficulty);
    const diffCfg = OPENING_CONFIG.DIFFICULTIES[diffKey];
    const s = NS.createCleanOpeningState({ difficulty: diffKey });

     
    const sn = p.startNode || {};
    if (sn.region) s.FieldState.所在大区 = cleanOpeningText(sn.region);
    if (sn.node) s.FieldState.所在节点 = cleanOpeningText(sn.node);
    const openingMeta = NS.resolveNodeMeta(s.FieldState.所在节点);
    const openingTier = cleanOpeningText(sn.tier || '');
    s.FieldState.秩序层级 = (!openingTier || /^Tier\s*2$/i.test(openingTier)) && openingMeta?.tier
      ? openingMeta.tier : openingTier || s.FieldState.秩序层级;
    if (sn.weather) s.World.天气 = cleanOpeningText(sn.weather);
    const calcAbsMin = t => Math.max(0, Math.floor((Date.UTC(t.年, t.月 - 1, t.日, t.时, t.分) - Date.UTC(2049, 0, 1, 0, 0)) / 60000));
    const parseDateTimeStr = raw => {
      const str = String(raw || '').trim();
      if (!str) return null;
      const full = str.match(/(\d{4})[-/年.](\d{1,2})[-/月.](\d{1,2})[日\sT]+(\d{1,2}):(\d{2})/);
      if (full) {
        return {
          年: Math.max(2000, Math.min(2199, Number(full[1]))),
          月: Math.max(1, Math.min(12, Number(full[2]))),
          日: Math.max(1, Math.min(31, Number(full[3]))),
          时: Math.max(0, Math.min(23, Number(full[4]))),
          分: Math.max(0, Math.min(59, Number(full[5])))
        };
      }
      const hm = str.match(/^(\d{1,2}):(\d{2})$/);
      if (hm) {
        return {
          时: Math.max(0, Math.min(23, Number(hm[1]))),
          分: Math.max(0, Math.min(59, Number(hm[2])))
        };
      }
      return null;
    };
    const rawTime = (sn.time !== undefined && sn.time !== null && sn.time !== '') ? sn.time : sn.timeText;
    if (rawTime) {
      const cur = s.World.绝对时间;
      if (typeof rawTime === 'object') {
        ['年', '月', '日', '时', '分'].forEach(k => {
          if (rawTime[k] !== undefined && Number.isFinite(Number(rawTime[k]))) cur[k] = Math.floor(Number(rawTime[k]));
        });
        if (rawTime.累计分钟 !== undefined && Number.isFinite(Number(rawTime.累计分钟))) {
          cur.累计分钟 = Math.max(0, Math.floor(Number(rawTime.累计分钟)));
        } else {
          cur.累计分钟 = calcAbsMin(cur);
        }
      } else if (typeof rawTime === 'string') {
        let parsed = parseDateTimeStr(rawTime);
        if (parsed && parsed.年 === undefined && sn.timeText) {
          const fromText = parseDateTimeStr(sn.timeText);
          if (fromText && fromText.年 !== undefined) {
            parsed = Object.assign({}, fromText, parsed);
          }
        }
        if (parsed) {
          ['年', '月', '日', '时', '分'].forEach(k => {
            if (parsed[k] !== undefined) cur[k] = parsed[k];
          });
          cur.累计分钟 = calcAbsMin(cur);
        }
      }
    }
    const nowMin = s.World.绝对时间.累计分钟;
    s.Career.编内档案.上次发薪分钟 = nowMin;
    s.PMC.上次发薪分钟 = nowMin;
    s.World.难度 = diffKey;

     
    const id = p.identity || {};
    const career = p.career || {};
    const rawCarrier = career.mode === '自定义' ? (career.carrierMode || '独身单兵') : career.mode;
    const mode = (rawCarrier === '编内干员' || rawCarrier === '自建PMC') ? rawCarrier : '独身单兵';
    const realName = cleanOpeningText(id.本名 || '');
    const rawCallsign = cleanOpeningText(id.呼号 || '');
    const callsign = (rawCallsign && rawCallsign !== realName) ? rawCallsign : '';
    const opDisplayName = callsign || realName || '无名氏';
    s.Player.身份 = {
      呼号: callsign,
      本名: realName,
      性别: cleanOpeningText(id.性别 || '男') || '男',
      年龄: id.年龄 !== undefined && id.年龄 !== null && String(id.年龄).trim() !== '' ? cleanOpeningText(id.年龄) : '',
      出身: cleanOpeningText(id.出身 || (mode === '编内干员' ? '组织编内签约干员' : mode === '自建PMC' ? '独立武装承包商创始人' : '自由独狼干员')),
      出身类型: cleanOpeningText(id.出身类型 || (career.mode === '自定义' ? '自定义' : mode)) || mode,
      背景备注: cleanOpeningText(id.背景备注 || '')
    };

     
    const app = p.appearance || {};
    const face = cleanOpeningText(app.面部 || app.face || '');
    const physique = cleanOpeningText(app.身材 || app.physique || '');
    const top = cleanOpeningText(app.上装 || app.top || '');
    const bottom = cleanOpeningText(app.下装 || app.bottom || '');
    const footwear = cleanOpeningText(app.鞋履 || app.footwear || '');
    const accessories = cleanOpeningText(app.饰品 || app.accessories || '');
    const synthApp = [face ? `面部：${face}` : '', physique ? `身材：${physique}` : ''].filter(Boolean).join('；');
    const synthOutfit = [top ? `上装：${top}` : '', bottom ? `下装：${bottom}` : '', footwear ? `鞋履：${footwear}` : '', accessories ? `饰品：${accessories}` : ''].filter(Boolean).join('；');
    s.Player.外貌与穿搭 = {
      面部: face,
      身材: physique,
      上装: top,
      下装: bottom,
      鞋履: footwear,
      饰品: accessories,
      外貌: cleanOpeningText(app.外貌 || synthApp || ''),
      穿搭: cleanOpeningText(app.穿搭 || synthOutfit || ''),
      强化外显: cleanOpeningText(app.强化外显 || '')
    };

     
    const bRaw = p.build && typeof p.build === 'object' ? p.build : null;
    const build = createDefaultBuild();
    if (bRaw) {
      build.兵种 = cleanOpeningText(bRaw.兵种 || bRaw.role || '均衡') || '均衡';
      const rawSpecial = bRaw.特殊技能 !== undefined
        ? bRaw.特殊技能
        : (bRaw.specialSkill !== undefined ? bRaw.specialSkill : (bRaw.大招 !== undefined ? bRaw.大招 : bRaw.ultimate));
      build.特殊技能 = normalizeBuildItem(rawSpecial, 'special');
      build.强化装具 = normalizeBuildItem(bRaw.强化装具 !== undefined ? bRaw.强化装具 : bRaw.augmentGear, 'augmentGear');
      const rawTraits = Array.isArray(bRaw.特长) ? bRaw.特长 : (Array.isArray(bRaw.traits) ? bRaw.traits : []);
      build.特长 = rawTraits.map(t => normalizeBuildItem(t, 'trait')).filter(Boolean);
      const rawNegs = Array.isArray(bRaw.负面特质) ? bRaw.负面特质 : (Array.isArray(bRaw.negatives) ? bRaw.negatives : []);
      build.负面特质 = rawNegs.map(n => normalizeBuildItem(n, 'negative')).filter(Boolean);
      build.开局场景备注 = cleanOpeningText(bRaw.开局场景备注 !== undefined ? bRaw.开局场景备注 : (bRaw.sceneNote || ''));
    }
    s.Player.角色构建 = build;

     
    const st = p.stats || {};
    const STAT_KEYS = ['枪械掌控', '战术机动', '潜入隐蔽', '工程医疗', '情报交涉', '抗压意志'];
    STAT_KEYS.forEach(k => {
      if (st[k] !== undefined) s.Player.六维能力[k] = clampNum(st[k], 5, 30, 15);
    });
    if (!p.statsIncludeTraits && build.特长.length) {
      build.特长.forEach(tr => {
        if (!tr || !tr.statBonus || typeof tr.statBonus !== 'object') return;
        STAT_KEYS.forEach(k => {
          const delta = Number(tr.statBonus[k]);
          if (Number.isFinite(delta) && delta !== 0) {
            s.Player.六维能力[k] = clampNum((s.Player.六维能力[k] || 10) + delta, 5, 30, 15);
          }
        });
      });
    }
    if (st.气运 !== undefined && st.气运 !== null) {
      s.Player.气运 = clampNum(st.气运, 0, 10, diffCfg.luck);
    } else {
      s.Player.气运 = diffCfg.luck;
    }

     
    const augGear = build.强化装具;
    if (augGear) {
      if (augGear.id === 'aug_spine' || augGear.id === 'aug_spine_dragon' || /脊龙/.test(augGear.name)) {
        s.Player.强化与负荷.脊柱型号 = '脊龙-I 反射脊柱';
      }
      if (augGear.id === 'aug_jetpack' || /喷气包/.test(augGear.name)) {
        s.Player.强化与负荷.喷气燃料 = 100;
      } else {
        s.Player.强化与负荷.喷气燃料 = 0;
      }
    } else if (bRaw && !p.augment) {
      s.Player.强化与负荷.喷气燃料 = 0;
    }
    const aug = p.augment || {};
    if (aug.脊柱型号 !== undefined) s.Player.强化与负荷.脊柱型号 = cleanOpeningText(aug.脊柱型号 || '无') || '无';
    if (aug.喷气燃料 !== undefined) s.Player.强化与负荷.喷气燃料 = clampNum(aug.喷气燃料, 0, 100, 100);
    s.Player.强化与负荷.脊柱负荷 = 0;
    s.Player.强化与负荷.排异度 = 0;

     
    if (build.特长.some(t => t && (t.id === 'tr_oldtown' || /老城门路|老城通/.test(t.name)))) {
      s.Player.财务与保障.商业信用 += 10;
    }
    if (build.负面特质.some(n => n && (n.id === 'neg_injury' || /旧伤未愈/.test(n.name)))) {
      s.Player.身体状况.push({
        id: 'OLD_INJURY',
        名称: '陈旧软组织劳损',
        性质: '减益',
        结束方式: '休养',
        说明: '开局自带旧伤，剧烈机动后易隐痛，需医疗调理'
      });
    }
    if (build.负面特质.some(n => n && (n.id === 'neg_debt' || /到期欠账/.test(n.name)))) {
      s.Player.身体状况.push({
        id: 'OPENING_DEBT',
        名称: '到期债务 18,000 SDU',
        性质: '减益',
        结束方式: '偿还',
        说明: '开局背负到期欠账 18,000 SDU，逾期将引发催债与信用下滑'
      });
      if (!/欠账|债务/.test(s.Player.身份.背景备注)) {
        s.Player.身份.背景备注 = s.Player.身份.背景备注
          ? `${s.Player.身份.背景备注}；开局背负到期债务 18,000 SDU`
          : '开局背负到期债务 18,000 SDU';
      }
    }

     
    const lo = p.loadout || {};
    const sfOpt = (lo.safehouse && typeof lo.safehouse === 'object') ? lo.safehouse : ((p.safehouse && typeof p.safehouse === 'object') ? p.safehouse : null);
    if (sfOpt) {
      s.Player.财务与保障.安全屋 = Object.assign({ 档位: '无', 节点ID: '', 位置: '', 容量布局: null, 总容量: 0, 备注: '', 当前在屋内: false }, sfOpt);
    }
    const startNodeCode = String(s.FieldState.所在节点 || '').split(' ')[0];
    if (Object.prototype.hasOwnProperty.call(lo, 'vehicleModel')) {
      const vmStr = lo.vehicleModel == null ? '' : cleanOpeningText(lo.vehicleModel);
      if (!vmStr || vmStr === '无') {
        s.Player.财务与保障.载具 = { 型号: '无', 容量布局: '', 总容量: 0, 当前停放节点: '', 人物在旁: false, 距离态: '无载具', 停放备注: '' };
      } else {
        const vs = resolveVehicleSpec(vmStr, lo.vehicleLayout, lo.vehicleCapacity);
        s.Player.财务与保障.载具 = { 型号: vmStr, 容量布局: vs.dsl, 总容量: vs.total, 当前停放节点: startNodeCode || 'L26', 人物在旁: true, 距离态: '车旁', 停放备注: '' };
      }
    } else if (startNodeCode && s.Player.财务与保障.载具) {
      const vs = resolveVehicleSpec(s.Player.财务与保障.载具.型号, s.Player.财务与保障.载具.容量布局, s.Player.财务与保障.载具.总容量);
      s.Player.财务与保障.载具.容量布局 = vs.dsl;
      s.Player.财务与保障.载具.总容量 = vs.total;
      s.Player.财务与保障.载具.当前停放节点 = startNodeCode;
      s.Player.财务与保障.载具.人物在旁 = true;
      s.Player.财务与保障.载具.距离态 = '车旁';
      s.Player.财务与保障.载具.停放备注 = '';
    }

    if (lo.startingCash !== undefined && lo.startingCash !== null && Number.isFinite(Number(lo.startingCash))) {
      s.Player.财务与保障.个人现金SDU = Math.max(0, Math.floor(Number(lo.startingCash)));
    } else {
      const unspent = Math.max(0, Math.floor(Number(lo.unspentPrepPts) || 0));
      s.Player.财务与保障.个人现金SDU = diffCfg.baseCash + unspent * OPENING_CONFIG.PREP_CASH_RATE;
    }

     
    const explicitTermState = ['完好', '损坏', '无'].includes(lo.terminalState) ? lo.terminalState : null;
    const explicitTermModel = (lo.terminalModel && TERMINAL_MODELS[lo.terminalModel]) ? lo.terminalModel : null;
    const snCfg = (p.startNode && typeof p.startNode === 'object') ? p.startNode : {};
    const isCustomOrigin = career.originId === 'custom' || career.mode === '自定义';
    const isCustomScenario = snCfg.isCustom === true || snCfg.scenarioId === 'sc_custom';
    const hasOpeningSquad = (Array.isArray(p.squad) && p.squad.length > 0) ||
      openingRelationships(p).some(r => r && (r.isTeammate || r.kind === 'squad'));
    const isPureSoloPreset = mode === '独身单兵' && !isCustomOrigin && !isCustomScenario && !hasOpeningSquad;
    if (explicitTermState) {
      s.Player.信息终端 = {
        状态: explicitTermState,
        型号: explicitTermState === '无' ? '' : (explicitTermModel || (mode === '编内干员' ? 'TERM_CORP' : 'TERM_OLDTOWN')),
        入手途径: explicitTermState === '无' ? '无' : (mode === '编内干员' ? '组织配发' : mode === '自建PMC' ? '公司配备' : explicitTermState === '损坏' ? '待修旧机' : '开局配置')
      };
    } else if (mode === '编内干员') {
      s.Player.信息终端 = { 状态: '完好', 型号: explicitTermModel || 'TERM_CORP', 入手途径: '组织配发' };
    } else if (mode === '自建PMC') {
      s.Player.信息终端 = { 状态: '完好', 型号: explicitTermModel || 'TERM_OLDTOWN', 入手途径: '公司配备' };
    } else if (isPureSoloPreset) {
      s.Player.信息终端 = { 状态: '损坏', 型号: explicitTermModel || 'TERM_OLDTOWN', 入手途径: '待修旧机' };
    } else {
      s.Player.信息终端 = { 状态: '完好', 型号: explicitTermModel || 'TERM_OLDTOWN', 入手途径: '开局配置' };
    }

    if (lo.rigId === null) s.Player.装备.胸挂 = null;
    else if (lo.rigId && RIGS[lo.rigId]) s.Player.装备.胸挂 = lo.rigId;

    if (lo.bagId === null) s.Player.装备.背包 = null;
    else if (lo.bagId && BAGS[lo.bagId]) s.Player.装备.背包 = lo.bagId;

    if (lo.armorId && ARMORS[lo.armorId]) {
      const ad = ARMORS[lo.armorId];
      s.Player.生命与防护.护甲 = { id: lo.armorId, 等级: ad.av, 耐久: ad.durability, 上限: ad.durability };
    }
    if (lo.helmetId && HELMETS[lo.helmetId]) {
      const hd = HELMETS[lo.helmetId];
      s.Player.生命与防护.头盔 = { id: lo.helmetId, 等级: hd.av, 耐久: hd.durability, 上限: hd.durability };
    }

     
    if (mode === '编内干员' && career.orgId) {
      let joined = false;
      if (NS.economy && typeof NS.economy.joinOrg === 'function') {
        const jr = NS.economy.joinOrg(s, career.orgId, { actionId: `opening_join_${career.orgId}_${nowMin}` });
        joined = !!(jr && jr.ok);
      }
      if (!joined) {
        const orgs = (NS.CATALOG.META && NS.CATALOG.META.organizations) || [];
        const org = orgs.find(x => x && x.id === career.orgId);
        if (org && Array.isArray(org.ranks) && org.ranks[0]) {
          const r1 = org.ranks[0];
          s.Career.当前态 = '编内干员';
          s.Career.编内档案 = {
            组织ID: org.id,
            职级: r1.code,
            职衔: r1.title,
            周薪SDU: r1.weeklySalary,
            功绩: 0,
            雇主代缴保单: r1.insuranceTier !== 'none',
            权限等级: r1.rank,
            公发装备ID列表: r1.voucherGrant ? [r1.voucherGrant] : [],
            上次发薪分钟: nowMin
          };
          if (r1.voucherGrant && ITEM_DB[r1.voucherGrant]) collectAdd(s, r1.voucherGrant, 1);
        }
      }
    } else if (mode === '自建PMC') {
      const pmcName = cleanOpeningText(career.pmcName || `${opDisplayName}防务`) || `${opDisplayName}防务`;
      const pmcCap = Math.max(0, Math.floor(Number(career.pmcCapital != null ? career.pmcCapital : 15000)));
      let regOk = false;
      if (NS.economy && typeof NS.economy.registerPmc === 'function') {
        const rr = NS.economy.registerPmc(s, pmcName, 0, { licenseFee: 0, actionId: `opening_pmc_${nowMin}` });
        if (rr && rr.ok) {
          s.PMC.经营资金池SDU = pmcCap;
          regOk = true;
        }
      }
      if (!regOk) {
        s.Career.当前态 = '自建PMC';
        s.PMC.已注册 = true;
        s.PMC.托管中 = false;
        s.PMC.名称 = pmcName;
        s.PMC.牌照号 = `ASPARA-PMC-${String(100000 + (nowMin % 899999))}`;
        s.PMC.经营资金池SDU = pmcCap;
        s.PMC.上次发薪分钟 = nowMin;
      }
      if (career.pmcVeteran) {
        const vet = typeof career.pmcVeteran === 'object' ? career.pmcVeteran : {};
        const vetId = cleanOpeningText(vet.id || 'PMC_VET_01') || 'PMC_VET_01';
        const vetName = cleanOpeningText(vet.name || '老柯（留守老兵）') || '老柯（留守老兵）';
        const vetRole = cleanOpeningText(vet.role || '突击') || '突击';
        const vetPay = Number.isFinite(Number(vet.dailyPay)) ? Math.max(0, Math.floor(Number(vet.dailyPay))) : 600;
        const vetLoyalty = Number.isFinite(Number(vet.loyalty)) ? clampNum(vet.loyalty, 0, 100, 80) : 80;
        const vetWeapon = cleanOpeningText(vet.weapon || 'AK-29M');
        s.Squad.成员.push({
          id: vetId,
          name: vetName,
          role: vetRole,
          status: cleanOpeningText(vet.status || '待命') || '待命',
          dailyPay: vetPay,
          loyalty: vetLoyalty,
          hp: '100/100',
          relation: cleanOpeningText(vet.relation || '留守老兵'),
          weapon: vetWeapon
        });
        s.Social.通讯录.push({
          id: vetId,
          name: vetName,
          faction: pmcName,
          relation: cleanOpeningText(vet.relation || '留守老兵'),
          note: cleanOpeningText(vet.note || `公司重组前一直留在据点看守军械库的老队员，担任${vetRole}，惯用${vetWeapon || '步枪'}。`)
        });
      }
    } else {
      s.Career.当前态 = '独身单兵';
    }

     
    const employerInsured = !!(s.Career.编内档案 && s.Career.编内档案.雇主代缴保单);
    if (employerInsured) {
      s.Player.财务与保障.白十字保单 = { 档位: '雇主代缴基础后送档', 生效中: true, 到期日: '2049-04-21' };
    } else if (lo.buyInsurance) {
      if (lo.insurancePaidByPrep) {
        s.Player.财务与保障.白十字保单 = { 档位: '基础后送档', 生效中: true, 到期日: '2049-04-21' };
      } else if (s.Player.财务与保障.个人现金SDU >= 2400) {
        s.Player.财务与保障.个人现金SDU -= 2400;
        s.Player.财务与保障.白十字保单 = { 档位: '基础后送档', 生效中: true, 到期日: '2049-04-21' };
      }
    }

     
    const relList = openingRelationships(p);
    relList.forEach((r, idx) => {
      if (!r || typeof r !== 'object') return;
      const rName = cleanOpeningText(r.name || '');
      if (!rName) return;
      const rId = cleanOpeningText(r.id || (r.isCustom ? `CUSTOM_REL_${idx + 1}` : `REL_${idx + 1}`));
      const rRelation = cleanOpeningText(r.relation || '熟识') || '熟识';
      const rFaction = cleanOpeningText(r.faction || (r.isTeammate ? '随行小队' : '阿斯帕拉'));
      const rOrigin = cleanOpeningText(r.origin || '');
      const rRole = cleanOpeningText(r.role || '');
      const rSpec = Array.isArray(r.specialty) ? r.specialty.map(cleanOpeningText).filter(Boolean).join('、') : cleanOpeningText(r.specialty || '');
      const rPers = cleanOpeningText(r.personality || '');
      const rWeapon = cleanOpeningText(r.weapon || '');
      const noteParts = [];
      if (r.unavailable) noteParts.push('失联，暂时无法联系。');
      if (r.civilian) noteParts.push('非战斗人员，仅为私人联系人。');
      if (rOrigin) noteParts.push(rOrigin);
      if (rRole && !r.civilian) noteParts.push(`擅长${rRole}${rSpec ? `（${rSpec}）` : ''}`);
      else if (rSpec) noteParts.push(`专长${rSpec}`);
      if (rPers) noteParts.push(`性格${rPers}`);
      if (rWeapon) noteParts.push(`惯用${rWeapon}`);
      const noteRaw = noteParts.join('，').replace(/([。！？])，/g, '$1');
      const note = noteRaw ? (/[。！？]$/.test(noteRaw) ? noteRaw : `${noteRaw}。`) : `${rRelation}，目前在阿斯帕拉活动。`;

      if (!s.Social.通讯录.some(x => x && (x.id === rId || x.name === rName))) {
        s.Social.通讯录.push({
          id: rId,
          name: rName,
          faction: rFaction,
          relation: rRelation,
          note
        });
      }
      if (r.isTeammate) {
        if (!s.Squad.成员.some(x => x && (x.id === rId || x.name === rName))) {
          s.Squad.成员.push({
            id: rId,
            name: rName,
            role: rRole || '突击',
            status: '同行',
            dailyPay: Number.isFinite(Number(r.dailyPay)) ? Math.max(0, Math.floor(Number(r.dailyPay))) : 0,
            loyalty: Number.isFinite(Number(r.loyalty)) ? clampNum(r.loyalty, 0, 100, 75) : 75,
            hp: '100/100',
            relation: rRelation,
            weapon: rWeapon
          });
        }
      }
    });

     
    if (lo.meleeName) {
      const mName = cleanOpeningText(lo.meleeName);
      const meleeW = s.Inventory.Weapons.find(w => w && w.wId === 'W_MELEE_1');
      if (meleeW && mName) meleeW.name = mName;
    }
    const addAmmoForWeapon = (w, preferContainer) => {
      if (!w || !w.ammoId || !ITEM_DB['AMMO:' + w.ammoId]) return;
      const rounds = Math.max(30, Math.min(60, (w.magMax || 30) * 2));
      NS.addItem(s, 'AMMO:' + w.ammoId, rounds, preferContainer || '战术胸挂', { allowStash: true });
    };
    if (lo.primaryWeapon) {
      const w1 = NS.addWeapon(s, lo.primaryWeapon, '主武器1');
      if (w1) addAmmoForWeapon(w1, '战术胸挂');
    }
    if (lo.secondaryWeapon) {
      const w2 = NS.addWeapon(s, lo.secondaryWeapon);
      if (w2) addAmmoForWeapon(w2, '战术胸挂');
    }
    if (!lo.skipStarterMeds) {
      ['MED_HP_B', 'MED_BLEED_G2', 'MED_PAIN_G'].forEach(mid => {
        if (ITEM_DB[mid]) NS.addItem(s, mid, 1, '战术胸挂', { allowStash: true });
      });
    }
    if (Array.isArray(lo.extraItems)) {
      lo.extraItems.forEach(entry => {
        if (!entry) return;
        const itemId = typeof entry === 'string' ? entry : entry.id;
        const qty = typeof entry === 'object' && entry.qty != null ? entry.qty : 1;
        const prefer = (typeof entry === 'object' && entry.container) || '战术背包';
        if (itemId && ITEM_DB[itemId]) NS.addItem(s, itemId, qty, prefer, { allowStash: true });
      });
    }

     
    s.Economy.lastProcessedAt = s.World.绝对时间.累计分钟;
    s.RuntimeOps.开局已完成 = true;
    autoPlaceAll(s);
    if (NS.gunsmith && NS.gunsmith.ensureBuild) s.Inventory.Weapons.forEach(w => NS.gunsmith.ensureBuild(w));
    const summary = `开局建档完成：${opDisplayName}（${s.World.难度}，${s.Career.当前态}）落地 ${formatRegionLabel(s.FieldState.所在大区)}·${formatNodeLabel(s.FieldState.所在节点)}，现金 ${s.Player.财务与保障.个人现金SDU} SDU。`;
    if (persist) NS.saveState(s, summary);
    return { ok: true, state: s, summary };
  };

   
  const YAML_KEYWORDS = /^(true|false|yes|no|on|off|null|~|\.inf|-\.inf|\.nan)$/i;
  const YAML_NUM = /^[-+]?(0x[0-9a-fA-F]+|0o[0-7]+|[0-9]+(\.[0-9]+)?([eE][-+]?[0-9]+)?)$/;
  function yamlScalar(val) {
    if (val === null || val === undefined) return 'null';
    if (typeof val === 'boolean') return val ? 'true' : 'false';
    if (typeof val === 'number') return Number.isFinite(val) ? String(val) : 'null';
    const str = cleanOpeningText(val).replace(/\r\n?/g, '\n');
    if (str === '') return '""';
    const needsQuote =
      /^\s|\s$/.test(str) ||
      /[\n\t:#\[\]{}&*!|>'"%@`,?\\]/.test(str) ||
      /^[-?]/.test(str) ||
      YAML_KEYWORDS.test(str) ||
      YAML_NUM.test(str);
    return needsQuote ? JSON.stringify(str) : str;
  }

  function serializeYaml(node, indent) {
    const pad = ' '.repeat(indent || 0);
    if (node === null || node === undefined || typeof node !== 'object') {
      return pad + yamlScalar(node);
    }
    if (Array.isArray(node)) {
      if (!node.length) return pad + '[]';
      const lines = [];
      node.forEach(item => {
        if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
          const keys = Object.keys(item);
          if (!keys.length) {
            lines.push(`${pad}- {}`);
            return;
          }
          keys.forEach((k, idx) => {
            const v = item[k];
            const prefix = idx === 0 ? `${pad}- ` : `${pad}  `;
            if (v !== null && typeof v === 'object') {
              if ((Array.isArray(v) && !v.length) || (!Array.isArray(v) && !Object.keys(v).length)) {
                lines.push(`${prefix}${k}: ${Array.isArray(v) ? '[]' : '{}'}`);
              } else {
                lines.push(`${prefix}${k}:`);
                lines.push(serializeYaml(v, (indent || 0) + 4));
              }
            } else {
              lines.push(`${prefix}${k}: ${yamlScalar(v)}`);
            }
          });
        } else if (Array.isArray(item)) {
          if (!item.length) {
            lines.push(`${pad}- []`);
          } else {
            lines.push(`${pad}-`);
            lines.push(serializeYaml(item, (indent || 0) + 2));
          }
        } else {
          lines.push(`${pad}- ${yamlScalar(item)}`);
        }
      });
      return lines.join('\n');
    }
    const keys = Object.keys(node);
    if (!keys.length) return pad + '{}';
    const lines = [];
    keys.forEach(k => {
      const v = node[k];
      if (v !== null && typeof v === 'object') {
        if ((Array.isArray(v) && !v.length) || (!Array.isArray(v) && !Object.keys(v).length)) {
          lines.push(`${pad}${k}: ${Array.isArray(v) ? '[]' : '{}'}`);
        } else {
          lines.push(`${pad}${k}:`);
          lines.push(serializeYaml(v, (indent || 0) + 2));
        }
      } else {
        lines.push(`${pad}${k}: ${yamlScalar(v)}`);
      }
    });
    return lines.join('\n');
  }

  NS.buildOpeningWorldbookYaml = function buildOpeningWorldbookYaml(payload, stateOpt) {
    const p = payload && typeof payload === 'object' ? payload : {};
    const s = stateOpt || NS.getState();
    const P = (s && s.Player) || {};
    const id = P.身份 || {};
    const app = P.外貌与穿搭 || {};
    const attr = P.六维能力 || {};
    const bld = P.角色构建 || createDefaultBuild();
    const fin = P.财务与保障 || {};
    const L = P.生命与防护 || {};
    const F = (s && s.FieldState) || {};
    const W = (s && s.World) || {};
    const T = W.绝对时间 || { 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35 };
    const pad2 = n => String(n == null ? 0 : n).padStart(2, '0');
    const diffKey = normalizeDifficulty(W.难度 || p.difficulty);
    const diffCfg = OPENING_CONFIG.DIFFICULTIES[diffKey];
    const lo = p.loadout || {};
    const pj = typeof NS.project === 'function' ? NS.project(s) : { maxKg: 54 };

    const weapons = (s && s.Inventory && Array.isArray(s.Inventory.Weapons)) ? s.Inventory.Weapons : [];
    const pickW = slot => {
      const w = weapons.find(x => x && x.槽位 === slot);
      return w ? cleanOpeningText(w.name || w.platformId || '') : '无';
    };
    const armorName = (L.护甲 && L.护甲.id && ARMORS[L.护甲.id]) ? ARMORS[L.护甲.id].name : '无';
    const helmName = (L.头盔 && L.头盔.id && HELMETS[L.头盔.id]) ? HELMETS[L.头盔.id].name : '无';
    const rigName = (P.装备 && P.装备.胸挂 && RIGS[P.装备.胸挂]) ? RIGS[P.装备.胸挂].name : '无';
    const bagName = (P.装备 && P.装备.背包 && BAGS[P.装备.背包]) ? BAGS[P.装备.背包].name : '无';
    const termDesc = P.信息终端 && P.信息终端.状态 !== '无'
      ? `${P.信息终端.状态}（${(TERMINAL_MODELS[P.信息终端.型号] || {}).name || P.信息终端.型号 || '标准终端'}）`
      : '无';
    const vehDesc = (fin.载具 && fin.载具.型号) ? fin.载具.型号 : '无';

    const relInput = openingRelationships(p);
    const existingRels = relInput
      .filter(r => r && !r.isCustom && cleanOpeningText(r.name))
      .map(r => ({
        id: cleanOpeningText(r.id || ''),
        name: cleanOpeningText(r.name),
        faction: cleanOpeningText(r.faction || '阿斯帕拉'),
        role_type: r.isTeammate ? '随行队友' : '关系联系人',
        ...(r.unavailable ? { opening_status: '失联受控，获救前不能自由应答或随行' } : {}),
        ...(r.civilian ? { opening_status: '非战斗人员，没有战斗能力，只能建立私人关系，不能加入小队' } : {}),
        relation: cleanOpeningText(r.relation || '熟识'),
        origin: cleanOpeningText(r.origin || '开局前在阿斯帕拉结识')
      }));

    const customRels = relInput.filter(r => r && r.isCustom === true && cleanOpeningText(r.name));
    const hasActiveCustomTeammate = customRels.some(r => !!r.isTeammate);
    const customCompanionKeys = Array.from(new Set(
      customRels.map(r => cleanOpeningText(r.name)).filter(Boolean)
    ));

    const unspentPts = Math.max(0, Math.floor(Number(lo.unspentPrepPts) || 0));
    const specialSk = bld.特殊技能 || bld.大招 || null;
    const realNameYaml = cleanOpeningText(id.本名 || '');
    const rawCallYaml = cleanOpeningText(id.呼号 || '');
    const callsignYaml = (rawCallYaml && rawCallYaml !== realNameYaml) ? rawCallYaml : '';
    const operatorDoc = {
      operator_profile: {
        real_name: realNameYaml,
        callsign: callsignYaml,
        gender: cleanOpeningText(id.性别 || '男'),
        age: cleanOpeningText(id.年龄 || ''),
        origin: cleanOpeningText(id.出身 || ''),
        origin_type: cleanOpeningText(id.出身类型 || (s.Career && s.Career.当前态) || '独身单兵'),
        background_note: cleanOpeningText(id.背景备注 || ''),
        appearance: (cleanOpeningText(app.面部 || '') || cleanOpeningText(app.身材 || ''))
          ? {
            face: cleanOpeningText(app.面部 || ''),
            physique: cleanOpeningText(app.身材 || '')
          }
          : cleanOpeningText(app.外貌 || ''),
        outfit: (cleanOpeningText(app.上装 || '') || cleanOpeningText(app.下装 || '') || cleanOpeningText(app.鞋履 || '') || cleanOpeningText(app.饰品 || ''))
          ? {
            top: cleanOpeningText(app.上装 || ''),
            bottom: cleanOpeningText(app.下装 || ''),
            footwear: cleanOpeningText(app.鞋履 || ''),
            accessories: cleanOpeningText(app.饰品 || '')
          }
          : cleanOpeningText(app.穿搭 || ''),
        augment_visible: cleanOpeningText(app.强化外显 || '')
      },
      difficulty_and_rules: {
        difficulty: diffKey,
        attr_budget: diffCfg.attrPts,
        prep_budget: diffCfg.prepPts,
        starting_luck: diffCfg.luck,
        check_dc_shift: diffCfg.dcShift,
        base_cash_sdu: diffCfg.baseCash,
        unspent_prep_converted_sdu: unspentPts * OPENING_CONFIG.PREP_CASH_RATE
      },
      attributes: {
        枪械掌控: Number(attr.枪械掌控) || 10,
        战术机动: Number(attr.战术机动) || 10,
        潜入隐蔽: Number(attr.潜入隐蔽) || 10,
        工程医疗: Number(attr.工程医疗) || 10,
        情报交涉: Number(attr.情报交涉) || 10,
        抗压意志: Number(attr.抗压意志) || 10,
        气运: Number(P.气运) || 0
      },
      operator_build: {
        role: cleanOpeningText(bld.兵种 || '均衡'),
        special_skill: specialSk ? {
          id: cleanOpeningText(specialSk.id || ''),
          name: cleanOpeningText(specialSk.name),
          role: cleanOpeningText(specialSk.role || ''),
          cd_sec: Number(specialSk.cdSec) || 0,
          dur_sec: Number(specialSk.durSec) || 0,
          cost: Number(specialSk.cost) || 0,
          desc: cleanOpeningText(specialSk.desc || ''),
          custom: !!specialSk.custom,
          ai_pending_polish: !!specialSk.aiPending
        } : null,
        augment_gear: bld.强化装具 ? {
          id: cleanOpeningText(bld.强化装具.id || ''),
          name: cleanOpeningText(bld.强化装具.name),
          role: cleanOpeningText(bld.强化装具.role || ''),
          mini_skill: cleanOpeningText(bld.强化装具.miniSkill || ''),
          cd_sec: Number(bld.强化装具.cdSec) || 0,
          dur_sec: Number(bld.强化装具.durSec) || 0,
          cost: Number(bld.强化装具.cost) || 0,
          desc: cleanOpeningText(bld.强化装具.desc || ''),
          custom: !!bld.强化装具.custom,
          ai_pending_polish: !!bld.强化装具.aiPending
        } : null,
        traits: (Array.isArray(bld.特长) ? bld.特长 : []).map(t => ({
          id: cleanOpeningText(t.id || ''),
          name: cleanOpeningText(t.name || ''),
          cost: Number(t.cost) || 0,
          stat_bonus: t.statBonus && Object.keys(t.statBonus).length ? t.statBonus : null,
          check_bonus: cleanOpeningText(t.checkBonus || ''),
          desc: cleanOpeningText(t.desc || ''),
          custom: !!t.custom,
          ai_pending_polish: !!t.aiPending
        })),
        negatives: (Array.isArray(bld.负面特质) ? bld.负面特质 : []).map(n => ({
          id: cleanOpeningText(n.id || ''),
          name: cleanOpeningText(n.name || ''),
          refund: Number(n.refund) || 0,
          desc: cleanOpeningText(n.desc || '')
        }))
      },
      career_and_affiliation: {
        mode: cleanOpeningText((s.Career && s.Career.当前态) || '独身单兵'),
        org_id: (s.Career && s.Career.编内档案 && s.Career.编内档案.组织ID) || null,
        org_rank: cleanOpeningText((s.Career && s.Career.编内档案 && s.Career.编内档案.职级) || '无'),
        pmc_name: (s.PMC && s.PMC.已注册) ? cleanOpeningText(s.PMC.名称) : null,
        pmc_capital_sdu: (s.PMC && s.PMC.已注册) ? (Number(s.PMC.经营资金池SDU) || 0) : 0,
        insurance: (fin.白十字保单 && fin.白十字保单.生效中) ? cleanOpeningText(fin.白十字保单.档位 || '基础后送档') : '无',
        cash_sdu: Number(fin.个人现金SDU) || 0
      },
      starting_loadout: {
        primary_weapon: pickW('主武器1'),
        secondary_weapon: pickW('副武器'),
        melee_weapon: pickW('近战'),
        armor: cleanOpeningText(armorName),
        helmet: cleanOpeningText(helmName),
        rig: cleanOpeningText(rigName),
        bag: cleanOpeningText(bagName),
        terminal: cleanOpeningText(termDesc),
        vehicle: cleanOpeningText(vehDesc),
        carry_capacity_kg: Number(pj.maxKg) || 54
      },
      starting_relationships: existingRels,
      opening_scene: {
        time: `${T.年}-${pad2(T.月)}-${pad2(T.日)} ${pad2(T.时)}:${pad2(T.分)}`,
        region: cleanOpeningText(F.所在大区 || 'R3'),
        node: cleanOpeningText(F.所在节点 || ''),
        tier: cleanOpeningText(F.秩序层级 || 'Tier2'),
        weather: cleanOpeningText(W.天气 || '微雾'),
        scene_note: cleanOpeningText(bld.开局场景备注 || '')
      }
    };

    const operatorYaml = serializeYaml(operatorDoc, 0) + '\n';

    let companionYaml = '';
    if (customRels.length) {
      const companionDoc = {
        custom_companions_and_contacts: customRels.map((r, idx) => ({
          id: cleanOpeningText(r.id || `CUSTOM_REL_${idx + 1}`),
          name: cleanOpeningText(r.name),
          gender: cleanOpeningText(r.gender || '未知'),
          role_type: r.isTeammate ? '随行队友' : '关系联系人',
          relation: cleanOpeningText(r.relation || '搭档'),
          combat_role: cleanOpeningText(r.role || (r.isTeammate ? '突击' : '非战斗人员')),
          specialty: Array.isArray(r.specialty) ? r.specialty.map(cleanOpeningText).filter(Boolean) : (r.specialty ? [cleanOpeningText(r.specialty)] : []),
          personality: cleanOpeningText(r.personality || ''),
          appearance: cleanOpeningText(r.appearance || ''),
          weapon: cleanOpeningText(r.weapon || ''),
          origin: cleanOpeningText(r.origin || ''),
          secret: cleanOpeningText(r.secret || ''),
          ai_pending_polish: !!r.aiPending
        }))
      };
      companionYaml = serializeYaml(companionDoc, 0) + '\n';
    }

    return {
      operatorEntryName: 'FE2049_主角干员档案',
      operatorYaml,
      companionEntryName: 'FE2049_自定义队友与关系档案',
      companionYaml,
      customCompanionKeys,
      hasActiveCustomTeammate
    };
  };

  function probeWorldbookApis() {
    const names = [
      'getChatWorldbookName',
      'getOrCreateChatWorldbook',
      'getWorldbook',
      'updateWorldbookWith',
      'createWorldbookEntries',
      'replaceWorldbook'
    ];
    const roots = [];
    try { if (typeof window !== 'undefined' && window) roots.push(window); } catch (_) {}
    try { if (typeof window !== 'undefined' && window.parent && window.parent !== window) roots.push(window.parent); } catch (_) {}
    try { if (hostWin && !roots.includes(hostWin)) roots.push(hostWin); } catch (_) {}
    try { if (typeof globalThis !== 'undefined' && globalThis && !roots.includes(globalThis)) roots.push(globalThis); } catch (_) {}

    const apis = {};
    names.forEach(fnName => {
      apis[fnName] = null;
      for (let i = 0; i < roots.length && !apis[fnName]; i++) {
        const root = roots[i];
        try {
          if (typeof root[fnName] === 'function') {
            apis[fnName] = root[fnName].bind(root);
            break;
          }
        } catch (_) {}
        try {
          if (root.TavernHelper && typeof root.TavernHelper[fnName] === 'function') {
            apis[fnName] = root.TavernHelper[fnName].bind(root.TavernHelper);
            break;
          }
        } catch (_) {}
      }
    });
    const isPreview = false ;
    return { apis, isPreview };
  }

  NS.injectOpeningToWorldbook = async function injectOpeningToWorldbook(yamlBundle) {
    const bundle = yamlBundle && typeof yamlBundle === 'object' ? yamlBundle : NS.buildOpeningWorldbookYaml({}, NS.getState());
    const opName = bundle.operatorEntryName || 'FE2049_主角干员档案';
    const compName = bundle.companionEntryName || 'FE2049_自定义队友与关系档案';
    const { apis, isPreview } = probeWorldbookApis();

    const hasNameApi = !!(apis.getOrCreateChatWorldbook || apis.getChatWorldbookName);
    const hasWriteApi = !!(apis.updateWorldbookWith || (apis.getWorldbook && (apis.replaceWorldbook || apis.createWorldbookEntries)));
    if (!hasNameApi || !hasWriteApi) {
      const mode =  'unsupported';
      return {
        ok: false,
        mode,
        worldbookName: null,
        entriesWritten: [],
        msg:  '当前宿主未提供 Tavern Helper 聊天世界书读写接口，未写入世界书。'
      };
    }

    let worldbookName = null;
    try {
      if (apis.getOrCreateChatWorldbook) {
        worldbookName = await apis.getOrCreateChatWorldbook('current');
      } else if (apis.getChatWorldbookName) {
        worldbookName = await apis.getChatWorldbookName('current');
      }
    } catch (err) {
      return {
        ok: false,
        mode: 'unsupported',
        worldbookName: null,
        entriesWritten: [],
        msg: `获取或创建当前聊天世界书失败：${String((err && err.message) || err)}`
      };
    }

    if (!worldbookName || typeof worldbookName !== 'string') {
      return {
        ok: false,
        mode: 'unsupported',
        worldbookName: null,
        entriesWritten: [],
        msg: '当前聊天未绑定可用世界书，未能执行写入。'
      };
    }

    const targets = [
      {
        name: opName,
        enabled: true,
        strategy: {
          type: 'constant',
          keys: [],
          keys_secondary: { logic: 'and_any', keys: [] },
          scan_depth: 'same_as_global'
        },
        position: {
          type: 'before_character_definition',
          role: 'system',
          depth: 4,
          order: 15
        },
        content: String(bundle.operatorYaml || ''),
        probability: 100,
        recursion: { prevent_incoming: false, prevent_outgoing: true, delay_until: null },
        effect: { sticky: null, cooldown: null, delay: null }
      }
    ];
    if (bundle.companionYaml && String(bundle.companionYaml).trim()) {
      targets.push({
        name: compName,
        enabled: true,
        strategy: {
          type: bundle.hasActiveCustomTeammate ? 'constant' : 'selective',
          keys: Array.isArray(bundle.customCompanionKeys) ? bundle.customCompanionKeys.slice() : [],
          keys_secondary: { logic: 'and_any', keys: [] },
          scan_depth: 'same_as_global'
        },
        position: {
          type: 'before_character_definition',
          role: 'system',
          depth: 4,
          order: 16
        },
        content: String(bundle.companionYaml),
        probability: 100,
        recursion: { prevent_incoming: false, prevent_outgoing: true, delay_until: null },
        effect: { sticky: null, cooldown: null, delay: null }
      });
    }

    const upsertEntries = list => {
      const base = Array.isArray(list) ? list.slice() : [];
      let maxUid = base.reduce((m, e) => {
        const u = e && Number.isFinite(Number(e.uid)) ? Number(e.uid) : -1;
        return Math.max(m, u);
      }, -1);
      const next = base.filter(e => {
        if (!bundle.companionYaml && e && e.name === compName) return false;
        return true;
      });
      targets.forEach(t => {
        const idx = next.findIndex(e => e && e.name === t.name);
        if (idx >= 0) {
          const prev = next[idx];
          next[idx] = Object.assign({}, prev, t, {
            uid: prev.uid,
            strategy: Object.assign({}, prev.strategy || {}, t.strategy),
            position: Object.assign({}, prev.position || {}, t.position)
          });
        } else {
          maxUid += 1;
          next.push(Object.assign({ uid: maxUid }, t));
        }
      });
      return next;
    };

    try {
      if (apis.updateWorldbookWith) {
        await apis.updateWorldbookWith(worldbookName, entries => upsertEntries(entries));
      } else if (apis.getWorldbook && apis.replaceWorldbook) {
        const current = await apis.getWorldbook(worldbookName);
        await apis.replaceWorldbook(worldbookName, upsertEntries(current));
      } else if (apis.getWorldbook && apis.createWorldbookEntries) {
        const current = await apis.getWorldbook(worldbookName);
        const existingNames = new Set((Array.isArray(current) ? current : []).map(e => e && e.name));
        const toCreate = targets.filter(t => !existingNames.has(t.name));
        if (toCreate.length) await apis.createWorldbookEntries(worldbookName, toCreate);
      } else {
        return {
          ok: false,
          mode: 'unsupported',
          worldbookName,
          entriesWritten: [],
          msg: '宿主缺少世界书更新接口，未能写入。'
        };
      }
      const entriesWritten = targets.map(t => t.name);
      return {
        ok: true,
        mode: 'chat_worldbook',
        worldbookName,
        entriesWritten,
        msg: `已写入当前聊天世界书「${worldbookName}」：${entriesWritten.join('、')}。`
      };
    } catch (err) {
      return {
        ok: false,
        mode: 'error',
        worldbookName,
        entriesWritten: [],
        msg: `写入聊天世界书「${worldbookName}」失败：${String((err && err.message) || err)}`
      };
    }
  };

  NS.buildOpeningFirstMessage = function buildOpeningFirstMessage(payload, stateOpt) {
    const p = payload && typeof payload === 'object' ? payload : {};
    const s = stateOpt || NS.getState();
    const P = (s && s.Player) || {};
    const id = P.身份 || {};
    const bld = P.角色构建 || createDefaultBuild();
    const F = (s && s.FieldState) || {};
    const W = (s && s.World) || {};
    const T = W.绝对时间 || { 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35 };
    const pad2 = n => String(n == null ? 0 : n).padStart(2, '0');
    const realName = cleanOpeningText(id.本名 || '');
    const rawCallsign = cleanOpeningText(id.呼号 || '');
    const callsign = (rawCallsign && rawCallsign !== realName) ? rawCallsign : '';
    const opLabel = realName && callsign ? `${realName}（呼号 ${callsign}）` : (realName || callsign || '无名氏');
    const roleTxt = cleanOpeningText(bld.兵种 || '均衡');
    const careerTxt = cleanOpeningText((s.Career && s.Career.当前态) || '独身单兵');
    const timeTxt = `${T.年}年${T.月}月${T.日}日 ${pad2(T.时)}:${pad2(T.分)}`;
    const weatherTxt = cleanOpeningText(W.天气 || '微雾');
    const nodeTxt = cleanOpeningText(F.所在节点 || 'L26 黑铁私人军械与改枪工坊');
    const sceneNote = cleanOpeningText(bld.开局场景备注 || '');

    const teammates = ((s && s.Squad && Array.isArray(s.Squad.成员)) ? s.Squad.成员 : [])
      .filter(m => m && m.status === '同行' && cleanOpeningText(m.name));
    const sn = (p && p.startNode && typeof p.startNode === 'object') ? p.startNode : {};
    const isCustomOpening = sn.isCustom === true || sn.scenarioId === 'sc_custom';
    const lines = [];
    lines.push(`【第一幕坐标】${timeTxt} | 地点：${nodeTxt} | 天气：${weatherTxt} | 主角：${opLabel}（${roleTxt}，${careerTxt}）`);
    if (teammates.length) {
      const teamDesc = teammates.map(m => `${cleanOpeningText(m.name)}（${cleanOpeningText(m.role || '突击')}${m.relation ? `，${cleanOpeningText(m.relation)}` : ''}）`).join('、');
      lines.push(`随行队友：${teamDesc}，此刻与主角同行在场。`);
    }
    if (sceneNote) {
      lines.push(isCustomOpening ? `【自定义开局】\n${sceneNote}` : `【开局处境】\n${sceneNote}`);
    } else {
      lines.push('请结合当前时间、天气、节点氛围与主角的出身资历自然切入第一幕。');
    }
    if (isCustomOpening && !teammates.length) {
      lines.push('开场人物约束：除主角本人及上方自定义开局中明确写明在场的对象外，不要擅自安排其他可选角色库具名人物现身、同行或插话，仅可使用普通路人或该场所的非固定驻场背景人员。');
    }

    const pendingItems = [];
    const specialSk = bld.特殊技能 || bld.大招;
    if (specialSk && specialSk.aiPending) pendingItems.push(`特殊技能「${cleanOpeningText(specialSk.name)}」`);
    if (bld.强化装具 && bld.强化装具.aiPending) pendingItems.push(`强化装具「${cleanOpeningText(bld.强化装具.name)}」`);
    (Array.isArray(bld.特长) ? bld.特长 : []).forEach(t => {
      if (t && t.aiPending) pendingItems.push(`特长「${cleanOpeningText(t.name)}」`);
    });
    openingRelationships(p).forEach(r => {
      if (r && r.aiPending && cleanOpeningText(r.name)) {
        pendingItems.push(`${r.isTeammate ? '随行队友' : '联系人'}「${cleanOpeningText(r.name)}」`);
      }
    });
    if (pendingItems.length) {
      lines.push(`（待开场在剧情内自然补全细节的自定项：${pendingItems.join('、')}）`);
    }
    lines.push('【第一幕起笔与推进原则】先吃透主角的出身、在阿斯帕拉的资历、人物关系与开局处境再下笔。主角的完整建档资料（外貌穿搭、六维、枪械护甲、载具、现金、特质、出身与关系）均已写入世界书与状态栏，仅作为把握人物底色与细节呼应的后台参考，不要在开篇逐项复读参数、装备清单或余额；只有在动作或对话自然牵涉到时才顺带点出。已在岛上混迹多年的老手或编内人员默认熟知本地行规与常识，不要安排 NPC 上来像教新人一样科普，也不要为了制造戏剧性强行刷陌生人凑过来盘问或硬塞教学桥段。结合当前时间、天气、节点氛围与主角当下处境自然展开第一幕，留出真实可接的行动抓手后，将行动权交还给玩家。');
    return lines.join('\n');
  };

   
  NS.isSignatureWeapon = w => !!(w && (w.sigCode || /「[^」]+」/.test(String(w.name || ''))));
  function reconcileVehicleCargo(state) {
    if (!state || !state.Inventory) return { movedItems: 0, movedWeapons: 0, pendingItems: 0 };
    const veh = state.Player && state.Player.财务与保障 && state.Player.财务与保障.载具;
    const spec = resolveVehicleSpec(veh && veh.型号, veh && veh.容量布局, veh && veh.总容量);
    const items = Array.isArray(state.Inventory.Items) ? state.Inventory.Items : [];
    const weapons = Array.isArray(state.Inventory.Weapons) ? state.Inventory.Weapons : [];
    const trunkItems = items.filter(it => it && it.container === '载具货箱');
    const trunkGridWeapons = weapons.filter(w => w && w.位置 === '载具货箱' && w.槽位 === '格位');
    const trunkRackWeapons = weapons.filter(w => w && w.位置 === '载具货箱' && w.槽位 !== '格位');
    if (!trunkItems.length && !trunkGridWeapons.length && !trunkRackWeapons.length) {
      return { movedItems: 0, movedWeapons: 0, pendingItems: 0 };
    }
    let movedItems = 0, movedWeapons = 0, pendingItems = 0;
    const nowMin = (state.World && state.World.绝对时间 && Number(state.World.绝对时间.累计分钟)) || 0;
    const findOverflowSlot = (baseW, baseH, ignoreKey, isWeapon) => {
      const candidates = isWeapon ? ['战术背包', '安全屋储物', '组织或公司库'] : CARRY.concat(['安全屋储物', '组织或公司库']);
      for (const c of candidates) {
        if (!NS.containerLayout(state, c)) continue;
        const sl = NS.findSlot(state, c, baseW, baseH, ignoreKey);
        if (sl) return Object.assign({ container: c }, sl);
      }
      return null;
    };
    const pushPending = (it) => {
      state.Economy = state.Economy || {};
      state.Economy.pendingPickups = Array.isArray(state.Economy.pendingPickups) ? state.Economy.pendingPickups : [];
      const row = {
        pickupId: 'pk_veh_' + (it.uid || Math.random().toString(36).slice(2, 8)),
        id: it.id,
        qty: Math.max(1, Number(it.qty) || 1),
        reason: '更换或脱离载具货箱暂存',
        at: nowMin
      };
      if (it.dur !== undefined && it.dur !== null) row.dur = it.dur;
      if (it.durMax !== undefined && it.durMax !== null) row.durMax = it.durMax;
      state.Economy.pendingPickups.push(row);
      pendingItems += 1;
    };

    if (!spec.hasVehicle || !spec.layout) {
      const keepItems = [];
      for (const it of items) {
        if (!it || it.container !== '载具货箱') { keepItems.push(it); continue; }
        const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1 };
        const sl = findOverflowSlot(def.w || it.w || 1, def.h || it.h || 1, it.uid, false);
        if (sl) {
          Object.assign(it, { container: sl.container, pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot });
          keepItems.push(it);
          movedItems += 1;
        } else {
          pushPending(it);
        }
      }
      state.Inventory.Items = keepItems;
      for (const w of trunkGridWeapons.concat(trunkRackWeapons)) {
        const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(w) : { w: w.w || 4, h: w.h || 2 };
        const sl = findOverflowSlot(fp.w || 4, fp.h || 2, w.wId, true);
        if (sl) {
          w.位置 = sl.container; w.槽位 = '格位'; w.pouch = sl.pouch; w.x = sl.x; w.y = sl.y; w.w = sl.w; w.h = sl.h; w.rot = sl.rot;
        } else {
          w.位置 = '安全屋储物'; w.槽位 = '枪架'; delete w.pouch; delete w.x; delete w.y; delete w.rot;
        }
        movedWeapons += 1;
      }
      return { movedItems, movedWeapons, pendingItems };
    }

    const lay = spec.layout;
    const validPouch = new Map(lay.pouches.map(p => [p.id, p]));
    const occByPouch = new Map();
    const markOcc = (pid, x, y, w, h) => {
      const p = validPouch.get(pid);
      if (!p || x < 0 || y < 0 || x + w > p.w || y + h > p.h) return false;
      let g = occByPouch.get(pid);
      if (!g) { g = Array.from({ length: p.h }, () => Array(p.w).fill(0)); occByPouch.set(pid, g); }
      for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) if (g[y + dy][x + dx]) return false;
      for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) g[y + dy][x + dx] = 1;
      return true;
    };
    const needRepackItems = [];
    const needRepackWeapons = [];
    for (const it of trunkItems) {
      const w = Math.max(1, Number(it.w) || 1);
      const h = Math.max(1, Number(it.h) || 1);
      if (!it.pouch || !markOcc(it.pouch, Number(it.x) || 0, Number(it.y) || 0, w, h)) {
        needRepackItems.push(it);
      }
    }
    for (const wp of trunkGridWeapons) {
      const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(wp) : { w: wp.w || 4, h: wp.h || 2 };
      const w = Math.max(1, Number(wp.w) || fp.w || 4);
      const h = Math.max(1, Number(wp.h) || fp.h || 2);
      if (!wp.pouch || !markOcc(wp.pouch, Number(wp.x) || 0, Number(wp.y) || 0, w, h)) {
        needRepackWeapons.push(wp);
      }
    }
    if (!needRepackItems.length && !needRepackWeapons.length) {
      return { movedItems: 0, movedWeapons: 0, pendingItems: 0 };
    }
    for (const it of needRepackItems) { delete it.pouch; delete it.x; delete it.y; }
    for (const wp of needRepackWeapons) { delete wp.pouch; delete wp.x; delete wp.y; }
    needRepackWeapons.sort((a, b) => {
      const fa = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(a) : { w: 4, h: 2 };
      const fb = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(b) : { w: 4, h: 2 };
      return (fb.w * fb.h) - (fa.w * fa.h);
    });
    for (const wp of needRepackWeapons) {
      const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(wp) : { w: 4, h: 2 };
      const sl = NS.findSlot(state, '载具货箱', fp.w || 4, fp.h || 2, wp.wId);
      if (sl) {
        wp.pouch = sl.pouch; wp.x = sl.x; wp.y = sl.y; wp.w = sl.w; wp.h = sl.h; wp.rot = sl.rot;
      } else {
        const ov = findOverflowSlot(fp.w || 4, fp.h || 2, wp.wId, true);
        if (ov) {
          wp.位置 = ov.container; wp.槽位 = '格位'; wp.pouch = ov.pouch; wp.x = ov.x; wp.y = ov.y; wp.w = ov.w; wp.h = ov.h; wp.rot = ov.rot;
        } else {
          wp.位置 = '安全屋储物'; wp.槽位 = '枪架'; delete wp.pouch; delete wp.x; delete wp.y; delete wp.rot;
        }
        movedWeapons += 1;
      }
    }
    needRepackItems.sort((a, b) => ((b.w || 1) * (b.h || 1)) - ((a.w || 1) * (a.h || 1)));
    const droppedUids = new Set();
    for (const it of needRepackItems) {
      const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1 };
      const bw = def.w || it.w || 1, bh = def.h || it.h || 1;
      const sl = NS.findSlot(state, '载具货箱', bw, bh, it.uid);
      if (sl) {
        Object.assign(it, { pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot });
      } else {
        const ov = findOverflowSlot(bw, bh, it.uid, false);
        if (ov) {
          Object.assign(it, { container: ov.container, pouch: ov.pouch, x: ov.x, y: ov.y, w: ov.w, h: ov.h, rot: ov.rot });
          movedItems += 1;
        } else {
          pushPending(it);
          droppedUids.add(it.uid);
        }
      }
    }
    if (droppedUids.size) {
      state.Inventory.Items = state.Inventory.Items.filter(it => !it || !droppedUids.has(it.uid));
    }
    return { movedItems, movedWeapons, pendingItems };
  }
  NS.reconcileVehicleCargo = reconcileVehicleCargo;

  function normalizeWeaponDurability(w) {
    if (!w || typeof w !== 'object') return w;
    const rawMax = w.durMax;
    const validMax = rawMax !== null && rawMax !== undefined && rawMax !== '' && Number.isFinite(Number(rawMax)) && Number(rawMax) > 0;
    const durMax = validMax ? Math.max(1, Math.min(100, Math.round(Number(rawMax) * 10) / 10)) : 100;
    const rawDur = w.dur;
    const validDur = rawDur !== null && rawDur !== undefined && rawDur !== '' && Number.isFinite(Number(rawDur));
    const dur = validDur ? Math.max(0, Math.min(durMax, Math.round(Number(rawDur) * 10) / 10)) : durMax;
    const rawFired = w.roundsFired;
    const validFired = rawFired !== null && rawFired !== undefined && rawFired !== '' && Number.isFinite(Number(rawFired)) && Number(rawFired) >= 0;
    const roundsFired = validFired ? Math.floor(Number(rawFired)) : 0;
    w.durMax = durMax;
    w.dur = dur;
    w.roundsFired = roundsFired;
    return w;
  }
  NS.normalizeWeaponDurability = normalizeWeaponDurability;

  function reconcileSafehouseCargo(state, opts) {
    if (!state || !state.Inventory) return { repackedItems: 0, repackedWeapons: 0, pendingItems: 0, pendingWeapons: 0 };
    const onlyIfInvalid = !!(opts && opts.onlyIfInvalid);
    const items = Array.isArray(state.Inventory.Items) ? state.Inventory.Items : [];
    const weapons = Array.isArray(state.Inventory.Weapons) ? state.Inventory.Weapons : [];
    const safeItems = items.filter(it => it && it.container === '安全屋储物');
    const safeWeapons = weapons.filter(w => w && w.位置 === '安全屋储物');
    if (!safeItems.length && !safeWeapons.length) {
      return { repackedItems: 0, repackedWeapons: 0, pendingItems: 0, pendingWeapons: 0 };
    }
    const lay = NS.containerLayout(state, '安全屋储物');
    const nowMin = (state.World && state.World.绝对时间 && Number(state.World.绝对时间.累计分钟)) || 0;
    let repackedItems = 0, repackedWeapons = 0, pendingItems = 0, pendingWeapons = 0;
     
    const ORG = '组织或公司库', moved = [], toOrg = [];
    const result = () => ({ repackedItems, repackedWeapons, pendingItems, pendingWeapons, movedToOrg: moved.length, movedNames: moved });

    const pushOverflowItem = (it) => {
      const def = ITEM_DB[it.id] || {}, sl = NS.findSlot(state, ORG, def.w || it.w || 1, def.h || it.h || 1, it.uid);
      if (sl) { state.Inventory.Items.push(Object.assign(clone(it), { container: ORG, pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot, uid: nextUid('mv') })); moved.push(def.name || it.id); return; }
      state.Economy = state.Economy || {};
      state.Economy.pendingPickups = Array.isArray(state.Economy.pendingPickups) ? state.Economy.pendingPickups : [];
      const row = {
        pickupId: 'pk_sf_' + (it.uid || (Date.now() % 1e6).toString(36) + (uidSeq++).toString(36)),
        kind: 'item',
        id: it.id,
        name: (ITEM_DB[it.id] || {}).name || it.name || it.id,
        qty: Math.max(1, Number(it.qty) || 1),
        source: 'move_overflow',
        instance: clone(it),
        note: '搬家容量溢出暂存',
        reason: '搬家容量溢出暂存',
        at: nowMin
      };
      if (it.dur !== undefined && it.dur !== null) row.dur = it.dur;
      if (it.durMax !== undefined && it.durMax !== null) row.durMax = it.durMax;
      if (it.dirty) row.dirty = true;
      if (it.broken) row.broken = true;
      if (it.reservedBy) row.reservedBy = it.reservedBy;
      state.Economy.pendingPickups.push(row);
      pendingItems += 1;
    };

    const pushOverflowWeapon = (wp) => {
      const fp = NS.weaponFootprint(wp), sl = NS.findSlot(state, ORG, fp.w || 4, fp.h || 2, wp.wId);
      if (sl) { const w = Object.assign(clone(wp), { 位置: ORG, 槽位: '格位', pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot }); toOrg.push(w); state.Inventory.Weapons.push(w); moved.push(NS.weaponLabel?.(wp) || wp.name || wp.platformId); return; }
      state.Economy = state.Economy || {};
      state.Economy.pendingPickups = Array.isArray(state.Economy.pendingPickups) ? state.Economy.pendingPickups : [];
      const snap = clone(wp);
      delete snap.pouch; delete snap.x; delete snap.y; delete snap.rot;
      normalizeWeaponDurability(snap);
      const row = {
        pickupId: 'pk_sfw_' + (wp.wId || (Date.now() % 1e6).toString(36) + (uidSeq++).toString(36)),
        kind: 'weapon',
        id: wp.sigCode ? ('SIG:' + wp.sigCode) : ('WEAPON:' + (wp.platformId || wp.wId)),
        platformId: wp.platformId,
        sigCode: wp.sigCode || undefined,
        name: wp.name || wp.platformId || '未知武器',
        qty: 1,
        weaponSnapshot: snap,
        dur: snap.dur,
        durMax: snap.durMax,
        roundsFired: snap.roundsFired,
        source: 'move_overflow',
        note: '搬家容量溢出暂存',
        reason: '搬家容量溢出暂存',
        at: nowMin
      };
      state.Economy.pendingPickups.push(row);
      pendingWeapons += 1;
    };

    if (!lay) {
      const removedItemUids = new Set();
      for (const it of safeItems) {
        pushOverflowItem(it);
        removedItemUids.add(it.uid);
      }
      if (removedItemUids.size) {
        state.Inventory.Items = state.Inventory.Items.filter(it => !it || !removedItemUids.has(it.uid));
      }
      const removedWIds = new Set();
      for (const wp of safeWeapons) {
        pushOverflowWeapon(wp);
        removedWIds.add(wp.wId);
      }
      if (removedWIds.size) {
        state.Inventory.Weapons = state.Inventory.Weapons.filter(w => !w || toOrg.includes(w) || !removedWIds.has(w.wId));
      }
      return result();
    }

    if (onlyIfInvalid) {
      const validPouch = new Map(lay.pouches.map(p => [p.id, p]));
      const occByPouch = new Map();
      const markOcc = (pid, x, y, w, h) => {
        const p = validPouch.get(pid);
        if (!p || x < 0 || y < 0 || x + w > p.w || y + h > p.h) return false;
        let g = occByPouch.get(pid);
        if (!g) { g = Array.from({ length: p.h }, () => Array(p.w).fill(0)); occByPouch.set(pid, g); }
        for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) if (g[y + dy][x + dx]) return false;
        for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) g[y + dy][x + dx] = 1;
        return true;
      };
      let invalid = false;
      for (const it of safeItems) {
        const w = Math.max(1, Number(it.w) || 1);
        const h = Math.max(1, Number(it.h) || 1);
        if (!it.pouch || !markOcc(it.pouch, Number(it.x) || 0, Number(it.y) || 0, w, h)) { invalid = true; break; }
      }
      if (!invalid) {
        for (const wp of safeWeapons) {
          if (!wp.pouch) continue;
          const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(wp) : { w: wp.w || 4, h: wp.h || 2 };
          const w = Math.max(1, Number(wp.w) || fp.w || 4);
          const h = Math.max(1, Number(wp.h) || fp.h || 2);
          if (!markOcc(wp.pouch, Number(wp.x) || 0, Number(wp.y) || 0, w, h)) { invalid = true; break; }
        }
      }
      if (!invalid) return { repackedItems: 0, repackedWeapons: 0, pendingItems: 0, pendingWeapons: 0 };
    }

     
    for (const it of safeItems) { delete it.pouch; delete it.x; delete it.y; }
    for (const wp of safeWeapons) { delete wp.pouch; delete wp.x; delete wp.y; }

    const sortedWeapons = safeWeapons.slice().sort((a, b) => {
      const fa = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(a) : { w: 4, h: 2, cells: 8 };
      const fb = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(b) : { w: 4, h: 2, cells: 8 };
      return (fb.w * fb.h) - (fa.w * fa.h);
    });
    const droppedWIds = new Set();
    for (const wp of sortedWeapons) {
      normalizeWeaponDurability(wp);
      const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(wp) : { w: wp.w || 4, h: wp.h || 2 };
      const sl = NS.findSlot(state, '安全屋储物', fp.w || 4, fp.h || 2, wp.wId);
      if (sl) {
        wp.位置 = '安全屋储物';
        wp.槽位 = '格位';
        wp.pouch = sl.pouch; wp.x = sl.x; wp.y = sl.y; wp.w = sl.w; wp.h = sl.h; wp.rot = sl.rot;
        repackedWeapons += 1;
      } else {
        pushOverflowWeapon(wp);
        droppedWIds.add(wp.wId);
      }
    }
    if (droppedWIds.size) {
      state.Inventory.Weapons = state.Inventory.Weapons.filter(w => !w || toOrg.includes(w) || !droppedWIds.has(w.wId));
    }

    const sortedItems = safeItems.slice().sort((a, b) => {
      const da = ITEM_DB[a.id] || { w: a.w || 1, h: a.h || 1 };
      const db = ITEM_DB[b.id] || { w: b.w || 1, h: b.h || 1 };
      return ((db.w || 1) * (db.h || 1)) - ((da.w || 1) * (da.h || 1));
    });
    const droppedUids = new Set();
    for (const it of sortedItems) {
      const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1 };
      const bw = def.w || it.w || 1, bh = def.h || it.h || 1;
      const sl = NS.findSlot(state, '安全屋储物', bw, bh, it.uid);
      if (sl) {
        Object.assign(it, { container: '安全屋储物', pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot });
        repackedItems += 1;
      } else {
        pushOverflowItem(it);
        droppedUids.add(it.uid);
      }
    }
    if (droppedUids.size) {
      state.Inventory.Items = state.Inventory.Items.filter(it => !it || !droppedUids.has(it.uid));
    }
    return result();
  }
  NS.reconcileSafehouseCargo = reconcileSafehouseCargo;
   
  NS.cargoMoveText = function (state, rc) {
    const left = (rc?.pendingItems || 0) + (rc?.pendingWeapons || 0), names = rc?.movedNames || [], lib = state?.PMC?.已注册 ? '公司库' : '组织库';
    return (names.length ? `，${names.slice(0, 6).join('、')}${names.length > 6 ? `等 ${names.length} 件` : ''}已搬进${lib}` : '') + (left ? `，${left} 件放在携行页的搬家暂存里，点取出就能拿回来` : '');
  };

  function claimPendingPickup(state, pickupId, opts) {
    if (!state || !state.Inventory || !state.Economy || !Array.isArray(state.Economy.pendingPickups)) {
      return { ok: false, msg: '待领区为空或状态无效。' };
    }
    const list = state.Economy.pendingPickups;
    const idx = list.findIndex(p => p && (p.pickupId === pickupId || p.id === pickupId));
    if (idx < 0) return { ok: false, msg: '未找到指定的暂存条目。' };
    const entry = list[idx];
    const prefer = opts && opts.preferContainer ? String(opts.preferContainer) : null;

    if (entry.kind === 'weapon' && entry.weaponSnapshot) {
      const wp = clone(entry.weaponSnapshot);
      normalizeWeaponDurability(wp);
      state.Inventory.Weapons = Array.isArray(state.Inventory.Weapons) ? state.Inventory.Weapons : [];
      if (state.Inventory.Weapons.some(x => x && x.wId === wp.wId)) {
        wp.wId = 'W_' + (Date.now() % 1e7).toString(36) + (uidSeq++).toString(36);
      }
      const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(wp) : { w: wp.w || 4, h: wp.h || 2 };
      const order = [prefer, NS.mainStash(state), '安全屋储物', '战术背包', '组织或公司库'].filter((c, i, a) => c && a.indexOf(c) === i);
      for (const c of order) {
        if (!NS.containerLayout(state, c)) continue;
        if (!weaponAllowedInContainer(wp, c)) continue;
        const sl = NS.findSlot(state, c, fp.w || 4, fp.h || 2, null);
        if (sl) {
          wp.位置 = c;
          wp.槽位 = '格位';
          wp.pouch = sl.pouch; wp.x = sl.x; wp.y = sl.y; wp.w = sl.w; wp.h = sl.h; wp.rot = sl.rot;
          state.Inventory.Weapons.push(wp);
          list.splice(idx, 1);
          return { ok: true, kind: 'weapon', container: c, weapon: wp, msg: `已领回武器「${wp.name || wp.platformId}」至 ${CLABEL(c)}。` };
        }
      }
      return { ok: false, kind: 'weapon', msg: '安全屋与背包空间不足，武器仍安全保留在待领区。' };
    }

    const def = ITEM_DB[entry.id];
    if (!def) return { ok: false, kind: 'item', msg: `未知物品目录 ID：${entry.id}` };
    if (NS.isCollectionItem(def)) {
      const added = collectAdd(state, entry.id, Math.max(1, Number(entry.qty) || 1), {
        dur: entry.dur, durMax: entry.durMax, dirty: entry.dirty, reservedBy: entry.reservedBy
      });
      if (added) {
        list.splice(idx, 1);
        return { ok: true, kind: 'item', container: '藏品栏', item: added, msg: `已领回「${def.name}」至藏品栏。` };
      }
      return { ok: false, kind: 'item', msg: '藏品栏领回失败。' };
    }

    const order = [prefer, NS.mainStash(state), '安全屋储物', '战术背包', '战术胸挂', '腰封腿包', '组织或公司库'].filter((c, i, a) => c && a.indexOf(c) === i);
    const extraOpt = { allowStash: true, remoteStash: true };
    if (entry.dur !== undefined && entry.dur !== null) extraOpt.dur = entry.dur;
    if (entry.durMax !== undefined && entry.durMax !== null) extraOpt.durMax = entry.durMax;
    if (entry.dirty) extraOpt.dirty = true;
    if (entry.reservedBy) extraOpt.reservedBy = entry.reservedBy;

    for (const c of order) {
      if (!NS.containerLayout(state, c)) continue;
      const qty = Math.max(1, Number(entry.qty) || 1);
       
      const prevLen = state.Inventory.Items.length;
      const placed = _placeItemInSingleContainer(state, entry.id, qty, c, extraOpt);
      if (placed) {
        list.splice(idx, 1);
        return { ok: true, kind: 'item', container: c, item: placed, msg: `已领回「${def.name}」×${qty} 至 ${CLABEL(c)}。` };
      }
      if (state.Inventory.Items.length !== prevLen) state.Inventory.Items.length = prevLen;
    }
    return { ok: false, kind: 'item', msg: '当前容器空间不足，物品仍安全保留在待领区。' };
  }
  NS.claimPendingPickup = claimPendingPickup;

  NS.normalizeState = function normalizeState(s) {
    if (!s || !s.Player || !s.Inventory) return s;
    const nowMin = (s.World && s.World.绝对时间 && Number.isFinite(+s.World.绝对时间.累计分钟)) ? +s.World.绝对时间.累计分钟 : 149615;
    s.World = s.World || { 绝对时间: { 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35, 累计分钟: nowMin }, 难度: OPENING_CONFIG.DEFAULT_DIFFICULTY, 天气: '浓雾', 热点事件: [], 传闻队列: [], 搜刮衰减字典: {}, 地区搜索记忆: {}, 内网缓存: {} };
    if (!s.World.地区搜索记忆 || typeof s.World.地区搜索记忆 !== 'object' || Array.isArray(s.World.地区搜索记忆)) s.World.地区搜索记忆 = {};
    s.World.难度 = normalizeDifficulty(s.World.难度);
    if (!Array.isArray(s.World.异动账本)) s.World.异动账本 = [];
    if (s.World.异动账本.length > 8) s.World.异动账本 = s.World.异动账本.slice(-8);

    s.FieldState = s.FieldState || { 所在大区: 'R3', 所在节点: 'L26 黑铁私人军械与改枪工坊', 秩序层级: 'Tier2', 行踪状态: '安全日常', 追踪前置: { 已触犯核心或势力行动: false, 对方已获线索: [], 追踪方: [] }, 战斗信息: {}, 战斗进度: { 场次: 0, 拍: 0, 轮次: 0 }, 本回合耗时秒: 0, 战斗累计秒: 0 };
    if (!Number.isFinite(Number(s.FieldState.本回合耗时秒)) || Number(s.FieldState.本回合耗时秒) < 0) s.FieldState.本回合耗时秒 = 0;
    if (!Number.isFinite(Number(s.FieldState.战斗累计秒)) || Number(s.FieldState.战斗累计秒) < 0) s.FieldState.战斗累计秒 = 0;

    s.Player.身份 = deepFill(s.Player.身份 || {}, { 呼号: '', 本名: '', 性别: '男', 年龄: '', 出身: '', 出身类型: '独身单兵', 背景备注: '' });
    s.Player.外貌与穿搭 = deepFill(s.Player.外貌与穿搭 || {}, { 面部: '', 身材: '', 上装: '', 下装: '', 鞋履: '', 饰品: '', 外貌: '', 穿搭: '', 强化外显: '' });
    s.Player.角色构建 = deepFill(s.Player.角色构建 || {}, createDefaultBuild());
    if ((s.Player.角色构建.特殊技能 === undefined || s.Player.角色构建.特殊技能 === null) && s.Player.角色构建.大招 !== undefined && s.Player.角色构建.大招 !== null) {
      s.Player.角色构建.特殊技能 = s.Player.角色构建.大招;
    }
    if (Object.prototype.hasOwnProperty.call(s.Player.角色构建, '大招')) {
      delete s.Player.角色构建.大招;
    }
    if (s.Player.角色构建.特殊技能 && typeof s.Player.角色构建.特殊技能 === 'object') {
      s.Player.角色构建.特殊技能 = normalizeBuildItem(s.Player.角色构建.特殊技能, 'special');
    }
    if (s.Player.角色构建.强化装具 && typeof s.Player.角色构建.强化装具 === 'object') {
      s.Player.角色构建.强化装具 = normalizeBuildItem(s.Player.角色构建.强化装具, 'augmentGear');
    }
    if (!Array.isArray(s.Player.角色构建.特长)) s.Player.角色构建.特长 = [];
    if (!Array.isArray(s.Player.角色构建.负面特质)) s.Player.角色构建.负面特质 = [];
    if (s.Player.倒地裁定 === undefined) s.Player.倒地裁定 = null;
    if (s.Player.财务与保障 && s.Player.财务与保障.载具 && typeof s.Player.财务与保障.载具 === 'object') {
      const veh = s.Player.财务与保障.载具;
      if (veh.停放备注 === undefined || veh.停放备注 === null) veh.停放备注 = '';
      if (!veh.型号 || veh.型号 === '无') {
        veh.型号 = '无';
        veh.容量布局 = '';
        veh.总容量 = 0;
        veh.距离态 = '无载具';
        veh.人物在旁 = false;
      } else {
        const spec = resolveVehicleSpec(veh.型号, veh.容量布局, veh.总容量);
        veh.容量布局 = spec.dsl;
        veh.总容量 = spec.total;
        if (veh.人物在旁 === undefined || veh.人物在旁 === null) veh.人物在旁 = (veh.距离态 !== '同节点远离' && veh.距离态 !== '异地');
        const curRaw = String((s.FieldState && s.FieldState.所在节点) || '');
        const parkedRaw = String(veh.当前停放节点 || '');
        const curCode = resolveNodeCode(curRaw);
        const parkedCode = resolveNodeCode(parkedRaw);
        const curNode = curCode || curRaw.split(' ')[0];
        const parked = parkedCode || parkedRaw.split(' ')[0];
        const samePlace = !!(parked && curNode && (curCode && parkedCode ? curCode === parkedCode : parked === curNode));
        if (!samePlace) {
          veh.距离态 = '异地';
          veh.人物在旁 = false;
        } else if (veh.人物在旁 === false || veh.距离态 === '同节点远离') {
          veh.距离态 = '同节点远离';
          veh.人物在旁 = false;
        } else {
          veh.距离态 = '车旁';
          veh.人物在旁 = true;
        }
      }
      reconcileVehicleCargo(s);
    }
    reconcileSafehouseCargo(s, { onlyIfInvalid: true });

    s.Career = s.Career || { 当前态: '独身单兵', 编内档案: {}, 退隐与托管: { 托管中公司: null, 叛逃通缉记录: [] } };
    s.Career.编内档案 = deepFill(s.Career.编内档案 || {}, { 组织ID: null, 职级: '无', 职衔: '', 周薪SDU: 0, 功绩: 0, 雇主代缴保单: false, 权限等级: 0, 公发装备ID列表: [], 上次发薪分钟: nowMin });

    s.Social = s.Social || { 通讯录: [] };
    if (!s.Social.势力声望 || typeof s.Social.势力声望 !== 'object' || Array.isArray(s.Social.势力声望)) s.Social.势力声望 = {};
    if (!s.Social.动态势力 || typeof s.Social.动态势力 !== 'object' || Array.isArray(s.Social.动态势力)) s.Social.动态势力 = {};

    s.PMC = deepFill(s.PMC || {}, {
      已注册: false,
      托管中: false,
      名称: '未注册',
      牌照号: '',
      经营资金池SDU: 0,
      据点: [],
      活跃合同: [],
      批发订单队列: [],
      兵源池: [],
      外派队列: [],
      上次发薪分钟: nowMin
    });

    s.BlackSite = deepFill(s.BlackSite || {}, createBlackSiteDefaults());
    s.Economy = deepFill(s.Economy || {}, createEconomyDefaults(nowMin));
    if (!s.Economy.contractRep || typeof s.Economy.contractRep !== 'object' || Array.isArray(s.Economy.contractRep)) s.Economy.contractRep = {};
    s.RuntimeOps = deepFill(s.RuntimeOps || {}, { 最近回执队列: [], 结算锁: null, 数据版本: DATA_VERSION, 交易记录: [], 改装记录: [], 已归档情报: [], 已搜寻容器: {}, 搜寻记录: [], 开局已完成: true });
    if (!Array.isArray(s.RuntimeOps.已归档情报)) s.RuntimeOps.已归档情报 = [];
    delete s.RuntimeOps.出击; delete s.RuntimeOps.出击记录;  
    if (!s.RuntimeOps.已搜寻容器 || typeof s.RuntimeOps.已搜寻容器 !== 'object' || Array.isArray(s.RuntimeOps.已搜寻容器)) s.RuntimeOps.已搜寻容器 = {};
    if (!Array.isArray(s.RuntimeOps.搜寻记录)) s.RuntimeOps.搜寻记录 = [];
    if (Array.isArray(s.RuntimeOps.最近回执队列) && s.RuntimeOps.最近回执队列.length > 12) s.RuntimeOps.最近回执队列.length = 12;

    const prevVer = Number(s.RuntimeOps.数据版本) || 1;

     
    const L = s.Player.生命与防护 || {};
    [['头盔', HELMETS], ['护甲', ARMORS]].forEach(([k, tbl]) => {
      const g = L[k];
      if (!g || !g.id || !tbl[g.id]) return;
      const d = tbl[g.id];
      g.等级 = d.av;
      const rawMax = (g.上限 !== null && g.上限 !== undefined && g.上限 !== '' && Number.isFinite(+g.上限)) ? +g.上限 : d.durability;
      g.上限 = Math.max(0, Math.min(d.durability, rawMax));
      const rawCur = (g.耐久 !== null && g.耐久 !== undefined && g.耐久 !== '' && Number.isFinite(+g.耐久)) ? +g.耐久 : 0;
      g.耐久 = Math.max(0, Math.min(g.上限, rawCur));
    });

     
    syncCollectionBoundary(s);

     
    s.Inventory.Items = Array.isArray(s.Inventory.Items) ? s.Inventory.Items : [];
    const extra = [];
    s.Inventory.Items.forEach(it => {
      if (!it || !it.id) return;
      const def = ITEM_DB[it.id];
      if (!def) {
        it.w = it.w || 1;
        it.h = it.h || 1;
        return;
      }
      const full = fullDur(def);
      if (!full) return;
      if (def.cat === 'armor' || def.cat === 'helmet') {
        const rm = (it.durMax !== null && it.durMax !== undefined && it.durMax !== '' && Number.isFinite(+it.durMax)) ? +it.durMax : full;
        it.durMax = Math.max(0, Math.min(full, rm));
        const rc = (it.dur !== null && it.dur !== undefined && it.dur !== '' && Number.isFinite(+it.dur)) ? +it.dur : it.durMax;
        it.dur = Math.max(0, Math.min(it.durMax, rc));
      } else {
        const rc = (it.dur !== null && it.dur !== undefined && it.dur !== '' && Number.isFinite(+it.dur)) ? +it.dur : full;
        it.dur = Math.max(0, Math.min(full, rc));
      }
      if ((it.qty || 1) > 1) {
        for (let i = 1; i < it.qty; i++) extra.push({ src: it, def });
        it.qty = 1;
      }
    });
    extra.forEach(({ src, def }) => {
      const order = [src.container].concat(CARRY, ['载具货箱', '安全屋储物', '组织或公司库']);
      let slot = findSlotIn(s, order, def.w, def.h, null);
      if (!slot) {
         
        const safeSlot = NS.findSlot(s, '安全屋储物', def.w, def.h, null);
        if (safeSlot) slot = Object.assign({ container: '安全屋储物' }, safeSlot);
      }
      if (slot) {
        s.Inventory.Items.push(makeItem(src.id, slot.container, 1, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
      } else {
        s.Economy.pendingPickups = Array.isArray(s.Economy.pendingPickups) ? s.Economy.pendingPickups : [];
        s.Economy.pendingPickups.push({ id: src.id, qty: 1, reason: '旧档叠放拆分溢出暂存', at: nowMin });
      }
    });

     
    s.Inventory.Weapons = Array.isArray(s.Inventory.Weapons) ? s.Inventory.Weapons : [];
    s.Inventory.Weapons.forEach(w => {
      if (!w) return;
      if (!NS.isSignatureWeapon(w)) delete w.img;
      const wpDef = w.platformId && NS.CATALOG.WEAPONS[w.platformId];
      if (wpDef && wpDef.caliber) w.caliber = wpDef.caliber;
      else if (typeof w.caliber === 'string' && /mm$/.test(w.caliber)) w.caliber = w.caliber.replace(/mm$/, '');
      normalizeWeaponDurability(w);
    });

     
    syncCollectionBoundary(s);

    if (prevVer < 5 && s.Economy.lastProcessedAt == null) s.Economy.lastProcessedAt = nowMin;
    s.RuntimeOps.数据版本 = DATA_VERSION;
    return s;
  };

  function syncCollectionBoundary(s) {
    if (!s || !s.Inventory) return s;
    if (!Array.isArray(s.Inventory.Items)) s.Inventory.Items = [];
    if (!Array.isArray(s.Inventory.Collection)) s.Inventory.Collection = [];

     
    let hasCollectionInItems = false;
    for (let i = 0; i < s.Inventory.Items.length; i++) {
      const it = s.Inventory.Items[i];
      if (!it || !it.id || NS.isCollectionItem(it.id)) {
        hasCollectionInItems = true;
        break;
      }
    }
    if (hasCollectionInItems) {
      s.Inventory.Items = s.Inventory.Items.filter(it => {
        if (!it || !it.id) return false;
        if (!NS.isCollectionItem(it.id)) return true;
        collectAdd(s, it.id, it.qty || 1, {
          uid: it.uid,
          dur: it.dur,
          durMax: it.durMax,
          dirty: it.dirty,
          reservedBy: it.reservedBy
        });
        return false;
      });
    }

     
    const col = s.Inventory.Collection;
    let needsNorm = false;
    const seenUidQuick = new Set();
    const seenStackQuick = new Set();
    for (let i = 0; i < col.length; i++) {
      const e = col[i];
      if (!e || !e.id) { needsNorm = true; break; }
      const def = ITEM_DB[e.id];
      const full = fullDur(def);
      if (full && full > 0) {
        if (!e.uid || seenUidQuick.has(e.uid) || e.qty !== 1 || e.durMax == null || e.durMax <= 0 || e.durMax > full || e.dur == null || e.dur <= 0 || e.dur > e.durMax) {
          needsNorm = true;
          break;
        }
        seenUidQuick.add(e.uid);
      } else {
        if ((e.qty || 0) <= 0 || (!e.reservedBy && seenStackQuick.has(e.id))) {
          needsNorm = true;
          break;
        }
        if (!e.reservedBy) seenStackQuick.add(e.id);
      }
    }
    if (needsNorm) {
      const nextCol = [];
      const seenUids = new Set();
      const stackMap = Object.create(null);
      for (let i = 0; i < col.length; i++) {
        const e = col[i];
        if (!e || !e.id) continue;
        const def = ITEM_DB[e.id];
        const full = fullDur(def);
        if (full && full > 0) {
          const count = Math.floor(e.qty != null ? e.qty : 1);
          if (count <= 0) continue;
          const durMax = (e.durMax != null && Number.isFinite(+e.durMax) && +e.durMax > 0) ? Math.min(full, +e.durMax) : full;
          const rawDur = (e.dur != null && Number.isFinite(+e.dur)) ? +e.dur : durMax;
          const dur = Math.max(0, Math.min(durMax, rawDur));
          if (dur <= 0) continue;
          const firstUid = (e.uid && !seenUids.has(e.uid)) ? String(e.uid) : nextUid('col');
          seenUids.add(firstUid);
          e.uid = firstUid;
          e.qty = 1;
          e.durMax = durMax;
          e.dur = dur;
          nextCol.push(e);
          for (let k = 1; k < count; k++) {
            const extraUid = nextUid('col');
            seenUids.add(extraUid);
            const copy = { uid: extraUid, id: e.id, qty: 1, dur, durMax };
            if (e.dirty) copy.dirty = true;
            if (e.reservedBy) copy.reservedBy = e.reservedBy;
            nextCol.push(copy);
          }
        } else {
          const qty = Math.floor(e.qty || 0);
          if (qty <= 0) continue;
          e.qty = qty;
          const stackKey = e.id + (e.dirty ? '|dirty' : '|clean');
          if (!e.reservedBy && stackMap[stackKey]) {
            stackMap[stackKey].qty += qty;
          } else {
            if (!e.uid || seenUids.has(e.uid)) e.uid = nextUid('col');
            seenUids.add(e.uid);
            if (!e.reservedBy) stackMap[stackKey] = e;
            nextCol.push(e);
          }
        }
      }
      s.Inventory.Collection = nextCol;
    }
    return s;
  }

   
  function syncStoryCareerUnlock(s) {
    if (!s) return s;
    const nowMin = (s.World && s.World.绝对时间 && Number.isFinite(+s.World.绝对时间.累计分钟)) ? +s.World.绝对时间.累计分钟 : 149615;
    if (s.Career && s.Career.编内档案 && s.Career.编内档案.组织ID) {
      const orgs = (NS.CATALOG && NS.CATALOG.META && NS.CATALOG.META.organizations) || [];
      const org = orgs.find(x => x && (x.id === s.Career.编内档案.组织ID || x.name === s.Career.编内档案.组织ID || x.shortName === s.Career.编内档案.组织ID));
      if (org) {
        s.Career.编内档案.组织ID = org.id;
        if (!s.Career.当前态 || s.Career.当前态 === '独身单兵') s.Career.当前态 = '编内干员';
        const r1 = (org.ranks && org.ranks[0]) || null;
        if (r1) {
          if (!s.Career.编内档案.职级 || s.Career.编内档案.职级 === '无') s.Career.编内档案.职级 = r1.code;
          if (!s.Career.编内档案.职衔) s.Career.编内档案.职衔 = r1.title;
          if (!s.Career.编内档案.周薪SDU) s.Career.编内档案.周薪SDU = r1.weeklySalary;
          if (!s.Career.编内档案.权限等级) s.Career.编内档案.权限等级 = r1.rank || 1;
          if (s.Career.编内档案.雇主代缴保单 == null) s.Career.编内档案.雇主代缴保单 = r1.insuranceTier !== 'none';
        }
        if (!s.Career.编内档案.上次发薪分钟) s.Career.编内档案.上次发薪分钟 = nowMin;
      }
    }
    if (s.PMC && (s.PMC.已注册 || (s.PMC.牌照号 && String(s.PMC.牌照号).trim()))) {
      s.PMC.已注册 = true;
      if (!s.PMC.名称 || s.PMC.名称 === '未注册') {
        const opNm = (s.Player && s.Player.身份 && (s.Player.身份.呼号 || s.Player.身份.本名)) || '阿斯帕拉';
        s.PMC.名称 = `${opNm}防务`;
      }
      if (!s.PMC.牌照号 || !String(s.PMC.牌照号).trim()) {
        s.PMC.牌照号 = `ASPARA-PMC-${String(100000 + (nowMin % 899999))}`;
      }
      if (!s.PMC.上次发薪分钟) s.PMC.上次发薪分钟 = nowMin;
      if (!s.PMC.托管中 && s.Career && s.Career.当前态 !== '自建PMC') s.Career.当前态 = '自建PMC';
    }
    return s;
  }

  function sanitizeStateInvariants(st) {
    if (!st || typeof st !== 'object') return st;
    if (st.World && typeof st.World === 'object') {
      st.World.难度 = normalizeDifficulty(st.World.难度);
    }
    const P = st.Player;
    if (P && typeof P === 'object') {
      const L = P.生命与防护;
      if (L && typeof L === 'object') {
        if (L.HP && typeof L.HP === 'object') {
          const maxHp = Math.max(1, Number.isFinite(Number(L.HP.最大)) ? Number(L.HP.最大) : 100);
          const curHp = Number.isFinite(Number(L.HP.当前)) ? Number(L.HP.当前) : maxHp;
          L.HP.最大 = maxHp;
          L.HP.当前 = Math.max(0, Math.min(maxHp, curHp));
        }
        ['护甲', '头盔'].forEach(k => {
          const g = L[k];
          if (!g || typeof g !== 'object') return;
          const cap = Number.isFinite(Number(g.上限)) ? Math.max(0, Number(g.上限)) : 0;
          const cur = Number.isFinite(Number(g.耐久)) ? Number(g.耐久) : 0;
          g.上限 = cap;
          g.耐久 = Math.max(0, Math.min(cap, cur));
        });
      }
      const bld = P.角色构建;
      if (bld && typeof bld === 'object') {
        if ((bld.特殊技能 === undefined || bld.特殊技能 === null) && bld.大招 !== undefined && bld.大招 !== null) {
          bld.特殊技能 = normalizeBuildItem(bld.大招, 'special');
        }
        if (Object.prototype.hasOwnProperty.call(bld, '大招')) {
          delete bld.大招;
        }
      }
    }
    return st;
  }

  function keepCivilianContact(st) {
    const team = st.Squad && st.Squad.成员;
    const member = Array.isArray(team) && team.find(m => m && m.id === 'EX12');
    if (!member) return;
    st.Social = st.Social || {};
    if (!Array.isArray(st.Social.通讯录)) st.Social.通讯录 = [];
    let c = st.Social.通讯录.find(x => x && x.id === 'EX12');
    if (!c) {
      c = { id: 'EX12', name: '火花', relation: member.relation || '熟识' };
      st.Social.通讯录.push(c);
    }
    c.faction = '灰区独立主播';
    c.note = String(c.note || '').replace(/，擅长侦察，惯用Vector-49。?$/, '');
    if (!c.note.includes('非战斗人员')) c.note += '非战斗人员，仅为私人联系人。';
    st.Squad.成员 = team.filter(m => !m || m.id !== 'EX12');
  }

  function ready(st) {
    if (st?.FieldState) st.FieldState.办理事项 ??= [];
    if (st) keepCivilianContact(st);
    if (st && (!st.RuntimeOps || st.RuntimeOps.数据版本 !== DATA_VERSION || !st.BlackSite || !st.Economy)) NS.normalizeState(st);
    if (st) sanitizeStateInvariants(st);
    if (st && st.Inventory) syncCollectionBoundary(st);
    if (st?.RuntimeOps && Array.isArray(st.Inventory?.Items) && st.RuntimeOps.堆叠版本 !== 2) { splitOver(st); st.RuntimeOps.堆叠版本 = 2; }
    if (st) syncStoryCareerUnlock(st);
    return st;
  }

   function isPresetGreetingFloor0() {
    let text = '';
    try {
      const getMsgs = NS.hostApi('getChatMessages');
      if (getMsgs) {
        const m0 = getMsgs(0);
        const first = Array.isArray(m0) ? m0[0] : m0;
        if (first && typeof first.message === 'string') text = first.message;
      }
    } catch (_) {}
    if (!text) {
      try {
        const stCtx = NS.hostApi('getContext') || (hostWin && hostWin.SillyTavern && typeof hostWin.SillyTavern.getContext === 'function' ? hostWin.SillyTavern.getContext.bind(hostWin.SillyTavern) : null);
        if (stCtx) {
          const c = stCtx();
          const m0 = c && Array.isArray(c.chat) ? c.chat[0] : null;
          if (m0 && typeof m0.mes === 'string') text = m0.mes;
        }
      } catch (_) {}
    }
    return text && !text.includes('[FE2049_INIT]') && text.includes('2049年4月14日，21:35') ? text : '';
  }

   
  NS.createBlankPreOpeningState = function createBlankPreOpeningState() {
    const s = NS.createCleanOpeningState();
    s.World.绝对时间 = { 年: 0, 月: 0, 日: 0, 时: 0, 分: 0, 累计分钟: 0 };
    s.World.天气 = '';
    s.FieldState.所在大区 = '';
    s.FieldState.所在节点 = '';
    s.FieldState.秩序层级 = '';
    s.FieldState.行踪状态 = '待入档';
    s.Career.当前态 = '未入档';
    s.Player.身份 = { 呼号: '', 本名: '', 性别: '', 年龄: '', 出身: '', 出身类型: '', 背景备注: '' };
    s.Player.装备 = { 胸挂: null, 背包: null };
    s.Player.信息终端 = { 状态: '无', 型号: '', 入手途径: '' };
    s.Player.财务与保障 = {
      个人现金SDU: 0,
      商业信用: 0,
      街头恶名: 0,
      白十字保单: { 档位: '无', 生效中: false, 到期日: '' },
      安全屋: { 档位: '无', 节点ID: '', 位置: '', 容量布局: null, 总容量: 0, 备注: '', 当前在屋内: false },
      载具: { 型号: '无', 容量布局: '', 总容量: 0, 当前停放节点: '', 人物在旁: false, 距离态: '无载具', 停放备注: '' }
    };
    s.Inventory = { Collection: [], Weapons: [], Items: [] };
    s.RuntimeOps.开局已完成 = false;
    return s;
  };

  function createInitialStateForHost() {
    const preset = isPresetGreetingFloor0();
    if (preset) {
      const s = NS.createDefaultState(), f = s.FieldState;
      const intro = preset.slice(0, 180);
      const isBlackIron = intro.includes('黑铁');
      const isRedAnchor = intro.includes('红锚自由港');
      if (isBlackIron) {
        f.所在节点 = 'L26 黑铁私人军械与改枪工坊';
        f.所在大区 = 'R3 格奥尔基老城';
        f.秩序层级 = 'Tier 2 秩序';
        f.行踪状态 = '安全日常';
        if (s.Player.财务与保障?.载具) {
          Object.assign(s.Player.财务与保障.载具, { 当前停放节点: 'L26', 人物在旁: true, 距离态: '车旁' });
        }
      } else if (isRedAnchor) {
        f.所在节点 = 'L41 红锚自由港三号旧货栈';
        f.所在大区 = 'R4 红锚自由港';
        f.秩序层级 = 'Tier 2 缓冲灰带';
        f.行踪状态 = '隐蔽渗透';
        if (s.Player.财务与保障?.载具) {
          Object.assign(s.Player.财务与保障.载具, { 当前停放节点: 'L41', 人物在旁: true, 距离态: '车旁' });
        }
      } else {
        f.所在节点 = 'L30 海鸥公寓 402 单间';
        f.所在大区 = 'R3 格奥尔基老城';
        f.秩序层级 = 'Tier 2 秩序';
        f.行踪状态 = '安全日常';
        if (s.Player.财务与保障) {
          s.Player.财务与保障.安全屋 = { 档位: '海鸥公寓 402 单间', 节点ID: 'L30', 位置: 'L30 海鸥公寓 402 单间', 容量布局: [[10, 6]], 总容量: 60, 备注: '预设开场安全屋', 当前在屋内: true };
        }
        if (s.Player.财务与保障?.载具) {
          Object.assign(s.Player.财务与保障.载具, { 当前停放节点: 'L30', 人物在旁: false, 距离态: '同节点远离' });
        }
      }
      Object.assign(s.World.绝对时间, { 年: 2049, 月: 4, 日: 14, 时: 21, 分: 35 });
      s.RuntimeOps = s.RuntimeOps || {};
      s.RuntimeOps.预设开场白 = true;
      s.RuntimeOps.开局已完成 = true;
      return s;
    }
    
    return NS.createBlankPreOpeningState();
  }

  NS.prepareGame = ready;
  NS.initialGame = createInitialStateForHost;
  NS.validateContacts = keepCivilianContact;
  

  NS.itemDef = id => {
    let d = ITEM_DB[id];
    if (!d && typeof id === 'string' && id.startsWith('ATT:') && NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') {
      try { NS.gunsmith.registerItems(); } catch (_) {}
      d = ITEM_DB[id];
    }
    if (d && (!d.storageClass || typeof d.gridless !== 'boolean')) {
      const isCol = NS.isCollectionItem(d);
      d.storageClass = isCol ? 'collection' : 'grid';
      d.gridless = isCol;
    }
    return d;
  };
  const CLABEL = c => (c === '腰封腿包' ? '口袋' : c === '安全屋储物' ? '安全屋' : c === '组织或公司库' ? '组织/公司库' : c);
  const DEF_FALLBACK = it => ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1, name: it.id || '未知物品', kg: 0.1, price: 0 };

   
  const stackMax = def => (!def || !def.perRound ? 1 : def.quality === '红' ? 20 : 60);
  NS.stackMax = id => stackMax(typeof id === 'string' ? NS.itemDef(id) : id);
   
  function splitOver(s, container) {
    let n = 0;
    for (const it of (s.Inventory?.Items || []).slice()) {
      if (!it || it.reservedBy || !it.container || (container && it.container !== container)) continue;
      const def = ITEM_DB[it.id], cap = def ? stackMax(def) : Infinity;
      if (!def || fullDur(def) || def.gridless || !((Number(it.qty) || 1) > cap)) continue;
      while (it.qty > cap) {
        const slot = NS.findSlot(s, it.container, def.w, def.h, null);
        if (!slot) break;
        let k = 1; while (s.Inventory.Items.some(x => x.uid === `${it.uid}_${k}`)) k++;
        const { uid, qty, pouch, x, y, w, h, rot, container: at, id, ...rest } = it, part = Math.min(cap, it.qty - cap);
        s.Inventory.Items.push(makeItem(id, at, part, { ...rest, uid: `${uid}_${k}`, pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
        it.qty -= part; n++;
      }
    }
    return n;
  }
  function canStack(a, b) {
    const def = a && ITEM_DB[a.id];
    return !!(b && a !== b && a.uid !== b.uid && a.id === b.id && isStackableDef(def) && !a.reservedBy && !b.reservedBy && !!a.dirty === !!b.dirty && !a.broken && !b.broken);
  }
   
  function pourStack(s, from, to) {
    const n = Math.min(Number(from.qty) || 0, stackMax(ITEM_DB[from.id]) - (Number(to.qty) || 0));
    if (n <= 0) return 0;
    to.qty = (Number(to.qty) || 0) + n; from.qty -= n;
    if (from.qty <= 0) s.Inventory.Items = s.Inventory.Items.filter(i => i !== from);
    return n;
  }
   
  NS.stackAt = function stackAt(s, uid, container, pouchId, x, y) {
    const it = s.Inventory.Items.find(i => i.uid === uid);
    return it && s.Inventory.Items.find(i => i.container === container && i.pouch === pouchId && x >= i.x && x < i.x + i.w && y >= i.y && y < i.y + i.h
      && canStack(it, i) && (Number(i.qty) || 0) < stackMax(ITEM_DB[i.id])) || null;
  };
  function mergeStacks(s, container) {
    let n = 0;
    for (const to of s.Inventory.Items.filter(i => i.container === container).sort((a, b) => (Number(b.qty) || 0) - (Number(a.qty) || 0))) {
      if (!s.Inventory.Items.includes(to)) continue;
      for (const from of s.Inventory.Items.filter(i => i.container === container && canStack(i, to)).sort((a, b) => (Number(a.qty) || 0) - (Number(b.qty) || 0))) {
         
        if ((Number(from.qty) || 0) <= (Number(to.qty) || 0) && pourStack(s, from, to)) n++;
      }
    }
    return n;
  }

  NS.moveItem = function moveItem(uid, container, pouchId, x, y, rotate) {
    const s = NS.getState();
    const it = s.Inventory.Items.find(i => i.uid === uid);
    if (!it) return { ok: false, msg: '物品不存在。' };
    if (!NS.containerAccessible(s, it.container)) return { ok: false, msg: `当前位置无法存取${CLABEL(it.container)}。` };
    if (!NS.containerAccessible(s, container)) return { ok: false, msg: `当前位置无法存取${CLABEL(container)}。` };
    const same = NS.stackAt(s, uid, container, pouchId, x, y);
    if (same) {
      pourStack(s, it, same);
      const left = s.Inventory.Items.includes(it) ? it.qty : 0;
      NS.saveState(s);
      return { ok: true, merged: true, left, msg: left ? `已叠满 ${same.qty}，原处还剩 ${left}。` : `已叠到一起，共 ${same.qty}。` };
    }
    const def = DEF_FALLBACK(it);
    const curW = it.w || def.w || 1, curH = it.h || def.h || 1;
    const baseW = def.w || (it.rot ? curH : curW);
    const baseH = def.h || (it.rot ? curW : curH);
    const preferRot = rotate ? !it.rot : !!it.rot;
    const placed = tryPlaceAt(s, uid, container, pouchId, x, y, baseW, baseH, preferRot);
    if (!placed) return { ok: false, msg: '目标位置放不下。' };
    Object.assign(it, { container, pouch: placed.pouch, x: placed.x, y: placed.y, w: placed.w, h: placed.h, rot: placed.rot });
    NS.saveState(s);
    return { ok: true, rotated: placed.autoRotated };
  };

  NS.rotateItem = function rotateItem(uid) {
    const s = NS.getState();
    const it = s.Inventory.Items.find(i => i.uid === uid);
    if (!it || it.w === it.h) return { ok: false, msg: '' };
    if (NS.canPlace(s, uid, it.container, it.pouch, it.x, it.y, it.h, it.w)) {
      Object.assign(it, { w: it.h, h: it.w, rot: !it.rot });
      NS.saveState(s);
      return { ok: true };
    }
     
    const slot = NS.findSlot(s, it.container, it.h, it.w, uid);
    if (slot && slot.w === it.h) {
      Object.assign(it, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: !it.rot });
      NS.saveState(s);
      return { ok: true };
    }
    return { ok: false, msg: '转向后没有足够空间。' };
  };

  NS.autoSort = function autoSort(container) {
    const s = NS.getState();
    if (!NS.containerAccessible(s, container)) return NS.saveState(s, `当前位置无法存取${CLABEL(container)}。`);
     
    const joined = mergeStacks(s, container), apart = splitOver(s, container);
    const snapshotItems = clone(s.Inventory.Items);
    const snapshotWeapons = clone(s.Inventory.Weapons || []);
    const wList = (s.Inventory.Weapons || []).filter(w => w && w.位置 === container && w.pouch);
    const list = s.Inventory.Items.filter(i => i.container === container);
    wList.forEach(w => { w.pouch = null; });
    list.forEach(i => { i.pouch = null; });
    wList.sort((a, b) => NS.weaponFootprint(b).cells - NS.weaponFootprint(a).cells || String(a.wId).localeCompare(String(b.wId)));
    list.sort((a, b) => (b.w * b.h) - (a.w * a.h) || String(a.id).localeCompare(String(b.id)));
    wList.forEach(w => {
      const fp = NS.weaponFootprint(w);
      const slot = NS.findSlot(s, container, fp.w, fp.h, w.wId);
      if (slot) Object.assign(w, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot });
    });
    wList.filter(w => !w.pouch).forEach(w => {
      const fp = NS.weaponFootprint(w);
      const cand = ['战术背包', '载具货箱', '安全屋储物', '组织或公司库', '战术胸挂'].filter(c => c !== container && weaponAllowedInContainer(w, c));
      const alt = findSlotIn(s, cand, fp.w, fp.h, w.wId);
      if (alt) Object.assign(w, { 位置: alt.container, 槽位: '格位', pouch: alt.pouch, x: alt.x, y: alt.y, w: alt.w, h: alt.h, rot: alt.rot });
    });
    list.forEach(it => {
      const def = DEF_FALLBACK(it);
      const slot = NS.findSlot(s, container, def.w, def.h, it.uid);
      if (slot) Object.assign(it, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot });
    });
    list.filter(i => !i.pouch).forEach(it => {
      const def = DEF_FALLBACK(it);
      const alt = findSlotIn(s, CARRY.concat(['载具货箱', '安全屋储物', '组织或公司库']).filter(c => c !== container), def.w, def.h, it.uid);
      if (alt) Object.assign(it, { container: alt.container, pouch: alt.pouch, x: alt.x, y: alt.y, w: alt.w, h: alt.h, rot: alt.rot });
    });
    if (list.some(i => !i.pouch) || wList.some(w => !w.pouch)) {
      s.Inventory.Items = snapshotItems;
      s.Inventory.Weapons = snapshotWeapons;
      return NS.saveState(s, `${CLABEL(container)}空间碎片过多，${joined ? '零散的子弹已叠到一起，其余' : '已'}保持原排布未丢弃物品。`);
    }
    return NS.saveState(s, `${CLABEL(container)}已整理${joined ? '，零散的子弹已叠到一起' : ''}${apart ? '，叠过头的已拆开' : ''}。`);
  };

   
  function reflowContainer(s, container, fallbackOrder) {
    const wList = (s.Inventory.Weapons || []).filter(w => w && w.位置 === container && w.pouch);
    const list = s.Inventory.Items.filter(i => i.container === container);
    wList.forEach(w => { w.pouch = null; });
    list.forEach(i => { i.pouch = null; });
    wList.sort((a, b) => NS.weaponFootprint(b).cells - NS.weaponFootprint(a).cells || String(a.wId).localeCompare(String(b.wId)));
    list.sort((a, b) => (b.w * b.h) - (a.w * a.h) || String(a.id).localeCompare(String(b.id)));
    const moved = [];
    wList.forEach(w => {
      const fp = NS.weaponFootprint(w);
      if (weaponAllowedInContainer(w, container)) {
        const slot = NS.findSlot(s, container, fp.w, fp.h, w.wId);
        if (slot) {
          Object.assign(w, { 位置: container, 槽位: '格位', pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot });
          return;
        }
      }
      const allowedFb = (fallbackOrder || []).filter(c => weaponAllowedInContainer(w, c));
      const alt = findSlotIn(s, allowedFb, fp.w, fp.h, w.wId);
      if (alt) {
        Object.assign(w, { 位置: alt.container, 槽位: '格位', pouch: alt.pouch, x: alt.x, y: alt.y, w: alt.w, h: alt.h, rot: alt.rot });
        moved.push(`${NS.weaponLabel(w)}→${CLABEL(alt.container)}`);
      }
    });
    list.forEach(it => {
      const def = DEF_FALLBACK(it);
      const slot = NS.findSlot(s, container, def.w, def.h, it.uid);
      if (slot) { Object.assign(it, { container, pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }); return; }
      const alt = findSlotIn(s, fallbackOrder, def.w, def.h, it.uid);
      if (alt) { Object.assign(it, { container: alt.container, pouch: alt.pouch, x: alt.x, y: alt.y, w: alt.w, h: alt.h, rot: alt.rot }); moved.push(`${def.name}→${CLABEL(alt.container)}`); }
    });
    return { lost: wList.filter(w => !w.pouch).concat(list.filter(i => !i.pouch)), moved };
  }

   
  NS.equipContainerGear = function equipContainerGear(kind, gearId) {
    const s0 = NS.getState();
    if (s0.FieldState && s0.FieldState.行踪状态 === '交火中') return { ok: false, msg: '交火中无法更换穿戴装备。', moved: 0, dropped: 0 };
    const s = clone(s0);
    const isRig = kind === 'rig' || kind === '胸挂' || kind === '战术胸挂';
    const table = isRig ? RIGS : BAGS;
    const container = isRig ? '战术胸挂' : '战术背包';
    if (!table[gearId]) return { ok: false, msg: '未找到对应装备型号。' };
    if (isRig) s.Player.装备.胸挂 = gearId; else s.Player.装备.背包 = gearId;
    const fb = (isRig ? ['战术背包', '腰封腿包'] : ['战术胸挂', '腰封腿包']).concat(['载具货箱', '安全屋储物', '组织或公司库']);
    const r = reflowContainer(s, container, fb);
    if (r.lost.length) {
      const names = r.lost.slice(0, 3).map(i => (i.wId ? NS.weaponLabel(i) : DEF_FALLBACK(i).name)).join('、');
      const msg = `换装取消：${r.lost.length} 件物品无处安放（${names}）。`;
      NS.saveState(s0, msg);
      return { ok: false, msg, moved: 0, dropped: 0 };
    }
    const g = table[gearId];
    const extra = r.moved.length ? `，超出部分转存：${r.moved.slice(0, 4).join('、')}${r.moved.length > 4 ? '等' : ''}` : '';
    const msg = `已换装${isRig ? '胸挂' : '背包'}：${g.name}（${g.total} 格）${extra}。`;
    NS.saveState(s, msg);
    return { ok: true, msg, moved: r.moved.length, dropped: 0 };
  };
  NS.equipRig = rigId => NS.equipContainerGear('rig', rigId);
  NS.equipBag = bagId => NS.equipContainerGear('bag', bagId);

   
  const SLOT_OF_CAT = { helmet: '头盔', armor: '护甲', rig: '胸挂', bag: '背包', terminal: '终端' };
  NS.equipSlotOf = id => SLOT_OF_CAT[(ITEM_DB[id] || {}).cat] || null;
  const STORE_ORDER = ['战术背包', '战术胸挂', '腰封腿包', '载具货箱', '安全屋储物', '组织或公司库'];
  const isTerminalIntact = T => !!(T && T.状态 === '完好' && T.型号);
  const isTerminalBroken = T => !!(T && T.状态 && T.状态 !== '完好' && T.状态 !== '无');

  function currentGear(s, slot) {
    const P = s.Player, L = P.生命与防护;
    if (slot === '头盔' || slot === '护甲') { const g = L[slot]; return g && g.id ? { id: g.id, dur: g.耐久, durMax: g.上限 } : null; }
    if (slot === '终端') {
      const T = P.信息终端 || {};
      if (!T.状态 || T.状态 === '无' || (!T.型号 && !isTerminalBroken(T))) return null;
      return { id: (T.型号 && ITEM_DB[T.型号]) ? T.型号 : 'TERM_OLDTOWN', broken: isTerminalBroken(T) };
    }
    const id = slot === '胸挂' ? P.装备.胸挂 : P.装备.背包;
    return id ? { id } : null;
  }
  function setGear(s, slot, gear) {
    const P = s.Player, L = P.生命与防护;
    if (slot === '头盔' || slot === '护甲') {
      if (!gear) { L[slot] = { id: null, 等级: 0, 耐久: 0, 上限: 0 }; return; }
      const d = ITEM_DB[gear.id];
      if (!d) return;
      L[slot] = { id: gear.id, 等级: d.av, 耐久: gear.dur, 上限: gear.durMax };
      return;
    }
    if (slot === '终端') {
      P.信息终端 = gear
        ? { 状态: gear.broken ? '损坏' : '完好', 型号: gear.id, 入手途径: gear.broken ? '损坏旧机' : '更换终端' }
        : { 状态: '无', 型号: '', 入手途径: '' };
      return;
    }
    if (slot === '胸挂') P.装备.胸挂 = gear ? gear.id : null; else P.装备.背包 = gear ? gear.id : null;
  }
  function placeGearItem(s, gear, prefer) {
    const def = ITEM_DB[gear.id];
    if (!def) return null;
    const extra = gear.durMax != null ? { dur: gear.dur, durMax: gear.durMax } : {};
    if (gear.broken) extra.broken = true;
    if (prefer && NS.containerAccessible(s, prefer.c) && NS.canPlace(s, null, prefer.c, prefer.p, prefer.x, prefer.y, def.w, def.h)) {
      const it = makeItem(gear.id, prefer.c, 1, Object.assign({ pouch: prefer.p, x: prefer.x, y: prefer.y }, extra));
      s.Inventory.Items.push(it); return it;
    }
    const slot = findSlotIn(s, STORE_ORDER, def.w, def.h, null);
    if (!slot) return null;
    const it = makeItem(gear.id, slot.container, 1, Object.assign({ pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }, extra));
    s.Inventory.Items.push(it); return it;
  }

  NS.equipItem = function equipItem(uid, draft) {
    const s0 = draft || NS.getState();
    if (s0.FieldState && s0.FieldState.行踪状态 === '交火中') return { ok: false, msg: '交火中无法更换穿戴装备。' };
    const s = clone(s0);
    const it = s.Inventory.Items.find(i => i.uid === uid);
    if (!it) return { ok: false, msg: '物品不存在。' };
    const def = ITEM_DB[it.id];
    if (!def) return { ok: false, msg: '未知物品，无法穿戴。' };
    const slot = SLOT_OF_CAT[def.cat];
    if (!slot) return { ok: false, msg: `${def.name}不是可穿戴装备。` };
    if (!NS.containerAccessible(s, it.container)) return { ok: false, msg: `当前位置无法存取${CLABEL(it.container)}。` };
    const wasOpen = isTerminalIntact(s0.Player.信息终端);
    const itemBroken = slot === '终端' && !!(it.broken || it.id === 'M111');
    const spot = { c: it.container, p: it.pouch, x: it.x, y: it.y };
    const old = currentGear(s, slot);
    const oldName = old ? ((ITEM_DB[old.id] && ITEM_DB[old.id].name) || old.id) : '';
    s.Inventory.Items = s.Inventory.Items.filter(i => i.uid !== uid);
    setGear(s, slot, def.cat === 'armor' || def.cat === 'helmet'
      ? { id: it.id, dur: it.dur, durMax: it.durMax }
      : slot === '终端'
        ? { id: it.id, broken: itemBroken }
        : { id: it.id });
    let moved = [];
    const cont = slot === '胸挂' ? '战术胸挂' : slot === '背包' ? '战术背包' : null;
     
    const keepSpot = old && spot.c !== cont;
    if (keepSpot && !placeGearItem(s, old, spot)) return { ok: false, msg: `换装取消：卸下的${oldName}没有地方存放。` };
    if (cont) {
      const r = reflowContainer(s, cont, STORE_ORDER.filter(c => c !== cont));
      if (r.lost.length) return { ok: false, msg: `换装取消：新${slot}装不下原有物品，且其它容器也没有空间。` };
      moved = r.moved;
    }
    if (old && !keepSpot && !placeGearItem(s, old, null)) return { ok: false, msg: `换装取消：卸下的${oldName}没有地方存放。` };
    let msg;
    if (slot === '终端') {
      const oldTail = old ? `，${oldName}${old.broken ? '（损坏）' : ''}已收起` : '';
      msg = itemBroken
        ? `已换回损坏的「${def.name}」，信息终端已离线，需修复后方可使用${oldTail}。`
        : !wasOpen
          ? `已换用完好终端「${def.name}」，终端功能已直接解锁上线${oldTail}。`
          : `已更换当前终端为「${def.name}」${oldTail}。`;
      s.RuntimeOps = s.RuntimeOps || {};
      s.RuntimeOps.事件回执 = Array.isArray(s.RuntimeOps.事件回执) ? s.RuntimeOps.事件回执 : [];
      s.RuntimeOps.事件回执.push({ tag: '终端', text: msg, 已注入: false });
      if (s.RuntimeOps.事件回执.length > 30) s.RuntimeOps.事件回执 = s.RuntimeOps.事件回执.slice(-30);
    } else {
      const durTxt = def.cat === 'armor' || def.cat === 'helmet' ? `（${def.av} 级，耐久 ${it.dur}/${it.durMax}）` : `（${((slot === '胸挂' ? RIGS : BAGS)[it.id] || {}).total || 0} 格）`;
      msg = `已换上${def.name}${durTxt}${old ? `，${oldName}已收起` : ''}${moved.length ? `；转存 ${moved.length} 件` : ''}。`;
    }
    if (draft) Object.assign(draft,s);
    else if(slot==='终端'&&NS.assets){
      NS.assets.record(s,{ok:true,msg},{op:'换装终端',key:it.id,source:'按钮'});
      NS.saveState(s);
    }else NS.saveState(s, msg);
    return { ok: true, msg };
  };

  NS.unequipGear = function unequipGear(slot, target) {
    const s0 = NS.getState();
    if (s0.FieldState && s0.FieldState.行踪状态 === '交火中') return { ok: false, msg: '交火中无法卸下穿戴装备。' };
    const s = clone(s0);
    const old = currentGear(s, slot);
    if (!old) return { ok: false, msg: `${slot}栏位是空的。` };
    const oldName = (ITEM_DB[old.id] && ITEM_DB[old.id].name) || old.id;
    setGear(s, slot, null);
    if (slot === '胸挂' || slot === '背包') {
      const cont = slot === '胸挂' ? '战术胸挂' : '战术背包';
      if (target && target.c === cont) return { ok: false, msg: `不能把${slot}放进它自己里面。` };
      const wList = (s.Inventory.Weapons || []).filter(w => w && w.位置 === cont && w.pouch);
      wList.forEach(w => { w.pouch = null; });
      for (const w of wList) {
        const fp = NS.weaponFootprint(w);
        const cand = STORE_ORDER.filter(c => c !== cont && weaponAllowedInContainer(w, c));
        const sl = findSlotIn(s, cand, fp.w, fp.h, w.wId);
        if (!sl) return { ok: false, msg: `卸下取消：${slot}里的枪械「${NS.weaponLabel(w)}」没有地方转移。` };
        Object.assign(w, { 位置: sl.container, 槽位: '格位', pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot });
      }
      const list = s.Inventory.Items.filter(i => i.container === cont);
      list.forEach(i => { i.container = null; i.pouch = null; });
      for (const i of list) {
        const d = DEF_FALLBACK(i);
        const sl = findSlotIn(s, STORE_ORDER.filter(c => c !== cont), d.w, d.h, i.uid);
        if (!sl) return { ok: false, msg: `卸下取消：${slot}里的物品没有地方转移。` };
        Object.assign(i, { container: sl.container, pouch: sl.pouch, x: sl.x, y: sl.y, w: sl.w, h: sl.h, rot: sl.rot });
      }
    }
    if (!placeGearItem(s, old, target || null)) return { ok: false, msg: `卸下取消：${oldName}没有地方存放。` };
    const msg = slot === '终端'
      ? (old.broken ? `已卸下损坏的${oldName}。` : `已卸下${oldName}，信息终端已离线。`)
      : `已卸下${oldName}。`;
    NS.saveState(s, msg);
    return { ok: true, msg };
  };

  NS.findAccessibleTerminals = function findAccessibleTerminals(state) {
    const s = state || NS.getState();
    const items = (s.Inventory && s.Inventory.Items) || [];
    const out = [];
    for (const i of items) {
      if (!i || i.broken) continue;
      const def = ITEM_DB[i.id];
      if (!def || def.cat !== 'terminal') continue;
      if (!NS.containerAccessible(s, i.container)) continue;
      out.push({
        uid: i.uid,
        id: i.id,
        name: def.name,
        container: i.container,
        containerLabel: CLABEL(i.container),
        img: def.img || '',
        price: def.price || 0,
        quality: def.quality || '蓝'
      });
    }
    out.sort((a, b) => (CARRY.includes(b.container) ? 1 : 0) - (CARRY.includes(a.container) ? 1 : 0) || (b.price - a.price));
    return out;
  };

   
  function collectAdd(state, id, qty, extra) {
    const C = (state.Inventory.Collection = Array.isArray(state.Inventory.Collection) ? state.Inventory.Collection : []);
    const def = ITEM_DB[id];
    const count = Math.max(1, Math.floor(qty || 1));
    const full = fullDur(def);
    const opt = extra && typeof extra === 'object' ? extra : {};
    if (full && full > 0) {
      const added = [];
      for (let i = 0; i < count; i++) {
        const durMax = (opt.durMax != null && Number.isFinite(+opt.durMax) && +opt.durMax > 0) ? Math.min(full, +opt.durMax) : full;
        const rawDur = (opt.dur != null && Number.isFinite(+opt.dur)) ? +opt.dur : durMax;
        const dur = Math.max(0, Math.min(durMax, rawDur));
        if (dur <= 0) continue;
        const entry = {
          uid: (i === 0 && opt.uid) ? String(opt.uid) : nextUid('col'),
          id,
          qty: 1,
          dur,
          durMax
        };
        if (opt.dirty) entry.dirty = true;
        if (opt.reservedBy) entry.reservedBy = opt.reservedBy;
        C.push(entry);
        added.push(entry);
      }
      return added[0] ? Object.assign({ collection: true }, added[0]) : null;
    }
    let e = C.find(x => x && x.id === id && !x.reservedBy && !!x.dirty === !!opt.dirty);
    if (!e) { e = { id, qty: 0 }; if (opt.dirty) e.dirty = true; C.push(e); }
    if (!e.uid) e.uid = nextUid('col');
    e.qty = (e.qty || 0) + count;
    return Object.assign({ collection: true }, e);
  }

   
  const HAND_SLOTS = ['主武器1', '主武器2', '副武器'];
  const RACK_SLOTS = ['载具货箱', '安全屋储物', '组织或公司库'];
  const CARRY_GUN_CONTAINERS = ['战术背包', '战术胸挂'];
  const isSidearm = w => /^(pistol|revolver)$/.test(w.archetype || '');
  NS.weaponLabel = w => (w ? (NS.isSignatureWeapon(w) ? String(w.name) : w.platformId || w.name) : '');
  NS.weaponFits = (w, slot) => !!w && w.family !== 'MELEE' && (slot === '副武器' ? isSidearm(w) : HAND_SLOTS.includes(slot) && !isSidearm(w));

  function clearWeaponGrid(w) {
    if (!w) return;
    delete w.pouch;
    delete w.x;
    delete w.y;
    delete w.w;
    delete w.h;
    delete w.rot;
  }

  function placeWeaponInContainerGrid(s, w, container) {
    if (!weaponAllowedInContainer(w, container)) return null;
    const fp = NS.weaponFootprint(w);
    const slot = NS.findSlot(s, container, fp.w, fp.h, w.wId);
    if (!slot) return null;
    w.位置 = container;
    w.槽位 = '格位';
    w.pouch = slot.pouch;
    w.x = slot.x;
    w.y = slot.y;
    w.w = slot.w;
    w.h = slot.h;
    w.rot = slot.rot;
    return slot;
  }

  NS.moveWeaponToGrid = function moveWeaponToGrid(wId, container, pouchId, x, y, preferRot) {
    const s = clone(NS.getState());
    const w = (s.Inventory.Weapons || []).find(item => item && item.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器随身携带，无需放入容器格位。' };
    const inCombat = !!(s.FieldState && s.FieldState.行踪状态 === '交火中');
    if (inCombat) {
      if (w.位置 !== '持握' && !CARRY_GUN_CONTAINERS.includes(w.位置)) return { ok: false, msg: '交火中无法从非随身仓库取放枪械。' };
      if (!CARRY_GUN_CONTAINERS.includes(container)) return { ok: false, msg: '交火中无法将枪械存入非随身仓库。' };
    }
    if (w.位置 !== '持握' && !NS.containerAccessible(s, w.位置)) return { ok: false, msg: `当前位置无法存取${CLABEL(w.位置)}。` };
    if (!NS.containerAccessible(s, container)) return { ok: false, msg: `当前位置无法存取${CLABEL(container)}。` };
    const fp = NS.weaponFootprint(w);
    if (!weaponAllowedInContainer(w, container)) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，无法放入${CLABEL(container)}。` };
    const placed = tryPlaceAt(s, wId, container, pouchId, x, y, fp.w, fp.h, !!preferRot);
    if (!placed) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，该仓位空间不足。` };
    w.位置 = container;
    w.槽位 = '格位';
    w.pouch = placed.pouch;
    w.x = placed.x;
    w.y = placed.y;
    w.w = placed.w;
    w.h = placed.h;
    w.rot = placed.rot;
    const msg = `「${NS.weaponLabel(w)}」已放入${CLABEL(container)}（${placed.w}×${placed.h} 格${placed.autoRotated ? '，已自动转向适配' : ''}）。`;
    NS.saveState(s, msg);
    return { ok: true, msg, rotated: placed.autoRotated };
  };

  NS.stowWeaponToContainer = function stowWeaponToContainer(arg0, arg1, arg2) {
    const isDraft = !!(arg0 && typeof arg0 === 'object' && arg0.Inventory);
    const s = isDraft ? arg0 : clone(NS.getState());
    const wId = isDraft ? arg1 : arg0;
    const container = isDraft ? arg2 : arg1;
    const w = (s.Inventory.Weapons || []).find(item => item && item.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器随身携带，无需放入容器格位。' };
    const inCombat = !!(s.FieldState && s.FieldState.行踪状态 === '交火中');
    if (inCombat) {
      if (w.位置 !== '持握' && !CARRY_GUN_CONTAINERS.includes(w.位置)) return { ok: false, msg: '交火中无法从非随身仓库取放枪械。' };
      if (!CARRY_GUN_CONTAINERS.includes(container)) return { ok: false, msg: '交火中无法将枪械存入非随身仓库。' };
    }
    if (w.位置 !== '持握' && !NS.containerAccessible(s, w.位置)) return { ok: false, msg: `当前位置无法存取${CLABEL(w.位置)}。` };
    if (!NS.containerAccessible(s, container)) return { ok: false, msg: `当前位置无法存取${CLABEL(container)}。` };
    const fp = NS.weaponFootprint(w);
    if (!weaponAllowedInContainer(w, container)) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，无法放入${CLABEL(container)}。` };
    const slot = placeWeaponInContainerGrid(s, w, container);
    if (!slot) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，${CLABEL(container)}空间不足。` };
    const msg = `「${NS.weaponLabel(w)}」已收纳进${CLABEL(container)}（${slot.w}×${slot.h} 格${slot.rot ? '，已自动竖放' : ''}）。`;
    if (!isDraft) NS.saveState(s, msg);
    return { ok: true, msg, weapon: w, container, x: slot.x, y: slot.y };
  };

  NS.rotateWeapon = function rotateWeapon(wId) {
    const s = clone(NS.getState());
    const w = (s.Inventory.Weapons || []).find(item => item && item.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    if (w.位置 === '持握' || !w.pouch) return { ok: false, msg: '该武器当前不在容器格位中，无法旋转。' };
    if (!NS.containerAccessible(s, w.位置)) return { ok: false, msg: `当前位置无法存取${CLABEL(w.位置)}。` };
    const fp = NS.weaponFootprint(w);
    const curW = w.w || (w.rot ? fp.h : fp.w);
    const curH = w.h || (w.rot ? fp.w : fp.h);
    const newRot = !w.rot;
    const newW = newRot ? fp.h : fp.w;
    const newH = newRot ? fp.w : fp.h;
    if (newW === curW && newH === curH) return { ok: false, msg: '正方形占格无需旋转。' };

    const layout = NS.containerLayout(s, w.位置);
    const curPouch = pouchOf(layout, w.pouch);
    let dest = null;
    if (curPouch && curPouch.w >= newW && curPouch.h >= newH) {
      const occ = occupancy(s, w.位置, w.pouch, wId);
      const tx = Number(w.x) || 0, ty = Number(w.y) || 0;
      if (fits(occ, tx, ty, newW, newH)) {
        dest = { pouch: w.pouch, x: tx, y: ty };
      } else {
        const cx = Math.max(0, Math.min(tx, curPouch.w - newW));
        const cy = Math.max(0, Math.min(ty, curPouch.h - newH));
        if (fits(occ, cx, cy, newW, newH)) dest = { pouch: w.pouch, x: cx, y: cy };
      }
    }
    if (!dest && layout) {
      for (const p of layout.pouches) {
        if (p.w < newW || p.h < newH) continue;
        const occ = occupancy(s, w.位置, p.id, wId);
        for (let py = 0; py <= p.h - newH && !dest; py++) {
          for (let px = 0; px <= p.w - newW && !dest; px++) {
            if (fits(occ, px, py, newW, newH)) dest = { pouch: p.id, x: px, y: py };
          }
        }
        if (dest) break;
      }
    }
    if (!dest) return { ok: false, msg: `「${NS.weaponLabel(w)}」旋转为 ${newW}×${newH} 格后，${CLABEL(w.位置)}空间不足。` };
    w.pouch = dest.pouch;
    w.x = dest.x;
    w.y = dest.y;
    w.w = newW;
    w.h = newH;
    w.rot = newRot;
    const msg = `「${NS.weaponLabel(w)}」已旋转为 ${newW}×${newH} 格。`;
    NS.saveState(s, msg);
    return { ok: true, msg };
  };

  function moveWeapon(s, wId, slot) {
    const W = s.Inventory.Weapons, w = W.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    const inCombat = !!(s.FieldState && s.FieldState.行踪状态 === '交火中');
    if (inCombat && w.位置 !== '持握' && !CARRY_GUN_CONTAINERS.includes(w.位置)) {
      return { ok: false, msg: '交火中来不及从枪架换枪。' };
    }
    if (HAND_SLOTS.includes(slot)) {
      if (!NS.weaponFits(w, slot)) return { ok: false, msg: `${NS.weaponLabel(w)}不能放进${slot}。` };
      if (w.位置 !== '持握' && !NS.containerAccessible(s, w.位置)) return { ok: false, msg: `当前位置无法存取${CLABEL(w.位置)}。` };
      const old = W.find(x => x !== w && x.位置 === '持握' && x.槽位 === slot);
      const from = { pos: w.位置, slot: w.槽位, hadGrid: !!w.pouch };
      w.位置 = '持握';
      w.槽位 = slot;
      clearWeaponGrid(w);
      if (old) {
        if (from.pos === '持握') {
          if (!NS.weaponFits(old, from.slot)) return { ok: false, msg: `${NS.weaponLabel(old)}不能换到${from.slot}。` };
          old.槽位 = from.slot;
          clearWeaponGrid(old);
        } else {
          const placedBack = placeWeaponInContainerGrid(s, old, from.pos);
          if (!placedBack) {
            if (RACK_SLOTS.includes(from.pos)) {
              old.位置 = from.pos;
              old.槽位 = '枪架';
              clearWeaponGrid(old);
            } else {
              const altContainers = ['战术背包', '载具货箱', '安全屋储物', '组织或公司库', '战术胸挂']
                .filter(c => c !== from.pos && NS.containerAccessible(s, c) && weaponAllowedInContainer(old, c));
              let movedOld = false;
              for (const ac of altContainers) {
                if (placeWeaponInContainerGrid(s, old, ac)) { movedOld = true; break; }
              }
              if (!movedOld) {
                return { ok: false, msg: `无法换枪：换下的「${NS.weaponLabel(old)}」在${CLABEL(from.pos)}与可用仓库中均没有足够空间。` };
              }
            }
          }
        }
      }
      return { ok: true, msg: old ? `${NS.weaponLabel(w)}换到${slot}，${NS.weaponLabel(old)}${from.pos === '持握' ? `换到${from.slot}` : `放回${CLABEL(old.位置)}`}。` : `${NS.weaponLabel(w)}已装到${slot}。` };
    }
    if (CARRY_GUN_CONTAINERS.includes(slot)) {
      if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器随身携带。' };
      if (w.位置 !== '持握' && !NS.containerAccessible(s, w.位置)) return { ok: false, msg: `当前位置无法存取${CLABEL(w.位置)}。` };
      if (!NS.containerAccessible(s, slot)) return { ok: false, msg: `当前位置无法存取${CLABEL(slot)}。` };
      const fp = NS.weaponFootprint(w);
      if (!weaponAllowedInContainer(w, slot)) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，无法放入${CLABEL(slot)}。` };
      const gridSlot = placeWeaponInContainerGrid(s, w, slot);
      if (!gridSlot) return { ok: false, msg: `「${w.name || NS.weaponLabel(w)}」占 ${fp.w}×${fp.h} 格，${CLABEL(slot)}空间不足。` };
      return { ok: true, msg: `${NS.weaponLabel(w)}已收纳进${CLABEL(slot)}（${gridSlot.w}×${gridSlot.h} 格）。` };
    }
    if (!RACK_SLOTS.includes(slot)) return { ok: false, msg: '无效的位置。' };
    if (inCombat) return { ok: false, msg: '交火中无法将枪械存入仓库。' };
    if (!NS.containerAccessible(s, slot)) return { ok: false, msg: `当前位置无法存取${CLABEL(slot)}。` };
    if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器随身携带。' };
    const gridSlot = placeWeaponInContainerGrid(s, w, slot);
    if (gridSlot) return { ok: true, msg: `${NS.weaponLabel(w)}已放入${CLABEL(slot)}（${gridSlot.w}×${gridSlot.h} 格）。` };
    w.位置 = slot;
    w.槽位 = '枪架';
    clearWeaponGrid(w);
    return { ok: true, msg: `${NS.weaponLabel(w)}已放进${CLABEL(slot)}枪架。` };
  }
  NS.moveWeapon = function (wId, slot) {
    const s = JSON.parse(JSON.stringify(NS.getState()));
    const r = moveWeapon(s, wId, slot);
    if (r.ok) NS.saveState(s, r.msg);
    return r;
  };

  function weaponMetaFromPlatform(platformId) {
    const p = (NS.CATALOG.WEAPONS || {})[platformId];
    if (!p) return { archetype: 'ar', family: 'WEST_AR', classTag: '压制', caliber: '5.56x45', magMax: 30, tier: 1 };
    const f = p.family;
    let archetype = 'ar', family = 'WEST_AR', classTag = '压制';
    if (f === 'pistol') { archetype = platformId === 'M49-Magnum' ? 'revolver' : 'pistol'; family = 'INDEP'; classTag = '快拔'; }
    else if (f === 'pdw') { archetype = 'smg'; family = 'INDEP'; classTag = '缠斗'; }
    else if (f === 'qbz') { archetype = platformId === 'QBU-241' ? 'dmr' : 'qbz'; family = 'EAST_QBZ'; classTag = platformId === 'QBU-241' ? '致命瞄准' : '压制'; }
    else if (f === 'ak') {
      if (platformId === 'SVCh-49' || platformId === 'VSSM Vintorez') { archetype = 'dmr'; classTag = '致命瞄准'; }
      else if (platformId === 'RPK-49') { archetype = 'lmg'; classTag = '火力泼洒'; }
      else { archetype = 'ak'; classTag = '压制'; }
      family = 'WARSAW_AK';
    } else if (f === 'ar_sig') {
      archetype = platformId === 'SR-25M4' ? 'dmr' : 'ar';
      family = 'WEST_AR';
      classTag = platformId === 'SR-25M4' ? '致命瞄准' : '压制';
    } else if (f === 'dmr') {
      archetype = 'dmr';
      family = (platformId === 'OP-SKS' || platformId === 'VSSM Vintorez') ? 'WARSAW_AK' : 'WEST_AR';
      classTag = '致命瞄准';
    } else if (f === 'battle_rifle') {
      archetype = platformId === 'Mk14 Mod 1 EBR' ? 'dmr' : 'ar';
      family = 'WEST_AR';
      classTag = platformId === 'Mk14 Mod 1 EBR' ? '致命瞄准' : '压制';
    }
    else if (f === 'sniper') { archetype = 'sniper'; family = 'INDEP'; classTag = '致命瞄准'; }
    else if (f === 'shotgun') { archetype = 'shotgun'; family = 'INDEP'; classTag = '近距爆发'; }
    else if (f === 'lmg') { archetype = 'lmg'; family = 'WEST_AR'; classTag = '火力泼洒'; }
    return { archetype, family, classTag, caliber: p.caliber || '5.56x45', magMax: p.mag_cap || 30, tier: p.tier || 1 };
  }

  function pickDefaultAmmoForCaliber(caliber) {
    if (!caliber) return '';
    const norm = String(caliber).replace(/mm$/, '');
    const keys = Object.keys(AMMO_DB).filter(k => AMMO_DB[k].cal === norm || AMMO_DB[k].cal === caliber);
    if (!keys.length) return '';
    const rank = { 蓝: 1, 紫: 2, 绿: 3, 金: 4, 红: 5 };
    keys.sort((a, b) => (rank[AMMO_DB[a].quality] || 9) - (rank[AMMO_DB[b].quality] || 9));
    return keys[0];
  }

  NS.addWeapon = function addWeapon(state, platformIdOrDef, preferLocation) {
    if (!state || !state.Inventory) return null;
    state.Inventory.Weapons = Array.isArray(state.Inventory.Weapons) ? state.Inventory.Weapons : [];
    const W = state.Inventory.Weapons;
    let src = null;
    let sig = null;
    if (typeof platformIdOrDef === 'string') {
      if ((NS.CATALOG.SIG_WEAPONS || {})[platformIdOrDef]) {
        sig = NS.CATALOG.SIG_WEAPONS[platformIdOrDef];
        const matchedPlat = (sig.platformId && (NS.CATALOG.WEAPONS || {})[sig.platformId])
          ? sig.platformId
          : (Object.keys(NS.CATALOG.WEAPONS || {}).find(pid => sig.name.includes(pid)) || 'HK-437');
        src = { platformId: matchedPlat, name: sig.name, sigCode: sig.code, img: sig.img, tier: sig.tier };
      } else {
        src = { platformId: platformIdOrDef, name: platformIdOrDef };
      }
    } else if (platformIdOrDef && typeof platformIdOrDef === 'object') {
      src = Object.assign({}, platformIdOrDef);
      if (src.sigCode && (NS.CATALOG.SIG_WEAPONS || {})[src.sigCode]) {
        sig = NS.CATALOG.SIG_WEAPONS[src.sigCode];
        if (!src.platformId && sig.platformId) src.platformId = sig.platformId;
        if (!src.img) src.img = sig.img;
        if (!src.name) src.name = sig.name;
        if (src.tier == null && sig.tier != null) src.tier = sig.tier;
      }
    }
    if (!src || !src.platformId) return null;

    const meta = weaponMetaFromPlatform(src.platformId);
    const caliber = src.caliber ? String(src.caliber).replace(/mm$/, '') : meta.caliber;
    const ammoId = (src.ammoId && AMMO_DB[src.ammoId]) ? src.ammoId : pickDefaultAmmoForCaliber(caliber);
    const magMax = src.magMax != null ? src.magMax : meta.magMax;
    const w = Object.assign({
      wId: src.wId || ('W_' + (Date.now() % 1e7).toString(36) + (uidSeq++).toString(36)),
      槽位: '枪架',
      位置: '安全屋储物',
      platformId: src.platformId,
      name: src.name || src.platformId,
      tier: src.tier != null ? src.tier : (meta.tier || 1),
      archetype: src.archetype || meta.archetype,
      family: src.family || meta.family,
      classTag: src.classTag || meta.classTag,
      caliber,
      ammoId,
      magCur: src.magCur != null ? Math.min(magMax, src.magCur) : magMax,
      magMax,
      dur: src.dur != null ? src.dur : 100,
      durMax: src.durMax != null ? src.durMax : 100,
      roundsFired: src.roundsFired != null ? src.roundsFired : 0,
      attachments: src.attachments !== undefined ? src.attachments : null,
      calib: src.calib !== undefined ? src.calib : { fore: 0, weight: 0, cheek: 0, gas: 0 }
    }, sig ? { sigCode: sig.code, img: sig.img } : {});
    normalizeWeaponDurability(w);
    if (src.sigCode) w.sigCode = src.sigCode;
    if (src.img && NS.isSignatureWeapon(w)) w.img = src.img; else delete w.img;

    const slotTaken = sl => W.some(x => x.位置 === '持握' && x.槽位 === sl);
    if (preferLocation && RACK_SLOTS.includes(preferLocation)) {
      w.位置 = preferLocation; w.槽位 = '枪架';
    } else if (preferLocation && HAND_SLOTS.includes(preferLocation) && NS.weaponFits(w, preferLocation) && !slotTaken(preferLocation)) {
      w.位置 = '持握'; w.槽位 = preferLocation;
    } else {
      const handCand = isSidearm(w) ? ['副武器'] : ['主武器1', '主武器2'];
      const freeHand = handCand.find(sl => !slotTaken(sl));
      if (freeHand) {
        w.位置 = '持握'; w.槽位 = freeHand;
      } else {
        const rack = NS.containerAccessible(state, '安全屋储物') ? '安全屋储物'
          : NS.containerAccessible(state, '载具货箱') ? '载具货箱'
          : NS.containerAccessible(state, '组织或公司库') ? '组织或公司库'
          : '安全屋储物';
        w.位置 = rack; w.槽位 = '枪架';
      }
    }

    if (NS.gunsmith && NS.gunsmith.ensureBuild) NS.gunsmith.ensureBuild(w);
    W.push(w);
    return w;
  };

   
  const AMMO_PULL_ORDER = ['战术胸挂', '腰封腿包', '战术背包', '载具货箱', '安全屋储物', '组织或公司库'];
  function normCal(c) { return String(c || '').replace(/mm$/i, '').toLowerCase(); }
  function _unloadWeaponInState(s, w) {
    if (!w) return { ok: false, msg: '未找到枪械。' };
    if (!(w.位置 === '持握' || NS.containerAccessible(s, w.位置))) return { ok: false, msg: `「${NS.weaponLabel(w)}」在${CLABEL(w.位置)}，当前无法操作。` };
    const cur = Math.max(0, Math.floor(w.magCur || 0));
    if (cur <= 0) return { ok: true, unloaded: 0, msg: `「${NS.weaponLabel(w)}」弹匣已空。` };
    const aid = w.ammoId;
    if (!aid || !ITEM_DB['AMMO:' + aid]) {
      w.magCur = 0;
      return { ok: true, unloaded: cur, msg: `已清空「${NS.weaponLabel(w)}」弹匣 ${cur} 发。` };
    }
    const added = NS.addItem(s, 'AMMO:' + aid, cur, '战术胸挂', { allowStash: true });
    if (!added) return { ok: false, msg: `随身与可用仓库空间不足，无法退回 ${cur} 发 ${AMMO_DB[aid]?.name || aid}。` };
    w.magCur = 0;
    return { ok: true, unloaded: cur, ammoId: aid, msg: `已从「${NS.weaponLabel(w)}」退弹 ${cur} 发 ${AMMO_DB[aid]?.name || aid}。` };
  }
  NS.unloadWeapon = function unloadWeapon(wIdOrState, maybeWId) {
    const hasState = wIdOrState && typeof wIdOrState === 'object' && wIdOrState.Inventory;
    const s = hasState ? wIdOrState : clone(NS.getState());
    const wId = hasState ? maybeWId : wIdOrState;
    const w = (s.Inventory.Weapons || []).find(x => x.wId === wId);
    const r = _unloadWeaponInState(s, w);
    if (r.ok && !hasState && r.unloaded > 0) NS.saveState(s, r.msg);
    return r;
  };
  NS.loadAmmoToWeapon = function loadAmmoToWeapon(wIdOrState, ammoIdOrWId, maybeAmmoId) {
    const hasState = wIdOrState && typeof wIdOrState === 'object' && wIdOrState.Inventory;
    const s = hasState ? wIdOrState : clone(NS.getState());
    const wId = hasState ? ammoIdOrWId : wIdOrState;
    const targetAmmoId = hasState ? maybeAmmoId : ammoIdOrWId;
    const w = (s.Inventory.Weapons || []).find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '未找到枪械。' };
    if (w.family === 'MELEE' || !w.caliber) return { ok: false, msg: '近战武器无法装弹。' };
    if (!(w.位置 === '持握' || NS.containerAccessible(s, w.位置))) return { ok: false, msg: `「${NS.weaponLabel(w)}」在${CLABEL(w.位置)}，当前无法操作。` };
    const aid = String(targetAmmoId || w.ammoId || '').replace(/^AMMO:/, '');
    const ad = AMMO_DB[aid];
    if (!ad) return { ok: false, msg: `未知弹药：${aid || '未指定'}。` };
    if (normCal(ad.cal) !== normCal(w.caliber)) return { ok: false, msg: `${ad.name} 口径（${ad.cal}）与「${NS.weaponLabel(w)}」（${w.caliber}）不符。` };
    const magMax = Math.max(1, Math.floor(w.magMax || 30));
    const switching = !!(w.ammoId && w.ammoId !== aid && (w.magCur || 0) > 0);
    if (!switching && (w.magCur || 0) >= magMax) return { ok: true, loaded: 0, msg: `「${NS.weaponLabel(w)}」已满膛（${w.magCur}/${magMax}）。` };

    const itemId = 'AMMO:' + aid;
    let hasTargetAmmo = false;
    for (const cont of AMMO_PULL_ORDER) {
      if (!NS.containerAccessible(s, cont)) continue;
      if ((s.Inventory.Items || []).some(i => i && i.id === itemId && i.container === cont && !i.reservedBy && i.qty > 0)) {
        hasTargetAmmo = true;
        break;
      }
    }
    if (!hasTargetAmmo) {
      if (switching) return { ok: false, msg: `背包与可用仓库中没有 ${ad.name}，已取消换弹。` };
      return { ok: false, msg: `随身与可用仓库中没有可用的 ${ad.name}。` };
    }
    let unloadedNote = '';
    if (switching) {
      const ur = _unloadWeaponInState(s, w);
      if (!ur.ok) return ur;
      if (ur.unloaded > 0) unloadedNote = `（已退回原弹药 ${ur.unloaded} 发）`;
    }
    const need = magMax - Math.max(0, Math.floor(w.magCur || 0));
    let pulled = 0;
    for (const cont of AMMO_PULL_ORDER) {
      if (pulled >= need) break;
      if (!NS.containerAccessible(s, cont)) continue;
      const stacks = (s.Inventory.Items || []).filter(i => i && i.id === itemId && i.container === cont && !i.reservedBy && i.qty > 0);
      for (const st of stacks) {
        if (pulled >= need) break;
        const take = Math.min(need - pulled, st.qty);
        NS.consumeItem(s, st.uid, take);
        pulled += take;
      }
    }
    if (pulled <= 0) {
      if (switching) return { ok: false, msg: `背包与可用仓库中没有 ${ad.name}，已取消换弹。` };
      return { ok: false, msg: `随身与可用仓库中没有可用的 ${ad.name}。` };
    }
    w.ammoId = aid;
    w.magCur = Math.min(magMax, Math.max(0, Math.floor(w.magCur || 0)) + pulled);
    const msg = `为「${NS.weaponLabel(w)}」装填 ${ad.name} ${pulled} 发（${w.magCur}/${magMax}）${unloadedNote}。`;
    if (!hasState) NS.saveState(s, msg);
    return { ok: true, loaded: pulled, magCur: w.magCur, magMax, ammoId: aid, msg };
  };

  NS.removeWeapon = function removeWeapon(state, wId) {
    if (!state || !state.Inventory || !Array.isArray(state.Inventory.Weapons)) return null;
    const idx = state.Inventory.Weapons.findIndex(w => w && w.wId === wId);
    if (idx < 0 || state.Inventory.Weapons[idx].reservedBy) return null;
    return state.Inventory.Weapons.splice(idx, 1)[0];
  };

  function isStackableDef(def) {
    if (!def || def.gridless) return false;
    if (fullDur(def)) return false;
    return !!def.perRound;
  }

  function findSlotInWithOpts(state, order, w, h, ignoreUid, remoteStash) {
    for (const c of order) {
      if (!remoteStash && !NS.containerAccessible(state, c)) continue;
      if (remoteStash && c === '组织或公司库' && !NS.containerAccessible(state, c)) continue;
      const slot = NS.findSlot(state, c, w, h, ignoreUid);
      if (slot) return Object.assign({ container: c }, slot);
    }
    return null;
  }

   
  NS.addItem = function addItem(state, id, qty, prefer, extra) {
    let def = ITEM_DB[id];
    if (!def && typeof id === 'string' && id.startsWith('ATT:') && NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') {
      try { NS.gunsmith.registerItems(); } catch (_) {}
      def = ITEM_DB[id];
    }
    if (!def || !state || !state.Inventory) return null;
    const count = Math.max(1, Math.floor(qty || 1));
    if (NS.isCollectionItem(def)) return collectAdd(state, id, count, extra);

    const opt = extra || {};
    const allowStash = !!opt.allowStash || prefer === '载具货箱' || prefer === '安全屋储物' || prefer === '组织或公司库';
    const remoteStash = !!opt.remoteStash;
    const rawOrder = [prefer, '战术背包', '战术胸挂', '腰封腿包'].concat(allowStash ? ['载具货箱', '安全屋储物', '组织或公司库'] : []);
    const order = rawOrder.filter((c, i, a) => c && a.indexOf(c) === i);
    const cleanExtra = Object.assign({}, opt);
    delete cleanExtra.allowStash;
    delete cleanExtra.remoteStash;

     
    if (fullDur(def) || !isStackableDef(def)) {
      const added = [];
      for (let i = 0; i < count; i++) {
        const slot = findSlotInWithOpts(state, order, def.w, def.h, null, remoteStash);
        if (!slot) {
          const addedUids = new Set(added.map(x => x.uid));
          state.Inventory.Items = state.Inventory.Items.filter(x => !addedUids.has(x.uid));
          return null;
        }
        const it = makeItem(id, slot.container, 1, Object.assign({}, cleanExtra, i && cleanExtra.uid ? { uid: `${cleanExtra.uid}_${i}` } : {}, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
        state.Inventory.Items.push(it);
        added.push(it);
      }
      return added[0] || null;
    }

     
    const maxStack = stackMax(def);
    let rem = count;
    const mergePlan = [];
    const newItems = [];
    for (const c of order) {
      if (rem <= 0) break;
      if (!remoteStash && !NS.containerAccessible(state, c)) continue;
      if (remoteStash && c === '组织或公司库' && !NS.containerAccessible(state, c)) continue;
      const stacks = state.Inventory.Items.filter(it =>
        it.id === id &&
        it.container === c &&
        !it.reservedBy &&
        (it.qty || 0) < maxStack &&
        (!!it.dirty === !!cleanExtra.dirty)
      );
      for (const st of stacks) {
        if (rem <= 0) break;
        const room = maxStack - (st.qty || 0);
        const add = Math.min(room, rem);
        if (add > 0) {
          mergePlan.push({ item: st, add });
          rem -= add;
        }
      }
      while (rem > 0) {
        const slot = NS.findSlot(state, c, def.w, def.h, null);
        if (!slot) break;
        const chunk = Math.min(maxStack, rem);
        const it = makeItem(id, c, chunk, Object.assign({}, cleanExtra, newItems.length && cleanExtra.uid ? { uid: `${cleanExtra.uid}_${newItems.length}` } : {}, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
        state.Inventory.Items.push(it);
        newItems.push(it);
        rem -= chunk;
      }
    }

    if (rem > 0) {
      const newUids = new Set(newItems.map(x => x.uid));
      state.Inventory.Items = state.Inventory.Items.filter(x => !newUids.has(x.uid));
      return null;
    }

    mergePlan.forEach(p => { p.item.qty = (p.item.qty || 0) + p.add; });
    return newItems[newItems.length - 1] || (mergePlan.length ? mergePlan[mergePlan.length - 1].item : null);
  };

   
  function _placeItemInSingleContainer(state, id, qty, container, extra) {
    let def = ITEM_DB[id];
    if (!def && typeof id === 'string' && id.startsWith('ATT:') && NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') {
      try { NS.gunsmith.registerItems(); } catch (_) {}
      def = ITEM_DB[id];
    }
    if (!def || !state || !state.Inventory || !NS.containerLayout(state, container)) return null;
    const count = Math.max(1, Math.floor(qty || 1));
    const cleanExtra = Object.assign({}, extra || {});
    delete cleanExtra.allowStash;
    delete cleanExtra.remoteStash;

    if (fullDur(def) || !isStackableDef(def)) {
      const added = [];
      for (let i = 0; i < count; i++) {
        const slot = NS.findSlot(state, container, def.w, def.h, null);
        if (!slot) {
          const addedUids = new Set(added.map(x => x.uid));
          state.Inventory.Items = state.Inventory.Items.filter(x => !addedUids.has(x.uid));
          return null;
        }
        const it = makeItem(id, container, 1, Object.assign({}, cleanExtra, i && cleanExtra.uid ? { uid: `${cleanExtra.uid}_${i}` } : {}, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
        state.Inventory.Items.push(it);
        added.push(it);
      }
      return added[0] || null;
    }

    const maxStack = stackMax(def);
    let rem = count;
    const mergePlan = [];
    const newItems = [];
    const stacks = (state.Inventory.Items || []).filter(it =>
      it && it.id === id && it.container === container && !it.reservedBy && (it.qty || 0) < maxStack &&
      (!!it.dirty === !!cleanExtra.dirty)
    );
    for (const st of stacks) {
      if (rem <= 0) break;
      const room = maxStack - (st.qty || 0);
      const add = Math.min(room, rem);
      if (add > 0) { mergePlan.push({ item: st, add }); rem -= add; }
    }
    while (rem > 0) {
      const slot = NS.findSlot(state, container, def.w, def.h, null);
      if (!slot) break;
      const chunk = Math.min(maxStack, rem);
      const it = makeItem(id, container, chunk, Object.assign({}, cleanExtra, newItems.length && cleanExtra.uid ? { uid: `${cleanExtra.uid}_${newItems.length}` } : {}, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
      state.Inventory.Items.push(it);
      newItems.push(it);
      rem -= chunk;
    }
    if (rem > 0) {
      const newUids = new Set(newItems.map(x => x.uid));
      state.Inventory.Items = state.Inventory.Items.filter(x => !newUids.has(x.uid));
      return null;
    }
    mergePlan.forEach(p => { p.item.qty = (p.item.qty || 0) + p.add; });
    return newItems[newItems.length - 1] || (mergePlan.length ? mergePlan[mergePlan.length - 1].item : null);
  }

   
   
  NS.orderArea = function(tier) {
    const key = String(tier ?? '').normalize('NFKC').replace(/[\s_·-]/g,'').toUpperCase().replace(/^TIER/,'T');
     
    const lv = (key.match(/^T?(\d+)/) || [])[1] || '';
    if (lv === '1' || (!lv && /^(?:核心)?安全区/.test(key))) return 'T1';
    if ((lv === '2' || !lv) && /秩序|受控|管控/.test(key) && !/无|非|失|缺|没有|缓冲|灰|边缘|崩/.test(key)) return 'T2 秩序';
    return '';
  };
  NS.normalizeTracking = function(value) {
    const v = String(value ?? '').trim();
    if (['未被追踪','追踪解除','已解除追踪','已脱离战斗','脱离交火','已脱战','安全','日常','平静','休整','正常','未暴露','脱险','已脱险','脱离追踪','已脱离追踪','甩掉追兵','已甩掉追兵','已撤离'].includes(v)) return '安全日常';
    if (['潜行','潜入','隐蔽','渗透','潜伏','潜行中'].includes(v)) return '隐蔽渗透';
    if (['暴露','已暴露','暴露行踪'].includes(v)) return '行踪暴露';
    if (['交火','战斗','战斗中','交战中'].includes(v)) return '交火中';
    if (['被追踪中','遭追踪','追踪中','被跟踪','被追捕','遭追捕','被追击','通缉','被通缉','逃亡','逃逸'].includes(v)) return '被追踪';
    return v;
  };
   
  NS.canRegisterHome = state => NS.normalizeTracking(state?.FieldState?.行踪状态) !== '交火中';
   
   
  NS.areaOf = state => {
    const fs = state?.FieldState || {}, tier = String(fs.秩序层级 ?? '').normalize('NFKC').replace(/[\s_·-]/g, '').toUpperCase().replace(/^TIER/, 'T');
    const area = NS.orderArea(tier);
    if (area || (tier && tier !== 'T2')) return area;
    const code = resolveNodeCode(fs.所在节点);
    return code && !isLeavingNode(fs.所在节点) ? NS.orderArea(NODE_META[code]?.tier) : '';
  };
  NS.canBuyGun = function canBuyGun(state, opts) {
    const fs = state?.FieldState || {};
    if (NS.normalizeTracking(fs.行踪状态) === '交火中') return { ok: false, reason: '交火中买不了枪。' };
    if (NS.areaOf(state) || (opts?.base && NS.stashHere(state))) return { ok: true, reason: '' };
    return { ok: false, reason: '野外买不到枪，回到安全区或秩序区再买。' };
  };
  NS.canTerminalDeliver = function canTerminalDeliver(state) {
    const fs = (state && state.FieldState) || {};
    const tierLabel = String(fs.秩序层级 || '').trim() || '未知秩序层级';
    const act = NS.normalizeTracking(fs.行踪状态);
    if (act === '交火中' || fs.战斗信息?.交火中 === true) {
      return { ok: false, reason: '当前处于交火状态，无法经终端下单配送。', tierLabel };
    }
    if (act === '被追踪') {
      return { ok: false, reason: '当前处于被追踪状态，终端物流通道已锁止。', tierLabel };
    }
    if (typeof fs.可终端配送 === 'boolean') {
      return fs.可终端配送
        ? { ok: true, reason: '当前区域已开启终端物流配送。', tierLabel }
        : { ok: false, reason: '当前非秩序配送区（终端物流已封锁），无法经终端下单配送。', tierLabel };
    }
    const area = NS.areaOf(state);
    if (area) return { ok:true, reason:area + '，支持终端物流配送。', tierLabel };
    return { ok: false, reason: '当前非秩序配送区，无法经终端下单配送。', tierLabel };
  };

  NS.deliverTerminalPurchase = function deliverTerminalPurchase(state, payload) {
    if (!state || !state.Inventory || !payload) {
      return { ok: false, deliveredTo: null, label: '', msg: '无效的状态或投递参数。' };
    }
    const p = typeof payload === 'string' ? { id: payload, qty: 1 } : payload;
    const nowMin = (state.World && state.World.绝对时间 && Number(state.World.绝对时间.累计分钟)) || 0;
    const isWeaponPayload = p.kind === 'weapon' || !!p.weaponDef || !!p.sigCode ||
      (p.platformId && !ITEM_DB[p.platformId]) ||
      (p.id && !ITEM_DB[p.id] && !!((NS.CATALOG.WEAPONS || {})[p.id] || (NS.CATALOG.SIG_WEAPONS || {})[p.id]));

    const stashTarget = NS.containerLayout(state, '安全屋储物')
      ? '安全屋储物'
      : (NS.containerLayout(state, '组织或公司库') ? '组织或公司库' : null);

    if (isWeaponPayload) {
      const wInput = p.weaponDef || (p.sigCode ? Object.assign({}, p) : (p.platformId ? Object.assign({}, p) : p.id));
      let sig = null;
      let src = null;
      if (typeof wInput === 'string') {
        if ((NS.CATALOG.SIG_WEAPONS || {})[wInput]) {
          sig = NS.CATALOG.SIG_WEAPONS[wInput];
          src = { platformId: sig.platformId || 'HK-437', name: sig.name, sigCode: sig.code, img: sig.img, tier: sig.tier };
        } else {
          src = { platformId: wInput, name: wInput };
        }
      } else if (wInput && typeof wInput === 'object') {
        src = Object.assign({}, wInput);
        if (src.sigCode && (NS.CATALOG.SIG_WEAPONS || {})[src.sigCode]) {
          sig = NS.CATALOG.SIG_WEAPONS[src.sigCode];
          if (!src.platformId && sig.platformId) src.platformId = sig.platformId;
          if (!src.name) src.name = sig.name;
          if (!src.img) src.img = sig.img;
          if (src.tier == null && sig.tier != null) src.tier = sig.tier;
        }
        if (!src.platformId && src.id) src.platformId = src.id;
      }
      if (!src || !src.platformId) {
        return { ok: false, deliveredTo: null, label: '', msg: '无效的武器投递参数。' };
      }
      const meta = weaponMetaFromPlatform(src.platformId);
      const caliber = src.caliber ? String(src.caliber).replace(/mm$/, '') : meta.caliber;
      const ammoId = (src.ammoId && AMMO_DB[src.ammoId]) ? src.ammoId : pickDefaultAmmoForCaliber(caliber);
      const magMax = src.magMax != null ? src.magMax : meta.magMax;
      const w = Object.assign({
        wId: src.wId || ('W_' + (Date.now() % 1e7).toString(36) + (uidSeq++).toString(36)),
        槽位: '格位',
        位置: '战术背包',
        platformId: src.platformId,
        name: src.name || src.platformId,
        tier: src.tier != null ? src.tier : (meta.tier || 1),
        archetype: src.archetype || meta.archetype,
        family: src.family || meta.family,
        classTag: src.classTag || meta.classTag,
        caliber,
        ammoId,
        magCur: src.magCur != null ? Math.min(magMax, src.magCur) : magMax,
        magMax,
        dur: src.dur != null ? src.dur : 100,
        durMax: src.durMax != null ? src.durMax : 100,
        roundsFired: src.roundsFired != null ? src.roundsFired : 0,
        attachments: src.attachments !== undefined ? src.attachments : null,
        calib: src.calib !== undefined ? src.calib : { fore: 0, weight: 0, cheek: 0, gas: 0 }
      }, sig ? { sigCode: sig.code, img: sig.img } : {});
      if (src.sigCode) w.sigCode = src.sigCode;
      if (src.img && NS.isSignatureWeapon(w)) w.img = src.img; else delete w.img;
      normalizeWeaponDurability(w);
      if (NS.gunsmith && NS.gunsmith.ensureBuild) NS.gunsmith.ensureBuild(w);
      const fp = typeof NS.weaponFootprint === 'function' ? NS.weaponFootprint(w) : { w: 5, h: 2 };
      const candidates = ['战术背包'].concat(stashTarget ? [stashTarget] : []);
      state.Inventory.Weapons = Array.isArray(state.Inventory.Weapons) ? state.Inventory.Weapons : [];
      for (const c of candidates) {
        if (!NS.containerLayout(state, c)) continue;
        if (!weaponAllowedInContainer(w, c)) continue;
        const sl = NS.findSlot(state, c, fp.w || 5, fp.h || 2, null);
        if (sl) {
          w.位置 = c;
          w.槽位 = '格位';
          w.pouch = sl.pouch; w.x = sl.x; w.y = sl.y; w.w = sl.w; w.h = sl.h; w.rot = sl.rot;
          state.Inventory.Weapons.push(w);
          const label = c === '安全屋储物' ? '安全屋储物（远程配送）' : CLABEL(c);
          return { ok: true, kind: 'weapon', deliveredTo: c, label, weapon: w, msg: `武器「${w.name}」已投递至${label}。` };
        }
      }
      state.Economy = state.Economy || {};
      state.Economy.pendingPickups = Array.isArray(state.Economy.pendingPickups) ? state.Economy.pendingPickups : [];
      const snap = clone(w);
      delete snap.pouch; delete snap.x; delete snap.y; delete snap.rot;
      const row = {
        pickupId: 'pk_buyw_' + (w.wId || (Date.now() % 1e6).toString(36) + (uidSeq++).toString(36)),
        kind: 'weapon',
        id: w.sigCode ? ('SIG:' + w.sigCode) : ('WEAPON:' + (w.platformId || w.wId)),
        platformId: w.platformId,
        sigCode: w.sigCode || undefined,
        name: w.name,
        qty: 1,
        weaponSnapshot: snap,
        dur: snap.dur,
        durMax: snap.durMax,
        roundsFired: snap.roundsFired,
        source: p.source || 'purchase_overflow',
        note: p.note || '终端购买容量溢出暂存',
        reason: p.note || '终端购买容量溢出暂存',
        at: nowMin
      };
      state.Economy.pendingPickups.push(row);
      return { ok: true, kind: 'weapon', deliveredTo: 'pendingPickups', label: '终端待领区', pending: row, msg: `背包与仓库空间不足，武器「${w.name}」已转入终端待领区。` };
    }

    const itemId = p.id;
    const qty = Math.max(1, Math.floor(Number(p.qty) || 1));
    let def = ITEM_DB[itemId];
    if (!def && typeof itemId === 'string' && itemId.startsWith('ATT:') && NS.gunsmith && typeof NS.gunsmith.registerItems === 'function') {
      try { NS.gunsmith.registerItems(); } catch (_) {}
      def = ITEM_DB[itemId];
    }
    if (!def) return { ok: false, deliveredTo: null, label: '', msg: `未知物品目录 ID：${itemId}` };
    const extraOpt = {};
    if (p.dur !== undefined && p.dur !== null) extraOpt.dur = p.dur;
    if (p.durMax !== undefined && p.durMax !== null) extraOpt.durMax = p.durMax;
    if (p.dirty) extraOpt.dirty = true;

    if (NS.isCollectionItem(def)) {
      const colItem = collectAdd(state, itemId, qty, extraOpt);
      return { ok: true, kind: 'item', deliveredTo: '藏品栏', label: '藏品栏', item: colItem, msg: `「${def.name}」×${qty} 已存入藏品栏。` };
    }

    const candidates = ['战术背包'].concat(stashTarget ? [stashTarget] : []);
    for (const c of candidates) {
      const placed = _placeItemInSingleContainer(state, itemId, qty, c, extraOpt);
      if (placed) {
        const label = c === '安全屋储物' ? '安全屋储物（远程配送）' : CLABEL(c);
        return { ok: true, kind: 'item', deliveredTo: c, label, item: placed, msg: `「${def.name}」×${qty} 已投递至${label}。` };
      }
    }

    state.Economy = state.Economy || {};
    state.Economy.pendingPickups = Array.isArray(state.Economy.pendingPickups) ? state.Economy.pendingPickups : [];
    const row = {
      pickupId: 'pk_buy_' + (Date.now() % 1e6).toString(36) + (uidSeq++).toString(36),
      kind: 'item',
      id: itemId,
      name: def.name,
      qty,
      source: p.source || 'purchase_overflow',
      note: p.note || '终端购买容量溢出暂存',
      reason: p.note || '终端购买容量溢出暂存',
      at: nowMin
    };
    if (extraOpt.dur !== undefined) row.dur = extraOpt.dur;
    if (extraOpt.durMax !== undefined) row.durMax = extraOpt.durMax;
    if (extraOpt.dirty) row.dirty = true;
    state.Economy.pendingPickups.push(row);
    return { ok: true, kind: 'item', deliveredTo: 'pendingPickups', label: '终端待领区', pending: row, msg: `背包与仓库空间不足，「${def.name}」×${qty} 已转入终端待领区。` };
  };

  NS.consumeItem = function consumeItem(state, uid, n) {
    const it = state.Inventory.Items.find(i => i.uid === uid);
    if (!it) return false;
    it.qty -= (n || 1);
    if (it.qty <= 0) state.Inventory.Items = state.Inventory.Items.filter(i => i.uid !== uid);
    return true;
  };

   
  const DEDUCT_ORDER = ['组织或公司库', '安全屋储物', '载具货箱', '战术背包', '战术胸挂', '腰封腿包'];

  function parseMatcher(idOrTag, opts) {
    const o = opts || {};
    let id = null, tag = null, tier = o.tier || null;
    if (idOrTag && typeof idOrTag === 'object') {
      id = idOrTag.id || null;
      tag = idOrTag.tag || null;
      tier = idOrTag.tier || tier;
    } else if (typeof idOrTag === 'string') {
      if (idOrTag.startsWith('tag:')) tag = idOrTag.slice(4);
      else if (o.byTag || (!ITEM_DB[idOrTag] && !(o.aliases && o.aliases.length))) tag = idOrTag;
      else id = idOrTag;
    }
    const idSet = id ? new Set([id].concat(o.aliases || [])) : null;
    return {
      id,
      idSet,
      tag,
      tier,
      requireFullDur: o.requireFullDur !== false,
      requireAccessible: !!o.requireAccessible,
      containers: Array.isArray(o.containers) && o.containers.length ? o.containers : DEDUCT_ORDER
    };
  }

  function isCollectionEntryEligible(e, m) {
    if (!e || !e.id || e.reservedBy) return false;
    const qty = e.qty != null ? e.qty : 1;
    if (qty <= 0) return false;
    const def = ITEM_DB[e.id];
    if (!def) return false;
    if (m.idSet) {
      if (!m.idSet.has(e.id)) return false;
    } else if (m.tag) {
      if (!Array.isArray(def.tags) || !def.tags.includes(m.tag)) return false;
    } else {
      return false;
    }
    if (m.tier && def.quality !== m.tier) return false;
    const full = fullDur(def);
    if (full && full > 0) {
      const cap = e.durMax != null ? e.durMax : full;
      if (e.dur == null || e.dur <= 0) return false;
      if (m.requireFullDur && (e.dur < cap || cap < full)) return false;
    }
    return true;
  }

  function matchEligibleItems(state, idOrTag, opts) {
    const m = parseMatcher(idOrTag, opts);
    if (!state || !state.Inventory) return { list: [], matcher: m };
    const matched = [];

    const checkCollection = !!(
      (m.idSet && Array.from(m.idSet).some(id => NS.isCollectionItem(id))) ||
      (!m.idSet && m.tag)
    );
    if (checkCollection) {
      (state.Inventory.Collection || []).forEach(e => {
        if (!isCollectionEntryEligible(e, m)) return;
        const def = ITEM_DB[e.id];
        matched.push({
          source: 'collection',
          entry: e,
          rank: m.containers.length + 1,
          price: (def && def.price) || 0,
          qty: e.qty != null ? e.qty : 1
        });
      });
    }

    const onlyCollectionIds = !!(m.idSet && Array.from(m.idSet).every(id => NS.isCollectionItem(id)));
    if (!onlyCollectionIds) {
      const allowed = new Set(m.containers);
      const rankOf = c => {
        const idx = m.containers.indexOf(c);
        return idx >= 0 ? idx : 999;
      };
      (state.Inventory.Items || []).forEach(it => {
        if (!it || !it.id || it.reservedBy) return;
        if (!allowed.has(it.container)) return;
        if (m.requireAccessible && !NS.containerAccessible(state, it.container)) return;
        const def = ITEM_DB[it.id];
        if (!def) return;
        if (m.idSet) {
          if (!m.idSet.has(it.id)) return;
        } else if (m.tag) {
          if (!Array.isArray(def.tags) || !def.tags.includes(m.tag)) return;
        } else {
          return;
        }
        if (m.tier && def.quality !== m.tier) return;
        if (m.requireFullDur) {
          if(it.broken)return;
          const full = fullDur(def);
          if (full) {
            const cap = it.durMax != null ? it.durMax : full;
            if (it.dur == null || it.dur < cap || ((def.cat === 'armor' || def.cat === 'helmet') && cap < full)) return;
          }
        }
        if ((it.qty || 1) <= 0) return;
        matched.push({
          source: 'item',
          entry: it,
          rank: rankOf(it.container),
          price: def.price || 0,
          qty: it.qty || 1
        });
      });
    }

    matched.sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.price !== b.price) return a.price - b.price;
      return a.qty - b.qty;
    });
    return { list: matched, matcher: m };
  }

  NS.countById = function countById(state, idOrTag, opts) {
    const { list } = matchEligibleItems(state, idOrTag, opts);
    return list.reduce((sum, x) => sum + x.qty, 0);
  };

  NS.consumeById = function consumeById(state, idOrTag, qty, opts) {
    const need = Math.max(1, Math.floor(qty || 1));
    const { list } = matchEligibleItems(state, idOrTag, opts);
    const avail = list.reduce((sum, x) => sum + x.qty, 0);
    if (avail < need) return { ok: false, consumed: [], total: 0, missing: need - avail };

    let rem = need;
    const consumed = [];
    const removedItemUids = new Set();
    let touchedCollection = false;

    for (const x of list) {
      if (rem <= 0) break;
      const e = x.entry;
      const have = x.source === 'collection' ? (e.qty != null ? e.qty : 1) : (e.qty || 1);
      const take = Math.min(have, rem);
      e.qty = have - take;
      rem -= take;
      if (x.source === 'collection') {
        touchedCollection = true;
        consumed.push({ id: e.id, uid: e.uid, container: 'Collection', qty: take });
      } else {
        consumed.push({ id: e.id, uid: e.uid, container: e.container, qty: take });
        if (e.qty <= 0) removedItemUids.add(e.uid);
      }
    }
    if (touchedCollection) {
      state.Inventory.Collection = (state.Inventory.Collection || []).filter(e => e && (e.qty || 0) > 0);
    }
    if (removedItemUids.size) {
      state.Inventory.Items = state.Inventory.Items.filter(it => !removedItemUids.has(it.uid));
    }
    return { ok: true, consumed, total: need };
  };

  

  const LIMB_KEYS = ['head', 'thorax', 'stomach', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
  const isBleeding = lb => lb && lb.status === '流血';
  const needSurgery = lb => lb && (lb.status === '骨折' || lb.cur <= 0);
  const healable = lb => lb && !needSurgery(lb) && lb.cur < lb.max;
  function limbStatusAfter(lb) {
    if (lb.status === '流血' || lb.status === '骨折') return lb.status;
    const r = lb.max ? lb.cur / lb.max : 1;
    return r >= 0.8 ? '正常' : r >= 0.45 ? '轻伤' : '重伤';
  }
  function healLimbs(limbs, points) {
    let pool = points, used = 0;
    LIMB_KEYS.map(k => limbs[k]).filter(healable).sort((a, b) => a.cur / a.max - b.cur / b.max).forEach(lb => {
      if (pool <= 0) return;
      const add = Math.min(lb.max - lb.cur, pool);
      lb.cur += add; pool -= add; used += add;
      lb.status = limbStatusAfter(lb);
    });
    return used;
  }
  function limbMissing(limbs) { return LIMB_KEYS.map(k => limbs[k]).filter(healable).reduce((a, lb) => a + (lb.max - lb.cur), 0); }
  function stopBleed(P, limbs, keys) {
    keys.forEach(k => { const lb = limbs[k]; lb.status = 'x'; lb.heavy = false; lb.status = limbStatusAfter(lb); });
    const names = keys.map(k => limbs[k].name);
    P.身体状况 = (P.身体状况 || []).filter(x => !(x && (keys.some(k => x.id === 'BLEED_' + k) || (/出血|流血/.test(x.名称 || '') && names.some(n => String(x.名称).includes(n))))));
  }
  function addStatus(P, entry) {
    P.身体状况 = (P.身体状况 || []).filter(x => !(x && x.名称 === entry.名称));  
    const normalized = Object.assign({ id: 'ST_' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), 性质: '增益', 结束方式: '战斗拍' }, entry);
    if (typeof normalized.剩余秒 === 'number' && normalized.剩余秒 > 0) {
      normalized.结束方式 = '战斗秒';
      delete normalized.剩余拍;
    }
    P.身体状况.push(normalized);
  }
  function spend(s, it, n) {
    it.dur = Math.max(0, (it.dur || 0) - n);
    if (it.dur <= 0) s.Inventory.Items = s.Inventory.Items.filter(i => i.uid !== it.uid);
  }
  const fmtLeft = (it, def) => (it.dur > 0 ? `剩余 ${it.dur}/${def.durMax}${def.durKind === 'uses' ? ' 次' : ' 点'}` : '已用尽');

   
  function applyLootUseEffect(s, it, def) {
    const ue = def.useEffect;
    if (!ue || typeof ue !== 'object') return { ok: false, msg: '该物品不能直接使用。' };
    if (ue.unlockDoorTier || def.cat === 'keycard' || def.cat === 'key') {
      return { ok: false, msg: `${def.name}为门禁凭据，需在对应加密门锁或设施处刷卡使用。` };
    }
    if (ue.shieldDirtyItems) {
      return { ok: false, msg: `${def.name}随身携带即自动提供电磁屏蔽，无需消耗使用。` };
    }
    if (ue.unlockTerminalUi) {
      return { ok: false, msg: `${def.name}为完整终端设备，可在终端维护页切换启用。` };
    }
    if (ue.fieldTool || ue.tacticalUtility || ue.gearMaintenance) {
      return { ok: false, msg: `${def.name}为工坊/外勤专用工具，请在对应制造、改装或任务场景中使用。` };
    }

    const P = s.Player, L = P.生命与防护, limbs = L.部位健康, E = P.强化与负荷;
    const now = (s.World && s.World.绝对时间 && s.World.绝对时间.累计分钟) || 0;
    const hpMiss = () => Math.max(0, L.HP.最大 - L.HP.当前);
    const out = [];

    if (ue.stopAllBleed || ue.stopBleed || ue.stopHeavyBleed || ue.stopLightBleed) {
      const b = LIMB_KEYS.filter(k => isBleeding(limbs[k]) && (!ue.stopLightBleed || !limbs[k].heavy));
      if (b.length) {
        stopBleed(P, limbs, b);
        out.push(`${b.map(k => limbs[k].name).join('、')}止血`);
      }
    }
    if (ue.cureFracture || ue.repairLimb || ue.assistFractureSurgery) {
      const broken = LIMB_KEYS.filter(k => needSurgery(limbs[k]));
      if (broken.length) {
        const retain = ue.fullRevive ? 1 : 0.75;
        broken.forEach(k => {
          const lb = limbs[k];
          lb.cur = Math.max(lb.cur, Math.round(lb.max * retain));
          lb.status = '轻伤';
          lb.status = limbStatusAfter(lb);
        });
        out.push(`${broken.map(k => limbs[k].name).join('、')}创伤固定`);
      }
    }
    if (ue.fullRevive || ue.healHp || ue.instantHp || ue.medicalSupport) {
      const amt = ue.fullRevive ? L.HP.最大 : (Number(ue.healHp || ue.instantHp) || 35);
      const g = Math.min(amt, hpMiss());
      L.HP.当前 += g;
      const lg = healLimbs(limbs, ue.fullRevive ? 500 : amt);
      if (g > 0 || lg > 0) out.push(`生命 +${g}${lg > 0 ? `、部位 +${lg}` : ''}`);
    }
    if (ue.clearSpineHeat || ue.clearRejection) {
      E.脊柱负荷 = 0; E.排异度 = 0;
      P.身体状况 = (P.身体状况 || []).filter(x => !(x && /排异|过热|震颤/.test(x.名称 || '')));
      out.push('脊柱负荷与排异度清零');
    } else if (ue.spineHeatReduce || ue.clearRejectionTremor) {
      const dec = Number(ue.spineHeatReduce) || 0;
      if (dec > 0) {
        E.脊柱负荷 = Math.max(0, (+E.脊柱负荷 || 0) - dec);
        E.排异度 = Math.max(0, (+E.排异度 || 0) - Math.round(dec * 0.6));
        out.push(`脊柱负荷 -${dec}`);
      }
      if (ue.clearRejectionTremor) {
        P.身体状况 = (P.身体状况 || []).filter(x => !(x && /排异|震颤/.test(x.名称 || '')));
        out.push('消除排异震颤');
      }
    }
    const debuffClears = [
      [ue.clearShock || ue.preventShock || ue.preventFaint || ue.clearBlackout || ue.restoreBloodVolume, /休克|晕厥|黑视|失血/, '解除休克/失血风险'],
      [ue.clearConcussion || ue.clearVertigo, /脑震荡|耳鸣|眩晕/, '缓解震荡/眩晕'],
      [ue.clearVenom || ue.clearAllergy, /中毒|毒|过敏/, '中和毒素/过敏'],
      [ue.clearFatigue || ue.clearFatigueLight, /疲|脱力|困倦/, '驱散疲劳'],
      [ue.clearBurn || ue.clearEmpArcPain, /灼伤|烧伤|电弧/, '舒缓灼伤'],
      [ue.clearDustCough || ue.clearGas || ue.clearSmokeChoke, /呛咳|微尘|毒气|窒息/, '缓解呛咳/毒气'],
      [ue.clearCramp, /抽筋|痉挛/, '解除痉挛'],
      [ue.clearInfection, /感染|破伤风/, '清除感染'],
      [ue.clearRadiation || ue.clearHeavyMetal, /辐射|重金属/, '清除辐射/重金属']
    ];
    debuffClears.forEach(([flag, rx, label]) => {
      if (!flag) return;
      P.身体状况 = (P.身体状况 || []).filter(x => !(x && rx.test(x.名称 || '')));
      out.push(label);
    });

    const durMin = Number(ue.durationMin) || 15;
    const durBeats = Number(ue.durationBeats) || 0;
    if (ue.carryBonusKg) {
      addStatus(P, {
        名称: def.name,
        来源: def.name,
        负重加成: ue.carryBonusKg,
        无视负重: true,
        结束方式: '计时',
        到期分钟: now + durMin,
        效果: { carryKg: ue.carryBonusKg, ignoreWeight: true },
        说明: `负重上限 +${ue.carryBonusKg}kg，解除负重滞缓` + (ue.afterEffect ? `；药效后：${ue.afterEffect}` : '')
      });
      out.push(`负重上限 +${ue.carryBonusKg}kg`);
    }
    if (ue.hotHpPerBeat) {
      addStatus(P, {
        名称: def.name,
        来源: def.name,
        剩余秒: 15,
        剩余拍: 3,
        每拍回复: ue.hotHpPerBeat,
        效果: { hotHpPerBeat: ue.hotHpPerBeat },
        说明: `持续再生，每轮交锋回复 ${ue.hotHpPerBeat} 生命` + (ue.afterEffect ? `；药效后：${ue.afterEffect}` : '')
      });
      out.push(`持续再生 +${ue.hotHpPerBeat}/轮`);
    }
    const hasCombatBuff = !!(
      ue.aimBonus || ue.mobilityBonus || ue.stealthBonus || ue.reflexBonus || ue.meleeBonus
      || ue.alertBonus || ue.recoilControlBonus || ue.thermalSuppress || ue.nightVision
      || ue.immuneFlash || ue.immuneConcussion || ue.immuneFrostbite || ue.ignoreParalysis
      || ue.ignoreHeavyWound || ue.ignoreFracture || ue.painkiller || ue.painkillerLight || ue.boostSyncCap
    );
    if (hasCombatBuff) {
      const bits = [];
      const eff = {};
      if (ue.aimBonus) { bits.push(`枪械 +${ue.aimBonus}`); eff.aim = Number(ue.aimBonus); }
      if (ue.mobilityBonus) { bits.push(`机动 +${ue.mobilityBonus}`); eff.mobility = Number(ue.mobilityBonus); }
      if (ue.stealthBonus) { bits.push(`隐蔽 +${ue.stealthBonus}`); eff.stealth = Number(ue.stealthBonus); }
      if (ue.reflexBonus) { bits.push(`反应 +${ue.reflexBonus}`); eff.reflex = Number(ue.reflexBonus); }
      if (ue.meleeBonus) { bits.push(`近战 +${ue.meleeBonus}`); eff.melee = Number(ue.meleeBonus); }
      if (ue.alertBonus) { bits.push(`警觉 +${ue.alertBonus}`); eff.alert = Number(ue.alertBonus); }
      if (ue.recoilControlBonus) { bits.push(`稳控 +${ue.recoilControlBonus}`); eff.recoilControl = Number(ue.recoilControlBonus); }
      if (ue.thermalSuppress) { bits.push('压制红外热特征'); eff.thermalSuppress = true; }
      if (ue.nightVision) { bits.push('暗夜视觉增强'); eff.nightVision = true; }
      if (ue.immuneFlash) { bits.push('免疫闪光致盲'); eff.immuneFlash = true; }
      if (ue.immuneConcussion) { bits.push('免疫震荡耳鸣'); eff.immuneConcussion = true; }
      if (ue.immuneFrostbite) { bits.push('抗寒防冻'); eff.immuneFrostbite = true; }
      if (ue.ignoreParalysis) { bits.push('抗麻痹/电击'); eff.ignoreParalysis = true; }
      if (ue.ignoreHeavyWound || ue.ignoreFracture || ue.painkiller || ue.painkillerLight) {
        bits.push(ue.ignoreFracture || ue.ignoreHeavyWound ? '强效镇痛（屏蔽骨折与伤势减益）' : '轻度镇痛（缓解伤痛影响）');
        eff.painkiller = true;
        if (ue.ignoreFracture || ue.ignoreHeavyWound || ue.painkiller) eff.ignoreFracture = true;
      }
      if (ue.boostSyncCap) { bits.push('提升神经同步上限'); eff.boostSyncCap = true; }
      const stEntry = {
        名称: def.name,
        来源: def.name,
        忽略骨折: !!(ue.ignoreFracture || ue.ignoreHeavyWound || ue.painkiller),
        效果: eff,
        说明: bits.join('、') + (ue.afterEffect ? `；药效后：${ue.afterEffect}` : '')
      };
      if (durBeats > 0 && !ue.durationMin) {
        stEntry.剩余秒 = durBeats * 5;
        stEntry.剩余拍 = durBeats;
      } else {
        stEntry.结束方式 = '计时';
        stEntry.到期分钟 = now + durMin;
      }
      addStatus(P, stEntry);
      out.push(bits.join('、'));
    }
    if (
      ue.restoreEnergy != null || ue.restoreHydration != null || ue.clearHunger
      || ue.clearDehydration || ue.moraleBoost || ue.restoreStamina
    ) {
      let eGain = 0;
      if (typeof ue.restoreEnergy === 'number') eGain = ue.restoreEnergy;
      else if (ue.restoreEnergy === true) eGain = 25;
      if (ue.clearHunger) eGain = Math.max(eGain, 35);
      else if (ue.restoreStamina && eGain === 0 && !ue.restoreHydration) eGain = Math.min(30, Math.round(Number(ue.restoreStamina) * 0.4) || 15);

      let hGain = 0;
      if (typeof ue.restoreHydration === 'number') hGain = ue.restoreHydration;
      else if (ue.restoreHydration === true) hGain = 35;
      if (ue.clearDehydration) hGain = Math.max(hGain, 40);

      if (eGain > 0) {
        L.饱食度 = Math.min(100, (typeof L.饱食度 === 'number' ? L.饱食度 : 100) + eGain);
        out.push(`饱食 +${eGain}`);
      }
      if (hGain > 0) {
        L.口渴度 = Math.min(100, (typeof L.口渴度 === 'number' ? L.口渴度 : 100) + hGain);
        out.push(ue.purifyWater ? `净水补水 +${hGain}` : `口渴 +${hGain}`);
      } else if (hGain < 0) {
        L.口渴度 = Math.max(0, (typeof L.口渴度 === 'number' ? L.口渴度 : 100) + hGain);
        out.push(`口渴 ${hGain}`);
      }
      if (eGain > 0 || ue.restoreStamina) {
        const g = Math.min(10, hpMiss());
        if (g > 0) L.HP.当前 += g;
      }
      if (ue.moraleBoost) {
        addStatus(P, {
          名称: '精力充沛',
          来源: def.name,
          结束方式: '计时',
          到期分钟: now + 60,
          效果: { willpower: 1 },
          说明: '士气与体能恢复（抗压与专注略微提升）'
        });
        out.push('恢复体能与士气');
      } else if (eGain > 0 || ue.restoreStamina) {
        addStatus(P, {
          名称: '体能补给',
          来源: def.name,
          结束方式: '计时',
          到期分钟: now + 60,
          效果: { stamina: true },
          说明: '已补充热量与体能，短期内减缓脱力消耗'
        });
        out.push('补充体能');
      }
    }

    if (def.cat === 'stim') {
      P.近期注射记录 = (P.近期注射记录 || []).filter(t => now - t < 30).concat(now);
      if (P.近期注射记录.length >= 3) addStatus(P, { 名称: '药物过载（心率失常）', 来源: '30分钟内连续注射3支及以上针剂', 性质: '减益', 结束方式: '计时', 到期分钟: now + 60, 效果: { allPenalty: 1 }, 说明: '短时间注射过多针剂导致心率失常：所有检定固定下调一档' });
    }

    if (fullDur(def)) spend(s, it, 1);
    else NS.consumeItem(s, it.uid, 1);

    const leftTxt = fullDur(def) ? `，${fmtLeft(it, def)}` : '';
    return { ok: true, msg: `使用${def.name}：${out.join('，') || '效果已生效'}${leftTxt}。` };
  }

   
  function applyUse(s, uid, opts = {}) {
    const it = s.Inventory.Items.find(i => i.uid === uid);
    if (!it) return { ok: false, msg: '物品不存在。' };
    const def = ITEM_DB[it.id];
    if (!def) return { ok: false, msg: '未知物品。' };
    if (!NS.containerAccessible(s, it.container)) return { ok: false, msg: `当前位置无法存取${CLABEL(it.container)}。` };
    const P = s.Player, L = P.生命与防护, limbs = L.部位健康, E = P.强化与负荷;
    const inCombat = s.FieldState.行踪状态 === '交火中';
    const hpMiss = () => Math.max(0, L.HP.最大 - L.HP.当前);

     
    const ref = String(typeof opts === 'string' ? opts : opts?.targetId || opts?.target || opts?.目标 || '').trim();
    if (ref && !['主角', '自己', 'player'].includes(ref)) {
      const actors = NS.combat?.actors?.(s) || [];
      const byId = actors.filter(a => a.id === ref);
      const matches = byId.length ? byId : actors.filter(a => a.name === ref);
      if (matches.length !== 1) return {ok:false,msg:'需要指定一名在场的救治对象。'};
      const a = matches[0], ue = def.useEffect || {};
      if (it.reservedBy || it.dur === 0 || it.qty === 0) return {ok:false,msg:'药品不可用。'};
      const [hp,cap] = String(a.hp).split('/').map(Number);
      if (a.status === '阵亡' || !Number.isFinite(hp) || !(cap > 0)) return {ok:false,msg:'当前目标无法接受治疗。'};
      let cost = 1;
      if (a.status === '倒地') {
        if (!ue.reviveDownedAlly || a.downRounds <= 0 || !NS.combat.revive(a, Math.min(cap,ue.instantHp || 30)))
          return {ok:false,msg:'需要有效救援窗口和急救液。'};
      } else {
        const heal = def.cat === 'med_hp' ? Math.min(it.dur, def.healPerUse) : 0;
        if (!(heal > 0 && hp > 0 && hp < cap)) return {ok:false,msg:'目标无需治疗或药物不适用。'};
        cost = Math.min(cap - hp, heal);
        NS.combat.healActor(a,cost);
      }
      if (def.durMax) spend(s,it,cost);
      else NS.consumeItem(s,uid,1);
      return {ok:true,targetId:a.id,msg: '使用' + def.name + '救治' + a.name + '，生命 ' + a.hp + '。'};
    }
    if (def.cat === 'med_hp') {
      const need = Math.max(hpMiss(), limbMissing(limbs));
      const light = def.stopsLightBleed ? LIMB_KEYS.filter(k => isBleeding(limbs[k]) && !limbs[k].heavy) : [];
      if (need <= 0 && !light.length) return { ok: false, msg: '生命与各部位均已满，无需使用。' };
      const pts = Math.min(def.healPerUse, it.dur, need);
      const hpGain = Math.min(pts, hpMiss());
      L.HP.当前 += hpGain;
      const limbGain = healLimbs(limbs, pts);
      if (light.length) stopBleed(P, limbs, light);
      if (def.painBeats) addStatus(P, { 名称: '镇痛', 剩余秒: def.painBeats * 5, 剩余拍: def.painBeats, 说明: '忽略轻伤带来的行动下调' });
      const cost = pts > 0 ? pts : Math.min(10, it.dur);
      spend(s, it, cost);
      const rest = Math.max(0, Math.max(hpMiss(), limbMissing(limbs)));
      return { ok: true, msg: `使用${def.name}：生命 +${hpGain}，部位共回复 ${limbGain}${light.length ? `，${light.map(k => limbs[k].name).join('、')}止血` : ''}；耗用 ${cost} 点，${fmtLeft(it, def)}${rest ? `，距回满还差 ${rest}` : '，已回满'}。` };
    }

    if (def.cat === 'med_bleed') {
      const all = LIMB_KEYS.filter(k => isBleeding(limbs[k]));
      if (!all.length) return { ok: false, msg: '当前没有出血部位。' };
      const ok = all.filter(k => def.heavy || !limbs[k].heavy).sort((a, b) => (limbs[b].heavy ? 1 : 0) - (limbs[a].heavy ? 1 : 0));
      if (!ok.length) return { ok: false, msg: `${def.name}止不住大出血，需要止血带或止血凝胶。` };
      const treat = ok.slice(0, it.dur);
      stopBleed(P, limbs, treat);
      if (def.antiInfection) P.身体状况 = (P.身体状况 || []).filter(x => !(x && /感染/.test(x.名称 || '')));
      if (def.painBeats) addStatus(P, { 名称: '镇痛', 剩余秒: def.painBeats * 5, 剩余拍: def.painBeats, 说明: '忽略轻伤带来的行动下调' });
      spend(s, it, treat.length);
      const left = all.length - treat.length;
      return { ok: true, msg: `使用${def.name}：${treat.map(k => limbs[k].name).join('、')}止血完成，耗用 ${treat.length} 次，${fmtLeft(it, def)}${left ? `；仍有 ${left} 处出血` : ''}。` };
    }

    if (def.cat === 'med_surg') {
      if (inCombat) return { ok: false, msg: '手术包须脱离交火、在安全位置使用。' };
      const targets = LIMB_KEYS.filter(k => needSurgery(limbs[k]) || (limbs[k].status === '重伤' && limbs[k].cur < limbs[k].max * def.retain))
        .sort((a, b) => limbs[a].cur / limbs[a].max - limbs[b].cur / limbs[b].max).slice(0, def.limbsPerUse);
      if (!targets.length) return { ok: false, msg: '没有骨折、坏死或重伤需要手术处理的部位。' };
      let gain = 0;
      targets.forEach(k => {
        const lb = limbs[k], to = Math.max(lb.cur, Math.round(lb.max * def.retain));
        gain += to - lb.cur; lb.cur = to;
        if (lb.status === '骨折') lb.status = '轻伤';
        lb.status = limbStatusAfter(lb);
      });
      const hpGain = Math.min(gain, hpMiss());
      L.HP.当前 += hpGain;
      spend(s, it, 1);
      return { ok: true, msg: `使用${def.name}：${targets.map(k => limbs[k].name).join('、')}清创固定，恢复至 ${Math.round(def.retain * 100)}%（生命 +${hpGain}），${fmtLeft(it, def)}。` };
    }

    if (def.cat === 'med_pain') {
      const now = (s.World && s.World.绝对时间 && s.World.绝对时间.累计分钟) || 0;
      const durMin = Number(def.durMin) || 12;
      const beats = Number(def.beats) || 6;
      const dehyd = Number(def.dehydration) || 0;
      addStatus(P, {
        名称: '镇痛',
        结束方式: '计时',
        到期分钟: now + durMin,
        剩余拍: beats,
        忽略骨折: true,
        说明: `忽略骨折与轻伤行动下调；口渴 -${dehyd}`
      });
      if (dehyd > 0) {
        L.口渴度 = Math.max(0, Math.min(100, (typeof L.口渴度 === 'number' ? L.口渴度 : 100) - dehyd));
      }
      spend(s, it, 1);
      return { ok: true, msg: `服用${def.name}：镇痛 ${durMin} 分钟 / ${beats} 拍（忽略骨折）${typeof L.口渴度 === 'number' && dehyd > 0 ? `，口渴 -${dehyd}` : ''}，${fmtLeft(it, def)}。` };
    }

    if (def.cat === 'stim' && def.fx) {
      const fx = def.fx || {}, out = [];
      const now = s.World.绝对时间.累计分钟;
      const stimSec = (fx.duration_beats || 3) * 5;
      if (fx.stop_bleed) {
        const b = LIMB_KEYS.filter(k => isBleeding(limbs[k]));
        if (b.length) { stopBleed(P, limbs, b); out.push(`${b.map(k => limbs[k].name).join('、')}止血`); }
      }
      if (fx.instant_hp) {
        const g = Math.min(fx.instant_hp, hpMiss());
        L.HP.当前 += g; healLimbs(limbs, fx.instant_hp);
        out.push(`生命 +${g}`);
      }
      if (fx.hot_hp_per_beat) { addStatus(P, { 名称: 'RC66 再生', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 每拍回复: fx.hot_hp_per_beat, 效果: { hotHpPerBeat: fx.hot_hp_per_beat }, 说明: `持续再生，每轮交锋回复 ${fx.hot_hp_per_beat} 生命${fx.side_effect && fx.side_effect !== '无' ? `；药效后：${fx.side_effect}` : ''}` }); out.push(`${stimSec} 秒内持续回复 ${fx.hot_hp_per_beat}/轮`); }
      if (fx.ignore_fracture) { addStatus(P, { 名称: '吗啡镇痛', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 忽略骨折: true, 效果: { painkiller: true, ignoreFracture: true, flinchImmune: !!fx.flinch_immune }, 说明: `屏蔽骨折减速与受击晃动${fx.side_effect && fx.side_effect !== '无' ? `；副作用：${fx.side_effect}` : ''}` }); out.push(`${stimSec} 秒屏蔽骨折与疼痛`); }
      if (fx.reflex_bonus && !fx.physique_bonus) { addStatus(P, { 名称: '肾上腺素爆发', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 无视负重: !!fx.ignore_weight, 效果: { reflex: fx.reflex_bonus, ergo: fx.ergo_bonus || 0, ignoreWeight: !!fx.ignore_weight }, 说明: `反应/枪感 +${fx.reflex_bonus}、操控 +${fx.ergo_bonus || 0}，解除负重惩罚${fx.side_effect && fx.side_effect !== '无' ? `；副作用：${fx.side_effect}` : ''}` }); out.push(`${stimSec} 秒解除负重惩罚`); }
      if (fx.carry_bonus_kg) { addStatus(P, { 名称: '肌力增效', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 负重加成: fx.carry_bonus_kg, 承伤倍率: 1.08, 无视负重: true, 效果: { carryKg: fx.carry_bonus_kg, ignoreWeight: true, ignoreArmorMove: !!fx.ignore_armor_move_penalty }, 说明: `负重上限 +${fx.carry_bonus_kg}kg，无视重甲移速与超重惩罚；承伤 +8%` }); out.push(`负重上限 +${fx.carry_bonus_kg}kg`); }
      if (fx.clear_spine_heat) { E.脊柱负荷 = 0; E.排异度 = 0; P.身体状况 = (P.身体状况 || []).filter(x => !(x && /排异|过热|震颤/.test(x.名称 || ''))); out.push('脊柱负荷与排异度清零'); }
      if (fx.anti_oneshot_floor_hp) { addStatus(P, { 名称: '强心保护', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 保底生命: fx.anti_oneshot_floor_hp, 效果: { floorHp: fx.anti_oneshot_floor_hp }, 说明: `${stimSec} 秒内生命不低于 ${fx.anti_oneshot_floor_hp}（爆头除外）${fx.side_effect && fx.side_effect !== '无' ? `；副作用：${fx.side_effect}` : ''}` }); out.push(`${stimSec} 秒防休克`); }
      if (fx.physique_bonus) {
        addStatus(P, { 名称: '神经超频', 来源: def.name, 剩余秒: stimSec, 剩余拍: fx.duration_beats, 无视负重: true, 效果: { reflex: fx.reflex_bonus || 0, physique: fx.physique_bonus || 0, aim: Math.round((fx.reflex_bonus || 0) / 2), mobility: Math.round((fx.physique_bonus || 0) / 2), flinchImmune: !!fx.flinch_immune, ignoreWeight: true }, 说明: `反应/枪感 +${fx.reflex_bonus}、体魄 +${fx.physique_bonus}、免受击上扬；脊柱负荷 +35、口渴 -18` });
        E.脊柱负荷 = Math.min(100, (+E.脊柱负荷 || 0) + 35);
        L.口渴度 = Math.max(0, Math.min(100, (typeof L.口渴度 === 'number' ? L.口渴度 : 100) - 18));
        out.push('脊柱负荷 +35、口渴 -18');
      }
      P.近期注射记录 = (P.近期注射记录 || []).filter(t => now - t < 30).concat(now);
      if (P.近期注射记录.length >= 3) addStatus(P, { 名称: '药物过载（心率失常）', 来源: '30分钟内连续注射3支及以上针剂', 性质: '减益', 结束方式: '计时', 到期分钟: now + 60, 效果: { allPenalty: 1 }, 说明: '短时间注射过多针剂导致心率失常：所有检定固定下调一档' });
      spend(s, it, 1);
      return { ok: true, msg: `注射${def.name}：${out.join('，') || '药效生效'}（30 分钟内第 ${P.近期注射记录.length} 支${P.近期注射记录.length >= 3 ? '，药物过载' : ''}）。` };
    }

    if (def.cat === 'repair_armor' || def.cat === 'repair_helm') {
      const slotName = def.cat === 'repair_armor' ? '护甲' : '头盔';
      const g = L[slotName];
      const ad = g && g.id ? ITEM_DB[g.id] : null;
      if (!ad) return { ok: false, msg: `没有穿戴${slotName}。` };
      const missing = g.上限 - g.耐久;
      if (missing <= 0) return { ok: false, msg: `${slotName}耐久已满（${g.耐久}/${g.上限}）。` };
      const gap = ad.tierRank - def.kitRank;
      if (gap > 2) return { ok: false, msg: `${def.name}等级过低，最多只能越 2 级强修。` };
      if (g.上限 <= Math.ceil(ad.durability * 0.25)) return { ok: false, msg: `${ad.name}结构疲劳过度（上限 ${g.上限}/${ad.durability}），已无法修复，只能更换。` };
      const R = NS.repairRule(ad, def);
      const rMax = Math.max(1, Math.floor(missing / (1 + R.loss)));
      const r = Math.min(rMax, Math.floor(it.dur / R.cost));
      if (r < 1) return { ok: false, msg: `${def.name}修理点不足（剩余 ${it.dur}）。` };
      const capLoss = Math.max(1, Math.round(r * R.loss));
      const before = g.耐久;
      g.上限 = Math.max(1, g.上限 - capLoss);
      g.耐久 = Math.min(g.上限, g.耐久 + r);
      const used = Math.ceil(r * R.cost);
      spend(s, it, used);
      return { ok: true, msg: `使用${def.name}修复${slotName}：耐久 ${before}→${g.耐久}/${g.上限}（上限 -${capLoss}${gap > 0 ? `，越 ${gap} 级强修` : gap < 0 ? '，高级套件低损修复' : ''}），耗用修理点 ${used}，${fmtLeft(it, def)}。` };
    }

    if (def.cat === 'voucher') {
      s.Inventory.Items = s.Inventory.Items.filter(i => i.uid !== it.uid);
      return redeemVoucher(s, it.id);
    }

    if (def.useEffect) return applyLootUseEffect(s, it, def);

    if (SLOT_OF_CAT[def.cat]) return { ok: false, msg: `${def.name}请拖到装备栏换装。`, equip: true };
    return { ok: false, msg: '该物品不能直接使用。' };
  }

  NS.canRedeemAtBase = function(s){
    const node=String(s.FieldState?.所在节点||'');
    const told=NS.sceneCan(s,'军需核销');
    if(told===true)return s.FieldState.行踪状态!=='交火中';
    if(!node||isLeavingNode(node)||s.FieldState.行踪状态==='交火中')return false;
    if(NS.containerAccessible(s,'安全屋储物')||NS.containerAccessible(s,'组织或公司库'))return true;
    if(s.FieldState.安全据点===true)return true;
    if(told===false)return false;
    return /特勤处|军需处|军需站|军需官|军需库|军需仓库|补给站|据点|基地|驻地|营地|总部|办事处|外包大厅|军械库|后勤|安全屋|藏身处/.test(node);
  };
  NS.voucherContents = function(id){
    const v=VOUCHERS[id];if(!v)return null;
    const grade=id.slice(-1);
    const kit=['ARM_AEGIS_'+grade,'HELM_AEGIS_'+grade,'RIG_'+(grade==='Y'?'P4':grade+'1'),'BAG_'+grade+'1'];
    const other=v.meds.concat(v.repair?['REP_ARM_'+v.repair,'REP_HELM_'+v.repair]:[],v.stim?[v.stim]:[]);
    return {gun:v.gun,grade:v.grade,build:clone(v.build),kit,other,mags:v.mags,pool:(v.pool||[v.gun]).slice()};
  };
   
  function drawVoucher(s,vid,spec){
    const v=VOUCHERS[vid],grade=vid.slice(-1),book=(s.RuntimeOps=s.RuntimeOps||{}).兑券次数=s.RuntimeOps.兑券次数||{};
    const n=book[vid]=(Number(book[vid])||0)+1;
    const roll=(tag,len)=>{let h=2166136261;for(const c of `${NS.currentChatKey?.()||''}|${vid}|${n}|${tag}`){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;return (h>>>0)%len};
    const pool=(v.pool||[v.gun]).filter(id=>NS.CATALOG.WEAPONS[id]),gun=pool[roll('gun',pool.length)]||v.gun;
    const brands=['AEGIS','ASHEN','VOLKOV','SKYLINE'],pick=(head,tag)=>{const has=brands.map(b=>`${head}_${b}_${grade}`).filter(id=>ITEM_DB[id]);return has[roll(tag,has.length||1)]};
    const kit=spec.kit.slice();kit[0]=pick('ARM','arm')||kit[0];kit[1]=pick('HELM','helm')||kit[1];
    const build=gun===v.gun?spec.build:(NS.gunsmith?.presetBuild?.(gun,v.grade==='半改'?'semi':'light')||undefined);
    return {...spec,gun,build,kit};
  }
  function redeemVoucher(s,vid,opts){
    let spec=NS.voucherContents(vid);
    if(!spec)return {ok:false,msg:'无法识别的配发券。'};
    if(s.FieldState?.行踪状态==='交火中')return {ok:false,msg:'交火中无法核销装备配发券。'};
    if(!(opts&&opts.trustAiLocation)&&!NS.canRedeemAtBase(s))return {ok:false,msg:'装备配发券须前往安全屋或据点特勤处核销，野外无法直接兑换。'};
    spec=drawVoucher(s,vid,spec);
    const rack=['安全屋储物','组织或公司库','载具货箱'].find(c=>NS.containerAccessible(s,c));
    const gun=NS.addWeapon(s,{platformId:spec.gun,name:spec.gun,attachments:spec.build});
    if(!gun)return {ok:false,msg:'配发枪暂不可用，未消耗券。'};
     
    const loose=gun.位置!=='持握'&&!rack;
    if(loose)s.Inventory.Weapons=s.Inventory.Weapons.filter(w=>w!==gun);
    else if(gun.位置!=='持握')gun.位置=rack;
    gun.magCur=0;
    const gunLabel=gun.name+'（'+(NS.gunsmith?.evaluateModGrade?.(gun)?.grade||spec.grade)+'）';
    const items=[...spec.other.map(id=>[id,1]),['AMMO:'+gun.ammoId,gun.magMax*spec.mags],...spec.kit.map(id=>[id,1])];
    const places=loose?{}:{[gun.位置]:[gunLabel]};
    for(const [id,qty] of items){
      if(!ITEM_DB[id])return {ok:false,msg:'套装物品不可用，未消耗券。'};
      const where=NS.economy?.deliverAsset?NS.economy.deliverAsset(s,id,qty,{preferContainer:'战术背包',source:'voucher',remoteStash:false}):NS.addItem(s,id,qty,'战术背包',{allowStash:true});
      if(!where||where.ok===false)return {ok:false,msg:'没有可用空间，未消耗券。'};
      if(where.destinations?.length>1){
        for(const d of where.destinations)(places[d.container] ||= []).push(ITEM_DB[id].name+' ×'+d.qty);
        continue;
      }
      const key=where.overflow?'待领区':where.container;
      (places[key] ||= []).push(ITEM_DB[id].name+(qty>1?' ×'+qty:''));
    }
    if(loose){
      s.Inventory.Weapons.push(gun);
      if(placeWeaponInContainerGrid(s,gun,'战术背包'))(places['战术背包'] ||= []).unshift(gunLabel);
      else{
        s.Inventory.Weapons=s.Inventory.Weapons.filter(w=>w!==gun);
        s.Economy=s.Economy||{};
        s.Economy.pendingPickups=Array.isArray(s.Economy.pendingPickups)?s.Economy.pendingPickups:[];
        s.Economy.pendingPickups.push({pickupId:'pk_vch_'+gun.wId,kind:'weapon',id:'WEAPON:'+gun.platformId,platformId:gun.platformId,name:gun.name,qty:1,weaponSnapshot:clone(gun),dur:gun.dur,durMax:gun.durMax,roundsFired:0,source:'voucher',reason:'配发券核销暂存',at:Number(s.World?.绝对时间?.累计分钟)||0});
        (places['待领区'] ||= []).unshift(gunLabel);
      }
    }
    const info=Object.entries(places).map(([k,v])=>k+' · '+v.join('、')).join('；');
    return {ok:true,msg:'已核销'+ITEM_DB[vid].name+'。'+info};
  }

   
  const VOUCHER_WORDS = '(?:级|制式|装备|武器|枪械|军需|物资|配发|兑换|核销)*(?:券|凭证)';
  const VOUCHER_GRADE_ALIAS = [
    ['VOUCHER_G', '2二两', '绿', '基础|入门', 1],
    ['VOUCHER_B', '3三', '蓝', '标准|职业', 2],
    ['VOUCHER_P', '4四', '紫', '高级|精锐', 3],
    ['VOUCHER_Y', '5五', '金', '精英|王牌', 4]
  ].map(([id, num, color, words, rank]) => ({
    id,
    rx: new RegExp(`(?:^|[^A-Za-z0-9_])(?:lv\\.?\\s*)?[${num}]级|(?:^|[^A-Za-z])lv\\.?\\s*[${num}](?!\\d)|${color}色|${color}${VOUCHER_WORDS}|(?:${words})${VOUCHER_WORDS}|(?:^|[^A-Za-z0-9])R${rank}\\s*${VOUCHER_WORDS}`, 'i'),
    bare: new RegExp(`^(?:[${num}]级|${color}色?|${words})$`)
  }));
  const isVoucherText = raw => /券|凭证|VOUCHER/i.test(raw) && !/后勤|服务|SERVICE/i.test(raw);

  function resolveVoucherIdAlias(idOrLabel) {
    const raw = String(idOrLabel == null ? '' : idOrLabel).normalize('NFKC').trim();
    if (!raw) return '';
    const code = raw.match(/(?:^|[^A-Za-z0-9])VOUCHER[_\-\s]*([GBPY])(?![A-Za-z0-9])/i);
    if (code) return 'VOUCHER_' + code[1].toUpperCase();
    for (const row of VOUCHER_GRADE_ALIAS) if (row.bare.test(raw)) return row.id;
     
    if (!isVoucherText(raw)) return '';
    for (const k of Object.keys(VOUCHERS)) if (raw.includes(ITEM_DB[k].name)) return k;
    for (const row of VOUCHER_GRADE_ALIAS) if (row.rx.test(raw)) return row.id;
    return '';
  }
  NS.resolveVoucherIdAlias = resolveVoucherIdAlias;

  function resolveVoucherEntry(s, idOrLabel) {
    const C = Array.isArray(s.Inventory.Collection) ? s.Inventory.Collection : [];
    const items = Array.isArray(s.Inventory.Items) ? s.Inventory.Items : [];
    const raw = String(idOrLabel == null ? '' : idOrLabel).trim();
    const aliasId = resolveVoucherIdAlias(raw);
    const hasQty = x => x && (x.qty == null ? 1 : Number(x.qty)) > 0;
    let entry = C.find(x => hasQty(x) && ((raw && x.uid === raw) || (raw && String(x.id || '').toUpperCase() === raw.toUpperCase()) || (aliasId && String(x.id || '').toUpperCase() === aliasId)));
    if (entry) return { entry, source: 'collection', id: String(entry.id || aliasId).toUpperCase() };
    const stray = items.find(x => hasQty(x) && ((raw && x.uid === raw) || (raw && String(x.id || '').toUpperCase() === raw.toUpperCase()) || (aliasId && String(x.id || '').toUpperCase() === aliasId)) && (ITEM_DB[x.id]?.cat === 'voucher'));
    if (stray) return { entry: stray, source: 'items', id: String(stray.id || aliasId).toUpperCase() };
     
    if (!aliasId && new RegExp('^[^，。]{0,6}?' + VOUCHER_WORDS + '\\s*(?:[x×*]?\\s*\\d+\\s*张?)?$', 'i').test(raw.normalize('NFKC')) && isVoucherText(raw)) {
      const held = C.map(x => ({ entry: x, source: 'collection' })).concat(items.map(x => ({ entry: x, source: 'items' })))
        .filter(h => hasQty(h.entry) && VOUCHERS[String(h.entry.id || '').toUpperCase()]);
      const kinds = [...new Set(held.map(h => String(h.entry.id).toUpperCase()))];
      if (kinds.length === 1) return Object.assign({ id: kinds[0] }, held[0]);
      if (kinds.length > 1) return { ambiguous: kinds.map(k => ITEM_DB[k].name) };
    }
    return null;
  }

   
  NS.normalizeVoucherRequest = function normalizeVoucherRequest(s, q) {
    if (!q || typeof q !== 'object' || !s || !s.Inventory) return q;
    const op = String(q.操作 || '').trim();
    const opNamesVoucher = new RegExp('^(?:兑换|核销|使用|兑现)' + VOUCHER_WORDS + '$').test(op) && isVoucherText(op);
    const redeemOp = op === '兑换' || op === '核销' || op === '兑现' || opNamesVoucher;
    if (!redeemOp && op !== '使用' && op !== '使用物品') return q;
    const labels = [q.编号, q.名称, q.物品, q.券, q.券ID].concat(opNamesVoucher ? [op.replace(/^(?:兑换|核销|使用|兑现)/, '')] : [])
      .map(x => (typeof x === 'string' ? x.trim() : '')).filter(Boolean);
    let ambiguous = '';
    for (const label of labels) {
      if (!redeemOp && !isVoucherText(label)) continue;
      const hit = resolveVoucherEntry(s, label);
      if (hit && hit.id && VOUCHERS[hit.id]) return Object.assign({}, q, { 操作: '兑换', 编号: hit.id });
      const named = resolveVoucherIdAlias(label);
      if (named) return Object.assign({}, q, { 操作: '兑换', 编号: named });
      if (hit && hit.ambiguous) ambiguous = ambiguous || label;
    }
    if (ambiguous) return Object.assign({}, q, { 操作: '兑换', 编号: ambiguous });
    return redeemOp ? Object.assign({}, q, { 操作: '兑换' }) : q;
  };

   
  NS.useCollection = function useCollection(id, draft, opts) {
    if (!draft && NS.assets) return NS.assets.button({ 操作: '兑换', 编号: id });
    const s = clone(draft || NS.getState());
    const C = Array.isArray(s.Inventory.Collection) ? s.Inventory.Collection : [];
    const items = Array.isArray(s.Inventory.Items) ? s.Inventory.Items : [];
    const hit = resolveVoucherEntry(s, id);
    if (!hit) return { ok: false, msg: '凭证栏里没有这件凭证。' };
    if (hit.ambiguous) return { ok: false, msg: `手里有多种配发券（${hit.ambiguous.join('、')}），请写明核销哪一种，未消耗券。` };
    const vid = hit.id;
    const def = ITEM_DB[vid];
    if (!def || def.cat !== 'voucher') return { ok: false, msg: '这件凭证不能直接使用。' };
    const curQty = hit.entry.qty == null ? 1 : Math.floor(Number(hit.entry.qty));
    if (!Number.isFinite(curQty) || curQty < 1) return { ok: false, msg: '凭证栏里没有这件凭证。' };
    hit.entry.qty = curQty - 1;
    if (hit.source === 'collection') {
      s.Inventory.Collection = C.filter(x => x && (x.qty == null ? 1 : Number(x.qty)) > 0);
    } else {
      s.Inventory.Items = items.filter(x => x && (x.qty == null ? 1 : Number(x.qty)) > 0);
    }
     
    s.Inventory.Items = (s.Inventory.Items || []).filter(x => !(x && String(x.id || '').toUpperCase() === vid && ITEM_DB[x.id]?.cat === 'voucher'));
    const r = redeemVoucher(s, vid, opts);
    if (r.ok) { if (draft) Object.assign(draft, s); else NS.saveState(s, r.msg); }
    return r;
  };

   
  NS.spendCollectionUse = function spendCollectionUse(uidOrId, amount, draft) {
    const s = draft || clone(NS.getState());
    const C = s.Inventory.Collection || [];
    const cost = Math.max(1, Math.floor(amount != null ? amount : 1));
    let entry = C.find(e => e && e.uid && e.uid === uidOrId);
    if (!entry) {
      const byId = C.filter(e => e && e.id === uidOrId && (e.qty || 0) > 0);
      if (byId.length) {
        byId.sort((a, b) => (a.dur != null ? a.dur : Infinity) - (b.dur != null ? b.dur : Infinity));
        entry = byId[0];
      }
    }
    if (!entry) return { ok: false, depleted: false, remaining: 0, msg: '藏品栏中未找到对应门卡或凭证。' };
    const def = ITEM_DB[entry.id];
    const name = (def && def.name) || entry.id;
    const full = fullDur(def);
    if (full && full > 0) {
      const durMax = entry.durMax || full;
      const curDur = entry.dur != null ? entry.dur : durMax;
      const nextDur = Math.max(0, curDur - cost);
      entry.dur = nextDur;
      const depleted = nextDur <= 0;
      if (depleted) {
        s.Inventory.Collection = C.filter(e => e !== entry);
      }
      const msg = depleted
        ? `${name}已用尽并自动失效移除。`
        : `使用${name}（消耗 ${cost} 次，剩余 ${nextDur}/${durMax} 次）。`;
      if (!draft) NS.saveState(s, msg);
      return { ok: true, depleted, remaining: nextDur, durMax, msg };
    }
    const curQty = entry.qty || 0;
    if (curQty <= 0) return { ok: false, depleted: true, remaining: 0, msg: `${name}已耗尽。` };
    const nextQty = Math.max(0, curQty - cost);
    entry.qty = nextQty;
    const depleted = nextQty <= 0;
    if (depleted) {
      s.Inventory.Collection = C.filter(e => e !== entry);
    }
    const msg = depleted
      ? `${name}已消耗完毕并移除。`
      : `消耗${name}×${cost}（剩余 ${nextQty}）。`;
    if (!draft) NS.saveState(s, msg);
    return { ok: true, depleted, remaining: nextQty, durMax: entry.durMax || 0, msg };
  };

   
  NS.repairRule = function repairRule(gearDef, kitDef) {
    const gap = gearDef.tierRank - kitDef.kitRank;
    let loss = (gearDef.repairLoss + kitDef.baseLoss) / 2;
    if (gap === 1) loss += 0.16; else if (gap >= 2) loss += 0.30;
    else if (gap < 0) loss -= 0.02 * -gap;
    loss = Math.max(0.02, +loss.toFixed(3));
    const cost = gap > 0 ? 1 + 0.2 * gap : gap < 0 ? Math.max(0.7, 1 - 0.1 * -gap) : 1;
    return { gap, loss, cost };
  };

  NS.applyTurnItem = applyUse;
  NS.useItem = function useItem(uid, opts) {
    const s = JSON.parse(JSON.stringify(NS.getState()));
    const r = applyUse(s, uid, opts);
    if (r.ok) NS.saveState(s, r.msg);
    return r;
  };

   
  NS.previewUse = function previewUse(uid) {
    const s = NS.getState();
    const it = s.Inventory.Items.find(i => i.uid === uid);
    if (!it) return { ok: false, msg: '' };
    const def = ITEM_DB[it.id] || {};
    const r = applyUse(clone(s), uid);
    const L = s.Player.生命与防护;
    let hint = '';
    if (def.cat === 'med_hp') {
      const need = Math.max(L.HP.最大 - L.HP.当前, limbMissing(L.部位健康));
      hint = need ? `回满需 ${need} 点，约 ${Math.ceil(need / def.healPerUse)} 次${need > it.dur ? `（本件仅剩 ${it.dur} 点，不够回满）` : ''}` : '生命已满';
    } else if (def.cat === 'repair_armor' || def.cat === 'repair_helm') {
      const g = L[def.cat === 'repair_armor' ? '护甲' : '头盔'], ad = g && g.id ? ITEM_DB[g.id] : null;
      if (ad) {
        const R = NS.repairRule(ad, def), miss = g.上限 - g.耐久;
        const r1 = Math.floor(miss / (1 + R.loss));
        hint = miss > 0 ? `修满约需 ${Math.ceil(r1 * R.cost)} 修理点（本件剩 ${it.dur}），每修 10 点上限约 -${(10 * R.loss).toFixed(1)}` : '耐久已满';
      }
    }
    return Object.assign({ hint }, r);
  };

  NS.durabilityOf = function durabilityOf(it) {
    const def = it && ITEM_DB[it.id];
    if (!def) return null;
    if (def.cat === 'armor' || def.cat === 'helmet') return { cur: it.dur, max: it.durMax, base: def.durability, kind: 'gear', unit: '' };
    if (def.durMax) return { cur: it.dur, max: def.durMax, kind: def.durKind, unit: def.durKind === 'uses' ? '次' : '点' };
    return null;
  };

   
  const STIM_WORDS = [[/再生|RC66/i, 'STIM_REGEN_P'], [/吗啡|镇痛针/, 'STIM_PAIN_B'], [/强心|黄金十分钟/, 'STIM_TITAN_R'], [/超频/, 'STIM_OVERCLOCK_R'], [/抗排异|稳态/, 'STIM_ANTIREJ_Y'], [/负重|承重|肌力/, 'STIM_MULE_Y'], [/止血针|速凝/, 'STIM_HEMO_G'], [/肾上腺/, 'STIM_ADREN_P']];
  NS.pickConsumable = function pickConsumable(s, cat, text) {
    let pool = s.Inventory.Items.filter(i => CARRY.includes(i.container) && (ITEM_DB[i.id] || {}).cat === cat);
    if (cat === 'stim' && text) { const hit = STIM_WORDS.find(([rx]) => rx.test(text)); if (hit && pool.some(i => i.id === hit[1])) pool = pool.filter(i => i.id === hit[1]); }
    pool.sort((a, b) => (a.dur || 0) - (b.dur || 0));
    return pool.find(i => applyUse(clone(s), i.uid).ok) || pool[0] || null;
  };

  

  NS.repairOrBuildTerminal = function repairOrBuildTerminal(mode, s, opts) {
    const o = opts || {};
    const field = s.FieldState;
    if (field?.行踪状态 === '交火中' || (!o.trustAiLocation && !NS.isAtWorkshopNode(field?.所在节点, s)))
      return { ok: false, msg: '交火中无法修造终端，请先脱离战斗并前往工坊、电台铺或暗箱维修点办理。' };
    const status = s.Player.信息终端.状态;
    if (mode === 'repair' ? status !== '损坏' : !['oldtown','milspec'].includes(mode) || status !== '无')
      return { ok: false, msg: '本次委托与当前终端状态不符，未扣费。' };
    const T = s.Player.信息终端;
    const fin = s.Player.财务与保障;
    const chipOpts = { aliases: ['MAT_TERM_CHIP_B'], requireAccessible: true };
    const accOpts = { requireAccessible: true };
    const pushTerminalReceipt = text => {
      s.RuntimeOps = s.RuntimeOps || {};
      s.RuntimeOps.事件回执 = Array.isArray(s.RuntimeOps.事件回执) ? s.RuntimeOps.事件回执 : [];
      s.RuntimeOps.事件回执.push({ tag: '终端', text: String(text), 已注入: false });
      if (s.RuntimeOps.事件回执.length > 30) s.RuntimeOps.事件回执 = s.RuntimeOps.事件回执.slice(-30);
    };

    if (T.状态 === '损坏') {
      const chipCnt = NS.countById(s, 'M114', chipOpts);
      if (chipCnt < 1) {
        if (o.allowShopSupply) {
          const chipPrice = (ITEM_DB.MAT_TERM_CHIP_B && ITEM_DB.MAT_TERM_CHIP_B.price) || (ITEM_DB.M114 && ITEM_DB.M114.price) || 1450;
          const total = 800 + chipPrice;
          if ((fin.个人现金SDU || 0) >= total) {
            fin.个人现金SDU -= total;
            T.状态 = '完好'; T.入手途径 = '工坊包料修复';
            const msg = `店主直接配齐加密基带通讯芯片并完成焊接维修，共扣除 ${total.toLocaleString()} SDU（含芯片 ${chipPrice.toLocaleString()} + 工费 800），信息终端已修复上线。`;
            pushTerminalReceipt(msg);
            return { ok: true, msg, cost: total, shopSupply: true };
          }
          const msg = `缺少加密基带通讯芯片（M114），若由工坊包料维修合计需 ${total.toLocaleString()} SDU（当前 ${Math.round(fin.个人现金SDU || 0)} SDU），或自带芯片 + 800 SDU 工费。`;
          return { ok: false, msg };
        }
        const msg = '缺少材料：修复终端需要 1 枚加密基带通讯芯片（当前持有 0 枚），请先在战区搜寻或从商人/黑市购得后再试。';
        return { ok: false, msg };
      }
      if (fin.个人现金SDU < 800) {
        const msg = `现金不足：终端维修需 800 SDU（当前 ${Math.round(fin.个人现金SDU || 0)} SDU）。`;
        return { ok: false, msg };
      }
      const spent=NS.consumeById(s, 'M114', 1, chipOpts);
      if(!spent?.ok)return {ok:false,msg:'未能取用基带芯片，未扣工费。'};
      fin.个人现金SDU -= 800;
      T.状态 = '完好'; T.入手途径 = '修复损坏';
      const msg = '已更换 1 枚加密基带通讯芯片并支付 800 SDU 维修费，信息终端修复完成、重新上线。';
      pushTerminalReceipt(msg);
      return { ok: true, msg, cost: 800 };
    }

    if (T.状态 === '无') {
      const hasChip = NS.countById(s, 'M114', chipOpts) >= 1;
      const hasOldtown = hasChip && NS.countById(s, 'MAT_TERM_CABLE_G', accOpts) >= 1 && NS.countById(s, 'MAT_TERM_CELL_G', accOpts) >= 1;
      const hasMilSpec = hasChip && NS.countById(s, 'M112', accOpts) >= 1 && NS.countById(s, 'M113', accOpts) >= 1 && NS.countById(s, 'M115', accOpts) >= 1;

      const wantMilSpec = mode === 'milspec' || (mode !== 'oldtown' && !hasOldtown && hasMilSpec);
      if (wantMilSpec) {
        if (!hasMilSpec) {
          const msg = '缺少材料：军规装配终端需要微电路主板、OLED 屏幕、加密基带通讯芯片与固态电池各 1。';
          return { ok: false, msg };
        }
        if (fin.个人现金SDU < 1800) {
          const msg = `现金不足：军规终端装配需 1,800 SDU（当前 ${Math.round(fin.个人现金SDU || 0)} SDU）。`;
          return { ok: false, msg };
        }
        NS.consumeById(s, 'M112', 1, accOpts);
        NS.consumeById(s, 'M113', 1, accOpts);
        NS.consumeById(s, 'M114', 1, chipOpts);
        NS.consumeById(s, 'M115', 1, accOpts);
        fin.个人现金SDU -= 1800;
        Object.assign(T, { 状态: '完好', 型号: 'TERM_CORP', 入手途径: '材料制造' });
        const msg = '已消耗军规四件套并支付 1,800 SDU，军规全件三防终端装配完成并上线。';
        pushTerminalReceipt(msg);
        return { ok: true, msg };
      }

      if (!hasOldtown) {
        const msg = '缺少材料：拼装老城终端需要加密基带通讯芯片、屏蔽排线、高容量锂电芯各 1（或集齐军规四件套）。';
        return { ok: false, msg };
      }
      if (fin.个人现金SDU < 800) {
        const msg = `现金不足：工坊拼装费需 800 SDU（当前 ${Math.round(fin.个人现金SDU || 0)} SDU）。`;
        return { ok: false, msg };
      }
      NS.consumeById(s, 'M114', 1, chipOpts);
      NS.consumeById(s, 'MAT_TERM_CABLE_G', 1, accOpts);
      NS.consumeById(s, 'MAT_TERM_CELL_G', 1, accOpts);
      fin.个人现金SDU -= 800;
      Object.assign(T, { 状态: '完好', 型号: 'TERM_OLDTOWN', 入手途径: '材料制造' });
      const msg = '已消耗基带芯片、屏蔽排线、锂电芯各 1 并支付 800 SDU，老城组装型三防终端拼装上线。';
      pushTerminalReceipt(msg);
      return { ok: true, msg };
    }
    return { ok: true, msg: '信息终端当前状态完好。' };
  };

  

  NS.limbSeverity = function limbSeverity(lb) {
    if (!lb) return 'green';
    const r = lb.max ? lb.cur / lb.max : 1;
    if (lb.status === '流血' || lb.status === '骨折' || lb.status === '重伤' || lb.cur <= 0 || r < 0.45) return 'red';
    if (lb.status === '轻伤' || r < 0.8) return 'yellow';
    return 'green';
  };

  NS.weaponStats = function weaponStats(w) {
    if (NS.gunsmith && NS.gunsmith.calcWeaponStats && w && w.family !== 'MELEE') {
      const st = NS.gunsmith.calcWeaponStats(w);
      if (st) return st;
    }
    return { vRec: 50, hRec: 50, ergo: 60, stab: 50, hip: 50, range: 50, weightKg: w && w.family === 'MELEE' ? 0.35 : 3, cells: 4, magMax: w ? w.magMax : 0, noise: 70 };
  };

  function activeStatus(s) {
    const t = (s.World && s.World.绝对时间 && s.World.绝对时间.累计分钟) || 0;
    return (s.Player.身体状况 || []).filter(x => x
      && !(x.到期分钟 && t >= x.到期分钟)
      && (typeof x.剩余秒 === 'number' ? x.剩余秒 > 0 : !(typeof x.剩余拍 === 'number' && x.剩余拍 <= 0)));
  }
  NS.activeStatus = activeStatus;

  NS.project = function project(state) {
    const s = state || NS.getState();
    const P = s.Player, L = P.生命与防护 || {};
    const eq = P.装备 || {};
    const rig = eq.胸挂 ? RIGS[eq.胸挂] : null;
    const bag = eq.背包 ? BAGS[eq.背包] : null;
    const items = (s.Inventory && s.Inventory.Items) || [];
    const weapons = (s.Inventory && s.Inventory.Weapons) || [];
    const collection = (s.Inventory && s.Inventory.Collection) || [];
    const used = c =>
      items.filter(i => i.container === c).reduce((a, i) => a + (i.w || 1) * (i.h || 1), 0)
      + weapons.filter(w => w && w.位置 === c && w.pouch).reduce((a, w) => {
          const fp = (w.w && w.h) ? { w: w.w, h: w.h } : NS.weaponFootprint(w);
          return a + (fp.w || 1) * (fp.h || 1);
        }, 0);
    const carried = items.filter(i => CARRY.includes(i.container));
    const itemKg = carried.reduce((a, i) => a + ((ITEM_DB[i.id] || {}).kg || 0) * (i.qty || 1), 0);
    const isCarriedWeapon = w => w && (w.位置 === '持握' || w.位置 === '战术背包' || w.位置 === '战术胸挂');
    const gunKg = weapons.filter(isCarriedWeapon).reduce((a, w) => a + (NS.weaponStats(w).weightKg || 0), 0);
    const helm = L.头盔 && HELMETS[L.头盔.id];
    const arm = L.护甲 && ARMORS[L.护甲.id];
    const gearKg = (helm ? helm.kg : 0) + (arm ? arm.kg : 0) + (rig ? rig.weightKg : 0) + (bag ? bag.weightKg : 0);
    const st = activeStatus(s);
    const build = (P && P.角色构建) || {};
    const traits = Array.isArray(build.特长) ? build.特长 : [];
    const augGear = build.强化装具 && typeof build.强化装具 === 'object' ? build.强化装具 : null;
    let buildCarryBonus = 0;
    if (traits.some(t => t && (t.id === 'tr_mule' || /负重驼骡|重负驼骡/.test(String(t.name || ''))))) {
      buildCarryBonus += 8;
    }
    if (augGear && (augGear.id === 'aug_hydraulics' || augGear.id === 'aug_hydro_legs' || /液压承重腿架/.test(String(augGear.name || '')))) {
      buildCarryBonus += 12;
    }
    const bonus = st.reduce((a, x) => a + (+x.负重加成 || 0), 0) + buildCarryBonus;
    const total = +(itemKg + gunKg + gearKg).toFixed(1);
    const agi = (P.六维能力 && Number(P.六维能力.战术机动)) || 10;
    const max = +(42 + agi * 0.8 + bonus).toFixed(1);
    const ratio = max > 0 ? total / max : 0;
    const burden = ratio > 1 ? '超载驼骡' : ratio > 0.75 ? '重负涉险' : ratio > 0.45 ? '标准作战' : '轻装猎豹';
     
    const speed = ratio > 1.3 ? 0.65 : ratio > 1 ? 0.8 : ratio > 0.75 ? 0.9 : 1;

    const priceOf = i => {
      const d = ITEM_DB[i.id] || {};
      const full = fullDur(d);
      const base = d.price || 0;
      if (d.perRound) return base * (i.qty || 0) / 30;
      if (full && i.dur != null) return base * (0.25 + 0.75 * i.dur / (i.durMax || full));
      if (i.broken) return Math.round(base * 0.35 * (i.qty || 1));
      return base * (i.qty || 1);
    };
    const weaponValue = w => {
      if (!w || w.family === 'MELEE') return 0;
      if (w.sigCode && NS.CATALOG.SIG_WEAPONS[w.sigCode]) return NS.CATALOG.SIG_WEAPONS[w.sigCode].price || 50000;
      if (w.platformId && NS.CATALOG.WEAPONS[w.platformId]) return NS.CATALOG.WEAPONS[w.platformId].price || 12000;
      return 12000;
    };
    const collectionValue = collection.reduce((a, c) => {
      if (!c || (c.qty || 0) <= 0) return a;
      return a + priceOf(c);
    }, 0);
    const value = Math.round(
      carried.reduce((a, i) => a + priceOf(i), 0)
      + weapons.filter(w => isCarriedWeapon(w) && w.family !== 'MELEE').reduce((a, w) => a + weaponValue(w), 0)
      + (helm ? helm.price * (0.25 + 0.75 * ((L.头盔.耐久 || 0) / (helm.durability || 1))) : 0)
      + (arm ? arm.price * (0.25 + 0.75 * ((L.护甲.耐久 || 0) / (arm.durability || 1))) : 0)
      + (rig && ITEM_DB[eq.胸挂] ? ITEM_DB[eq.胸挂].price : 0)
      + (bag && ITEM_DB[eq.背包] ? ITEM_DB[eq.背包].price : 0)
      + collectionValue
    );

    const trunkLay = NS.containerLayout(s, '载具货箱');
    const safeLay = NS.containerLayout(s, '安全屋储物');
    const orgLay = NS.containerLayout(s, '组织或公司库');

    const gearMods = computeGearModifiers(s);

    return {
      totalKg: total, maxKg: max, burden, speed, burdenRatio: ratio, carryBonus: bonus,
      rigUsed: used('战术胸挂'), rigTotal: rig ? rig.total : 0,
      pocketUsed: used('腰封腿包'), pocketTotal: POCKETS.total,
      bagUsed: used('战术背包'), bagTotal: bag ? bag.total : 0,
      trunkUsed: used('载具货箱'), trunkTotal: trunkLay ? trunkLay.total : 0,
      safeUsed: used('安全屋储物'), safeTotal: safeLay ? safeLay.total : 0,
      orgUsed: used('组织或公司库'), orgTotal: orgLay ? orgLay.total : 0,
      gearValue: value,
      gearMods,
      terminalOpen: !!(P.信息终端 && P.信息终端.状态 === '完好')
    };
  };

  

  function computeGearModifiers(state) {
    const s = state || NS.getState();
    const L = (s && s.Player && s.Player.生命与防护) || {};
    const helm = L.头盔 && L.头盔.id ? HELMETS[L.头盔.id] : null;
    const arm = L.护甲 && L.护甲.id ? ARMORS[L.护甲.id] : null;
    const hearing = helm && Number.isFinite(Number(helm.hearing)) ? Number(helm.hearing) : 0;
    const helmMove = helm && Number.isFinite(Number(helm.movePenalty)) ? Number(helm.movePenalty) : 0;
    const armMove = arm && Number.isFinite(Number(arm.movePenalty)) ? Number(arm.movePenalty) : 0;
    const movePenalty = +(helmMove + armMove).toFixed(3);
    const visor = !!(helm && helm.visor);
    const notes = [];
    if (hearing >= 12) notes.push(`拾音增强 +${hearing}m（侦察/听声辨位与先手预警有利）`);
    else if (hearing > 0) notes.push(`轻度拾音 +${hearing}m（脚步与枪声辨位更清）`);
    else if (hearing <= -14) notes.push(`闷耳隔音 ${hearing}m（重盔屏蔽环境声，听声辨位与防伏击受限）`);
    else if (hearing < 0) notes.push(`听力衰减 ${hearing}m（偏沉隔音，侦听距离缩短）`);
    if (movePenalty >= 0.14) notes.push(`重甲滞缓 -${Math.round(movePenalty * 100)}%（机动/撤离/潜行固定受限）`);
    else if (movePenalty >= 0.08) notes.push(`护甲负滞 -${Math.round(movePenalty * 100)}%（机动动作略显笨重）`);
    if (visor) notes.push('防弹面罩（面部护甲生效，降低闪光与流弹碎屑影响，边缘视野略收窄）');
    return {
      helmetId: (L.头盔 && L.头盔.id) || '',
      armorId: (L.护甲 && L.护甲.id) || '',
      helmetName: helm ? helm.name : '',
      armorName: arm ? arm.name : '',
      hearing,
      movePenalty,
      visor,
      hearingShift: hearing >= 12 ? 1 : (hearing <= -14 ? -1 : 0),
      moveShift: movePenalty >= 0.14 ? 2 : (movePenalty >= 0.08 ? 1 : 0),
      notes
    };
  }
  NS.computeGearModifiers = computeGearModifiers;

  NS.isEngineStatus = x => !!x && (/^(?:ST_|BLEED_)/.test(String(x.id || '')) || x.剩余秒 != null || x.剩余拍 != null);
  function computeBuffModifiers(state) {
    const s = state || NS.getState();
    const P = (s && s.Player) || {};
    const L = P.生命与防护 || {};
    const active = activeStatus(s);
    const mod = {
      aim: 0, mobility: 0, stealth: 0, reflex: 0, melee: 0, alert: 0,
      recoilControl: 0, ergo: 0, physique: 0, willpower: 0,
      thermalSuppress: false, nightVision: false, immuneFlash: false, immuneConcussion: false,
      painkiller: false, ignoreFracture: false, ignoreWeight: false, ignoreArmorMove: false,
      flinchImmune: false, od: false,
      hunger: Number.isFinite(Number(L.饱食度)) ? Math.max(0, Math.min(100, Math.round(Number(L.饱食度)))) : 100,
      thirst: Number.isFinite(Number(L.口渴度)) ? Math.max(0, Math.min(100, Math.round(Number(L.口渴度)))) : 100,
      hungerPenalty: 0,
      thirstPenalty: 0,
      sources: []
    };
    if (mod.hunger < 15) mod.hungerPenalty = 2;
    else if (mod.hunger < 30) mod.hungerPenalty = 1;
    if (mod.thirst < 15) mod.thirstPenalty = 2;
    else if (mod.thirst < 30) mod.thirstPenalty = 1;

    active.forEach(x => {
      if (!x) return;
      const nm = String(x.名称 || '');
       
      const fromItem = NS.isEngineStatus(x);
      const desc = fromItem ? String(x.说明 || '') : '';
      const ef = (x.效果 && typeof x.效果 === 'object') ? x.效果 : {};
      const numOrParse = (key, rx) => {
        if (Number.isFinite(Number(ef[key]))) return Number(ef[key]);
        const m = desc.match(rx);
        return m ? Number(m[1]) || 0 : 0;
      };
      const aim = numOrParse('aim', /枪械\s*\+\s*(\d+(?:\.\d+)?)/);
      const mob = numOrParse('mobility', /机动\s*\+\s*(\d+(?:\.\d+)?)/);
      const stl = numOrParse('stealth', /隐蔽\s*\+\s*(\d+(?:\.\d+)?)/);
      const ref = numOrParse('reflex', /(?:反应|枪感)\s*\+\s*(\d+(?:\.\d+)?)/);
      const mel = numOrParse('melee', /近战\s*\+\s*(\d+(?:\.\d+)?)/);
      const alt = numOrParse('alert', /警觉\s*\+\s*(\d+(?:\.\d+)?)/);
      const rec = numOrParse('recoilControl', /稳控\s*\+\s*(\d+(?:\.\d+)?)/);
      const erg = numOrParse('ergo', /操控\s*\+\s*(\d+(?:\.\d+)?)/);
      const phy = numOrParse('physique', /体魄\s*\+\s*(\d+(?:\.\d+)?)/);
      const wil = Number(ef.willpower) || (fromItem && /精力充沛/.test(nm) ? 1 : 0);

      mod.aim += aim;
      mod.mobility += mob;
      mod.stealth += stl;
      mod.reflex += ref;
      mod.melee += mel;
      mod.alert += alt;
      mod.recoilControl += rec;
      mod.ergo += erg;
      mod.physique += phy;
      mod.willpower += wil;

      if (ef.thermalSuppress || /红外热特征/.test(desc)) mod.thermalSuppress = true;
      if (ef.nightVision || /暗夜视觉/.test(desc)) mod.nightVision = true;
      if (ef.immuneFlash || /免疫闪光/.test(desc)) mod.immuneFlash = true;
      if (ef.immuneConcussion || /免疫震荡/.test(desc)) mod.immuneConcussion = true;
      if (ef.painkiller || x.忽略骨折 || (fromItem && /镇痛|止痛|布洛芬|萘普生|含片|吗啡/.test(nm + desc))) mod.painkiller = true;
      if (ef.ignoreFracture || x.忽略骨折) mod.ignoreFracture = true;
      if (ef.ignoreWeight || x.无视负重) mod.ignoreWeight = true;
      if (ef.ignoreArmorMove || /无视重甲移速/.test(desc)) mod.ignoreArmorMove = true;
      if (ef.flinchImmune || /免受击上扬|受击晃动/.test(desc)) mod.flinchImmune = true;
      if (ef.allPenalty || (fromItem && /过载/.test(nm))) mod.od = true;
      if (aim || mob || stl || ref || mel || alt || rec || erg || phy) mod.sources.push(nm);
    });
    return mod;
  }
  NS.computeBuffModifiers = computeBuffModifiers;

  function describeItemEffects(defOrId) {
    const def = typeof defOrId === 'string' ? ITEM_DB[defOrId] : defOrId;
    if (!def || typeof def !== 'object') return null;
    const lines = [];
    const tags = [];
    let duration = '';
    let sideEffect = '';

    if (def.cat === 'helmet' || def.cat === 'armor') {
      lines.push(`防护等级：AV${def.av || 0}（最大耐久 ${def.durability || 0}，单次维修损耗 ${Math.round((def.repairLoss || 0) * 100)}%）`);
      if (def.cat === 'helmet') {
        const h = Number(def.hearing) || 0;
        if (h > 0) { lines.push(`拾音增强：+${h}m（听声辨位、察觉伏击与潜行预警更强）`); tags.push(`拾音 +${h}m`); }
        else if (h < 0) { lines.push(`听力衰减：${h}m（厚重盔体隔音，降低脚步与环境听觉灵敏度）`); tags.push(`隔音 ${h}m`); }
        else { lines.push('听觉影响：标准（无明显隔音或放大）'); }
        if (def.visor) { lines.push('防弹面罩：防护脸部流弹与破片，降低闪光致盲风险，边缘视野略收窄'); tags.push('带防弹面罩'); }
      }
      const mp = Number(def.movePenalty) || 0;
      if (mp > 0) { lines.push(`机动惩罚：-${Math.round(mp * 100)}%（重甲会降低机动、绕后与脱离交火检定）`); tags.push(`机动 -${Math.round(mp * 100)}%`); }
      else { lines.push('机动惩罚：无（轻量化设计，不影响机动闪避）'); }
      return { lines, duration, sideEffect, tags };
    }

    if (def.cat === 'med_hp') {
      lines.push(`单次治疗最多回复 ${def.healPerUse || 0} 点生命与部位耐久（总容量 ${def.durMax || 0} 点，施用速度：${def.speed || '中'}）`);
      if (def.stopsLightBleed) { lines.push('附带效果：可同时处理轻度出血'); tags.push('止轻血'); }
      if (def.painBeats) { lines.push(`附带镇痛：持续 ${def.painBeats * 5} 秒（${def.painBeats} 轮），忽略轻伤惩罚`); tags.push('附带镇痛'); }
      return { lines, duration, sideEffect, tags };
    }
    if (def.cat === 'med_bleed') {
      lines.push(`可止住${def.heavy ? '大出血与普通出血' : '普通轻度出血'}（共 ${def.durMax || 1} 次）`);
      if (def.antiInfection) { lines.push('附带效果：清创抗感染'); tags.push('抗感染'); }
      if (def.arteryShield) { lines.push('附带效果：动脉快速封堵'); tags.push('速凝封堵'); }
      if (def.painBeats) { lines.push(`附带镇痛：${def.painBeats * 5} 秒`); tags.push('轻度镇痛'); }
      return { lines, duration, sideEffect, tags };
    }
    if (def.cat === 'med_surg') {
      lines.push(`战地清创固定：每次处理 ${def.limbsPerUse || 1} 处骨折或重伤部位，恢复至上限 ${Math.round((def.retain || 0.7) * 100)}%（共 ${def.durMax || 1} 次，速度：${def.speed || '中'}）`);
      lines.push('使用限制：须脱离交火在安全位置施术');
      tags.push('治骨折/重伤');
      return { lines, duration, sideEffect, tags };
    }
    if (def.cat === 'med_pain') {
      lines.push(`屏蔽骨折与手臂/腿部伤势导致的检定下调（共 ${def.durMax || 1} 次，服用耗时 ${def.useSec || 3} 秒）`);
      duration = `${def.durMin || 12} 分钟 / ${def.beats || 6} 轮交锋`;
      if (def.dehydration) sideEffect = `口渴 -${def.dehydration}`;
      tags.push('战前镇痛', '免骨折惩罚');
      return { lines, duration, sideEffect, tags };
    }
    if (def.cat === 'stim' && def.fx) {
      const fx = def.fx;
      if (fx.stop_bleed) { lines.push('瞬间止住全身所有出血部位'); tags.push('全止血'); }
      if (fx.instant_hp) { lines.push(`立刻回复 ${fx.instant_hp} 点生命与受伤部位`); tags.push(`瞬回 +${fx.instant_hp}HP`); }
      if (fx.hot_hp_per_beat) { lines.push(`持续再生：每轮交锋回复 ${fx.hot_hp_per_beat} 点生命`); tags.push(`再生 +${fx.hot_hp_per_beat}/轮`); }
      if (fx.ignore_fracture) { lines.push('强效镇痛：屏蔽骨折、重伤减速与受击晃动'); tags.push('屏蔽骨折'); }
      if (fx.flinch_immune) { lines.push('免疫受击准星上扬与疼痛硬直'); tags.push('免硬直'); }
      if (fx.reflex_bonus) { lines.push(`神经反应与枪感 +${fx.reflex_bonus}（显著提升射击、闪避与先手检定）`); tags.push(`枪感 +${fx.reflex_bonus}`); }
      if (fx.ergo_bonus) { lines.push(`临时操控 +${fx.ergo_bonus}（更快举枪抢先手）`); tags.push(`操控 +${fx.ergo_bonus}`); }
      if (fx.physique_bonus) { lines.push(`体魄与爆发 +${fx.physique_bonus}（提升机动、抗压与耐受）`); tags.push(`体魄 +${fx.physique_bonus}`); }
      if (fx.carry_bonus_kg) { lines.push(`负重上限 +${fx.carry_bonus_kg}kg`); tags.push(`负重 +${fx.carry_bonus_kg}kg`); }
      if (fx.ignore_weight || fx.ignore_armor_move_penalty) { lines.push('解除超重与重甲移速惩罚'); tags.push('无视负重'); }
      if (fx.clear_spine_heat) { lines.push('脊柱热负荷与神经排异度立刻清零，消除排异震颤'); tags.push('清热/抗排异'); }
      if (fx.anti_oneshot_floor_hp) { lines.push(`强心保底：药效内非爆头伤害不会使生命低于 ${fx.anti_oneshot_floor_hp} 点`); tags.push('防休克保底'); }
      if (fx.duration_beats) duration = `${fx.duration_beats * 5} 秒（${fx.duration_beats} 轮交锋）`;
      sideEffect = (fx.side_effect && fx.side_effect !== '无') ? `${fx.side_effect}；30分钟内连打 3 支针剂会触发药物过载（全检定 -1）` : '30分钟内连打 3 支针剂会触发药物过载（全检定 -1）';
      return { lines, duration, sideEffect, tags };
    }
    if (def.useEffect && typeof def.useEffect === 'object') {
      const ue = def.useEffect;
      if (ue.unlockDoorTier) { lines.push(`门禁凭据：可开启对应 ${ue.unlockDoorTier} 级加密门/密室`); tags.push('门禁卡/钥匙'); return { lines, duration, sideEffect, tags }; }
      if (ue.shieldDirtyItems) { lines.push('随身携带即可自动屏蔽黑货/加密物品的电子追踪信号'); tags.push('电磁屏蔽'); return { lines, duration, sideEffect, tags }; }
      if (ue.stopAllBleed || ue.stopBleed || ue.stopHeavyBleed) { lines.push('快速止住全部出血（含大出血）'); tags.push('强效止血'); }
      if (ue.stopLightBleed) { lines.push('止住轻度出血'); tags.push('止轻血'); }
      if (ue.fullRevive) { lines.push('特级创伤抢救：回满生命并固定骨折部位'); tags.push('特级抢救'); }
      else if (ue.healHp || ue.instantHp) { lines.push(`立刻回复 ${ue.healHp || ue.instantHp} 点生命与部位耐久`); tags.push(`回血 +${ue.healHp || ue.instantHp}`); }
      if (ue.hotHpPerBeat) { lines.push(`持续再生：每轮交锋回复 ${ue.hotHpPerBeat} 点生命`); tags.push(`再生 +${ue.hotHpPerBeat}/轮`); }
      if (ue.cureFracture || ue.repairLimb || ue.assistFractureSurgery) { lines.push('固定骨折与严重创伤部位'); tags.push('治骨折'); }
      if (ue.reviveDownedAlly) { lines.push(`紧急强心拉起倒地队友（${ue.windowBeats || 2} 轮窗口内）`); tags.push('拉起队友'); }
      if (ue.aimBonus) { lines.push(`射击掌控 +${ue.aimBonus}（直接计入开火检定）`); tags.push(`枪械 +${ue.aimBonus}`); }
      if (ue.mobilityBonus) { lines.push(`战术机动 +${ue.mobilityBonus}（直接计入机动、闪避、撤离检定）`); tags.push(`机动 +${ue.mobilityBonus}`); }
      if (ue.stealthBonus) { lines.push(`潜入隐蔽 +${ue.stealthBonus}（直接计入潜行与袭杀检定）`); tags.push(`隐蔽 +${ue.stealthBonus}`); }
      if (ue.reflexBonus) { lines.push(`临场反应 +${ue.reflexBonus}（直接计入闪避、先手与应对检定）`); tags.push(`反应 +${ue.reflexBonus}`); }
      if (ue.meleeBonus) { lines.push(`近战爆发 +${ue.meleeBonus}（直接计入近身搏杀检定）`); tags.push(`近战 +${ue.meleeBonus}`); }
      if (ue.alertBonus) { lines.push(`警觉侦察 +${ue.alertBonus}（提升侦察、反伏击与听觉预警）`); tags.push(`警觉 +${ue.alertBonus}`); }
      if (ue.recoilControlBonus) { lines.push(`稳枪控枪 +${ue.recoilControlBonus}（提升连发命中与弹着集中）`); tags.push(`稳控 +${ue.recoilControlBonus}`); }
      if (ue.carryBonusKg) { lines.push(`负重上限 +${ue.carryBonusKg}kg，并暂时解除超重滞缓`); tags.push(`负重 +${ue.carryBonusKg}kg`); }
      if (ue.thermalSuppress) { lines.push('压制红外热特征，降低热成像与夜战侦测风险'); tags.push('热特征压制'); }
      if (ue.nightVision) { lines.push('暗夜视觉敏化，消除夜间/暗处视线减益'); tags.push('暗夜视觉'); }
      if (ue.immuneFlash) { lines.push('免疫闪光弹致盲'); tags.push('防闪光'); }
      if (ue.immuneConcussion) { lines.push('免疫爆炸震荡与耳鸣'); tags.push('防震荡'); }
      if (ue.immuneFrostbite) { lines.push('极地抗寒防冻伤'); tags.push('抗寒'); }
      if (ue.ignoreParalysis) { lines.push('抵抗神经麻痹与电击失能'); tags.push('抗麻痹'); }
      if (ue.ignoreHeavyWound || ue.ignoreFracture || ue.painkiller) { lines.push('强效镇痛：屏蔽骨折与重伤带来的行动下调'); tags.push('强效镇痛'); }
      else if (ue.painkillerLight) { lines.push('轻度镇痛：缓解轻伤疼痛'); tags.push('轻度镇痛'); }
      if (ue.clearSpineHeat || ue.clearRejection) { lines.push('清零脊柱负荷与神经排异度'); tags.push('清零排异'); }
      else if (ue.spineHeatReduce) { lines.push(`降低脊柱热负荷 -${ue.spineHeatReduce}${ue.clearRejectionTremor ? '，并消除排异震颤' : ''}`); tags.push(`散热 -${ue.spineHeatReduce}`); }
      if (ue.boostSyncCap) { lines.push('提升神经同步承受上限'); tags.push('同步稳定'); }
      if (ue.clearShock || ue.preventShock || ue.preventFaint || ue.clearBlackout || ue.restoreBloodVolume) lines.push('恢复循环血容量，解除休克与晕厥风险');
      if (ue.clearConcussion || ue.clearVertigo) lines.push('缓解脑震荡、耳鸣与眩晕');
      if (ue.clearVenom || ue.clearAllergy) lines.push('中和毒素与急性过敏反应');
      if (ue.clearFatigue || ue.clearFatigueLight) lines.push('驱散疲劳与困倦');
      if (ue.clearBurn || ue.clearEmpArcPain) lines.push('舒缓灼伤与电弧神经痛');
      if (ue.clearDustCough || ue.clearGas || ue.clearSmokeChoke) lines.push('扩张气道，缓解毒气、烟雾与微尘呛咳');
      if (ue.clearCramp) lines.push('解除肌肉痉挛与抽筋');
      if (ue.clearInfection) lines.push('清除伤口感染与破伤风风险');
      if (ue.clearRadiation || ue.clearHeavyMetal) lines.push('螯合排出体内辐射与重金属污染');
      if (typeof ue.restoreEnergy === 'number' && ue.restoreEnergy > 0) { lines.push(`恢复饱食度 +${ue.restoreEnergy}`); tags.push(`饱食 +${ue.restoreEnergy}`); }
      else if (ue.restoreEnergy === true) { lines.push('恢复饱食度 +25'); tags.push('饱食 +25'); }
      if (ue.clearHunger) { lines.push('快速补充血糖与能量（饱食 +35）'); tags.push('饱食 +35'); }
      if (typeof ue.restoreHydration === 'number' && ue.restoreHydration > 0) { lines.push(`${ue.purifyWater ? '净化野外水源并' : ''}恢复口渴度 +${ue.restoreHydration}`); tags.push(`口渴 +${ue.restoreHydration}`); }
      else if (typeof ue.restoreHydration === 'number' && ue.restoreHydration < 0) { lines.push(`注意：饮用/食用后口渴度 ${ue.restoreHydration}`); }
      if (ue.clearDehydration) { lines.push('快速补充电解质与水分（口渴 +40）'); tags.push('口渴 +40'); }
      if (ue.moraleBoost) { lines.push('恢复士气与精神状态（获得「精力充沛」60分钟）'); tags.push('提振士气'); }
      if (ue.restoreStamina) lines.push('快速恢复体能耐力');
      if (ue.durationMin) duration = `${ue.durationMin} 分钟`;
      else if (ue.durationBeats) duration = `${ue.durationBeats * 5} 秒（${ue.durationBeats} 轮交锋）`;
      const sides = [];
      if (ue.afterEffect) sides.push(ue.afterEffect);
      if (def.cat === 'stim') sides.push('30分钟内连打 3 支针剂会触发药物过载（全检定 -1）');
      sideEffect = sides.join('；');
      return lines.length ? { lines, duration, sideEffect, tags } : null;
    }
    return null;
  }
  NS.describeItemEffects = describeItemEffects;

  function buildStatusDetail(entry) {
    if (!entry || typeof entry !== 'object') return null;
    const nm = String(entry.名称 || entry.name || '').trim();
    const kind = (entry.性质 === '减益' || entry.kind === 'debuff') ? '减益' : '增益';
    const note = String(entry.说明 || entry.note || '').trim();
    const src = String(entry.来源 || entry.source || '').trim();
    const impacts = [];
    const ef = (entry.效果 && typeof entry.效果 === 'object') ? entry.效果 : {};
    if (ef.aim) impacts.push(`射击/枪械掌控检定 +${ef.aim}`);
    if (ef.mobility) impacts.push(`战术机动/闪避/撤离检定 +${ef.mobility}`);
    if (ef.stealth) impacts.push(`潜入隐蔽/袭杀检定 +${ef.stealth}`);
    if (ef.reflex) impacts.push(`临场反应/先手应对 +${ef.reflex}`);
    if (ef.melee) impacts.push(`近战搏杀检定 +${ef.melee}`);
    if (ef.alert) impacts.push(`侦察/反伏击警觉 +${ef.alert}`);
    if (ef.recoilControl) impacts.push(`连发稳控与弹着集中 +${ef.recoilControl}`);
    if (ef.ergo) impacts.push(`临时操控速度 +${ef.ergo}`);
    if (ef.physique) impacts.push(`体魄与耐受 +${ef.physique}`);
    if (ef.willpower) impacts.push('抗压与士气小幅提升');
    if (ef.thermalSuppress) impacts.push('压制红外热特征，隐蔽与反侦察有利');
    if (ef.nightVision) impacts.push('暗夜视觉增强，无视低光视线惩罚');
    if (ef.immuneFlash) impacts.push('免疫闪光弹致盲');
    if (ef.immuneConcussion) impacts.push('免疫爆炸震荡与耳鸣');
    if (ef.painkiller || entry.忽略骨折) impacts.push('屏蔽手臂/腿部轻伤、重伤与骨折导致的检定下调');
    if (ef.ignoreWeight || entry.无视负重) impacts.push('背得再多也不拖慢移动');
    if (ef.ignoreArmorMove) impacts.push('无视重甲带来的移速与机动惩罚');
    if (entry.负重加成) impacts.push(`随身负重上限 +${entry.负重加成} kg`);
    if (entry.每拍回复) impacts.push(`每轮交锋自动回复 ${entry.每拍回复} 点生命`);
    if (entry.保底生命) impacts.push(`非爆头伤害不会使生命低于 ${entry.保底生命} 点`);
    if (entry.承伤倍率 && entry.承伤倍率 > 1) impacts.push(`受到伤害提高 ${Math.round((entry.承伤倍率 - 1) * 100)}%`);
    if (ef.allPenalty || (NS.isEngineStatus(entry) && /过载/.test(nm))) impacts.push('所有检定固定下调 1 档');
    if (/超载驼骡/.test(nm)) impacts.push('移动慢两成以上，不影响检定（卸下些东西就恢复）');
    else if (/重负涉险/.test(nm)) impacts.push('移动慢一成，不影响检定（减到 75% 以下就恢复）');
    if (/严重饥饿/.test(nm)) impacts.push('饱食度低于 15%：体能、机动与射击检定固定 -2 档（进食后解除）');
    else if (/饥饿/.test(nm)) impacts.push('饱食度低于 30%：体能与机动检定固定 -1 档（进食后解除）');
    if (/严重脱水/.test(nm)) impacts.push('口渴度低于 15%：射击专注、侦察与机动检定固定 -2 档（补水后解除）');
    else if (/口渴脱水/.test(nm)) impacts.push('口渴度低于 30%：专注与机动检定固定 -1 档（补水后解除）');
    if (/出血|流血/.test(nm)) impacts.push('每轮交锋持续失血 3 点（使用绷带/止血带/止血针后解除）');
    if (/闷耳隔音|听力衰减/.test(nm)) impacts.push('厚重防弹头盔屏蔽脚步与环境声，侦察/听声辨位固定 -1 档');
    if (/重甲滞缓/.test(nm)) impacts.push('重甲机动惩罚偏高，机动/撤离/潜行固定 -1 档');
    if (/拾音增强/.test(nm)) impacts.push('高切拾音耳机放大脚步与枪声，侦察/防伏击固定 +1 档');
    if (!impacts.length && note) impacts.push(note);
    return { name: nm, kind, source: src, note, impacts };
  }
  NS.buildStatusDetail = buildStatusDetail;

  

  const LOOT_GRADE_TABLE = {
    1: { grade: 1, label: '1级', color: '#8A949E', durationMs: 550 },
    2: { grade: 2, label: '2级', color: '#34C38F', durationMs: 850 },
    3: { grade: 3, label: '3级', color: '#4B8CE8', durationMs: 1350 },
    4: { grade: 4, label: '4级', color: '#9D7AEA', durationMs: 2150 },
    5: { grade: 5, label: '5级', color: '#D99B38', durationMs: 3100 },
    6: { grade: 6, label: '6级', color: '#E05252', durationMs: 4200 }
  };
  const QUALITY_TO_GRADE = { '白': 1, '绿': 2, '蓝': 3, '紫': 4, '金': 5, '红': 6, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6 };

  function normalizeGradeNum(q, fallback) {
    if (typeof q === 'number' && Number.isFinite(q)) return Math.max(1, Math.min(6, Math.round(q)));
    const s = String(q || '').trim().replace(/级$/, '');
    if (QUALITY_TO_GRADE[s]) return QUALITY_TO_GRADE[s];
    const n = parseInt(s, 10);
    if (Number.isFinite(n)) return Math.max(1, Math.min(6, n));
    return fallback || 2;
  }

  function findItemIdByLookup(rawIdOrName) {
    const key = String(rawIdOrName || '').trim();
    if (!key) return null;
    if (ITEM_DB[key]) return { kind: 'item', id: key, def: ITEM_DB[key] };
    const upper = key.toUpperCase();
    if (ITEM_DB[upper]) return { kind: 'item', id: upper, def: ITEM_DB[upper] };
    if (ITEM_DB['AMMO:' + key]) return { kind: 'item', id: 'AMMO:' + key, def: ITEM_DB['AMMO:' + key] };
    if (NS.CATALOG.WEAPONS && NS.CATALOG.WEAPONS[key]) return { kind: 'weapon', id: key, def: NS.CATALOG.WEAPONS[key] };
    if (NS.CATALOG.SIG_WEAPONS && NS.CATALOG.SIG_WEAPONS[key]) return { kind: 'sig_weapon', id: key, def: NS.CATALOG.SIG_WEAPONS[key] };
    const lower = key.toLowerCase();
    const itemKeys = Object.keys(ITEM_DB);
    for (let i = 0; i < itemKeys.length; i++) {
      const k = itemKeys[i];
      if (k.toLowerCase() === lower) return { kind: 'item', id: k, def: ITEM_DB[k] };
    }
    for (let i = 0; i < itemKeys.length; i++) {
      const k = itemKeys[i];
      const d = ITEM_DB[k];
      if (d && d.name && String(d.name).trim() === key) return { kind: 'item', id: k, def: d };
    }
    const wKeys = Object.keys(NS.CATALOG.WEAPONS || {});
    for (let i = 0; i < wKeys.length; i++) {
      const k = wKeys[i];
      const d = NS.CATALOG.WEAPONS[k];
      if (k.toLowerCase() === lower || (d && d.name === key)) return { kind: 'weapon', id: k, def: d };
    }
    const swKeys = Object.keys(NS.CATALOG.SIG_WEAPONS || {});
    for (let i = 0; i < swKeys.length; i++) {
      const k = swKeys[i];
      const d = NS.CATALOG.SIG_WEAPONS[k];
      if (k.toLowerCase() === lower || (d && d.name === key)) return { kind: 'sig_weapon', id: k, def: d };
    }
    return null;
  }

  function parseLootSpec(raw) {
    if (raw && typeof raw === 'object') {
      return {
        id: String(raw.id || raw.code || raw.itemId || '').trim(),
        name: String(raw.name || '').trim(),
        qty: Math.max(1, Math.floor(Number(raw.qty || raw.count) || 1)),
        grade: raw.grade != null ? raw.grade : raw.quality,
        price: Number.isFinite(Number(raw.price)) ? Math.max(0, Math.round(Number(raw.price))) : null,
        w: Number.isFinite(Number(raw.w)) ? Math.max(1, Math.round(Number(raw.w))) : null,
        h: Number.isFinite(Number(raw.h)) ? Math.max(1, Math.round(Number(raw.h))) : null,
        note: String(raw.note || '').trim()
      };
    }
    const txt = String(raw || '').trim();
    if (!txt) return { id: '', name: '', qty: 1, grade: null, price: null, w: null, h: null, note: '' };
    const m = txt.match(/^(.+?)\s*[xX×*]\s*(\d+)$/);
    if (m) {
      return { id: m[1].trim(), name: '', qty: Math.max(1, parseInt(m[2], 10) || 1), grade: null, price: null, w: null, h: null, note: '' };
    }
    return { id: txt, name: '', qty: 1, grade: null, price: null, w: null, h: null, note: '' };
  }

  function ensureLootBoxRegistry(s) {
    s.RuntimeOps = s.RuntimeOps || {};
    if (!s.RuntimeOps.已搜寻容器 || typeof s.RuntimeOps.已搜寻容器 !== 'object' || Array.isArray(s.RuntimeOps.已搜寻容器)) {
      s.RuntimeOps.已搜寻容器 = {};
    }
    const keys = Object.keys(s.RuntimeOps.已搜寻容器);
    if (keys.length > 64) {
      keys.slice(0, keys.length - 64).forEach(k => { delete s.RuntimeOps.已搜寻容器[k]; });
    }
    return s.RuntimeOps.已搜寻容器;
  }

  NS.DEFAULT_ASSET_BASE = 'https://testingcf.jsdelivr.net/gh/AsakuraLime/1@main/';
  NS.ASSET_MIRRORS = [
    'https://testingcf.jsdelivr.net/gh/AsakuraLime/1@main/',
    'https://fastly.jsdelivr.net/gh/AsakuraLime/1@main/',
    'https://jsd.onmicrosoft.cn/gh/AsakuraLime/1@main/',
    'https://cdn.jsdmirror.com/gh/AsakuraLime/1@main/',
    'https://gcore.jsdelivr.net/gh/AsakuraLime/1@main/',
    'https://gh-proxy.com/https://raw.githubusercontent.com/AsakuraLime/1/main/',
    'https://cdn.jsdelivr.net/gh/AsakuraLime/1@main/',
    'https://raw.githubusercontent.com/AsakuraLime/1/main/'
  ];
  let _workingAssetBase = '';
  NS.getAssetBases = function getAssetBases() {
    const list = [];
    const add = u => {
      const s = String(u || '').trim();
      if (!s) return;
      const norm = s.endsWith('/') ? s : s + '/';
      if (!list.includes(norm)) list.push(norm);
    };
    try {
      const cfg = NS.getSettings ? NS.getSettings() : null;
      if (cfg && cfg.fx && typeof cfg.fx.assetBase === 'string' && cfg.fx.assetBase.trim()) {
        add(cfg.fx.assetBase.trim());
      } else if (hostWin && hostWin.localStorage) {
        const lsVal = hostWin.localStorage.getItem('fe2049_asset_base_v1');
        if (lsVal && lsVal.trim()) add(lsVal.trim());
      }
    } catch (_) {}
    
    if (_workingAssetBase) add(_workingAssetBase);
    for (const m of NS.ASSET_MIRRORS) add(m);
    return list;
  };
  NS.markWorkingAssetBase = function markWorkingAssetBase(url) {
    const s = String(url || '');
    for (const b of NS.ASSET_MIRRORS) {
      if (s.startsWith(b)) { _workingAssetBase = b; return b; }
    }
    return '';
  };
  NS.handleAssetImgError = function handleAssetImgError(imgEl, onExhausted) {
    if (!imgEl) return false;
    const rel = String((imgEl.dataset && imgEl.dataset.feRel) || imgEl.getAttribute?.('data-fe-rel') || '').trim().replace(/^\.\//, '');
    if (rel && !/^(https?:|data:|blob:|\/)/i.test(rel)) {
      const bases = NS.getAssetBases();
      const curIdx = Number((imgEl.dataset && imgEl.dataset.feMirrorIdx) || imgEl.getAttribute?.('data-fe-mirror-idx') || 0);
      const nextIdx = Number.isFinite(curIdx) ? curIdx + 1 : 1;
      if (nextIdx < bases.length) {
        const nextBase = bases[nextIdx];
        if (imgEl.dataset) imgEl.dataset.feMirrorIdx = String(nextIdx);
        else imgEl.setAttribute?.('data-fe-mirror-idx', String(nextIdx));
        const nextUrl = nextBase + rel;
        if (imgEl.src !== nextUrl) {
          imgEl.src = nextUrl;
          return true;
        }
      }
    }
    if (typeof onExhausted === 'function') {
      try { onExhausted(imgEl); } catch (_) {}
    } else {
      imgEl.style.display = 'none';
      if (imgEl.nextElementSibling) imgEl.nextElementSibling.style.display = 'flex';
    }
    return false;
  };

  NS.lootBox = {
    GRADE_TABLE: LOOT_GRADE_TABLE,
    getSearchDurationMs(grade) {
      const g = normalizeGradeNum(grade, 2);
      return (LOOT_GRADE_TABLE[g] || LOOT_GRADE_TABLE[2]).durationMs;
    },
    resolveAssetUrl(rel) {
      if (!rel) return '';
      const str = String(rel).trim();
      if (/^(https?:|data:|blob:|\/)/i.test(str)) return str;
      const bases = NS.getAssetBases();
      const base = bases[0] || NS.DEFAULT_ASSET_BASE;
      return base + str.replace(/^\.\//, '');
    },
    resolveItemMeta(rawSpec) {
      const spec = parseLootSpec(rawSpec);
      const hit = findItemIdByLookup(spec.id || spec.name);
      if (hit && hit.kind === 'item') {
        const d = hit.def;
        const g = normalizeGradeNum(spec.grade != null ? spec.grade : d.quality, 2);
        const gm = LOOT_GRADE_TABLE[g] || LOOT_GRADE_TABLE[2];
        const isCol = NS.isCollectionItem(d);
        const unitPrice = spec.price != null ? spec.price : (Number(d.price) || 0);
        const totalPrice = d.perRound ? Math.round(unitPrice * spec.qty / 30) : Math.round(unitPrice * spec.qty);
        return {
          found: true,
          kind: 'item',
          id: hit.id,
          name: spec.name || d.name || hit.id,
          grade: gm.grade,
          gradeLabel: gm.label,
          color: gm.color,
          durationMs: gm.durationMs,
          qty: spec.qty,
          unitPrice,
          price: totalPrice,
          w: d.w || 1,
          h: d.h || 1,
          kg: Number(d.kg) || 0,
          img: d.img || '',
          partId: d.partId || '',
          platformId: '',
          isWeapon: false,
          isCollection: isCol,
          storageLabel: isCol ? '藏品栏' : `${d.w || 1}×${d.h || 1}`,
          cat: d.cat || 'loot',
          note: spec.note || ''
        };
      }
      if (hit && (hit.kind === 'weapon' || hit.kind === 'sig_weapon')) {
        const d = hit.def || {};
        const defGrade = hit.kind === 'sig_weapon' ? 6 : (Number(d.price) >= 35000 ? 5 : Number(d.price) >= 18000 ? 4 : 3);
        const g = normalizeGradeNum(spec.grade != null ? spec.grade : defGrade, defGrade);
        const gm = LOOT_GRADE_TABLE[g] || LOOT_GRADE_TABLE[4];
        const fp = NS.weaponFootprint(hit.id);
        const price = spec.price != null ? spec.price : (Number(d.price) || (hit.kind === 'sig_weapon' ? 50000 : 12000));
        return {
          found: true,
          kind: hit.kind,
          id: hit.id,
          name: spec.name || d.name || hit.id,
          grade: gm.grade,
          gradeLabel: gm.label,
          color: gm.color,
          durationMs: gm.durationMs,
          qty: 1,
          unitPrice: price,
          price,
          w: fp.w,
          h: fp.h,
          kg: Number(d.weightKg) || 3.2,
          img: hit.kind === 'sig_weapon' ? (d.img || '') : '',
          partId: '',
          platformId: hit.kind === 'weapon' ? hit.id : (d.platformId || ''),
          isWeapon: true,
          isCollection: false,
          storageLabel: `${fp.w}×${fp.h}`,
          cat: 'weapon',
          note: spec.note || ''
        };
      }
      const g = normalizeGradeNum(spec.grade, 2);
      const gm = LOOT_GRADE_TABLE[g] || LOOT_GRADE_TABLE[2];
      const w = spec.w || 1;
      const h = spec.h || 1;
      const price = spec.price != null ? spec.price : 0;
      return {
        found: false,
        kind: 'unknown',
        id: spec.id,
        name: spec.name || spec.id || '未知物资',
        grade: gm.grade,
        gradeLabel: gm.label,
        color: gm.color,
        durationMs: gm.durationMs,
        qty: spec.qty,
        unitPrice: price,
        price: Math.round(price * spec.qty),
        w,
        h,
        kg: 0,
        img: '',
        partId: '',
        platformId: '',
        isWeapon: false,
        isCollection: false,
        storageLabel: `${w}×${h}`,
        cat: 'unknown',
        note: spec.note || ''
      };
    },
    packContainerGrid(rawItems, colsOpt, rowsOpt) {
      const list = (Array.isArray(rawItems) ? rawItems : []).map((raw, idx) => ({
        idx,
        raw,
        meta: NS.lootBox.resolveItemMeta(raw)
      }));
      const maxItemW = list.reduce((m, it) => Math.max(m, it.meta.w || 1), 1);
      const maxItemH = list.reduce((m, it) => Math.max(m, it.meta.h || 1), 1);
      const totalCells = list.reduce((sum, it) => sum + (it.meta.w || 1) * (it.meta.h || 1), 0);
      let cols = Number(colsOpt) > 0 ? Math.max(maxItemW, Math.min(8, Math.round(Number(colsOpt)))) : Math.max(4, maxItemW, Math.min(6, Math.ceil(Math.sqrt(totalCells * 1.65))));
      let rows = Number(rowsOpt) > 0 ? Math.max(maxItemH, Math.min(10, Math.round(Number(rowsOpt)))) : Math.max(4, maxItemH, Math.ceil((totalCells + 4) / cols));

      function tryPack(C, R) {
        const occ = Array.from({ length: R }, () => Array(C).fill(false));
        const placed = [];
        const sorted = list.slice().sort((a, b) => (b.meta.w * b.meta.h) - (a.meta.w * a.meta.h) || a.idx - b.idx);
        for (let i = 0; i < sorted.length; i++) {
          const item = sorted[i];
          const orientations = item.meta.w === item.meta.h
            ? [[item.meta.w, item.meta.h, false]]
            : [[item.meta.w, item.meta.h, false], [item.meta.h, item.meta.w, true]];
          let spot = null;
          for (let o = 0; o < orientations.length && !spot; o++) {
            const [iw, ih, rot] = orientations[o];
            for (let y = 0; y <= R - ih && !spot; y++) {
              for (let x = 0; x <= C - iw && !spot; x++) {
                let free = true;
                for (let dy = 0; dy < ih && free; dy++) {
                  for (let dx = 0; dx < iw && free; dx++) {
                    if (occ[y + dy][x + dx]) free = false;
                  }
                }
                if (free) {
                  for (let dy = 0; dy < ih; dy++) {
                    for (let dx = 0; dx < iw; dx++) occ[y + dy][x + dx] = true;
                  }
                  spot = { idx: item.idx, raw: item.raw, meta: item.meta, x, y, w: iw, h: ih, rot };
                }
              }
            }
          }
          if (!spot) return null;
          placed.push(spot);
        }
        placed.sort((a, b) => a.y - b.y || a.x - b.x);
        return { cols: C, rows: R, items: placed };
      }

      let packed = tryPack(cols, rows);
      while (!packed && rows < 12) {
        rows += 1;
        packed = tryPack(cols, rows);
      }
      if (!packed) {
        cols = Math.max(cols, 7);
        while (!packed && rows < 16) {
          rows += 1;
          packed = tryPack(cols, rows);
        }
      }
      return packed || { cols, rows, items: [] };
    },
    getBoxState(boxId) {
      const key = String(boxId || '').trim();
      if (!key) return { revealed: [], claimed: [], claimedInfo: {}, deposited: [] };
      const s = NS.getState();
      const reg = (s && s.RuntimeOps && s.RuntimeOps.已搜寻容器) || {};
      const rec = reg[key];
      if (!rec || typeof rec !== 'object') return { revealed: [], claimed: [], claimedInfo: {}, deposited: [] };
      return {
        revealed: Array.isArray(rec.revealed) ? rec.revealed.slice() : [],
        claimed: Array.isArray(rec.claimed) ? rec.claimed.slice() : [],
        claimedInfo: rec.claimedInfo && typeof rec.claimedInfo === 'object' ? Object.assign({}, rec.claimedInfo) : {},
        deposited: Array.isArray(rec.deposited) ? rec.deposited.map(d => Object.assign({}, d)) : []
      };
    },
    pendingLootNote(stateOpt) {
      const s = stateOpt || NS.getState();
      const list = (s && s.RuntimeOps && Array.isArray(s.RuntimeOps.搜寻记录)) ? s.RuntimeOps.搜寻记录 : [];
      const fresh = list.filter(r => r && !r.已注入);
      if (!fresh.length) return '';
      const grouped = {};
      fresh.forEach(r => {
        const key = r.boxTitle || r.boxId || '容器';
        if (!grouped[key]) grouped[key] = { 拾取: [], 放回容器: [], 丢弃: [] };
        const bucket = grouped[key][r.action] || grouped[key].拾取;
        bucket.push(r.qty > 1 ? `${r.name}×${r.qty}` : r.name);
      });
      return Object.keys(grouped).map(title => {
        const g = grouped[title];
        const parts = [];
        if (g.拾取.length) parts.push(`拾取 ${g.拾取.join('、')}`);
        if (g.放回容器.length) parts.push(`放入容器 ${g.放回容器.join('、')}`);
        if (g.丢弃.length) parts.push(`丢弃 ${g.丢弃.join('、')}`);
        return `${title}：${parts.join('；')}`;
      }).join(' | ');
    },
    markLootInjected(stateOpt) {
      const s = stateOpt || NS.getState();
      const list = (s && s.RuntimeOps && Array.isArray(s.RuntimeOps.搜寻记录)) ? s.RuntimeOps.搜寻记录 : [];
      list.forEach(r => { if (r) r.已注入 = true; });
    },
    markRevealed(boxId, slotIdx) {
      const key = String(boxId || '').trim();
      const idx = Number(slotIdx);
      if (!key || !Number.isInteger(idx) || idx < 0) return { ok: false };
      const s = NS.getState();
      const reg = ensureLootBoxRegistry(s);
      if (!reg[key] || typeof reg[key] !== 'object') reg[key] = { revealed: [], claimed: [], claimedInfo: {}, deposited: [] };
      if (!Array.isArray(reg[key].revealed)) reg[key].revealed = [];
      if (!reg[key].revealed.includes(idx)) {
        reg[key].revealed.push(idx);
        NS.saveState(s);
      }
      return { ok: true, state: NS.lootBox.getBoxState(key) };
    },
    findPouchDropSpot(s, container, pouchId, x, y, baseW, baseH, preferRot, ignoreUid) {
      return tryPlaceAt(s, ignoreUid || null, container, pouchId, x, y, baseW, baseH, !!preferRot);
    },
    moveCarrySmart(uid, container, pouchId, x, y, preferRot) {
      const s = NS.getState();
      if (!NS.containerAccessible(s, container)) return { ok: false, msg: `${container}当前不可存取。` };
      const it = (s.Inventory && s.Inventory.Items || []).find(i => i.uid === uid);
      if (!it) return { ok: false, msg: '未找到该物品。' };
      const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1, name: it.id };
      const spot = NS.lootBox.findPouchDropSpot(s, container, pouchId, x, y, def.w || 1, def.h || 1, preferRot != null ? !!preferRot : !!it.rot, it.uid);
      if (!spot) return { ok: false, msg: `目标格位放不下 ${def.name || it.id}。` };
      it.container = container;
      it.pouch = spot.pouch;
      it.x = spot.x;
      it.y = spot.y;
      it.w = spot.w;
      it.h = spot.h;
      it.rot = spot.rot;
      NS.saveState(s);
      return { ok: true, item: it };
    },
    rotateCarryItem(uid) {
      const s = NS.getState();
      const it = (s.Inventory && s.Inventory.Items || []).find(i => i.uid === uid);
      if (!it) return { ok: false, msg: '未找到该物品。' };
      const def = ITEM_DB[it.id] || { w: it.w || 1, h: it.h || 1, name: it.id };
      if ((def.w || 1) === (def.h || 1)) return { ok: false, msg: '正方形物品无需旋转。' };
      const nextRot = !it.rot;
      const nw = nextRot ? (def.h || 1) : (def.w || 1);
      const nh = nextRot ? (def.w || 1) : (def.h || 1);
      const lay = NS.containerLayout(s, it.container);
      const p = lay && lay.pouches && lay.pouches.find(pp => pp.id === it.pouch);
      if (!p || nw > p.w || nh > p.h) return { ok: false, msg: '当前口袋放不下旋转后的尺寸。' };
      const cx = Math.max(0, Math.min(it.x || 0, p.w - nw));
      const cy = Math.max(0, Math.min(it.y || 0, p.h - nh));
      if (NS.canPlace(s, it.uid, it.container, it.pouch, cx, cy, nw, nh)) {
        it.x = cx; it.y = cy; it.w = nw; it.h = nh; it.rot = nextRot;
        NS.saveState(s);
        return { ok: true, msg: `已旋转 ${def.name || it.id}（${nw}×${nh}）` };
      }
      for (let yy = 0; yy <= p.h - nh; yy++) {
        for (let xx = 0; xx <= p.w - nw; xx++) {
          if (NS.canPlace(s, it.uid, it.container, it.pouch, xx, yy, nw, nh)) {
            it.x = xx; it.y = yy; it.w = nw; it.h = nh; it.rot = nextRot;
            NS.saveState(s);
            return { ok: true, msg: `已旋转 ${def.name || it.id}（${nw}×${nh}）` };
          }
        }
      }
      return { ok: false, msg: '空间不足，无法旋转。' };
    },
    dropCarryItem(boxId, uid, boxTitle) {
      const s = NS.getState();
      const it = (s.Inventory && s.Inventory.Items || []).find(i => i.uid === uid);
      if (!it) return { ok: false, msg: '未找到该物品。' };
      if (it.reservedBy) return { ok: false, msg: '该物品已被委托或挂单锁定，无法丢弃。' };
      const def = ITEM_DB[it.id] || { name: it.id };
      s.Inventory.Items = s.Inventory.Items.filter(i => i.uid !== uid);
      s.RuntimeOps = s.RuntimeOps || {};
      if (!Array.isArray(s.RuntimeOps.搜寻记录)) s.RuntimeOps.搜寻记录 = [];
      s.RuntimeOps.搜寻记录.push({ boxId: boxId || '', boxTitle: boxTitle || '现场', action: '丢弃', name: def.name || it.id, qty: it.qty || 1, container: it.container, 已注入: false });
      if (s.RuntimeOps.搜寻记录.length > 24) s.RuntimeOps.搜寻记录 = s.RuntimeOps.搜寻记录.slice(-24);
      const msg = `已丢弃 ${def.name || it.id}`;
      NS.saveState(s, msg);
      return { ok: true, msg };
    },
    depositItem(boxId, uid, x, y, preferRot, cols, rows, occupiedBoxes, boxTitle) {
      const key = String(boxId || '').trim();
      if (!key) return { ok: false, msg: '无效容器。' };
      const s = NS.getState();
      const it = (s.Inventory && s.Inventory.Items || []).find(i => i.uid === uid);
      if (!it) return { ok: false, msg: '未找到该携行物品。' };
      if (it.reservedBy) return { ok: false, msg: '该物品已被委托或挂单锁定，无法放入容器。' };
      const def = ITEM_DB[it.id] || { name: it.id, w: it.w || 1, h: it.h || 1 };
      const C = Math.max(1, Number(cols) || 5);
      const R = Math.max(1, Number(rows) || 4);
      const occ = Array.from({ length: R }, () => Array(C).fill(false));
      (Array.isArray(occupiedBoxes) ? occupiedBoxes : []).forEach(b => {
        for (let dy = 0; dy < (b.h || 1); dy++) {
          for (let dx = 0; dx < (b.w || 1); dx++) {
            const yy = (b.y || 0) + dy, xx = (b.x || 0) + dx;
            if (yy >= 0 && yy < R && xx >= 0 && xx < C) occ[yy][xx] = true;
          }
        }
      });
      const baseW = def.w || 1, baseH = def.h || 1;
      const tries = baseW === baseH
        ? [[baseW, baseH, false]]
        : (preferRot ? [[baseH, baseW, true], [baseW, baseH, false]] : [[baseW, baseH, false], [baseH, baseW, true]]);
      let spot = null;
      const canFit = (xx, yy, iw, ih) => {
        if (xx < 0 || yy < 0 || xx + iw > C || yy + ih > R) return false;
        for (let dy = 0; dy < ih; dy++) {
          for (let dx = 0; dx < iw; dx++) if (occ[yy + dy][xx + dx]) return false;
        }
        return true;
      };
      for (let t = 0; t < tries.length && !spot; t++) {
        const [iw, ih, rot] = tries[t];
        const cx = Math.max(0, Math.min(Number(x) || 0, C - iw));
        const cy = Math.max(0, Math.min(Number(y) || 0, R - ih));
        if (canFit(cx, cy, iw, ih)) spot = { x: cx, y: cy, w: iw, h: ih, rot };
      }
      if (!spot) return { ok: false, msg: `容器该位置放不下 ${def.name || it.id}。` };

      s.Inventory.Items = s.Inventory.Items.filter(i => i.uid !== uid);
      const reg = ensureLootBoxRegistry(s);
      if (!reg[key] || typeof reg[key] !== 'object') reg[key] = { revealed: [], claimed: [], claimedInfo: {}, deposited: [] };
      if (!Array.isArray(reg[key].deposited)) reg[key].deposited = [];
      const depEntry = {
        depId: 'DEP_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
        id: it.id,
        qty: it.qty || 1,
        dur: it.dur != null ? it.dur : null,
        durMax: it.durMax != null ? it.durMax : null,
        x: spot.x,
        y: spot.y,
        w: spot.w,
        h: spot.h,
        rot: spot.rot
      };
      reg[key].deposited.push(depEntry);
      if (!Array.isArray(s.RuntimeOps.搜寻记录)) s.RuntimeOps.搜寻记录 = [];
      s.RuntimeOps.搜寻记录.push({ boxId: key, boxTitle: boxTitle || key, action: '放回容器', name: def.name || it.id, qty: it.qty || 1, container: '容器', 已注入: false });
      if (s.RuntimeOps.搜寻记录.length > 24) s.RuntimeOps.搜寻记录 = s.RuntimeOps.搜寻记录.slice(-24);
      const msg = `已将 ${def.name || it.id} 放入容器`;
      NS.saveState(s, msg);
      return { ok: true, deposited: depEntry, msg };
    },
    takeDeposited(boxId, depId, targetOpt) {
      const key = String(boxId || '').trim();
      const s = NS.getState();
      const reg = ensureLootBoxRegistry(s);
      const rec = reg[key];
      if (!rec || !Array.isArray(rec.deposited)) return { ok: false, msg: '容器内未找到该物品。' };
      const idx = rec.deposited.findIndex(d => d && d.depId === depId);
      if (idx < 0) return { ok: false, msg: '容器内未找到该物品。' };
      const dep = rec.deposited[idx];
      const def = ITEM_DB[dep.id];
      if (!def) return { ok: false, msg: '物品定义缺失。' };
      const extra = {};
      if (dep.dur != null) extra.dur = dep.dur;
      if (dep.durMax != null) extra.durMax = dep.durMax;

      let placedContainer = '';
      if (targetOpt && targetOpt.container && targetOpt.pouch != null && targetOpt.x != null && targetOpt.y != null) {
        if (!NS.containerAccessible(s, targetOpt.container)) return { ok: false, full: true, msg: `${targetOpt.container}当前不可存取。` };
        const spot = NS.lootBox.findPouchDropSpot(s, targetOpt.container, targetOpt.pouch, targetOpt.x, targetOpt.y, def.w || 1, def.h || 1, !!targetOpt.rot, null);
        if (!spot) return { ok: false, full: true, msg: `目标格位放不下 ${def.name}。` };
        const it = makeItem(dep.id, targetOpt.container, dep.qty || 1, Object.assign(extra, spot));
        s.Inventory.Items.push(it);
        placedContainer = targetOpt.container;
      } else {
        const added = NS.addItem(s, dep.id, dep.qty || 1, (targetOpt && targetOpt.container) || '战术背包', extra);
        if (!added) return { ok: false, full: true, msg: `携行空间不足（需 ${def.w}×${def.h}）。` };
        placedContainer = added.container || '战术背包';
      }
      rec.deposited.splice(idx, 1);
      if (!Array.isArray(s.RuntimeOps.搜寻记录)) s.RuntimeOps.搜寻记录 = [];
      s.RuntimeOps.搜寻记录.push({ boxId: key, boxTitle: (targetOpt && targetOpt.boxTitle) || key, action: '拾取', name: def.name, qty: dep.qty || 1, container: placedContainer, 已注入: false });
      if (s.RuntimeOps.搜寻记录.length > 24) s.RuntimeOps.搜寻记录 = s.RuntimeOps.搜寻记录.slice(-24);
      const msg = `取回 ${def.name} → ${placedContainer}`;
      NS.saveState(s, msg);
      return { ok: true, container: placedContainer, msg };
    },
    claimItem(boxId, slotIdx, rawSpec, targetOpt) {
      const key = String(boxId || '').trim();
      const idx = Number(slotIdx);
      if (!key || !Number.isInteger(idx) || idx < 0) return { ok: false, msg: '无效的容器或槽位参数。' };
      const s = NS.getState();
      const reg = ensureLootBoxRegistry(s);
      if (!reg[key] || typeof reg[key] !== 'object') reg[key] = { revealed: [], claimed: [], claimedInfo: {}, deposited: [] };
      if (!Array.isArray(reg[key].revealed)) reg[key].revealed = [];
      if (!Array.isArray(reg[key].claimed)) reg[key].claimed = [];
      if (!reg[key].claimedInfo || typeof reg[key].claimedInfo !== 'object') reg[key].claimedInfo = {};

      if (reg[key].claimed.includes(idx)) {
        return { ok: false, alreadyClaimed: true, msg: '该格物资已拾取过，无法重复领取。' };
      }

      const meta = NS.lootBox.resolveItemMeta(rawSpec);
      if (!meta.found) {
        return { ok: false, unknownItem: true, msg: `物资库未收录「${meta.name}」，无法入包。` };
      }

      let placedContainer = '';
      if (meta.isWeapon) {
        const addedW = NS.addWeapon(s, meta.id);
        if (!addedW) {
          return { ok: false, full: true, msg: `无法收入武器「${meta.name}」。` };
        }
        if (addedW.位置 !== '持握' && !NS.containerAccessible(s, addedW.位置)) {
          const stowed = typeof NS.stowWeaponToContainer === 'function'
            ? NS.stowWeaponToContainer(s, addedW.wId, '战术背包')
            : null;
          if (!stowed || !stowed.ok) {
            NS.removeWeapon(s, addedW.wId);
            return { ok: false, full: true, msg: `携行武器位与背包空间不足，无法收入「${meta.name}」。` };
          }
          placedContainer = '战术背包';
        } else {
          placedContainer = addedW.位置 === '持握' ? `持握·${addedW.槽位}` : addedW.位置;
        }
      } else if (targetOpt && targetOpt.container && !meta.isCollection && targetOpt.pouch != null && targetOpt.x != null && targetOpt.y != null) {
        const def = ITEM_DB[meta.id];
        if (!NS.containerAccessible(s, targetOpt.container)) {
          return { ok: false, full: true, msg: `${targetOpt.container}当前不可存取。` };
        }
        const spot = NS.lootBox.findPouchDropSpot(s, targetOpt.container, targetOpt.pouch, targetOpt.x, targetOpt.y, def.w || 1, def.h || 1, !!targetOpt.rot, null);
        if (!spot) {
          return { ok: false, full: true, msg: `目标格位放不下 ${meta.name}（${def.w}×${def.h}）。` };
        }
        const it = makeItem(meta.id, targetOpt.container, meta.qty, spot);
        s.Inventory.Items.push(it);
        placedContainer = targetOpt.container;
      } else {
        const preferCont = (targetOpt && targetOpt.container) || '战术背包';
        const added = NS.addItem(s, meta.id, meta.qty, preferCont);
        if (!added) {
          return {
            ok: false,
            full: true,
            msg: `携行空间不足（${meta.name} 需 ${meta.w}×${meta.h} 格）。`
          };
        }
        placedContainer = meta.isCollection ? '藏品栏' : (added.container || preferCont);
      }

      if (!reg[key].revealed.includes(idx)) reg[key].revealed.push(idx);
      reg[key].claimed.push(idx);
      reg[key].claimedInfo[idx] = { container: placedContainer, name: meta.name, qty: meta.qty, id: meta.id };
      if (!Array.isArray(s.RuntimeOps.搜寻记录)) s.RuntimeOps.搜寻记录 = [];
      s.RuntimeOps.搜寻记录.push({ boxId: key, boxTitle: (targetOpt && targetOpt.boxTitle) || key, action: '拾取', name: meta.name, qty: meta.qty, container: placedContainer, 已注入: false });
      if (s.RuntimeOps.搜寻记录.length > 24) s.RuntimeOps.搜寻记录 = s.RuntimeOps.搜寻记录.slice(-24);
      const qtyTxt = meta.qty > 1 ? ` ×${meta.qty}` : '';
      const receipt = `拾取 ${meta.name}${qtyTxt}（${meta.gradeLabel}）→ ${placedContainer}`;
      NS.saveState(s, receipt);
      return { ok: true, container: placedContainer, name: meta.name, qty: meta.qty, id: meta.id, msg: receipt };
    },
    claimAllRevealed(boxId, rawSpecs) {
      const list = Array.isArray(rawSpecs) ? rawSpecs : [];
      const st = NS.lootBox.getBoxState(boxId);
      let claimedCount = 0;
      let failedCount = 0;
      const results = [];
      for (let i = 0; i < list.length; i++) {
        if (!st.revealed.includes(i) || st.claimed.includes(i)) continue;
        const r = NS.lootBox.claimItem(boxId, i, list[i]);
        results.push({ slotIdx: i, ...r });
        if (r.ok) claimedCount += 1;
        else failedCount += 1;
      }
      return { ok: claimedCount > 0 || failedCount === 0, claimedCount, failedCount, results };
    }
  };


  NS.maybeSeedFloor0Mvu?.();
  if (hostWin.dispatchEvent && hostWin.Event) hostWin.dispatchEvent(new hostWin.Event('fe2049:data-ready'));
})();

;
(function () {
  const hostWin = (function () {
    try { if (window.parent && window.parent.document) return window.parent; } catch (_) {}
    return window;
  })();
  const NS = (hostWin.FRONTLINE_2049 = hostWin.FRONTLINE_2049 || {});

  


  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
   
  function same(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) return a.length === b.length && a.every((x, i) => same(x, b[i]));
    const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined);
    return ka.length === kb.length && ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && same(a[k], b[k]));
  }
  const latestMessageId = () => NS.latestMessageId();
  const currentChatKey = () => NS.currentChatKey();
  const isAssistantMessage = id => NS.isAssistantMessage(id);
  const ready = s => NS.prepareGame ? NS.prepareGame(s) : s;
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const text = (v, max) => typeof v === 'string' && v.trim() !== '' && v.length <= (max || 512);
  const safeKey = v => text(v, 64) && !/[.\[\]<>]/.test(v) && !['__proto__', 'prototype', 'constructor'].includes(v);

  const getAt = (o, path) => path.reduce((x, k) => (x == null ? undefined : x[k]), o);
  function setAt(o, path, v) {
    let x = o;
    for (let i = 0; i < path.length - 1; i++) {
      if (!isObj(x[path[i]]) && !Array.isArray(x[path[i]])) x[path[i]] = {};
      x = x[path[i]];
    }
    if (v === undefined) delete x[path[path.length - 1]];
    else x[path[path.length - 1]] = v;
  }

  const ROOTS = ['World', 'FieldState', 'Career', 'Player', 'Inventory', 'Social', 'Squad', 'PMC', 'BlackSite', 'Economy', 'RuntimeOps'];
   
  const SCRIPT_OWNED = [
    'World.难度', 'World.搜刮衰减字典', 'World.内网缓存', 'World.异动账本',
    'FieldState.战斗进度', 'FieldState.战斗累计秒',
    'Player.倒地裁定', 'Player.六维能力', 'Player.气运', 'Player.装备',
    'Player.强化与负荷', 'Player.信息终端', 'Player.临时作战修正', 'Player.近期注射记录',
    'Player.生命与防护.头盔', 'Player.生命与防护.护甲', 'Player.生命与防护.HP.最大',
    'Player.财务与保障.个人现金SDU',
    'Economy','BlackSite','RuntimeOps'
  ].map(p => p.split('.'));
  const TRACKING = ['安全日常', '隐蔽渗透', '行踪暴露', '被追踪', '交火中'];
  const LIMB_STATUS = ['正常', '轻伤', '重伤', '流血', '骨折'];
  const DISTANCE = ['车旁', '同节点远离', '异地'];

  function pushReceipt(s, msg) {
    const q = (s.RuntimeOps ||= {}).最近回执队列 ||= [];
    q.unshift(msg);
    if (q.length > 12) q.length = 12;
  }

   
  const minutesOf = t => Date.UTC(t.年, t.月 - 1, t.日, t.时, t.分) / 60000;
  const validClock = t => isObj(t) && ['年', '月', '日', '时', '分'].every(k => Number.isFinite(Number(t[k])));
  function fromMinutes(m, total) {
    const d = new Date(m * 60000);
    return { 年: d.getUTCFullYear(), 月: d.getUTCMonth() + 1, 日: d.getUTCDate(), 时: d.getUTCHours(), 分: d.getUTCMinutes(), 累计分钟: total };
  }
  function settleClock(next, prev, audit) {
    const pt = prev.World?.绝对时间, written = next.World?.绝对时间;
    const nt=isObj(written)?{...pt,...written}:written;
    if (!validClock(pt)) return;
    if (!Number(pt.年)) return;  
    const base = Number(pt.累计分钟) || 0;
    if (!validClock(nt)) { next.World.绝对时间 = clone(pt); audit.blocked.push('World.绝对时间'); return; }
    const ints = Object.fromEntries(['年', '月', '日', '时', '分'].map(k => [k, Math.trunc(Number(nt[k]))]));
    const sameDate = ints.年 === pt.年 && ints.月 === pt.月 && ints.日 === pt.日;
    let diff = minutesOf(ints) - minutesOf(pt);
     
    if(diff===0 && Number.isSafeInteger(Number(nt.累计分钟))&&Number(nt.累计分钟)>base)diff=Number(nt.累计分钟)-base;
    if (diff < 0 && sameDate && diff > -1440) diff += 1440;
    if(!Number.isSafeInteger(diff)||!Number.isFinite(new Date((minutesOf(pt)+diff)*60000).getTime())){
      next.World.绝对时间=clone(pt);audit.blocked.push('World.绝对时间');return;
    }
    if (diff < 0) {
      next.World.绝对时间 = clone(pt);
      audit.blocked.push('World.绝对时间');
      audit.notes.push('时间倒退未采纳');
      return;
    }
    next.World.绝对时间 = Object.assign({}, nt, fromMinutes(minutesOf(pt) + diff, base + diff));
    audit.elapsedMin = diff;
    const nowMin = next.World.绝对时间.累计分钟;
    if (Number.isFinite(nowMin) && Array.isArray(next.Player?.身体状况)) {
      next.Player.身体状况 = next.Player.身体状况.filter(
        x => !(x && x.结束方式 === '计时' && Number.isFinite(x.到期分钟) && nowMin >= x.到期分钟)
      );
    }
  }

   
  const clamp0100 = v => Math.max(0, Math.min(100, Math.round(Number(v))));
  function clampVitals(out, nl, pl) {
    for (const k of ['饱食度', '口渴度']) {
      const nv = nl && nl[k];
      const pv = pl && pl[k];
      if (nv !== undefined && nv !== null && nv !== '' && Number.isFinite(Number(nv))) {
        out[k] = clamp0100(nv);
      } else if (pv !== undefined && pv !== null && pv !== '' && Number.isFinite(Number(pv))) {
        out[k] = clamp0100(pv);
      } else {
        out[k] = 100;
      }
    }
  }
  function stripVitals(o) {
    if (!isObj(o)) return o;
    const c = clone(o);
    delete c.饱食度;
    delete c.口渴度;
    return c;
  }
  function settleHealth(next, prev, combat, audit) {
    const pl = prev.Player.生命与防护, nl = next.Player.生命与防护;
    if (!isObj(pl)) {
      if (isObj(nl)) clampVitals(nl, nl, null);
      return;
    }
    if (combat || !isObj(nl)) {
      const outCombat = clone(pl);
      clampVitals(outCombat, nl, pl);
      if (!isObj(nl) || !same(stripVitals(nl), stripVitals(pl))) audit.blocked.push('Player.生命与防护');
      next.Player.生命与防护 = outCombat;
      return;
    }
    const out = clone(pl);
    clampVitals(out, nl, pl);
    const hpMax = Number(pl.HP?.最大) || 0;
    const hp = Number(nl.HP?.当前);
    if (Number.isFinite(hp) && out.HP) out.HP.当前 = Math.max(0, Math.min(hpMax || hp, Math.round(hp)));
    for (const [k, part] of Object.entries(out.部位健康 || {})) {
      const np = nl.部位健康?.[k];
      if (!isObj(np) || !isObj(part)) continue;
      const cur = Number(np.cur);
      if (Number.isFinite(cur)) part.cur = Math.max(0, Math.min(Number(part.max) || cur, Math.round(cur)));
      if (LIMB_STATUS.includes(np.status)) part.status = np.status;
      else if (np.status !== undefined && np.status !== part.status) audit.tell?.push(`部位伤情没有「${clip(np.status, 20)}」，只能写 ${LIMB_STATUS.join('、')}`);
    }
    if (!same(out, nl)) audit.notes.push('生命数值按上限修正');
    next.Player.生命与防护 = out;
     
    const prevIncap = prev.Player?.倒地裁定;
    if (prevIncap && prevIncap.分支 !== '真实死亡' && (out.HP?.当前 || 0) > 0 &&
        next.FieldState?.行踪状态 !== '重伤倒地' && next.FieldState?.行踪状态 !== '阵亡') {
      next.Player.倒地裁定 = null;
      const idx = audit.blocked.indexOf('Player.倒地裁定');
      if (idx >= 0) audit.blocked.splice(idx, 1);
      pushReceipt(next, '已完成救治并脱离倒地状态，行动能力恢复。');
    }
  }

  const statusKey = x => (x && (x.id || x.名称)) || '';
   
  const EFFECT_NUM = { 枪械: 'aim', 机动: 'mobility', 隐蔽: 'stealth', 反应: 'reflex', 近战: 'melee', 警觉: 'alert', 稳控: 'recoilControl', 操控: 'ergo', 体魄: 'physique' };
  const EFFECT_ON = { 止痛: 'painkiller', 夜视: 'nightVision', 免疫闪光: 'immuneFlash', 免疫震荡: 'immuneConcussion', 不怕负重: 'ignoreWeight', 压低热信号: 'thermalSuppress' };
  function readEffects(v) {
    const out = {};
    for (const [zh, en] of Object.entries(EFFECT_NUM)) { const n = Number(v[zh] ?? v[en]); if (n) out[en] = Math.max(-5, Math.min(5, n)); }
    for (const [zh, en] of Object.entries(EFFECT_ON)) if ([true, 'true', 1, '是'].includes(v[zh] ?? v[en])) out[en] = true;
    return out;
  }
  function narrativeStatus(x, nowMin) {
    if (!isObj(x)) return null;
    const effects = isObj(x.效果) ? readEffects(x.效果) : null;
    if (effects) x = { ...x, 效果: undefined };
    const name = String(x.名称 ?? x.name ?? '').trim().slice(0, 40), note = String(x.说明 ?? x.效果 ?? x.描述 ?? x.desc ?? '').trim().slice(0, 200);
    if (!text(name, 40)) return null;
    const out = { 名称: name, 说明: note, 来源: '叙事' };
    if (/^(?:增益|减益)$/.test(x.性质 ?? x.类型)) out.性质 = x.性质 ?? x.类型;
    if (effects) out.效果 = effects;
    const mins = parseFloat(x.剩余分钟 ?? x.持续分钟 ?? NaN);
    if (Number.isFinite(mins) && mins > 0 && Number.isFinite(nowMin)) { out.结束方式 = '计时'; out.到期分钟 = nowMin + Math.min(10080, mins); }
    return out;
  }
   
  const clip = (v, n) => (typeof v === 'string' || typeof v === 'number') ? String(v).trim().slice(0, n) : '';
   
  function plainRecord(x, n) {
    const out = {};
    for (const [k, v] of Object.entries(isObj(x) ? x : {}).slice(0, 16)) {
      if (!safeKey(k)) continue;
      if (typeof v === 'string') { if (v.trim()) out[k] = v.trim().slice(0, n); }
      else if (typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) out[k] = v;
      else if (Array.isArray(v)) out[k] = v.map(y => clip(y, n)).filter(Boolean).slice(0, 12);
    }
    return out;
  }
  function settleStory(next, prev, audit) {
    const was = prev.Player.身份 || {}, now = next.Player.身份, me = clone(was);
    if (isObj(now)) for (const k of new Set(['本名', '呼号', '性别', '年龄', '出身', '出身类型', '背景备注', ...Object.keys(was)])) {
      if (same(now[k], was[k])) continue;
      const v = clip(now[k], k === '背景备注' ? 600 : 64);
      if (v) me[k] = typeof now[k] === 'number' ? now[k] : v;
    }
    next.Player.身份 = me;
    const f0 = finance(prev), f1 = finance(next);
    for (const k of ['商业信用', '街头恶名']) {
      const n = f1[k] === '' || f1[k] == null ? NaN : Number(f1[k]);
      f1[k] = Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : f0[k];
    }
    const W0 = prev.World || {}, W1 = next.World;
    if (isObj(W1)) {
      const nowMin = Number(W0.绝对时间?.累计分钟) || 0, old = Array.isArray(W0.热点事件) ? W0.热点事件 : [];
      const list = isObj(W1.热点事件) ? [W1.热点事件] : W1.热点事件;
      W1.热点事件 = !Array.isArray(list) ? clone(old) : list.map(x => {
        const hit = old.find(o => same(o, x)); if (hit) return clone(hit);
        const e = plainRecord(typeof x === 'string' ? { 标题: x } : x, 200), title = clip(e.标题 ?? e.title ?? e.名称, 80);
        if (!title) return null;
        const src = old.find(o => o && ((e.id && o.id === e.id) || o.标题 === title)) || {};
         
        const out = { ...clone(src), ...e, 标题: title };
        for (const k of ['倍率', 'effects', 'id']) { delete out[k]; if (src[k] !== undefined) out[k] = clone(src[k]); }
        const hours = Number(e.持续小时); delete out.持续小时;
        if (hours > 0) out.过期累计分钟 = nowMin + Math.min(720, hours) * 60;
        else if (out.过期累计分钟 == null) out.过期累计分钟 = nowMin + 4320;
        return out;
      }).filter(Boolean).slice(-10);
      const talk = typeof W1.传闻队列 === 'string' ? [W1.传闻队列] : W1.传闻队列;
      W1.传闻队列 = !Array.isArray(talk) ? clone(W0.传闻队列 || []) : talk.map(x => {
        if ((W0.传闻队列 || []).some(o => same(o, x))) return x;
        return isObj(x) ? clip(x.summary ?? x.text ?? x.内容 ?? x.文本 ?? x.说明 ?? x.标题 ?? x.title, 240) : clip(x, 240);
      }).filter(Boolean).slice(-16);
    }
    const D0 = isObj(prev.Social?.动态势力) ? prev.Social.动态势力 : {}, D1 = next.Social?.动态势力;
    if (isObj(next.Social)) next.Social.动态势力 = !isObj(D1) ? clone(D0) : Object.fromEntries(Object.entries(D1).filter(([k]) => safeKey(k)).map(([k, v]) =>
      [k, same(v, D0[k]) ? v : isObj(v) ? plainRecord(v, 300) : { 说明: clip(v, 300) }]).slice(-24));
  }
   
  function settleCompany(next, prev, want) {
    const off0 = prev.Career?.退隐与托管, off1 = want.Career?.退隐与托管;
    if (isObj(off1) && isObj(next.Career?.退隐与托管)) {
      const old = Array.isArray(off0?.叛逃通缉记录) ? off0.叛逃通缉记录 : [], list = off1.叛逃通缉记录;
      if (Array.isArray(list)) next.Career.退隐与托管.叛逃通缉记录 = list.map(x => old.some(o => same(o, x)) ? clone(x) : isObj(x) ? plainRecord(x, 200) : clip(x, 200))
        .filter(x => typeof x === 'string' ? x : Object.keys(x).length).slice(-16);
    }
    if (want.Career && prev.Career) want.Career.退隐与托管 = clone(off0);
    const p0 = prev.PMC, p1 = want.PMC;
    if (!isObj(p0) || !isObj(p1)) return;
     
    if (typeof p1.据点 === 'string') p1.据点 = p1.据点.trim() ? [p1.据点] : [];
    else if (isObj(p1.据点)) p1.据点 = p1.据点.名称 || p1.据点.节点ID ? [p1.据点] : Object.entries(p1.据点).map(([k, v]) => isObj(v) ? { 名称: k, ...v } : k);
    if (Array.isArray(p1.据点)) next.PMC.据点 = p1.据点.map(x => (p0.据点 || []).some(o => same(o, x)) ? clone(x) : isObj(x) ? plainRecord(x, 200) : clip(x, 120))
      .filter(x => typeof x === 'string' ? x : Object.keys(x).length).slice(0, 12);
    p1.据点 = clone(p0.据点);
    if (!p0.已注册) return;
    if (text(p1.名称, 64)) next.PMC.名称 = p1.名称.trim();
    if (Array.isArray(p1.兵源池)) {
      const old = p0.兵源池 || [], busy = o => o?.status === '外派中', seen = new Set(), out = [];
      for (const x of p1.兵源池) {
        const hit = isObj(x) && x.opId && old.find(o => o.opId === x.opId), name = clip(x?.name ?? x?.名称 ?? (isObj(x) ? '' : x), 40);
        if ((hit && seen.has(hit.opId)) || (!hit && !name)) continue;
        const e = { ...plainRecord(x, 200), ...(hit ? {} : { name }) };
        for (const k of ['名称', '职责', '日薪', '状态']) delete e[k];
        const pay = Number(x?.dailyPay ?? x?.日薪), skill = Number(x?.skill), role = clip(x?.role ?? x?.职责, 40), state = clip(x?.status ?? x?.状态, 24);
        e.opId = hit ? hit.opId : 'OP_S' + (Number(next.World?.绝对时间?.累计分钟) || 0) + '_' + out.length;
        e.name = name || hit.name; e.role = role || hit?.role || '队员';
        e.dailyPay = Number.isFinite(pay) && pay >= 0 ? Math.min(20000, Math.round(pay)) : hit?.dailyPay ?? 600;
        e.skill = Number.isFinite(skill) ? Math.max(20, Math.min(100, Math.round(skill))) : hit?.skill ?? 60;
        e.status = busy(hit) ? hit.status : state && state !== '外派中' ? state : hit?.status || '待命';
        seen.add(e.opId); out.push(e);
      }
       
      for (const o of old) if (busy(o) && !seen.has(o.opId)) out.push(clone(o));
      if (!old.length && out.length) next.PMC.上次发薪分钟 = Number(next.World?.绝对时间?.累计分钟) || next.PMC.上次发薪分钟;
      next.PMC.兵源池 = out.slice(0, 40);
    }
    for (const k of ['名称', '兵源池']) p1[k] = clone(p0[k]);
  }
  function settleStatuses(next, prev, combat, audit) {
    const before = Array.isArray(prev.Player.身体状况) ? prev.Player.身体状况 : [];
    const after = Array.isArray(next.Player.身体状况) ? next.Player.身体状况 : [];
    const afterKeys = new Set(after.map(statusKey));
    const beforeKeys = new Set(before.map(statusKey));
     
    const kept = before.filter(x => afterKeys.has(statusKey(x)) || (combat && x?.来源 !== '叙事'));
    const added = after.filter(x => !beforeKeys.has(statusKey(x))).map(x => narrativeStatus(x, Number(next.World?.绝对时间?.累计分钟))).filter(Boolean)
      .filter(x => !kept.some(y => y?.名称 === x.名称));
     
    const out = clone(kept).map(x => {
      if (!x || /^(?:ST_|BLEED_)/.test(String(x.id || '')) || x.剩余秒 != null || x.剩余拍 != null) return x;
      const w = after.find(y => statusKey(y) === statusKey(x));
      if (!isObj(w) || same(w, x)) return x;
      const e = narrativeStatus(w, Number(next.World?.绝对时间?.累计分钟));
      return e ? { ...x, ...e, 来源: x.来源 || e.来源 } : x;
    }).concat(added);
    if (combat && kept.length + added.length !== after.length) audit.blocked.push('Player.身体状况');
    const nowMin = Number(next.World?.绝对时间?.累计分钟);
    next.Player.身体状况 = Number.isFinite(nowMin)
      ? out.filter(x => !(x && x.结束方式 === '计时' && Number.isFinite(x.到期分钟) && nowMin >= x.到期分钟))
      : out;
     
    const limbs = next.Player.生命与防护?.部位健康;
    if (!isObj(limbs) || combat) return;
    const prevLimbs = prev.Player.生命与防护?.部位健康 || {};
    for (const [zone, part] of Object.entries(limbs)) {
      if (!isObj(part)) continue;
      const id = 'BLEED_' + zone;
      const hadEntry = before.some(x => x?.id === id), hasEntry = out.some(x => x?.id === id);
      if (part.status !== '流血' && prevLimbs[zone]?.status === '流血') {
        next.Player.身体状况 = next.Player.身体状况.filter(x => x?.id !== id);
      } else if (hadEntry && !hasEntry && part.status === '流血') {
        part.status = part.cur >= part.max ? '正常' : '轻伤';
      }
    }
  }

   
  const explicitPaths = new WeakMap();
  const scopedFields = ['可终端配送','安全据点'];
  const SCENE_DO = [['水星柜台', ['水星', '交易所']], ['军需核销', ['核销', '军需', '配发']], ['仓库', ['仓库', '储物', '存取']], ['工坊', ['工坊', '改枪', '枪匠', '维修', '修理']]];
  const moved = (a,b) => ['所在大区','所在节点','秩序层级'].some(k=>a?.[k] !== b?.[k]);
  function settleField(next, prev, combat, audit, writes) {
    const pf = prev.FieldState || {}, nf = next.FieldState || (next.FieldState = {});
    for (const k of ['所在大区', '所在节点', '秩序层级']) {
      if (nf[k] !== pf[k] && !text(nf[k], 64)) { nf[k] = pf[k]; audit.blocked.push('FieldState.' + k); }
    }
    nf.行踪状态 = NS.normalizeTracking(nf.行踪状态);
    if (nf.所在节点 !== pf.所在节点 && NS.resolveNodeMeta) {
      const meta = NS.resolveNodeMeta(nf.所在节点);
      if (meta) {
        if (!nf.所在大区 || nf.所在大区 === pf.所在大区 || !/^R[1-9]\b/.test(String(nf.所在大区 || ''))) {
          nf.所在大区 = meta.regionLabel;
        }
        if (!nf.秩序层级 || (nf.秩序层级 === pf.秩序层级 && !writes.has('FieldState.秩序层级'))) {
          nf.秩序层级 = meta.tier;
        }
      }
    }
    for (const k of scopedFields) {
      const valid = typeof nf[k] === 'boolean';
      if (moved(nf,pf) && (!valid || (nf[k] === pf[k] && !writes.has('FieldState.'+k)))) nf[k] = null;
      else if (!valid && nf[k] != null) nf[k] = pf[k] ?? null;
    }
     
    const scene = nf.现场条件, wroteScene = [...writes].some(p => p === 'FieldState.现场条件' || p.startsWith('FieldState.现场条件.'));
    if (!isObj(scene) || (moved(nf, pf) && !wroteScene && same(scene, pf.现场条件))) {
      if (moved(nf, pf) || !isObj(pf.现场条件)) delete nf.现场条件; else nf.现场条件 = clone(pf.现场条件);
    } else {
      const list = v => (Array.isArray(v) ? v : typeof v === 'string' ? v.split(/[、,，]/) : isObj(v) ? Object.keys(v).filter(k => v[k] && v[k] !== '否') : []).map(x => String(x ?? '').trim()).filter(Boolean).slice(0, 12), out = {};
      for (const k of ['可办', '可用钥匙']) if (scene[k] != null) out[k] = list(scene[k]);
       
      if (out.可办) out.可办 = [...new Set(out.可办.map(x => {
        const hit = SCENE_DO.find(([k]) => k === x) || SCENE_DO.find(([, near]) => near.some(w => x.includes(w)));
        if (!hit) audit.tell?.push(`现场条件.可办 没有「${clip(x, 20)}」，只能写 ${SCENE_DO.map(([k]) => k).join('、')}`);
        return hit ? hit[0] : x;
      }))];
      for (const k of ['恶劣环境', '无救援']) if (scene[k] != null) out[k] = scene[k] === true || scene[k] === 'true' || scene[k] === '是';
      nf.现场条件 = out;
    }
    if (nf.行踪状态 !== pf.行踪状态 && !TRACKING.includes(nf.行踪状态)) {
      audit.tell?.push(`行踪状态没有「${clip(nf.行踪状态, 20)}」这一项，只能写 ${TRACKING.join('、')}`);
      nf.行踪状态 = pf.行踪状态; audit.blocked.push('FieldState.行踪状态');
    }
    const sec = Number(nf.本回合耗时秒);
    nf.本回合耗时秒 = Number.isSafeInteger(Math.round(sec)) && sec >= 0 && Number.isFinite(new Date((minutesOf(prev.World.绝对时间)*60+sec)*1000).getTime()) ? Math.round(sec) : 0;
    if (moved(nf,pf) && same(nf.现场人员,pf.现场人员)) nf.现场人员 = {};
    if (!isObj(nf.现场人员)) nf.现场人员 = {};
    const pe=individualRoster(pf.战斗信息), ne=individualRoster(nf.战斗信息,pe);
    const downs=audit.downs=[],refused=audit.refused=[];
    const out={}, priorById=new Map(Object.entries(pe).filter(([,a])=>a.id).map(([name,a])=>[a.id,name]));
    const locals=individualPeople(nf.现场人员,pf.现场人员,false);
    const represented=new Set(), recent=NS.downs?.recent(prev)||[];

    for(const [name,v] of Object.entries(ne)){
      const oldName=priorById.get(v.id)||name, before=pe[oldName];
      if(before)represented.add(oldName);
      const history=recent.findLast(x=>!x.nonEnemy&&x.kind!=='逃走'&&((v.id&&(x.actorId===v.id||x.snap?.id===v.id))||(!before&&x.name===oldName)));
      const priorLoss=departure(before);
      const loss=departure(v);
      if(loss){
        if(!priorLoss&&!history)downs.push({name,kind:loss,e:clone(v),n:1});
        continue;
      }
      if(v.新个体!==true && (priorLoss||history) &&
          (v.已获救!==true||priorLoss==='死亡'||history?.kind==='死亡')){
        refused.push(name); continue;
      }
      if(v.新个体===true&&v.id&&(v.id===history?.snap?.id||v.id===before?.id))v.id+='@'+audit.id;
      delete v.新个体;
      if(!history)delete v.已获救;
      if(v.警觉!=='警觉')delete v.知情;
      if(NS.combat?.nonHostile?.(v)){
        locals[name]=asPerson(name,{...v,阵营:['友方','友军'].includes(v.阵营)?'友方':'中立'},null,false);
        continue;
      }
      if(locals[name]&&samePerson(locals[name],v,name)){
        if(before&&same(v,before)||!same(nf.现场人员?.[name],pf.现场人员?.[name]))continue;
        delete locals[name];
      }
      out[name]=v;
    }
    for(const [name,v] of Object.entries(pe)){
      if(represented.has(name)||locals[name]||departure(v))continue;
      const group=v.编队&&nf.战斗信息?.[v.编队];
      if(group&&Number.isInteger(group.人数)&&group.人数>=0)downs.push({name,kind:'失去战力',e:clone(v),n:1});
    }
    nf.现场人员=locals;
    nf.战斗信息=out;
    return pe;
  }

  function departure(v){
    if(!isObj(v))return null;
    if(NS.downs?.kinds.includes(v.离场))return v.离场;
    const st=[v.警觉,v.status,v.离场,...(Array.isArray(v.状态)?v.状态:String(v.状态||'').split(/[、，,|\s]+/))];
    if(st.some(x=>['死亡','已死亡','阵亡','已阵亡','击毙','已击毙'].includes(x)))return '死亡';
    if(st.some(x=>['撤离','已撤离','逃离','逃走','已清除'].includes(x)))return '逃走';
    if(st.some(x=>['投降','已投降','俘虏','被俘','缴械'].includes(x)))return '投降';
    if(st.some(x=>['倒地','重伤倒地','昏迷','晕倒','束缚','捆绑','失能','失去战力'].includes(x)))return '失去战力';
    const hp=v.生命?.当前??(typeof v.生命==='number'?v.生命:null);
    return hp!=null&&Number(hp)<=0?'死亡':null;
  }
  function individualRoster(reg,prior={}){
    const rows={};
    for(const [name,v] of Object.entries(isObj(reg)?reg:{})){
      if(!safeKey(name)||!isObj(v))continue;
      const old=v.新个体===true?null:(v.id&&Object.values(prior).find(a=>a.id===v.id))||prior[name];
      const entry=old?{...clone(old),...clone(v)}:clone(v);
      if(old&&isObj(v.生命))entry.生命={...old.生命,...v.生命};
      if(old?.id&&!v.id)entry.id=old.id;
      for(const [cn,key] of [['弹匣余弹','magCur'],['弹匣容量','magMax'],['备弹','reserve']]){
        if(v[cn]!=null&&v[cn]!==old?.[cn]&&v[key]===old?.[key])entry[key]=v[cn];
      }
      rows[name]=entry;
    }
    const units=NS.combat?.expandRoster?.(rows)||rows;
    return Object.fromEntries(Object.entries(units).filter(([k,v])=>safeKey(k)&&isObj(v)));
  }
  function asPerson(name,raw,prior,team){
    const a={...clone(prior||{}),...clone(raw),name};
    a.id=String(a.id||((team?'ALLY:':'NPC:')+name));
    if(prior?.status==='阵亡'&&raw.新个体!==true)return clone(prior);
    if(raw.新个体===true&&prior?.id===a.id)a.id+='@new';
    if(raw.武器&&raw.武器!==prior?.武器&&raw.weapon===prior?.weapon)a.weapon=raw.武器;
    if(raw.生命?.当前!=null&&raw.hp==null)a.hp=raw.生命.当前+'/'+(raw.生命.最大||100);
    if(departure(a)==='死亡')a.status='阵亡';
    if(a.status==='阵亡')a.hp='0/'+(String(a.hp||'').split('/')[1]||100);
    a.status ||= team?'同行':'在场';
    if(!team)a.阵营||='中立';
    delete a.新个体;delete a.已获救;
    return a;
  }
  function individualPeople(input,old,team){
    const previous=Object.values(old||{}),out={},ids=new Set();
    for(const [key,raw] of Object.entries(input||{})){
      if(!isObj(raw)||raw.离场)continue;
      const name=raw.name||raw.姓名||raw.名称||(team?'':key);
      if(!safeKey(name))continue;
      const group=raw.类型==='群体'||raw.类型==='编队'||Array.isArray(raw.成员)||Array.isArray(raw.射手)||Number(raw.人数)>1;
      const members=Array.isArray(raw.成员)?raw.成员:null;
      const count=group?(members?.length??Math.min(1024,Math.max(0,Math.floor(Number(raw.人数??raw.射手?.length??1))))):1;
      for(let i=0;i<count;i++){
        const {成员,射手,人数,id,姓名,name:personName,名称,...base}=raw;
        const person=members?.[i];
        const v=group?{...base,...射手?.[i],...(typeof person==='string'?{姓名:person}:person),类型:'单体',编队:raw.编队||name}:raw;
        const original=group?v.name||v.姓名||v.名称||name+'·'+(i+1):name;
        if(!safeKey(original))continue;
        let label=original;
        for(let j=2;Object.hasOwn(out,label)&&out[label].id!==v.id;j++)label=original+'·'+j;
        if(team&&(v.id==='EX12'||label==='火花'))continue;
        const prior=v.id?previous.find(a=>a&&String(a.id)===String(v.id)):previous.find(a=>a&&(a.name||a.姓名)===label)||(!team&&old?.[label]);
        const a=asPerson(label,v,prior,team);
        if(ids.has(a.id))continue;
        ids.add(a.id);out[label]=a;
      }
    }
    return out;
  }
  function samePerson(a,b,name){
    if(a.id&&b.id){
      if(String(a.id)===String(b.id))return true;
      const generated=id=>['NPC:'+name,'ALLY:'+name,'敌:'+name].includes(id);
      if(!generated(a.id)&&!generated(b.id))return false;
    }
    return (a.name||a.姓名)===name;
  }
  function settlePeople(s,prev){
    if(!isObj(s.Squad)||!Array.isArray(s.Squad.成员)){
      s.Squad=clone(isObj(prev?.Squad)?prev.Squad:{成员:[]});
      if(!Array.isArray(s.Squad.成员))s.Squad.成员=[];
    }
    s.Squad.成员=Object.values(individualPeople(s.Squad.成员,prev?.Squad?.成员,true));
    const present=s.Squad.成员.filter(a=>['同行','倒地','阵亡'].includes(a.status));
    for(const [key,v] of Object.entries(s.FieldState.现场人员||{})){
      if(present.some(a=>samePerson(a,v,key)))delete s.FieldState.现场人员[key];
      else if(present.some(a=>a.name===key)){
        let name=key;
        for(let j=2;Object.hasOwn(s.FieldState.现场人员,name)||present.some(a=>a.name===name);j++)name=key+'·'+j;
        delete s.FieldState.现场人员[key];
        s.FieldState.现场人员[name]={...v,name,姓名:v.姓名||key};
      }
    }
    NS.combat?.actors?.(s);
  }

  function clearBlocked(audit, key) {
    if (!audit || !Array.isArray(audit.blocked)) return;
    let i;
    while ((i = audit.blocked.indexOf(key)) >= 0) audit.blocked.splice(i, 1);
  }

  function addDaysYmd(t, days) {
    const dt = validClock(t) ? new Date(Date.UTC(Number(t.年), Number(t.月) - 1, Number(t.日) + days)) : new Date(Date.UTC(2049, 3, 21));
    const p2 = n => String(n).padStart(2, '0');
    return `${dt.getUTCFullYear()}-${p2(dt.getUTCMonth() + 1)}-${p2(dt.getUTCDate())}`;
  }

  function settleTracking(next, prev, wantTrack) {
    const pf = prev.FieldState?.追踪前置;
    if (!isObj(wantTrack)) { if (isObj(pf)) next.FieldState.追踪前置 = clone(pf); return; }
    const base = isObj(pf) ? pf : { 已触犯核心或势力行动: false, 对方已获线索: [], 追踪方: [] };
    const hit = typeof wantTrack.已触犯核心或势力行动 === 'boolean' ? wantTrack.已触犯核心或势力行动 : !!base.已触犯核心或势力行动;
    const clues = Array.isArray(wantTrack.对方已获线索)
      ? wantTrack.对方已获线索.filter(x => text(x, 120)).slice(0, 8)
      : (Array.isArray(base.对方已获线索) ? clone(base.对方已获线索) : []);
    const hunters = Array.isArray(wantTrack.追踪方)
      ? wantTrack.追踪方.filter(x => text(x, 64) || (isObj(x) && text(x.势力名, 64))).slice(0, 6)
      : (Array.isArray(base.追踪方) ? clone(base.追踪方) : []);
    next.FieldState.追踪前置 = { 已触犯核心或势力行动: hit, 对方已获线索: clone(clues), 追踪方: clone(hunters) };
  }

   
  function settleWorn(next, prev, want, combat, audit) {
    const list = next.FieldState?.办理事项, asks = Array.isArray(list) ? list : isObj(list) ? [list] : [];
    const kits = new Set(asks.map(q => {
      if (!isObj(q)) return '';
      if (q.操作 === '修甲') return 'repair_armor';
      if (q.操作 === '修头盔') return 'repair_helm';
      if (!['使用', '使用物品'].includes(q.操作)) return '';
      const ref = [q.编号, q.物品, q.名称].filter(Boolean);
      const it = (prev.Inventory?.Items || []).find(i => i && ref.some(r => r === i.uid || r === i.id || r === NS.itemDef?.(i.id)?.name));
      return it ? NS.itemDef?.(it.id)?.cat || '' : '';
    }));
    for (const [slot, kit] of [['护甲', 'repair_armor'], ['头盔', 'repair_helm']]) {
      const was = prev.Player?.生命与防护?.[slot], now = want[slot], key = 'Player.生命与防护.' + slot;
      if (!was?.id || !isObj(now) || same(now, was) || kits.has(kit)) continue;
      const num = v => (v === '' || v == null || typeof v === 'boolean' ? NaN : Number(v));
      const dur = num(now.耐久), cap = num(now.上限), raw = Number(NS.itemDef?.(was.id)?.durability) || Number(was.上限);
      if ((dur === Number(was.耐久) || now.耐久 === undefined) && (cap === Number(was.上限) || now.上限 === undefined)) continue;
      if (combat) { audit.tell?.push(`交火这一轮${slot}耐久由结算算，正文改的没有生效，脱离交火后再修`); continue; }
      const top = Number.isFinite(cap) && cap >= 1 ? Math.min(Math.round(cap), Math.max(raw, Number(was.上限))) : Number(was.上限);
      const left = Number.isFinite(dur) ? Math.max(0, Math.min(top, Math.round(dur))) : Math.min(top, Number(was.耐久));
      if (now.耐久 !== undefined && !Number.isFinite(dur)) audit.tell?.push(`${slot}耐久只能写数字，这次没有生效`);
      if (left === was.耐久 && top === was.上限) continue;
      Object.assign(next.Player.生命与防护[slot], { 耐久: left, 上限: top });
      clearBlocked(audit, key);
      pushReceipt(next, `${slot}耐久 ${was.耐久}/${was.上限} → ${left}/${top}`);
    }
  }

   
  function readGunWear(next, prev, combat, fired, audit) {
    const rows = next.Inventory?.Weapons, prior = prev.Inventory?.Weapons, out = [];
    if (!Array.isArray(rows) || !Array.isArray(prior)) return out;
    const num = v => (v === '' || v == null || typeof v === 'boolean' ? NaN : Number(v)), r1 = v => Math.round(v * 10) / 10;
    for (const it of rows) {
      const old = isObj(it) && prior.find(o => o && o.wId === it.wId);
      if (!old || (same(it.dur, old.dur) && same(it.durMax, old.durMax))) continue;
      const dur = num(it.dur), cap = num(it.durMax), name = old.name || old.platformId;
      for (const k of ['dur', 'durMax']) if (old[k] === undefined) delete it[k]; else it[k] = old[k];
      if (combat) { audit.tell?.push(`交火这一轮${name}的工况由结算算，正文改的没有生效，脱离交火后再修`); continue; }
      if (fired) continue;
      if (!Number.isFinite(dur) && !Number.isFinite(cap)) { audit.tell?.push(`${name}的工况只能写数字，这次没有生效`); continue; }
      const top0 = Number.isFinite(num(old.durMax)) ? num(old.durMax) : 100, top = Number.isFinite(cap) && cap >= 1 ? Math.min(100, r1(cap)) : top0;
      const was = Number.isFinite(num(old.dur)) ? num(old.dur) : top0;
      out.push({ wId: old.wId, name, was, top0, dur: Math.max(0, Math.min(top, Number.isFinite(dur) ? r1(dur) : was)), durMax: top });
    }
    return out;
  }
  function writeGunWear(next, list) {
    for (const x of list) {
      const w = (next.Inventory?.Weapons || []).find(o => o?.wId === x.wId);
      if (!w || (x.dur === x.was && x.durMax === x.top0)) continue;
      w.dur = x.dur; w.durMax = x.durMax;
      pushReceipt(next, `${x.name} 工况 ${x.was}/${x.top0} → ${x.dur}/${x.durMax}`);
    }
  }

   
  function terminalService(s,q,trustAi){
    const repair=q.操作==='维修终端', provider=short(q.商人)||'维修人员';
    if(q.免费===true||q.金额===0||q.金额==='0'){
      if(!repair||!trustAi||s.Player.信息终端.状态!=='损坏'||Number(q.金额??0)!==0)throw Error('请核对终端状态及免费维修金额');
      Object.assign(s.Player.信息终端,{状态:'完好',入手途径:'免费维修'});
      return {ok:true,msg:provider+' 已免费修好终端'+(short(q.事由)?'（'+short(q.事由)+'）':'')};
    }
    const mode=repair?'repair':q.编号==='TERM_CORP'?'milspec':q.编号==='TERM_OLDTOWN'?'oldtown':null;
    if(!mode)throw Error('组装终端请指定 TERM_CORP 或 TERM_OLDTOWN');
    const before=money(s);
    const result=NS.repairOrBuildTerminal(mode,s,{allowShopSupply:q.包料===true,trustAiLocation:trustAi});
    if(result.ok&&q.金额!=null&&toInt(q.金额)!==before-money(s))throw Error('报价不符，实际需 '+(before-money(s))+' SDU，未扣材料或现金');
    return result;
  }

  function sanitizeSafehouseLayout(raw) {
    if (raw === null) return null;
    if (typeof raw === 'string') {
      const s = raw.trim().slice(0, 64);
      return s || null;
    }
    if (Array.isArray(raw)) {
      const pairs = [];
      for (const entry of raw) {
        if (!Array.isArray(entry) || entry.length < 2) return undefined;
        const w = Math.floor(Number(entry[0]));
        const h = Math.floor(Number(entry[1]));
        if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || w > 12 || h < 1 || h > 16) return undefined;
        pairs.push([w, h]);
        if (pairs.length > 12) return undefined;
      }
      return pairs.length ? pairs : null;
    }
    return undefined;
  }

  

  const LEASE_KEYS = ['租金', '缴租天数', '已付天数'];
  const KNOWN_RENT = [[/海鸥公寓|老城.*隔断/, 600], [/克拉托沃.*(?:地下|汽修)/, 2200], [/(?:银湾|新科尔基斯).*公寓/, 9500]];
  const NO_RENT = /买断|购入|购置|购房|全款|免租|免费|借住|配发|获赠|赠送|赠与|赠予/;
  function rentDays(v) {
    if (typeof v === 'number') return v > 0 ? Math.min(3650, Math.max(1, Math.round(v))) : 0;
    const x = String(v == null ? '' : v).trim().replace(/两/g, '二').replace(/[一二三四五六七八九十]/g, c => '一二三四五六七八九十'.indexOf(c) + 1);
    if (!x) return 0;
    const n = Number(x.match(/\d+(?:\.\d+)?/)?.[0]) || 1;
    const unit = /半年/.test(x) ? 180 : /半个?月/.test(x) ? 15 : /季/.test(x) ? 90 : /年/.test(x) ? 365 : /月/.test(x) ? 30 : /周|星期|礼拜/.test(x) ? 7 : /天|日|晚/.test(x) || /^\d/.test(x) ? 1 : 0;
    return unit ? Math.min(3650, Math.max(1, Math.round(n * unit))) : 0;
  }
  function rentAmount(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? Math.max(0, Math.round(v)) : null;
    const m = String(v == null ? '' : v).replace(/[,，\s]/g, '').match(/(\d+(?:\.\d+)?)(万)?/);
    return m ? Math.round(Number(m[1]) * (m[2] ? 10000 : 1)) : null;
  }
   
  function applyLease(home, src, old, paid, s) {
    const now = Number(s.World?.绝对时间?.累计分钟) || 0;
    const from = [['租金', 0], ['周租', 7], ['月租', 30], ['日租', 1]].find(([k]) => rentAmount(src[k]) != null);
    let rent = from ? rentAmount(src[from[0]]) : null;
    let days = rentDays(src.缴租天数) || (from ? from[1] : 0) || (from && typeof src.租金 === 'string' && /[天日周月季年]/.test(src.租金) ? rentDays(src.租金.replace(/[\d,，.\s]+万?/, '')) : 0);
    const covered = rentDays(src.已付天数) || (Number(src.周数) > 0 ? Math.round(Number(src.周数) * 7) : 0);
    for (const k of [...LEASE_KEYS, '周租', '月租', '日租', '下次缴租分钟', '欠租']) delete home[k];
    if (rent === 0) return;
    const known = NO_RENT.test(`${home.档位} ${home.备注 || ''}`) && !(rent > 0) ? null : KNOWN_RENT.find(([rx]) => rx.test(`${home.档位} ${home.位置 || ''}`));
    if (known && rent==null && paid>0 && !Number(old?.租金)) { rent = known[1]; days ||= 7; }
    if (rent == null) rent = Number(old?.租金) || 0;
    if (!(rent > 0)) return;
    days = days || Number(old?.缴租天数) || 7;
    home.租金 = rent;
    home.缴租天数 = days;
    let left = Math.max(0, Number(paid) || 0), owed = Math.max(0, Math.round(Number(old?.欠租) || 0));
    if (owed && left) { const x = Math.min(owed, left); owed -= x; left -= x; }
    const oldDue = Number(old?.下次缴租分钟);
    if (Number.isFinite(oldDue) && oldDue > 0) {
      const add = covered || Math.floor(left / rent) * days;
      home.下次缴租分钟 = add ? Math.max(now, oldDue) + add * 1440 : oldDue;
    } else {
      home.下次缴租分钟 = now + (covered || (known ? Math.max(1, Math.round(left / rent)) * days : days)) * 1440;
    }
    if (owed) home.欠租 = owed;
  }
   
  function seedLease(stat) {
    const home = stat?.Player?.财务与保障?.安全屋;
    if (isObj(home)) for (const k of LEASE_KEYS) if (home[k] == null) home[k] = 0;
  }
  function trimLease(home, old) {
    if (isObj(home)) for (const k of LEASE_KEYS) if (home[k] === 0 && !(Number(old?.[k]) > 0)) delete home[k];
    return home;
  }
  function leaseWords(home) {
    if (!(Number(home?.租金) > 0)) return '';
    const d = Number(home.缴租天数) || 7, per = { 1: '每天', 7: '每周', 30: '每月', 90: '每季', 365: '每年' }[d] || `每 ${d} 天`;
    return `${per} ${Number(home.租金).toLocaleString('en-US')} SDU`;
  }
  NS.homeLease = function homeLease(s) {
    const home = s?.Player?.财务与保障?.安全屋, text = leaseWords(home);
    if (!text) return null;
    const now = Number(s.World?.绝对时间?.累计分钟) || 0, T = s.World?.绝对时间 || {};
    const mins = Math.max(0, (Number(home.下次缴租分钟) || now) - now);
    const day = Math.floor(((Number(T.时) || 0) * 60 + (Number(T.分) || 0) + mins) / 1440);
    return { rent: Number(home.租金), days: Number(home.缴租天数) || 7, text, due: addDaysYmd(T, day), daysLeft: day, owed: Math.max(0, Number(home.欠租) || 0) };
  };
  function settleSafehouse(next, prev, wantSafe, cashBudget, combat, audit, writes) {
    const prevSafe = prev.Player?.财务与保障?.安全屋;
    next.Player.财务与保障 ||= {};
     
    if (!combat && !isObj(wantSafe) && writes?.has('Player.财务与保障.安全屋')) wantSafe = { 档位: '无' };
    if (combat || !isObj(wantSafe)) { next.Player.财务与保障.安全屋 = clone(prevSafe); return; }
    if (same(wantSafe, prevSafe)) { next.Player.财务与保障.安全屋 = clone(prevSafe); return; }
    const fin = next.Player.财务与保障;
    const tierRaw = typeof wantSafe.档位 === 'string' ? wantSafe.档位.trim() : '';
    const nodeRaw = typeof wantSafe.节点ID === 'string' ? wantSafe.节点ID.trim() : '';
    const posRaw = typeof wantSafe.位置 === 'string' ? wantSafe.位置.trim() : '';
    const noteRaw = typeof wantSafe.备注 === 'string' ? wantSafe.备注.trim().slice(0, 120) : undefined;
    const prevHadSafe = typeof NS.hasSafehouse === 'function'
      ? NS.hasSafehouse(prev)
      : !!(prevSafe && ((prevSafe.档位 && prevSafe.档位 !== '无') || prevSafe.节点ID || prevSafe.位置));

    if (['无', '已退租', '退租', '已搬离', '没有'].includes(tierRaw) || (!tierRaw && !nodeRaw && !posRaw && wantSafe.当前在屋内 !== true)) {
      fin.安全屋 = {
        档位: '无',
        节点ID: '',
        位置: '',
        容量布局: null,
        总容量: 0,
        备注: noteRaw !== undefined ? noteRaw : '',
        当前在屋内: false
      };
      const rc = typeof NS.reconcileSafehouseCargo === 'function' ? NS.reconcileSafehouseCargo(next) : null;
      const ovMsg = NS.cargoMoveText ? NS.cargoMoveText(next, rc) : '';
      record(next, { ok: true, msg: `当前安全屋已退租或迁出${ovMsg}。` }, { turn: audit.id, op: '租房', source: '对话' });
      return;
    }

    const curNode = String(next.FieldState?.所在节点 || '').trim();
    const resolvedCode = (NS.resolveNodeCode && (
      NS.resolveNodeCode(nodeRaw) || NS.resolveNodeCode(posRaw) || NS.resolveNodeCode(tierRaw) || NS.resolveNodeCode(curNode)
    )) || '';
    const finalNodeId = (nodeRaw.slice(0, 64) || resolvedCode || curNode.slice(0, 64) || '');
    const finalTier = (tierRaw.slice(0, 64) || posRaw.slice(0, 64) || curNode.replace(/^[LJ]\d{2}[\s\-·]*/i, '').trim().slice(0, 64) || finalNodeId || '安全屋');

    const prevTier = String(prevSafe?.档位 || '').trim();
    const prevNode = String(prevSafe?.节点ID || '').trim();
    const prevPos = String(prevSafe?.位置 || '').trim();
    const buildingChanged = !prevHadSafe || (finalTier !== prevTier) || (finalNodeId !== prevNode) || (!!posRaw && posRaw !== prevPos);

    if (buildingChanged && !NS.canRegisterHome(next)) {
      fin.安全屋 = clone(prevSafe);
      audit.blocked.push('安全屋.登记条件');
      pushReceipt(next, '正在交火，住所等打完再登记。');
      return;
    }
    const outSafe = {
      档位: finalTier,
      节点ID: finalNodeId
    };
    const finalPos = posRaw ? posRaw.slice(0, 64) : (!buildingChanged && prevPos ? prevPos : (curNode.slice(0, 64) || finalNodeId));
    if (finalPos) outSafe.位置 = finalPos;

    if (wantSafe.容量布局 !== undefined) {
      const cleanLayout = sanitizeSafehouseLayout(wantSafe.容量布局);
      if (cleanLayout !== undefined) outSafe.容量布局 = cleanLayout;
    } else if (!buildingChanged && prevSafe && prevSafe.容量布局 !== undefined) {
      outSafe.容量布局 = clone(prevSafe.容量布局);
    }

    if (wantSafe.总容量 !== undefined && wantSafe.总容量 !== null && wantSafe.总容量 !== '') {
      const capNum = Number(wantSafe.总容量);
      if (Number.isFinite(capNum) && capNum > 0) outSafe.总容量 = Math.min(400, Math.round(capNum));
    } else if (!buildingChanged && prevSafe && Number.isFinite(Number(prevSafe.总容量)) && Number(prevSafe.总容量) > 0) {
      outSafe.总容量 = Math.min(400, Math.round(Number(prevSafe.总容量)));
    }

    if (noteRaw !== undefined) outSafe.备注 = noteRaw;
    else if (!buildingChanged && typeof prevSafe?.备注 === 'string' && prevSafe.备注) outSafe.备注 = prevSafe.备注;

    if (typeof wantSafe.当前在屋内 === 'boolean') outSafe.当前在屋内 = wantSafe.当前在屋内;
    else if (typeof prevSafe?.当前在屋内 === 'boolean') outSafe.当前在屋内 = prevSafe.当前在屋内;

    const capChanged = !same(outSafe.容量布局, prevSafe?.容量布局) || Number(outSafe.总容量 || 0) !== Number(prevSafe?.总容量 || 0);

     
    const remSpent = Math.max(0, (cashBudget?.spent || 0) - (cashBudget?.used || 0));
    let paidNote = '';
    if (remSpent > 0 && (fin.个人现金SDU || 0) >= remSpent) {
      fin.个人现金SDU -= remSpent;
      cashBudget.used += remSpent;
      clearBlocked(audit, 'Player.财务与保障.个人现金SDU');
      paidNote = `，支付 ${remSpent} SDU`;
    }

     
    const sameHome = prevHadSafe && finalNodeId === prevNode && (String(finalPos || '') === prevPos || (!prevPos && finalTier === prevTier));
    const base = 'Player.财务与保障.安全屋';
    const leftover = wantSafe.下次缴租分钟 != null && !writes?.has(base) && !LEASE_KEYS.some(k => writes?.has(`${base}.${k}`))
      && same(wantSafe.租金, prevSafe?.租金) && same(wantSafe.缴租天数, prevSafe?.缴租天数) && wantSafe.已付天数 == null;
    const oldLease = sameHome || !buildingChanged ? prevSafe : null;
    applyLease(outSafe, leftover ? {} : wantSafe, oldLease, paidNote ? remSpent : 0, next);
    const leaseNote = outSafe.租金 && (buildingChanged || !same([outSafe.租金, outSafe.缴租天数, outSafe.下次缴租分钟], [prevSafe?.租金, prevSafe?.缴租天数, prevSafe?.下次缴租分钟]))
      ? `，房租${leaseWords(outSafe)}` : !outSafe.租金 && prevSafe?.租金 && !buildingChanged ? '，今后不用再交房租' : '';
    fin.安全屋 = outSafe;

    if (buildingChanged || capChanged || leaseNote) {
      const rc = typeof NS.reconcileSafehouseCargo === 'function' ? NS.reconcileSafehouseCargo(next) : null;
      const ovMsg = NS.cargoMoveText ? NS.cargoMoveText(next, rc) : '';
      const spec = typeof NS.resolveSafehouseSpec === 'function' ? NS.resolveSafehouseSpec(next) : null;
      const capTag = spec && spec.total > 0 ? `（储物 ${spec.total} 格）` : '';
      const locTag = finalNodeId ? `（${finalNodeId}）` : '';
      const actionMsg = buildingChanged
        ? `已迁入新安全屋「${finalTier}」${locTag}${capTag}${paidNote}${leaseNote}${ovMsg}。`
        : capChanged ? `安全屋「${finalTier}」储物容量已调整${capTag}${paidNote}${leaseNote}${ovMsg}。`
        : `安全屋「${finalTier}」租约已更新${paidNote}${leaseNote}。`;
      record(next, { ok: true, msg: actionMsg }, { turn: audit.id, op: '租房', source: '对话' });
    }
  }

  function insurancePrice(tier,s){
    if(s.Career?.编内档案?.雇主代缴保单&&/雇主/.test(tier))return 0;
    return /白金|告死|强捞/.test(tier)?8500:/高级|银盾/.test(tier)?4800:2400;
  }
  function settleInsurance(next, prev, wantIns, cashBudget, combat, audit, hasOtherSpend) {
    const prevIns = prev.Player?.财务与保障?.白十字保单;
    next.Player.财务与保障 ||= {};
    if (combat || !isObj(wantIns)) { next.Player.财务与保障.白十字保单 = clone(prevIns); return; }
    if (same(wantIns, prevIns)) { next.Player.财务与保障.白十字保单 = clone(prevIns); return; }
    const fin = next.Player.财务与保障;
    if (wantIns.生效中 === false) {
      fin.白十字保单 = {
        档位: text(wantIns.档位, 48) ? wantIns.档位.trim() : (prevIns?.档位 || '无'),
        生效中: false,
        到期日: typeof wantIns.到期日 === 'string' && wantIns.到期日.length <= 20 ? wantIns.到期日 : ''
      };
      return;
    }
    if (wantIns.生效中 !== true) { fin.白十字保单 = clone(prevIns); return; }
    const tier = text(wantIns.档位, 48) ? wantIns.档位.trim() : '基础后送档';
    const remSpent = Math.max(0, (cashBudget?.spent || 0) - (cashBudget?.used || 0));
    const charge=insurancePrice(tier,prev);
    if (charge > 0 && (fin.个人现金SDU || 0) < charge) {
      fin.白十字保单 = clone(prevIns);
      record(next,{ok:false,msg:`现金不足，无法办理白十字保单「${tier}」（需 ${charge} SDU，当前 ${Math.round(fin.个人现金SDU || 0)} SDU）。`},{turn:audit.id,op:'投保',source:'对话'});
      return;
    }
    if (charge > 0) {
      fin.个人现金SDU -= charge;
      cashBudget.used += charge;
      if (remSpent > 0) clearBlocked(audit, 'Player.财务与保障.个人现金SDU');
    }
    const exp = (typeof wantIns.到期日 === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(wantIns.到期日))
      ? wantIns.到期日
      : addDaysYmd(next.World?.绝对时间, 7);
    fin.白十字保单 = { 档位: tier, 生效中: true, 到期日: exp };
    record(next,{ok:true,msg:`白十字保单「${tier}」已生效（至 ${exp}${charge > 0 ? `，扣款 ${charge} SDU` : ''}）。`},{turn:audit.id,op:'投保',source:'对话'});
  }

  function settleVehicle(next, prev, wantVeh, cashBudget, combat, audit, writes) {
    const pv = prev.Player.财务与保障?.载具;
    if (!isObj(pv)) return;
    const out = clone(pv);
    const nv = isObj(wantVeh) ? wantVeh : null;
    if (!combat && nv && typeof nv.型号 === 'string' && nv.型号.trim() !== String(pv.型号 || '').trim()) {
      const m = nv.型号.trim();
      if (m === '无' || m === '') {
        out.型号 = '无';
        out.容量布局 = '';
        out.总容量 = 0;
        out.当前停放节点 = '';
        out.人物在旁 = false;
        out.距离态 = '无载具';
        if (typeof nv.停放备注 === 'string' && nv.停放备注.length <= 120) out.停放备注 = nv.停放备注;
        next.Player.财务与保障 ||= {};
        next.Player.财务与保障.载具 = out;
        const rc = typeof NS.reconcileVehicleCargo === 'function' ? NS.reconcileVehicleCargo(next) : null;
        const ovTxt = rc && (rc.movedItems || rc.movedWeapons || rc.pendingItems)
          ? `（货箱原有 ${rc.movedItems + rc.pendingItems} 件物品、${rc.movedWeapons} 支枪械已安全转移或暂存待领区）`
          : '';
        record(next,{ok:true,msg:`载具已注销或离车放弃。${ovTxt}`},{turn:audit.id,op:'载具',source:'对话'});
        return;
      } else if (m.length <= 48) {
         
         
        const fin = next.Player.财务与保障;
        const remSpent = Math.max(0, (cashBudget?.spent || 0) - (cashBudget?.used || 0));
        let paidNote = '';
        if (remSpent > 0 && (fin.个人现金SDU || 0) >= remSpent) {
          fin.个人现金SDU -= remSpent;
          cashBudget.used += remSpent;
          clearBlocked(audit, 'Player.财务与保障.个人现金SDU');
          paidNote = `，支付 ${remSpent} SDU`;
        }
        out.型号 = m;
        const spec = typeof NS.resolveVehicleSpec === 'function'
          ? NS.resolveVehicleSpec(m, nv.容量布局, nv.总容量)
          : { dsl: '4x4', total: 16 };
        out.容量布局 = spec.dsl;
        out.总容量 = spec.total;
        const prevNoVeh = !pv.型号 || pv.型号 === '无';
        const rawNode = String(next.FieldState?.所在节点 || '');
        const parkedChanged = typeof nv.当前停放节点 === 'string' && nv.当前停放节点.trim() && nv.当前停放节点.trim() !== String(pv.当前停放节点 || '').trim();
        const parked = parkedChanged
          ? nv.当前停放节点.trim().slice(0, 64)
          : ((NS.resolveNodeCode && NS.resolveNodeCode(rawNode)) || rawNode.slice(0, 64));
        out.当前停放节点 = parked;
        if (prevNoVeh) {
          out.人物在旁 = nv.人物在旁 !== pv.人物在旁 && typeof nv.人物在旁 === 'boolean' ? nv.人物在旁 : true;
          out.距离态 = nv.距离态 !== pv.距离态 && DISTANCE.includes(nv.距离态) ? nv.距离态 : (out.人物在旁 ? '车旁' : '同节点远离');
        } else {
          out.人物在旁 = typeof nv.人物在旁 === 'boolean' ? nv.人物在旁 : true;
          out.距离态 = DISTANCE.includes(nv.距离态) ? nv.距离态 : (out.人物在旁 ? '车旁' : '同节点远离');
        }
        if (typeof nv.停放备注 === 'string' && nv.停放备注.length <= 120) out.停放备注 = nv.停放备注;
        next.Player.财务与保障 ||= {};
        next.Player.财务与保障.载具 = out;
        const rc = typeof NS.reconcileVehicleCargo === 'function' ? NS.reconcileVehicleCargo(next) : null;
        const ovTxt = rc && (rc.movedItems || rc.movedWeapons || rc.pendingItems)
          ? `；原货箱溢出 ${rc.movedItems + rc.pendingItems} 件物品、${rc.movedWeapons} 支枪械已安全转移或暂存待领区`
          : '';
        record(next,{ok:true,msg:`已认定当前载具「${m}」（货箱 ${out.容量布局}，共 ${out.总容量} 格），停放于 ${parked || '当前地点'}${paidNote}${ovTxt}。`},{turn:audit.id,op:'载具',source:'对话'});
        return;
      }
    }
    if (pv.型号 && pv.型号 !== '无') {
      let layoutChanged = false;
      if (nv) {
        for (const k of ['当前停放节点', '停放备注']) if (typeof nv[k] === 'string' && nv[k].length <= 120) out[k] = nv[k];
        if (typeof nv.人物在旁 === 'boolean') out.人物在旁 = nv.人物在旁;
        if (DISTANCE.includes(nv.距离态)) out.距离态 = nv.距离态;
         
        const beside = nv.人物在旁 === true && pv.人物在旁 !== true || nv.距离态 === '车旁' && pv.距离态 !== '车旁'
          || !!writes?.has('Player.财务与保障.载具.人物在旁') && nv.人物在旁 === true;
        const away = nv.人物在旁 === false && pv.人物在旁 !== false || nv.距离态 !== pv.距离态 && ['同节点远离', '异地'].includes(nv.距离态);
        if (beside && !away) {
          out.人物在旁 = true; out.距离态 = '车旁';
          if (!NS.vehicleStatus({ ...next, Player: { ...next.Player, 财务与保障: { ...next.Player.财务与保障, 载具: out } } }).atVehicle) out.当前停放节点 = locationKey(next) || out.当前停放节点;
        } else if (away && nv.人物在旁 === false && out.距离态 === '车旁') out.距离态 = '同节点远离';
        const dslChanged = typeof nv.容量布局 === 'string' && nv.容量布局.trim() !== String(pv.容量布局 || '').trim();
        const totalChanged = nv.总容量 != null && Number.isFinite(Number(nv.总容量)) && Math.round(Number(nv.总容量)) !== Number(pv.总容量);
        if (!combat && (dslChanged || totalChanged) && typeof NS.resolveVehicleSpec === 'function') {
          const spec = NS.resolveVehicleSpec(out.型号, dslChanged ? nv.容量布局 : (totalChanged ? '' : pv.容量布局), totalChanged ? nv.总容量 : pv.总容量);
          if (spec.dsl !== out.容量布局 || spec.total !== out.总容量) {
            out.容量布局 = spec.dsl;
            out.总容量 = spec.total;
            layoutChanged = true;
          }
        }
      }
      if (!out.容量布局 && typeof NS.resolveVehicleSpec === 'function') {
        const spec = NS.resolveVehicleSpec(out.型号, pv.容量布局, pv.总容量);
        out.容量布局 = spec.dsl;
        out.总容量 = spec.total;
      }
      const prevLoc = locationKey(prev);
      const nextLoc = locationKey(next);
      const explicitlyLeft = nv && (nv.人物在旁 === false || nv.距离态 === '异地' || nv.距离态 === '同节点远离');
      const parkedExplicitlyChanged = nv && typeof nv.当前停放节点 === 'string' && nv.当前停放节点.trim() !== String(pv.当前停放节点 || '').trim();
      if (pv.人物在旁 === true && prevLoc && nextLoc && prevLoc !== nextLoc && !explicitlyLeft && !parkedExplicitlyChanged) {
        out.当前停放节点 = nextLoc;
        out.人物在旁 = true;
        out.距离态 = '车旁';
      }
      next.Player.财务与保障 ||= {};
      next.Player.财务与保障.载具 = out;
      if (layoutChanged && typeof NS.reconcileVehicleCargo === 'function') NS.reconcileVehicleCargo(next);
      return;
    }
    next.Player.财务与保障 ||= {};
    next.Player.财务与保障.载具 = out;
  }

   
  const CONTACT_KEYS = ['id', 'name', 'faction', 'relation', 'note'];
  function settleContacts(next, prev, audit, writes) {
    const before = Array.isArray(prev.Social?.通讯录) ? prev.Social.通讯录.filter(isObj) : null;
    if (!before) return;
    const after = Array.isArray(next.Social?.通讯录) ? next.Social.通讯录.filter(isObj) : [];
    const known = new Set(before.map(c => c.id)), used = new Set(), team = new Set((prev.Squad?.成员 || []).map(m => m?.id).filter(Boolean));
    const gone = before.filter(c => !after.some(x => x.id === c.id));
     
    const mayDrop = gone.length <= (Number(writes?.contactsRemoved) || 0);
    const rows = [];
    for (const c of before) {
      if (gone.includes(c)) { if (!mayDrop || team.has(c.id)) rows.push({ c: clone(c), fresh: false }); continue; }
      const n = after.find(x => x.id === c.id && !used.has(x)), x = clone(c);
      if (n) {
        used.add(n);
        if (text(n.name, 64)) x.name = n.name.trim();
        for (const k of ['faction', 'relation', 'note']) if (typeof n[k] === 'string' && n[k].length <= 400) x[k] = n[k];
      }
      rows.push({ c: x, fresh: !same(x, c) });
    }
    for (const n of after) {
      if (used.has(n) || !text(n.name, 64)) continue;
      const x = Object.fromEntries(CONTACT_KEYS.map(k => [k, text(n[k], 400) ? n[k] : '']));
      x.name = n.name.trim();
       
      if (!safeKey(x.id) || known.has(x.id)) { let i = 1; while (known.has('C_' + audit.id + '_' + i)) i++; x.id = 'C_' + audit.id + '_' + i; }
      known.add(x.id);
      rows.push({ c: x, fresh: true });
    }
    const nameKey = v => String(v || '').normalize('NFKC').replace(/[\s·•・.‧]/g, '').toLowerCase();
    const byName = new Map(), out = [];
    for (const row of rows) {
      const k = nameKey(row.c.name), hit = k && byName.get(k);
      if (!hit) { byName.set(k, row); out.push(row); continue; }
      if (row.fresh || !hit.fresh) for (const f of ['name', 'faction', 'relation', 'note']) if (row.c[f]) hit.c[f] = row.c[f];
      hit.fresh ||= row.fresh;
      if (team.has(row.c.id) && !team.has(hit.c.id)) hit.c.id = row.c.id;
    }
    if (gone.length && !mayDrop) audit.blocked.push('Social.通讯录');
    next.Social ||= {};
    next.Social.通讯录 = out.map(r => r.c);
  }

   
  function settleReputation(next, prev, audit) {
    const pRep = isObj(prev.Social?.势力声望) ? prev.Social.势力声望 : {};
    const nRep = next.Social?.势力声望;
    if (!isObj(nRep)) {
      next.Social ||= {};
      next.Social.势力声望 = clone(pRep);
      return;
    }
    const out = clone(pRep);
    let clamped = false;
    for (const [k, v] of Object.entries(nRep)) {
      if (!safeKey(k)) { clamped = true; continue; }
      const n = Number(v);
      if (v !== '' && v !== null && v !== undefined && Number.isFinite(n)) {
        const c = Math.max(-100, Math.min(100, Math.round(n)));
        if (c !== v) clamped = true;
        out[k] = c;
      }
    }
    next.Social ||= {};
    next.Social.势力声望 = out;
    if (clamped && audit) audit.notes.push('势力声望按 -100..100 修正');
  }

   
  const MAX_BOARD_ENTRIES = 30;
  const BOARD_STR_FIELDS = {
    id: 64, contractId: 64, title: 100, issuer: 64, faction: 64, factionId: 64,
    status: 32, type: 32, kind: 16, templateId: 64, location: 80, node: 64, region: 64,
    riskLevel: 8, risk: 32, danger: 32, desc: 400, summary: 240, rewardNotes: 80, source: 64,
    deadline: 64, progress: 120, note: 240, current: 120, paidTo: 32, linkedEventId: 64, goal: 40,
    updatedAt: 64, createdAt: 64, verifiedBy: 80
  };
  const BOARD_NUM_FIELDS = [
    'reward', 'rewardSdu', 'escrowSdu', 'deadlineAt', 'deadlineMin', 'dueHours',
    'repGain', 'repLoss', 'minRep', 'stage', 'total',
    'tier', 'meritDelta', 'acceptedAt', 'completedAt', 'abandonedAt', 'paidSdu'
  ];
  const BOARD_NUM_CLAMPS = {
    rewardSdu: [0, 80000],
    repGain: [0, 25],
    repLoss: [0, 25],
    dueHours: [2, 168],
    tier: [1, 4],
    meritDelta: [0, 500]
  };
  function sanitizeBoardGoals(list) {
    if (!Array.isArray(list)) return undefined;
    return list.slice(0, 12).map(g => {
      if (typeof g === 'string') return g.trim().slice(0, 100);
      if (!isObj(g)) return null;
      const o = {};
      for (const k of ['id', 'name', 'label', 'tag', 'note', 'status', 'tier']) {
        if (typeof g[k] === 'string' && g[k].trim()) o[k] = g[k].trim().slice(0, 100);
      }
      for (const k of ['qty', 'count', 'need', 'target']) {
        const v = Number(g[k]);
        if (Number.isFinite(v) && v >= 0) o[k] = Math.round(v);
      }
      if (typeof g.done === 'boolean') o.done = g.done;
      return Object.keys(o).length ? o : null;
    }).filter(Boolean);
  }
  function sanitizeBoardEntry(raw, idx) {
    if (!isObj(raw)) return null;
    const rawId = typeof raw.id === 'string' ? raw.id.trim() : (typeof raw.contractId === 'string' ? raw.contractId.trim() : '');
    const rawTitle = typeof raw.title === 'string' ? raw.title.trim() : '';
    if (!rawId && !rawTitle) return null;
    const out = {};
    for (const [k, maxLen] of Object.entries(BOARD_STR_FIELDS)) {
      if (typeof raw[k] === 'string') {
        const s = raw[k].trim();
        if (s) out[k] = s.slice(0, maxLen);
      }
    }
    if (!out.id) out.id = rawId ? rawId.slice(0, 64) : `BD_${idx + 1}`;
    if (out.id && !safeKey(out.id)) out.id = out.id.replace(/[.\[\]<>]/g, '_').slice(0, 64) || `BD_${idx + 1}`;
    if (!out.status) out.status = 'open';
    for (const k of BOARD_NUM_FIELDS) {
      if (raw[k] !== undefined && raw[k] !== null && raw[k] !== '') {
        const v = Number(raw[k]);
        if (Number.isFinite(v)) {
          const r = Math.round(v);
          const lim = BOARD_NUM_CLAMPS[k];
          out[k] = lim ? Math.max(lim[0], Math.min(lim[1], r)) : Math.max(0, r);
        }
      }
    }
    if (typeof raw.isRush === 'boolean') out.isRush = raw.isRush;
    if (typeof raw.escort === 'boolean') out.escort = raw.escort;
    if (typeof raw.eventBoosted === 'boolean') out.eventBoosted = raw.eventBoosted;
    if (typeof raw.objectiveDone === 'boolean') out.objectiveDone = raw.objectiveDone;
    for (const k of ['goals', 'needs', 'requirements']) {
      const cleaned = sanitizeBoardGoals(raw[k]);
      if (cleaned && cleaned.length) out[k] = cleaned;
    }
    if (Array.isArray(raw.tags)) {
      out.tags = raw.tags.filter(t => typeof t === 'string' && t.trim()).map(t => t.trim().slice(0, 24)).slice(0, 8);
    }
    return out;
  }
  function settleCommissionBoard(next, prev, wantBoard, wantBoardTime, wantBoardSrc, audit) {
    const pEco = isObj(prev.Economy) ? prev.Economy : {};
    const hadBoardChange = !same(wantBoard, pEco.委托板) ||
      !same(wantBoardTime, pEco.委托板刷新时间) ||
      !same(wantBoardSrc, pEco.委托板更新来源);
    if (!hadBoardChange) return false;
    next.Economy ||= {};
    let accepted = false;
    if (Array.isArray(wantBoard)) {
      const normTitle = v => String(v || '').normalize('NFKC').replace(/[\s,!?,.，。！？、·「」“”【】\[\]()（）:：\-—_]/g, '').toLowerCase();
      const activeById = new Map();
      const activeByTitle = new Map();
      const activeContracts = [];
      if (Array.isArray(next.Economy.contracts)) {
        for (const c of next.Economy.contracts) {
          if (c && activeJob(c)) {
            activeContracts.push(c);
            if (typeof c.id === 'string' && c.id) activeById.set(c.id, c);
            if (typeof c.contractId === 'string' && c.contractId) activeById.set(c.contractId, c);
            if (typeof c.templateId === 'string' && c.templateId) activeById.set(c.templateId, c);
            const nt = normTitle(c.title);
            if (nt) activeByTitle.set(nt, c);
          }
        }
      }
      const storyActiveTitles = new Set();
      if (Array.isArray(prev.RuntimeOps?.往来?.委托)) {
        for (const j of prev.RuntimeOps.往来.委托) {
          if (j && activeJob(j)) {
            const nt = normTitle(j.title);
            if (nt) storyActiveTitles.add(nt);
          }
        }
      }
      const seen = new Set();
      const seenTitles = new Set();
      const keptContractIds = new Set();
      const cleaned = [];
      for (let i = 0; i < wantBoard.length && cleaned.length < MAX_BOARD_ENTRIES; i++) {
        const raw=wantBoard[i];
        const previous=pEco.委托板?.find(x=>x?.id && x.id===raw?.id);
        let e = sanitizeBoardEntry({...previous,...raw}, i);
        if (!e || seen.has(e.id)) continue;
        const nt = normTitle(e.title);
        const matched = activeById.get(e.id)
          || (e.contractId && activeById.get(e.contractId))
          || (e.templateId && activeById.get(e.templateId))
          || (nt && activeByTitle.get(nt))
          || null;
        if (matched) {
           
          if (keptContractIds.has(matched.contractId)) {
            if (audit) audit.notes.push(`已跳过与进行中委托「${matched.title}」重复的委托板副本`);
            continue;
          }
          const wantsDone = e.objectiveDone===true && !matched.objectiveDone && raw.已验收!==false &&
            (!raw.验收结果||raw.验收结果==='通过');
          if (e.status === 'open') {
            if (audit) audit.notes.push(`委托「${matched.title}」正在进行中，已阻止状态回退为 open`);
          }
          const progress=e.progress;
          Object.assign(e,clone(matched),{id:matched.templateId||matched.id,progress:progress||matched.progress});
          e.contractId = matched.contractId;
          e.escrowSdu = matched.escrowSdu;
          e.rewardSdu = matched.rewardSdu;
          if (matched.acceptedAt != null) e.acceptedAt = matched.acceptedAt;
          if (matched.deadlineAt != null) e.deadlineAt = matched.deadlineAt;
          if (wantsDone && !(Array.isArray(matched.needs) && matched.needs.length > 0)) {
            if(matched.deadlineAt!=null && next.World.绝对时间.累计分钟>=matched.deadlineAt && matched.signedAt==null)continue;
            matched.signedAt??=next.World.绝对时间.累计分钟;
            matched.objectiveDone = true;
            e.objectiveDone = true;
            e.status = (e.status === 'ready' || e.status === 'accepted') ? e.status : 'ready';
            if (e.progress) matched.progress = e.progress;
          } else {
            e.objectiveDone = Boolean(matched.objectiveDone);
            e.status = (matched.status === 'ready' || matched.status === 'accepted') ? matched.status : 'active';
            if (e.progress) matched.progress = e.progress;
          }
          keptContractIds.add(matched.contractId);
        } else {
          if (e.status === 'active' || e.status === 'ready' || e.status === 'accepted') {
            e.status = 'open';
            e.objectiveDone = false;
            if (audit) audit.notes.push(`委托 ${e.id} 无对应托管合同，状态已降级为 open`);
          }
          if(e.status==='open' && NS.economy?.priceContract){
            e.rewardItems=raw?.rewardItems??previous?.rewardItems??[];
            const sameTerms=previous && ['tier','riskLevel','rewardSdu','rewardItems','needs','kind'].every(k=>raw[k]===undefined||same(raw[k],previous[k]));
            const offer=sameTerms?NS.economy.normalizeBoardContract(e,'大厅',i,0):NS.economy.priceContract(next,e);
            if(!offer){
              audit?.notes.push('委托条款不完整或超出档位，未发布：'+e.title);
              if(!previous)continue;
              e=clone(previous);
            }else e={...e,...offer,objectiveDone:false};
          }
          if (nt && (storyActiveTitles.has(nt) || seenTitles.has(nt))) {
            if (audit) audit.notes.push(`委托「${e.title}」与当前进行中任务重名，已去重`);
            continue;
          }
        }
        seen.add(e.id);
        if (nt) seenTitles.add(nt);
        cleaned.push(e);
      }
       
      const prevBoard = Array.isArray(pEco.委托板) ? pEco.委托板 : [];
      for (const c of activeContracts) {
        if (keptContractIds.has(c.contractId)) continue;
        const oldEntry = prevBoard.find(x => x && (x.contractId === c.contractId || x.id === c.templateId || x.id === c.contractId));
        const restored = oldEntry ? clone(oldEntry) : {
          id: c.templateId || c.contractId,
          contractId: c.contractId,
          templateId: c.templateId || c.contractId,
          title: c.title,
          issuer: c.issuer,
          factionId: c.factionId,
          kind: c.kind || 'field',
          tier: c.tier || 1,
          summary: c.summary || c.note || '',
          needs: clone(c.needs || []),
          rewardSdu: c.rewardSdu,
          escrowSdu: c.escrowSdu,
          dueHours: c.dueHours || 12,
          acceptedAt: c.acceptedAt,
          deadlineAt: c.deadlineAt,
          objectiveDone: Boolean(c.objectiveDone),
          source: c.source || '大厅',
          status: c.status || 'active'
        };
        restored.status = activeJob(restored) ? restored.status : 'active';
        restored.contractId = c.contractId;
        restored.escrowSdu = c.escrowSdu;
        restored.objectiveDone = Boolean(c.objectiveDone);
        cleaned.unshift(restored);
        keptContractIds.add(c.contractId);
      }
      next.Economy.委托板 = cleaned.slice(0, MAX_BOARD_ENTRIES);
      accepted = true;
      if (wantBoard.length > MAX_BOARD_ENTRIES && audit) audit.notes.push(`Economy.委托板 已截断至 ${MAX_BOARD_ENTRIES} 条`);
    } else if (wantBoard !== undefined && wantBoard !== null && !same(wantBoard, pEco.委托板)) {
      if (audit) audit.notes.push('Economy.委托板 结构异常，已保留原值');
    }
    if (wantBoardTime !== undefined && wantBoardTime !== null) {
      if (typeof wantBoardTime === 'string' && wantBoardTime.trim() && wantBoardTime.length <= 64) {
        next.Economy.委托板刷新时间 = wantBoardTime.trim();
        accepted = true;
      } else if (Number.isFinite(Number(wantBoardTime)) && Number(wantBoardTime) >= 0) {
        next.Economy.委托板刷新时间 = Math.round(Number(wantBoardTime));
        accepted = true;
      }
    }
    if (typeof wantBoardSrc === 'string' && wantBoardSrc.trim() && wantBoardSrc.length <= 64) {
      next.Economy.委托板更新来源 = wantBoardSrc.trim();
      accepted = true;
    }
    return accepted;
  }

   
  function settleCareer(next, prev, id, audit) {
    const want = { Career: clone(next.Career), PMC: clone(next.PMC) };
    next.Career = clone(prev.Career);
    next.PMC = clone(prev.PMC);
    settleCompany(next, prev, want);
    if (same(want.Career, prev.Career) && same(want.PMC, prev.PMC)) return;
     
    let meritChanged = false;
    let meritOnly = false;
    const prevMerit = prev.Career?.编内档案?.功绩;
    const wantMerit = want.Career?.编内档案?.功绩;
    if (want.Career?.编内档案 && prev.Career?.编内档案 && wantMerit !== prevMerit) {
      const mNum = Number(wantMerit);
      if (wantMerit !== '' && wantMerit !== null && wantMerit !== undefined && Number.isFinite(mNum) && mNum >= 0 && Number.isSafeInteger(Math.round(mNum))) {
        next.Career.编内档案.功绩 = Math.round(mNum);
        meritChanged = true;
        if (Math.round(mNum) !== mNum && audit) audit.notes.push('功绩已按非负整数修正');
        const strippedWant = clone(want.Career);
        const strippedPrev = clone(prev.Career);
        delete strippedWant.编内档案.功绩;
        delete strippedPrev.编内档案.功绩;
        meritOnly = same(strippedWant, strippedPrev) && same(want.PMC, prev.PMC);
      }
    }
    if (meritOnly) return;
    if (!NS.economy?.dispatch || !next.Career || !next.PMC) { audit.blocked.push('Career'); return; }
    const said = text(want.Career?.当前态, 40) ? want.Career.当前态.replace(/\s+/g, '') : want.Career?.当前态;
    const mode = /^(?:自建)?PMC$/i.test(said) ? '自建PMC' : said, current = prev.Career?.当前态;
    const arc = want.Career?.编内档案 || {}, oldArc = prev.Career?.编内档案 || {};
    const orgLookupKey = text(arc.组织ID, 64) ? arc.组织ID : (text(arc.组织名, 64) ? arc.组织名 : '');
    const matchedOrg = orgLookupKey && NS.economy.getOrgById ? NS.economy.getOrgById(orgLookupKey) : null;
    const normOrgId = matchedOrg ? matchedOrg.id : (text(arc.组织ID, 64) ? arc.组织ID : '');
    let type, payload = {};
    const founding = (mode === '自建PMC' || want.PMC?.已注册 === true) && !prev.PMC?.已注册 && text(want.PMC?.名称, 64);
    const newBoss = current === '编内干员' && normOrgId && matchedOrg && normOrgId !== oldArc.组织ID;
    const run = (kind, data, to) => NS.economy.dispatch('story:' + id + ':' + kind, kind, data, to);
     
    if (founding && current === '编内干员' || newBoss) {
      const trial = clone(next), left = run('resign_org', { waiveBuyout: true }, trial);
      const fee = Number(want.PMC?.牌照费), done = !left?.ok ? left : newBoss && !founding ? run('join_org', { orgId: normOrgId }, trial)
        : run('register_pmc', { name: want.PMC.名称, ...(want.PMC.牌照费 != null && fee >= 0 ? { licenseFee: fee } : audit?._cashSpent >= 25000 ? { licenseFee: 0 } : {}) }, trial);
      if (done?.ok) { Object.assign(next, trial); if (founding && text(want.PMC.牌照号, 64)) next.PMC.牌照号 = want.PMC.牌照号; }
      else if (done?.msg) pushReceipt(next, done.msg);
      return;
    }
    if (prev.PMC?.已注册 && !prev.PMC.托管中 && want.PMC?.托管中 === true) type = 'pmc_delegate';
    else if (prev.PMC?.已注册 && prev.PMC.托管中 && (want.PMC?.托管中 === false || mode === '自建PMC' && mode !== current)) type = 'pmc_resume';
    else if ((mode === '编内干员' || (!mode || mode === current)) && current !== '编内干员' && normOrgId) {
      type = 'join_org'; payload.orgId = normOrgId;
    } else if (mode === '独身单兵' && current === '编内干员') {
      type = 'resign_org'; payload.waiveBuyout = true;
    } else if (current === '编内干员' && ((arc.职级 && arc.职级 !== oldArc.职级) || (arc.职衔 && arc.职衔 !== oldArc.职衔))) {
      const nextRank = NS.economy.getOrgStatus?.(next)?.nextRankInfo;
      const wantRankStr = String(arc.职级 || '').trim();
      const wantTitleStr = String(arc.职衔 || '').trim();
      const hitRank = nextRank && (
        wantRankStr === nextRank.code ||
        wantRankStr.startsWith(nextRank.code) ||
        wantRankStr === `${nextRank.rank}阶` ||
        wantRankStr === `R${nextRank.rank}` ||
        (wantTitleStr && nextRank.title && (wantTitleStr === nextRank.title || nextRank.title.includes(wantTitleStr)))
      );
      if (hitRank) type = 'promote_org';
    } else if (founding) {
      type = 'register_pmc';
      payload.name = want.PMC.名称;
      if (audit && audit._cashSpent >= 25000) payload.licenseFee = 0;
      if (want.PMC.牌照费 != null && Number(want.PMC.牌照费) >= 0) payload.licenseFee = Number(want.PMC.牌照费);
    }
    if (!type) {
      if (!meritChanged) {
        audit.blocked.push('Career');
        const step = current === '编内干员' && NS.economy.getOrgStatus?.(next)?.nextRankInfo;
        audit.tell?.push(orgLookupKey && !matchedOrg ? `没有「${clip(orgLookupKey, 20)}」这个可以入编的组织，剧情新势力写进 Social.动态势力`
          : step && arc.职级 !== oldArc.职级 ? `晋升一次一级，下一级是 ${step.code} ${step.title}`
          : '生涯没有变动：当前态只能写 独身单兵、编内干员（同时写 编内档案.组织ID）、自建PMC（同时写 PMC.已注册 和 PMC.名称）');
      }
      return;
    }
    const result = NS.economy.dispatch('story:' + id + ':' + type, type, payload, next);
    if (result?.ok && type === 'register_pmc') {
      next.PMC.牌照号 = text(want.PMC?.牌照号, 64) ? want.PMC.牌照号 : (next.PMC.牌照号 || ('ASPARA-PMC-' + (100000 + (Math.abs(Number(id) || 1) * 7919) % 900000)));
    }
    if (!result?.ok && result?.msg) pushReceipt(next, result.msg);
  }

   
  const turnInfo = new WeakMap();
   
  const locationKey = s => String(NS.resolveNodeCode?.(s.FieldState.所在节点) || s.FieldState.所在节点 || '').trim();
  const short = v => typeof v==='string' && v.trim().length<=100 ? v.trim() : '';
  const finance=s=>s.Player.财务与保障;
  const money=s=>finance(s).个人现金SDU;
  const drafts=new WeakSet();
  const NO_CASH_OPS=new Set(['获赠','改枪','认配件','开门','寄存','取回','使用','使用物品','修甲','修头盔','换装终端','兑换','推进','验收','放弃','接取','晋升','离职','入职']);
  const activeJob=j=>['active','ready','accepted'].includes(j.status);
  const normalize=v=>String(v||'').normalize('NFKC').replace(/[\s，。！？、·「」“”【】]/g,'').toLowerCase();
  function journal(s){
    const r=s.RuntimeOps ||= {};
    const log=r.往来 ||= {};
    for(const field of ['委托','寄存','开门','账单'])if(!Array.isArray(log[field]))log[field]=[];
    return log;
  }
  const toInt = v => (v !== '' && v !== null && v !== undefined && Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : NaN);
   
  function jobs(s){
    const now=Number(s.World.绝对时间.累计分钟)||0;
    const supply=(s.Economy?.contracts||[]).filter(activeJob).map(j=>{
      const needs=Array.isArray(j.needs)?j.needs:[];
      const isDelivery=needs.length>0;
      const goals=needs.map(q=>{
        const {total}=NS.economy.contractStock(s,q);
        return {name:q.label||q.id||q.tag,count:total,need:q.qty,done:total>=q.qty};
      });
      const ready=NS.economy.contractReadiness(s,j).ok;
      return {id:j.contractId,type:'公板',goal:j.goal||'',escort:!!j.escort,riskLevel:j.riskLevel,rewardItems:j.rewardItems,kind:j.kind||(isDelivery?'delivery':'field'),isDelivery,issuer:j.issuer,title:j.title,stage:1,total:1,
        status:isDelivery?(ready?'待交付':'筹备中'):(ready?'待核销':'执行中'),
        current:isDelivery?(ready?'提交物资，领取托管款':'集齐委托物资'):(j.progress||'完成外勤目标后由委托方核销'),
        goals,reward:j.escrowSdu||j.rewardSdu||0,minutes:j.signedAt==null&&j.deadlineAt!=null?Math.max(0,j.deadlineAt-now):null,ready};
    });
    const story=(s.RuntimeOps?.往来?.委托||[]).filter(activeJob).map(j=>({
      id:j.id,type:'剧情',escort:!!j.escort,issuer:j.issuer,title:j.title,stage:j.stage||1,total:j.total||1,
      current:j.current||j.title,status:j.status==='accepted'?'待领款':j.status==='ready'?'待验收':'进行中',
      goals:j.goals||[],reward:j.reward,got:Number(j.got)||0,minutes:j.deadlineAt!=null?Math.max(0,j.deadlineAt-now):null,
      ready:j.status==='accepted',location:j.location||'',risk:j.risk||''
    }));
    return supply.concat(story);
  }
  function progress(job,q){
    if(q.总阶段!=null&&q.总阶段!==''){
      const tot=toInt(q.总阶段);
      if(!Number.isSafeInteger(tot)||tot<1||tot>100)throw Error('请核对委托阶段数');
      job.total=tot;
    }
     
    const said=q.当前阶段!=null&&q.当前阶段!==''?toInt(q.当前阶段):NaN;
    const stage=Math.max(job.stage||1,Number.isInteger(said)?Math.min(100,said):0);
    if(stage>(job.total||1))job.total=stage;
    if(stage!==job.stage&&job.stage){job.goals=[];job.current='';}
    job.stage=stage;
    job.current=short(q.当前目标)||job.current||job.title;
    job.location=short(q.地点)||job.location||'';
    job.risk=short(q.危险等级)||job.risk||'';
    if(q.任务目标){
      const list=Array.isArray(q.任务目标)?q.任务目标.map(x=>[x?.名称||x?.目标||x,x]):Object.entries(q.任务目标);
      if(list.length>24)throw Error('请按当前阶段拆分目标');
      job.goals=list.map(([name,x])=>({name:short(name),done:x===true||['已完成','完成','已达成','达成'].includes(x?.状态||x),note:short(x?.说明)})).filter(g=>g.name);
    }
  }
   
  function acceptance(q){
    const decision=short(q.验收结果);
    if(typeof q.已验收==='boolean')return q.已验收;
    if(typeof q.验收结果==='boolean')return q.验收结果;
    if(['未通过','验收未通过','未验收','不通过','不合格','验收不合格','拒绝','拒收','拒付','否','失败','验收失败','待验收','待定','未完成'].includes(decision))return false;
    return q.操作!=='完成'||q.已验收===true||!!decision||!!short(q.验收);
  }
   
  function payJob(s,job,amount){
    const due=Math.max(0,job.reward-(Number(job.got)||0));
    if(!Number.isSafeInteger(due)||!Number.isSafeInteger(amount)||amount<0||amount>due)throw Error('委托剩余应付 '+due+' SDU，额外酬谢请另列收支');
    finance(s).个人现金SDU+=amount;
    job.got=(Number(job.got)||0)+amount;
  }
   
  function jobHonor(s,job,q){
    const fid=short(q.势力);
    if(fid&&(Object.hasOwn(s.Social?.势力声望||{},fid)||(NS.CATALOG?.META?.organizations||[]).some(o=>o.id===fid)))job.faction=fid;
    const rep=toInt(q.声望),merit=toInt(q.功绩);
    if(q.声望!=null&&Number.isSafeInteger(rep))job.rep=Math.max(-20,Math.min(20,rep));
    if(q.功绩!=null&&Number.isSafeInteger(merit))job.merit=Math.max(0,Math.min(240,merit));
  }
  function payHonor(s,job){
    let out='';
    if(job.faction&&job.rep){
      const book=(s.Social=s.Social||{}).势力声望=s.Social.势力声望||{};
      book[job.faction]=Math.max(-100,Math.min(100,(Number(book[job.faction])||0)+job.rep));
      out+='，'+job.faction+' 声望 '+(job.rep>0?'+':'')+job.rep;
    }
    if(job.merit&&s.Career?.当前态==='编内干员'&&s.Career.编内档案){
      s.Career.编内档案.功绩=(Number(s.Career.编内档案.功绩)||0)+job.merit;
      out+='，功绩 +'+job.merit;
    }
    return out;
  }
  function contract(s,q,turn,book,trustAi){
    const id=short(q.编号),op=q.操作,like=[id,q.目标,q.名称].map(x=>normalize(short(x))).filter(Boolean);
     
    const job=book.委托.find(j=>j.id===id)||(op==='接单'?undefined:[...book.委托].sort((a,b)=>activeJob(b)-activeJob(a)).find(j=>like.includes(normalize(j.id))||like.includes(normalize(j.title))));
    const now=s.World.绝对时间.累计分钟;
    const templates=(Array.isArray(s.Economy?.委托板)?s.Economy.委托板:[]).filter(t=>t&&t.status==='open');
    const template=templates.find(t=>normalize(t.id)===normalize(id)||normalize(t.contractId)===normalize(id)||normalize(t.templateId)===normalize(id)||normalize(t.title)===normalize(id)||normalize(q.目标)===normalize(t.title));
    const live=(s.Economy.contracts||[]).find(c=>c&&activeJob(c)&&(c.contractId===id||c.id===id||c.templateId===id||(id&&normalize(c.title)===normalize(id))||(q.目标&&normalize(c.title)===normalize(q.目标))))
      ||(s.Economy.contracts||[]).find(c=>c&&(c.contractId===id||c.id===id||c.templateId===id||(id&&normalize(c.title)===normalize(id))||(q.目标&&normalize(c.title)===normalize(q.目标))));
    if(op==='接取'||op==='接单'&&template){
      if(!template)throw Error('未找到对应公板委托');
      return NS.economy.acceptContract(s,template.id);
    }
    if(live||op==='交付'&&!job){
      if(!live||!activeJob(live))throw Error(live?.status==='expired'?'委托已过期，物资未扣':'未找到未结款的公板委托');
      if(op==='放弃')return NS.economy.abandonContract(s,live.contractId);
      const isDelivery=Array.isArray(live.needs)&&live.needs.length>0;
      if(!isDelivery){
        const boardHit=(Array.isArray(s.Economy?.委托板)?s.Economy.委托板:[]).find(b=>b&&(b.contractId===live.contractId||b.id===live.templateId||b.id===live.contractId));
        const now=s.World.绝对时间.累计分钟;
        const ready=NS.economy.contractReadiness(s,live).ok;
        if(!ready&&live.deadlineAt!=null&&now>=live.deadlineAt)throw Error('委托已过期');
        if(q.押运===true)live.escort=true;
        if(op==='推进'){
          live.progress=short(q.当前目标||q.进度||q.说明)||live.progress||'进行中';
          if(boardHit)boardHit.progress=live.progress;
        }
        const evidence=op==='推进'?{...q,验收:q.验收||q.当前目标}:q;
        const confirmed=trustAi&&acceptance(evidence);
        if(!ready && confirmed && (op!=='推进'||q.已完成===true||q.已验收===true)){
          live.objectiveDone=true;live.signedAt=now;live.proof=short(evidence.验收);
          if(boardHit)Object.assign(boardHit,{objectiveDone:true,status:'ready',signedAt:now});
        }
        if(op==='推进')return {ok:true,msg:live.title+' 进度已更新：'+live.progress};
        if(['完成','验收','交付','结款'].includes(op)){
          if(!ready&&!confirmed)throw Error('委托方尚未确认验收，保留进度，暂不结款');
          if(op==='验收')return {ok:true,msg:live.title+' 已验收，待领款'};
          return NS.economy.completeFieldContract(s,live.contractId);
        }
        throw Error('外勤委托请使用推进、完成或放弃');
      }
      if(op==='推进')return {ok:true,msg:live.title+' 还在备货'};
       
      return NS.economy.submitContract(s,live.contractId,{actionId:'submit:'+live.contractId});
    }
    if(!id||template)throw Error('请核对委托类型和编号');
    if(q.押运===true&&job)job.escort=true;
    if(op==='接单'){
      const reward=toInt(q.报酬);
      if(job||!short(q.委托方)||!short(q.目标)||!Number.isSafeInteger(reward)||reward<0)throw Error('已登记或缺少委托方、目标及约定报酬（不给钱的写 0）');
      if(book.委托.some(j=>activeJob(j)&&normalize(j.issuer)===normalize(q.委托方)&&normalize(j.title)===normalize(q.目标)))throw Error('该任务已经登记');
      if((s.Economy?.contracts||[]).some(c=>c&&activeJob(c)&&normalize(c.title)===normalize(q.目标)))throw Error('该任务已在委托大厅接取，请勿重复登记');
      const entry={id,issuer:short(q.委托方),title:short(q.目标),reward,accepted:turn,status:'active',total:1,...(q.押运===true?{escort:true}:{})};
      if(q.期限分钟!=null&&q.期限分钟!==''){
        const due=toInt(q.期限分钟);
        if(!Number.isSafeInteger(due)||due<=0)throw Error('委托期限应为正整数分钟');
        entry.deadlineAt=now+due;
      }
      const down=toInt(q.定金);
      if(q.定金!=null&&q.定金!==''&&(!Number.isSafeInteger(down)||down<0))throw Error('请核对定金数额');
      jobHonor(s,entry,q);progress(entry,q);book.委托.push(entry);
      if(down>0)payJob(s,entry,down);
      return {ok:true,msg:'接下 '+entry.title+'，约定 '+entry.reward+' SDU'+(down>0?'，已收定金 '+down+' SDU，余额 '+money(s)+' SDU':'')};
    }
     
    const late=trustAi&&job?.status==='expired'&&['验收','结款','预付'].includes(op);
    if(!job||!(activeJob(job)||late))throw Error('委托不存在、已结束或已结款');
    if(op==='预付'){
      const amt=toInt(q.金额);
      if(!Number.isSafeInteger(amt)||amt<=0)throw Error('请填写这次实际到手的金额');
      payJob(s,job,amt);
      return {ok:true,msg:job.title+' 先付 '+amt+' SDU，累计已付 '+job.got+' / '+job.reward+'，余额 '+money(s)+' SDU'};
    }
    if(!late&&job.deadlineAt!=null&&now>=job.deadlineAt&&job.status!=='accepted')throw Error('委托已到期，不能补交');
    if(op==='放弃'){
      if(job.status==='accepted')throw Error('已验收，请领取报酬');
      job.status='abandoned';return {ok:true,msg:'已放弃 '+job.title};
    }
    if(op==='推进'||op==='完成'||op==='交付'){
      if(job.status==='accepted')throw Error('已验收，不可退回');
      progress(job,q);
      job.status=op==='推进'?'active':'ready';
      return {ok:true,msg:job.title+' · '+(job.status==='ready'?'已提交，等待验收':job.current)};
    }
    if(job.status!=='accepted'){
      if(!trustAi)throw Error('委托方还没有验收，暂不能领款');
      if(!acceptance(q))throw Error('委托方没有通过验收，未支付');
      for(const g of job.goals||[])g.done=true;
      job.stage=job.total||1;job.status='accepted';job.proof=short(q.验收);
      if(op==='验收')return {ok:true,msg:job.title+' 已验收，待领 '+Math.max(0,job.reward-(job.got||0))+' SDU'};
    }
    if(op!=='结款'||!Number.isSafeInteger(job.reward)||job.reward<0)throw Error('请确认待领报酬');
    const rest=Math.max(0,job.reward-(job.got||0));
    let pay=rest;
    if(trustAi&&q.金额!=null&&q.金额!==''){
      pay=toInt(q.金额);
      if(!Number.isSafeInteger(pay)||pay<0)throw Error('请填写这次实际到手的金额');
      if(pay===job.reward)pay=rest;    
    }
     
    const goods=(Array.isArray(q.交出)?q.交出:q.交出?[q.交出]:[]).filter(x=>x&&x.编号).map(x=>({ref:String(x.编号).trim(),n:x.数量==null?1:toInt(x.数量)})),gave=[];
    if(goods.length){
      const trial=clone(s.Inventory);
      for(const g of goods){
        const own=(trial.Items||[]).find(i=>i?.uid===g.ref)||(trial.Collection||[]).find(i=>i?.uid===g.ref),cid=own?own.id:g.ref;
        if(!Number.isSafeInteger(g.n)||g.n<1)throw Error('请核对交出的数量');
        const r=NS.consumeById({...s,Inventory:trial},cid,g.n,{requireAccessible:false,ledger:trial});
        if(!r.ok)throw Error('要交的 '+(NS.itemDef(cid)?.name||cid)+' 还差 '+r.missing+' 件，没有结款');
      }
      for(const g of goods){
        const own=(s.Inventory.Items||[]).find(i=>i?.uid===g.ref)||(s.Inventory.Collection||[]).find(i=>i?.uid===g.ref),cid=own?own.id:g.ref;
        NS.consumeById(s,cid,g.n,{requireAccessible:false});gave.push((NS.itemDef(cid)?.name||cid)+'×'+g.n);
      }
    }
    if(pay>0)payJob(s,job,pay);
    jobHonor(s,job,q);
    const honor=payHonor(s,job);
    Object.assign(job,{status:'paid',paidAt:now});
    return {ok:true,msg:job.title+' 已结清'+(pay>0?'，个人现金 +'+pay+' SDU':'')+honor+(gave.length?'，交出 '+gave.join('、'):'')+'，余额 '+money(s)+' SDU'};
  }
  const doorSites={M029:'白帆|L70',M030:'星海|白塔',M031:'莱茵|L13',M032:'潜艇|洞库|L46',M033:'盾构.?12|同位素',M034:'盾构.?07|指挥掩体',M035:'内卫军|地下指挥部',M036:'白十字|L05',M037:'海妖宫|赌船|L37',M038:'瓦尔迪|酒庄',M047:'黑曜石|母港|L09',M048:'瓦尔哈拉|风洞',M049:'天穹|频谱',M050:'埃癸斯|织造厂',M051:'白鲸湾|L20',M052:'暗拍仓|L35',M053:'清算行|天平座',M054:'石化|L49',M055:'铁门|大坝|L52',M056:'巨人之眼|雷达站',M057:'输油堡垒',M058:'长生泉|L71',M116:'天鹅绒|游艇',M117:'圣索菲亚|歌剧院',M118:'外包大厅|L19',M119:'折翼|备勤基地',M120:'弹壳|爵士酒吧|L22',M121:'黑铁|L26',M122:'浮船坞|L33',M123:'鬼市|L38',M124:'干船坞|L47',M125:'冶金',M126:'白桦|矿业镇',M127:'北方重工|山地转运',M128:'第一医院|市立医院',M129:'签单行|L73',M130:'十里铺|维修库|河滩|L63',M131:'黑血谷|土炼镇|L75',M132:'玫瑰山庄',M133:'蔚蓝|疗养院'};
  function doorAllowed(s,id,originField){
    const fit=s.FieldState?.现场条件?.可用钥匙;
    const label=NS.itemDef(id)?.name||id;
    if(Array.isArray(fit))return fit.some(x=>x===id||x===label||normalize(x).length>=3&&(normalize(label).includes(normalize(x))||normalize(x).includes(normalize(label))||String(x).includes(id)));
    if(!doorSites[id])return false;
    const rx=new RegExp(doorSites[id]);
    const haystack=[locationKey(s),s.FieldState?.所在节点,s.FieldState?.所在大区,originField?.所在节点,originField?.所在大区].filter(Boolean).join(' ');
    return rx.test(haystack);
  }
   
  const businessAliases=new Map(Object.entries({
    买入:'购买',购入:'购买',买:'购买',卖:'出售',卖出:'出售',出货:'出售',
    赠礼入账:'获赠',获得物品:'获赠',收到赠品:'获赠',入账:'收支',收入:'收支',支出:'收支',付款:'收支',
    领取报酬:'结款',领取奖励:'结款',结算委托:'结款',结算:'结款',支付定金:'预付',预付款:'预付',
    接受委托:'接单',接取委托:'接单',提交委托:'交付',完成委托:'完成',交货:'交付',
    修理终端:'维修终端',修复终端:'维修终端',终端维修:'维修终端',终端修复:'维修终端',赠修:'维修终端',免费维修终端:'维修终端',
    制造终端:'组装终端',装配终端:'组装终端',更换终端:'换装终端',取回装备:'取回',取回武器:'取回',寄存武器:'寄存',
    医疗救治:'医疗服务',装备券核销:'兑换',核销装备券:'兑换'
  }));
  function normalizeBusiness(s,raw){
    if(!isObj(raw))return raw;
    const name=short(raw.操作??raw.动作);
    const q={...raw,操作:businessAliases.get(name)||name};
    q.编号??=raw.商品编号??raw.物品编号??raw.委托编号??raw.合同编号;
    q.交易号??=raw.订单号??raw.流水号;
    q.金额??=raw.总价??raw.成交总价;
    q.商人??=raw.商家??raw.商户??raw.店铺??raw.维修人;
    if(['支出','付款'].includes(name)&&q.金额!=null)q.金额=-Math.abs(Number(q.金额));
    if(['赠修','免费维修终端'].includes(name))q.免费=true;
    if(q.操作==='获赠')q.物品??=raw.物品名称??raw.名称??raw.物品编号;
    if(['购买','出售'].includes(q.操作))q.编号??=raw.物品??raw.商品??raw.名称;
    return NS.normalizeVoucherRequest?NS.normalizeVoucherRequest(s,q):q;
  }
  function business(s,q,turn,originField,opts){
    const op=q.操作,key=short(q.编号),loc=locationKey(s);
    const trustAi = (opts?.source || '') !== '按钮';
    const book=journal(s),fin=finance(s),inv=s.Inventory,now=s.World.绝对时间.累计分钟;
    const ok=msg=>({ok:true,msg});
    if(s.FieldState.行踪状态==='交火中'&&!['开门','使用','使用物品','获赠','接单','推进'].includes(op))throw Error('交火尚未结束，暂不能办理');
     
    if(op==='预付'||op==='结款'){
      const same=[key,normalize(key),normalize(short(q.目标)),normalize(short(q.名称))].filter(Boolean),hit=x=>x&&same.includes(x)||x&&same.includes(normalize(x));
      const known=book.委托.some(j=>hit(j.id)||hit(j.title))||(s.Economy?.contracts||[]).some(c=>c&&[c.contractId,c.id,c.templateId,c.title].some(hit))||(s.Economy?.委托板||[]).some(c=>c&&[c.contractId,c.id,c.templateId,c.title].some(hit));
      if(trustAi&&!known&&toInt(q.金额)>0)return business(s,{...q,操作:'收支',编号:key||undefined,事由:short(q.事由)||short(q.目标)||short(q.验收)||'委托款'},turn,originField,opts);
    }
    if(op==='收支'&&toInt(q.金额)>0&&book.委托.some(j=>j.id===key&&(activeJob(j)||j.status==='expired')))return contract(s,{...q,操作:'预付'},turn,book,trustAi);
    if(['预付','接取','接单','推进','完成','验收','结款','放弃','交付'].includes(op))return contract(s,q,turn,book,trustAi);
    if(op==='使用'||op==='使用物品'||op==='修甲'||op==='修头盔'){
      const targetKey=key||short(q.物品)||short(q.名称);
      if(!targetKey)throw Error('请指定要使用的物品编号或名称');
      const found=inv.Items.find(i=>i&&i.uid===targetKey)
        ||inv.Items.find(i=>i&&i.id===targetKey&&['战术胸挂','腰封腿包','战术背包'].includes(i.container))
        ||inv.Items.find(i=>i&&(NS.itemDef?.(i.id)?.name===targetKey)&&['战术胸挂','腰封腿包','战术背包'].includes(i.container))
        ||inv.Items.find(i=>i&&((NS.itemDef?.(i.id)?.name||'').includes(targetKey)));
      if(!found)throw Error('随身未找到可用物品：'+targetKey);
      return NS.applyTurnItem(s,found.uid,{target:q.救治对象 || q.目标 || q.targetId || q.target});
    }
    if(op==='改枪'){
      const list=v=>(Array.isArray(v)?v:v?[v]:[]).map(x=>isObj(x)?x.编号||x.物品||x.部位:x).filter(x=>typeof x==='string'&&x.trim());
      const on=list(q.装上),off=list(q.拆下);
      if(!on.length&&!off.length)throw Error('写清装上或拆下什么');
      return ok(NS.gunsmith.storyMod(s,short(q.枪)||key,on,off));
    }
    if(op==='认配件'){
      const ref=short(q.物品)||key,it=inv.Items.find(i=>i&&(i.uid===ref||i.uid===key))||inv.Items.find(i=>i&&NS.itemDef?.(i.id)?.name===ref);
      const def=it&&NS.itemDef(it.id);
      if(!it||!def?.plot)throw Error('没有找到这件要认的东西，编号照随身物品里的写');
      if(it.reservedBy||jobs(s).some(j=>normalize(j.goal)===normalize(def.name)))throw Error(def.name+' 是委托要交的东西，不能当配件用');
      const hit=NS.gunsmith.matchStoryPart(s,{...q,物品:def.name});
      if(hit.free)throw Error(def.name+' 和枪上原配的弹匣一样，不用换');
      const n=Number(it.qty)||1,where=it.container;
      inv.Items=inv.Items.filter(i=>i!==it);
      if(!NS.addItem(s,'ATT:'+hit.pid,n,where))throw Error('身上放不下，先腾出空间');
      return ok(def.name+' 登记为 '+NS.itemDef('ATT:'+hit.pid).name+(n>1?'×'+n:'')+'，改枪台能用了');
    }
    if(op==='医疗服务'){
      const fee=q.金额!=null&&q.金额!==''?Math.max(0,toInt(q.金额)):0;
      if(!Number.isSafeInteger(fee)||fee>money(s))throw Error('医疗费用无效或现金不足');
      fin.个人现金SDU-=fee;
      const L=s.Player.生命与防护;
      if(L?.HP)L.HP.当前=L.HP.最大;
      for(const lb of Object.values(L?.部位健康||{})){if(lb){lb.cur=lb.max;lb.status='正常';}}
      s.Player.身体状况=(s.Player.身体状况||[]).filter(x=>!(x&&/^BLEED_/.test(String(x.id||''))));
      if(s.Player.倒地裁定&&s.Player.倒地裁定.分支!=='真实死亡')s.Player.倒地裁定=null;
      return ok('已完成医疗救治，生命与部位伤情已恢复'+(fee>0?'，支出 '+fee+' SDU':''));
    }
    if(op==='入职'||op==='离职'||op==='晋升'||op==='注册PMC'){
      const actMap={入职:'join_org',离职:'resign_org',晋升:'promote_org',注册PMC:'register_pmc'};
      const payload={};
      if(op==='入职')payload.orgId=key||short(q.组织)||short(q.组织ID)||short(q.组织名);
      if(op==='离职')payload.waiveBuyout=true;
      if(op==='注册PMC'){
        payload.name=short(q.名称)||key;
        if(q.金额!=null&&q.金额!=='')payload.licenseFee=Math.max(0,toInt(q.金额));
      }
      return NS.economy.dispatch('biz:'+turn+':'+actMap[op]+':'+key,actMap[op],payload,s);
    }
    if(op==='退租'||op==='退房'){
      if(!NS.hasSafehouse(s))throw Error('现在没有登记住处');
      const old=fin.安全屋.档位||'住处',back=toInt(q.金额);
      fin.安全屋={档位:'无',节点ID:'',位置:'',容量布局:null,总容量:0,备注:'',当前在屋内:false};
      if(Number.isSafeInteger(back)&&back>0)fin.个人现金SDU+=back;
      return ok(old+' 已退掉'+(back>0?'，退回押金 '+back+' SDU':'')+NS.cargoMoveText(s,NS.reconcileSafehouseCargo(s)));
    }
    if(op==='领取')return NS.economy.claimPickup(s,key,'战术背包');
    if(op==='后勤')return NS.economy.startLogisticsService(s,key,{useVoucher:q.使用服务券===true});
    const qQty=q.数量!=null&&q.数量!==''?toInt(q.数量):null;
    if(['军需直购','易货','批发'].includes(op)&&qQty!=null&&(!Number.isSafeInteger(qQty)||qQty<1))throw Error('数量必须为正整数');
    if(op==='军需直购')return NS.economy.buyOrgDirect(s,q.部门,key,qQty||1);
    if(op==='易货')return NS.economy.execOrgBarter(s,q.部门,key,qQty||1);
    if(op==='批发')return NS.economy.pmcPlaceWholesale(s,key,qQty||1);
    if(op==='划转')return NS.economy.pmcTransferCash(s,key,toInt(q.金额));
    if(op==='租房'||op==='购车'||op==='投保'){
      const tier=short(q.档位)||short(q.型号)||key;
      if(!tier)throw Error('缺少档位或型号');
      const amount=op==='投保'?insurancePrice(tier,s):(q.金额!==undefined&&q.金额!==null&&q.金额!==''?toInt(q.金额):0);
      if(!Number.isSafeInteger(amount)||amount<0||amount>money(s))throw Error('缺少单项成交价或资金不足');
      let extraNote='';
      if(op==='租房'){
        if (!NS.canRegisterHome(s)) throw Error('正在交火，住所等打完再登记');
        const nextSafe={档位:tier,节点ID:short(q.节点ID)||loc};
        if(short(q.位置))nextSafe.位置=short(q.位置);
        const cleanLay=sanitizeSafehouseLayout(q.容量布局);
        if(cleanLay!==undefined)nextSafe.容量布局=cleanLay;
        if(q.总容量!==undefined&&q.总容量!==null&&q.总容量!==''&&Number.isFinite(Number(q.总容量))&&Number(q.总容量)>0){
          nextSafe.总容量=Math.min(400,Math.round(Number(q.总容量)));
        }
        if(typeof q.备注==='string'&&q.备注.trim())nextSafe.备注=q.备注.trim().slice(0,120);
        if(typeof q.当前在屋内==='boolean')nextSafe.当前在屋内=q.当前在屋内;
        if(nextSafe.当前在屋内)nextSafe.在屋节点=loc;
         
        const oldHome=fin.安全屋,sameHome=!!(oldHome&&oldHome.档位===nextSafe.档位&&oldHome.节点ID===nextSafe.节点ID);
        if(sameHome)for(const k of ['位置','容量布局','总容量','备注','当前在屋内','在屋节点'])if(nextSafe[k]===undefined&&oldHome[k]!==undefined)nextSafe[k]=clone(oldHome[k]);
        applyLease(nextSafe,q,sameHome?oldHome:null,amount,s);
        fin.安全屋=nextSafe;
        const rc=typeof NS.reconcileSafehouseCargo==='function'?NS.reconcileSafehouseCargo(s):null;
        extraNote=NS.cargoMoveText?.(s,rc)||'';
      }
      if(op==='购车'){
        const spec=typeof NS.resolveVehicleSpec==='function'?NS.resolveVehicleSpec(tier,q.容量布局,q.总容量):{dsl:'4x4',total:16};
        fin.载具={...fin.载具,型号:tier,容量布局:spec.dsl,总容量:spec.total,当前停放节点:loc,人物在旁:true,距离态:'车旁',停放备注:short(q.停放备注)||''};
        if(typeof NS.reconcileVehicleCargo==='function')NS.reconcileVehicleCargo(s);
      }
      if(op==='投保')fin.白十字保单={档位:tier,生效中:true,到期日:addDaysYmd(s.World.绝对时间,7)};
      fin.个人现金SDU-=amount;
      return ok(tier+(op==='购车'?' 已启用（货箱 '+fin.载具.容量布局+' / '+fin.载具.总容量+'格）':' 已办理')+(amount>0?'，支付 '+amount+' SDU':'（无偿入住/认领）')+(op==='租房'&&fin.安全屋.租金?'，房租'+leaseWords(fin.安全屋)+'，到期自动扣':'')+extraNote);
    }
    if(op==='购买'||op==='出售') {
      const tr=NS.rx?.trade;
      const tierNum=[1,2,3].includes(toInt(q.档次))?toInt(q.档次):2;
      if(!tr||!short(q.商人)||!key) throw Error('需填写商人和货号');
      const vk=tr.key(q.商人,q.类别,tierNum);
      if(!trustAi&&tr.info(vk).kind==='水星'&&!NS.isAtMercuryBranch(s))throw Error('请到水星柜台办理，远程订单请使用终端交易所');
      const total=q.金额!=null&&q.金额!==''?Number(q.金额):undefined;
      const unit=q.单价!=null&&q.单价!==''?Number(q.单价):undefined;
      if([total,unit].some(v=>v!=null&&(!Number.isSafeInteger(v)||v<=0)))throw Error('请核对金额或单价，零价物品按获赠办理');
      if(op==='出售')return tr.sell(vk,key,{draft:s,mid:turn,qty:qQty!=null?qQty:undefined,trustAi,agreedTotal:total??(unit!=null?unit*(qQty??1):undefined)});
      const n=qQty!=null?qQty:1;
      if(!Number.isInteger(n)||n<1||n>100) throw Error('购买数量应为 1 至 100 份');
      if(total!=null&&(total<n||(unit!=null&&unit*n!==total)))throw Error('请核对单价、数量与总金额');
      let result;
      const start=money(s);
      for(let i=0;i<n;i++){
        const agreedPrice=unit??(total!=null?Math.floor(total/n)+(i<total%n?1:0):undefined);
        result=tr.buy(vk,key,{draft:s,mid:turn,source:opts?.source,from:originField,trustAi,agreedPrice});
        if(!result?.ok)return result;
      }
      return ok(n===1?result.msg:'已购买 '+key+' ×'+n+' 份，支出 '+(start-money(s))+' SDU，余额 '+money(s)+' SDU。'+result.msg.split('，').filter(x=>/放入|放进|上手/.test(x)).join('、'));
    }
    if(op==='维修终端'||op==='组装终端')return terminalService(s,q,trustAi);
    if(op==='换装终端') {
      const unit=NS.findAccessibleTerminals(s).find(x=>x.id===key&&x.id!=='M111');
      if(!unit)throw Error('没有可取用的完好同型号终端，未换装。');
      return NS.equipItem(unit.uid,s);
    }
    if(op==='兑换'){
      const n=qQty==null?1:qQty;
      if(!Number.isInteger(n)||n<1||n>10)throw Error('一次可核销 1 至 10 张配发券');
      const done=[];
      for(let i=0;i<n;i++){
        const r=NS.useCollection(key||short(q.名称)||short(q.物品),s,{trustAiLocation:trustAi});
        if(!r?.ok)return i?{ok:false,msg:'第 '+(i+1)+' 张未能核销（'+r.msg.replace(/。$/,'')+'），本次 '+n+' 张均未核销。'}:r;
        done.push(r.msg);
      }
      return ok(done.join(' '));
    }
    if(op==='开门') {
      const d=NS.itemDef(key),door=short(q.门)||d?.name||key;
      if(!loc.trim()||!['key','keycard'].includes(d?.cat)) throw Error('请核对门禁钥匙或门卡编号');
      if(!trustAi&&!doorAllowed(s,key,originField))throw Error('钥匙或门卡与当前位置不符');
       
      const stale=NS.rx?.loot?.ROOM_REFILL_MIN||4320;
      if(book.开门.some(a=>a.loc===loc&&a.key===key&&now-(Number(a.now)||0)<stale)) throw Error('此处已经解锁，未重复消耗');
      const res=NS.spendCollectionUse(key,1,s);
      if(res.ok){
        book.开门=book.开门.filter(a=>!(a.loc===loc&&a.key===key));
        book.开门.push({key,loc,door,now});
        const filled=NS.rx?.loot?.keyUsed?.(s,key,boxesBefore.get(s),door)||[];
        if(filled.length)res.msg=(res.msg||'')+' 隔了几天，里面的箱柜又有东西了：'+filled.slice(0,8).join('、')+'。';
      }
      return res;
    }
    if(op==='寄存'||op==='取回') {
      if(!loc||!key) throw Error('需指定地点和武器编号');
      const held=book.寄存.find(x=>x.weapon.wId===key);
      if(op==='寄存'){
        const w=inv.Weapons.find(w=>w.wId===key&&w.位置==='持握');
        if(!w||held||w.reservedBy||w.family==='MELEE'||w.槽位==='近战')throw Error('只能寄存当前携带且未锁定的武器');
        book.寄存.push({loc,地点:s.FieldState.所在节点,now,weapon:w});
        inv.Weapons.splice(inv.Weapons.indexOf(w),1);
        return ok(w.name+' 已寄存于 '+s.FieldState.所在节点+'，凭据 '+key);
      }
      const codes=[loc,held?.loc].map(x=>NS.resolveNodeCode?.(x)||''),elsewhere=held&&held.loc!==loc&&(codes[0]&&codes[1]?true:!trustAi&&!NS.rx?.loot?.nodeRelated?.(s.FieldState.所在节点,held.地点));
      if(!held||elsewhere)throw Error('请到原寄存处领取');
      const restored=clone(held.weapon);
      if(inv.Weapons.some(w=>w.wId===restored.wId)){
        restored.wId=restored.wId+'_R'+(book.寄存.length||1)+'_'+String(now%1000);
      }
      let extraMsg='';
      if(inv.Weapons.some(w=>w.位置==='持握'&&w.槽位===restored.槽位)){
        inv.Weapons.push(restored);
        const stowed=typeof NS.stowWeaponToContainer==='function'?NS.stowWeaponToContainer(s,restored.wId,'战术背包'):null;
        if(!stowed||!stowed.ok){
          const stashed=typeof NS.stowWeaponToContainer==='function'?NS.stowWeaponToContainer(s,restored.wId,'安全屋储物'):null;
          if(!stashed||!stashed.ok){inv.Weapons.pop();throw Error('原槽位已占且背包与安全屋空间不足，装备仍在寄存处');}
          extraMsg='（原槽位已占，已转存安全屋储物）';
        }else{extraMsg='（原槽位已占，已转存战术背包）';}
      }else{
        inv.Weapons.push(restored);
      }
      book.寄存.splice(book.寄存.indexOf(held),1);
      return ok('已取回 '+restored.name+'，原有配件和装填保留'+extraMsg);
    }
    if(op==='收支'||op==='获赠'){
      const why=short(q.事由)||short(q.说明)||(op==='收支'?'剧情收支':'剧情所得');
      q={...q,事由:why};
      const bill=short(q.交易号)?op+':'+short(q.交易号):key?key+(op==='获赠'?':'+short(q.物品):''):'T'+turn+':'+why+':'+(q.金额??q.物品??'')+':'+(q.数量??1);
      if(book.账单.some(x=>x.key===bill))throw Error('该笔已经入账');
      if(op==='收支'){
        const amt=toInt(q.金额);
        const activeJobMatch=amt>0&&key&&(s.Economy?.contracts||[]).some(c=>c&&[c.contractId,c.templateId,c.id].includes(key));
        if(!Number.isSafeInteger(amt)||!amt||fin.个人现金SDU+amt<0||activeJobMatch)throw Error('请核对余额，活跃公板合同请走交付或完成结款');
        fin.个人现金SDU+=amt;
        book.账单.push({key:bill,now,事由:q.事由,金额:amt,物品:q.物品,数量:q.数量});
        return ok(q.事由+' 已登记，余额 '+fin.个人现金SDU+' SDU');
      }else{
        const qty=q.数量==null||q.数量===''?1:toInt(q.数量);
        if(!short(q.物品)||!Number.isInteger(qty)||qty<1||qty>100)throw Error('请写清得到的是什么、几件');
         
        const G=NS.gunsmith,isPart=q.部位&&G?.matchStoryPart&&!/^ATT:/.test(q.物品),part=isPart?G.matchStoryPart(s,q):null;
        if(part?.free)return ok(q.物品+' 就是枪上原配的弹匣，不另外登记');
        if(part)q={...q,物品:'ATT:'+part.pid};
        if(!NS.itemDef(q.物品))q={...q,物品:NS.resolveVoucherIdAlias?.(q.物品)||q.物品};
        let where='';
        const platform=String(q.物品).replace(/^WEAPON:/,''),arm=NS.CATALOG?.WEAPONS?.[platform];
        if(arm){
          for(let i=0;i<qty;i++){
            const gun=NS.addWeapon(s,platform,'战术背包')||NS.economy.deliverAsset(s,'WEAPON:'+platform,1).weapons?.[0];
            if(!gun)throw Error('枪没有地方放');
            where='，放在'+gun.位置;
          }
        }else{
           
          if(!NS.itemDef(q.物品)&&/^(?:[A-Z]+[_:]|M\d{3}$)/.test(String(q.物品))&&q.剧情物品!==true)throw Error('没有编号 '+short(q.物品)+' 的物品，改写它的全名');
          const hit=NS.itemDef(q.物品)?{id:q.物品}:NS.rx?.loot?.resolvePlot?.(short(q.物品),q.估价);
          if(!hit?.id)throw Error('没有这种物品');
          if(hit.dynamic)((s.RuntimeOps.剧情物品 ||= {})[hit.id] ||= {name:hit.name,at:now,...(Number(q.估价)>0?{price:Math.min(30000,Math.round(q.估价))}:{})});
          q={...q,物品:hit.id};
          if(!NS.addItem(s,hit.id,qty,'战术背包')){
             
            const name=NS.itemDef(hit.id)?.name||hit.id;
            (s.Economy.pendingPickups ||= []).push({pickupId:'GIFT_'+now+'_'+(s.Economy.pendingPickups.length+1),id:hit.id,name,qty,kind:'item',source:'gift',createdAt:now});
            book.账单.push({key:bill,now,事由:q.事由,物品:hit.id,数量:qty});
            return ok(name+'×'+qty+' 身上放不下，先记在待领物资里');
          }
        }
        book.账单.push({key:bill,now,事由:q.事由,金额:q.金额,物品:q.物品,数量:qty});
        let fitted='';
        if(q.装上&&!arm&&G?.storyMod&&/^ATT:/.test(q.物品)){
          const held=(s.Inventory.Weapons||[]).filter(w=>w?.位置==='持握'&&w.family!=='MELEE'),pt=G.getPart(q.物品),fitGun=held.find(w=>pt&&!G.whyNot(w,w.attachments||{},pt))||held[0];
          const gunRef=[q.装上,q.适配].find(x=>typeof x==='string'&&G.gunByRef(s,x));
          if(s.FieldState.行踪状态==='交火中')fitted='，交火中先收着，没有装上';
          else try{ fitted='，'+G.storyMod(s,gunRef||G.gunByRef(s,q.适配)?.wId||fitGun?.wId,[q.物品],[]).replace(/。$/,''); }catch(e){ fitted='，还没装上：'+e.message; }
        }
        return ok('得到 '+(arm?arm.name||platform:NS.itemDef(q.物品)?.name||q.物品)+(qty>1?'×'+qty:'')+'（'+q.事由+'）'+where+fitted);
      }
    }
    throw Error('未知的办理事项');
  }
  function record(s,result,details={}){
    const rows=(s.RuntimeOps.办理记录 ||= []);
    const msg=(result.ok?'':'未完成：')+(result.msg||result.receipt?.msg||'办理未完成');
    const row={...details,turn:details.turn??NS.latestMessageId?.()??-1,ok:!!result.ok,msg,
      at:s.World.绝对时间.累计分钟,balance:money(s)};
    if(row.sig&&rows.some(x=>x.sig===row.sig))return;
    rows.unshift(row);rows.splice(80);
    if(s.RuntimeOps.最近回执队列?.[0]!==msg)pushReceipt(s,msg);
  }
  function transact(s,q,turn,options={}){
    const draft=clone(s);
    if(boxesBefore.has(s))boxesBefore.set(draft,boxesBefore.get(s));
    drafts.add(draft);
    let res;
    try{
      if(!isObj(q))throw Error('缺少办理内容');
      q=normalizeBusiness(draft,q);
      const end=draft.FieldState,origin=options.origin;
      const pickup=q.操作==='取回'&&origin&&journal(draft).寄存.some(x=>x.weapon.wId===q.编号&&x.loc===locationKey({FieldState:origin}));
      if((pickup||options.atOrigin)&&origin&&end.行踪状态!=='交火中')draft.FieldState=clone(origin);
      res=business(draft,q,turn,options.origin,options);
      if(!res?.ok)throw Error(res?.msg||'办理失败');
      if(!Number.isSafeInteger(money(draft))||money(draft)<0)throw Error('现金数值异常');
      const delta=money(draft)-money(s);
      if(pickup||options.atOrigin)draft.FieldState=end;
      if(!options.preview)record(draft,res,{turn,sig:options.sig,op:q.操作,key:q.编号,vendor:q.商人,qty:res.qty??q.数量??1,orderId:short(q.交易号)||undefined,delta,source:options.source||'操作'});
      Object.assign(s,draft);
    }catch(e){res={ok:false,msg:e.message};}
    finally{drafts.delete(draft);}
    return res;
  }
  NS.runBusiness=transact;
  NS.assets={jobs,record,doorAllowed,isDraft:s=>drafts.has(s),
    button(q){
      const s=clone(NS.getState()),turn=NS.latestMessageId?.()??-1;
      const result=transact(s,q,turn,{source:'按钮'});
      if(!result.ok)record(s,result,{turn,op:q.操作,key:q.编号,source:'按钮'});
      NS.saveState(s);return result;
    },
    latest(s, minTurn){
      const rows = s.RuntimeOps?.办理记录 || [];
      if (!rows.length) return '';
      const head = rows[0];
      if (minTurn != null && (!Number.isFinite(Number(head.turn)) || Number(head.turn) < Number(minTurn))) return '';
      return head.msg || '';
    }
  };
  function processBusiness(s,turn,order,origin){
    const queued=s.FieldState.办理事项;
     
    const raw=(Array.isArray(queued)?queued:isObj(queued)?[queued]:[]).map(q=>normalizeBusiness(s,q));
    s.FieldState.办理事项=[];
    const plan=(order?.requests||[]).filter(p=>!(['交付','结款'].includes(p.操作) &&
      raw.some(x=>x?.编号===p.编号&&['交付','结款','推进','验收','完成'].includes(x.操作))));
    const identity=q=>JSON.stringify([q.操作,short(q.编号)||short(q.物品)||short(q.名称),short(q.商人),short(q.类别),toInt(q.档次??2),toInt(q.数量??1),q.金额??null,q.单价??null,q.包料??null,q.免费??null,q.定金??null,short(q.交易号),q.已验收,q.验收结果,q.交出,q.档位,q.部门]);
    const owned=new Set(plan.map(identity));
     
    const extra=raw.filter(q=>{
      if(!q?.操作)return false;
      if(order?.terminal&&['换装终端','购买'].includes(q.操作)&&NS.itemDef(q.编号)?.cat==='terminal')return false;
      if(owned.has(identity(q)))return false;
      if(!order?.explicit&&s.RuntimeOps.办理记录?.some(row=>row.source==='按钮'&&row.ok&&row.key===q.编号&&row.op===q.操作&&
        (q.交易号?row.orderId===short(q.交易号):row.turn===turn&&short(row.vendor)===short(q.商人)&&Number(row.qty??1)===Number(q.数量??1))))return false;
      return true;
    });
    const seen=new Set(), used=new Map();
    let failedBuy=false;
    for(const [i,q] of plan.concat(extra).entries()){
       
      const more=['获赠','收支','医疗服务'].includes(q.操作)?[short(q.物品),short(q.事由)||short(q.说明),q.金额??'',q.数量??'']:q.操作==='改枪'?[q.枪,q.装上,q.拆下]:q.操作==='推进'?q.当前阶段??q.当前目标:'';
      let sig=JSON.stringify([turn,identity(q),more]);
      if(['使用','使用物品'].includes(q.操作)){ const nth=used.get(sig)||0; used.set(sig,nth+1); if(nth)sig+='#'+nth; }
      if(seen.has(sig)||s.RuntimeOps.办理记录?.some(x=>x.sig===sig||(x.ok&&q.交易号&&x.orderId===short(q.交易号)&&x.op===q.操作)))continue;
      seen.add(sig);
      if(failedBuy&&q.操作==='换装终端')continue;
      const result=transact(s,q,turn,{sig,origin,atOrigin:i<plan.length,source:'对话'});
      failedBuy=q.操作==='购买'&&!result.ok;
      if(!result.ok)record(s,result,{turn,sig,op:q.操作,key:q.编号,source:'对话'});
    }
    for(const j of s.RuntimeOps?.往来?.委托||[])if(activeJob(j)&&j.status!=='accepted'&&j.deadlineAt!=null&&s.World.绝对时间.累计分钟>=j.deadlineAt){
      j.status='expired';record(s,{ok:false,msg:j.title+' 已过期'},{turn,key:j.id,op:'到期'});
    }
  }
  function guardModelWrites(variables, before, id) {
    const next = variables?.stat_data, prev = before?.stat_data;
    if(next&&prev?.Inventory&&!isObj(next.Inventory)) next.Inventory=clone(prev.Inventory);
    if (!next?.Player || !prev?.Player || !prev.Inventory) return null;
    const audit = { id, blocked: [], notes: [], elapsedMin: 0, _cashSpent: 0, tell: [] };
    const wantCombatCmds = Array.isArray(next.FieldState?.战斗指令)
      ? clone(next.FieldState.战斗指令)
      : (isObj(next.FieldState?.战斗指令) ? [clone(next.FieldState.战斗指令)] : []);
    if (next.FieldState) next.FieldState.战斗指令 = [];
    const effects = new Set(wantCombatCmds.map(q=>NS.combat?.mapCommandKind?.(q?.类别 || q?.动作 || q?.kind || q?.action)));
    const gunAction = effects.has('fire') || effects.has('reload');
    const itemAction = gunAction || effects.has('throw') || effects.has('heal');
    let pc = Number.isInteger(id) ? matchingCommit(id,true) : NS._pendingCombatCommit;
     
    const vetoOf = q => [q?.类别, q?.动作].some(v => String(v ?? '').trim() === '未执行');
    const vetoed = wantCombatCmds.some(vetoOf);
    if (vetoed) {
      for (let i = wantCombatCmds.length - 1; i >= 0; i--) if (vetoOf(wantCombatCmds[i])) wantCombatCmds.splice(i, 1);
      if (pc) { pc = null; NS._pendingCombatCommit = null; audit.notes.push('玩家本轮未动手，预算结果已撤回'); }
    }
    const combat = pc?.forcedTrackingState==='交火中' || (NS.isEngaged?.(prev) ?? prev.FieldState?.行踪状态 === '交火中');
    const wantBuild = clone(next.Player?.角色构建);
    const wantTerminal=clone(next.Player?.信息终端);
    const requests=next.FieldState?.办理事项;
    if(next.FieldState&&(Array.isArray(requests)||isObj(requests)))next.FieldState.办理事项=(Array.isArray(requests)?requests:[requests]).map(q=>normalizeBusiness(next,q));
    const wantWorn = { 护甲: clone(next.Player?.生命与防护?.护甲), 头盔: clone(next.Player?.生命与防护?.头盔) };
    const wantSafe = trimLease(clone(next.Player?.财务与保障?.安全屋), prev.Player?.财务与保障?.安全屋);
    const wantIns = clone(next.Player?.财务与保障?.白十字保单);
    const wantVeh = clone(next.Player?.财务与保障?.载具);
    const wantTrack = clone(next.FieldState?.追踪前置);
    const wantEcoRaw = isObj(next.Economy) ? next.Economy : null;
    const wantBoard = wantEcoRaw && Object.prototype.hasOwnProperty.call(wantEcoRaw, '委托板') ? clone(wantEcoRaw.委托板) : undefined;
    const wantBoardTime = wantEcoRaw && Object.prototype.hasOwnProperty.call(wantEcoRaw, '委托板刷新时间') ? clone(wantEcoRaw.委托板刷新时间) : undefined;
    const wantBoardSrc = wantEcoRaw && Object.prototype.hasOwnProperty.call(wantEcoRaw, '委托板更新来源') ? clone(wantEcoRaw.委托板更新来源) : undefined;
    const ecoOnlyBoardChanged = (() => {
      if (!wantEcoRaw || !isObj(prev.Economy)) return false;
      const stripBoard = o => { const c = clone(o); delete c.委托板; delete c.委托板刷新时间; delete c.委托板更新来源; return c; };
      return same(stripBoard(wantEcoRaw), stripBoard(prev.Economy));
    })();
    const prevCash = Number(prev.Player?.财务与保障?.个人现金SDU);
    const wantCash = Number(next.Player?.财务与保障?.个人现金SDU);
    const cashBudget = {
      prevCash,
      spent: (Number.isFinite(prevCash) && Number.isFinite(wantCash) && wantCash < prevCash)
        ? Math.min(prevCash, Math.round(prevCash - wantCash))
        : 0,
      used: 0
    };
    audit._cashSpent = cashBudget.spent;
    for (const k of Object.keys(next)) {
      if (!ROOTS.includes(k) && k !== '$internal' && !(k in prev)) { delete next[k]; audit.blocked.push(k); }
    }
    for (const path of SCRIPT_OWNED) {
      const was = getAt(prev, path), now = getAt(next, path); 
      if (!same(was, now)) { setAt(next, path, clone(was)); audit.blocked.push(path.join('.')); }
    }
    settleStory(next, prev, audit);
     
    (() => {
      const pb = isObj(prev.Player?.角色构建) ? prev.Player.角色构建 : {};
      const nb = isObj(wantBuild) ? wantBuild : clone(pb);
      const normSkillSlot = (nxt, old) => {
        if (nxt === null) return null;
        if (!isObj(nxt)) return clone(old ?? null);
        const out = clone(nxt);
        const cdSec = Number.isFinite(Number(out.cdSec)) ? Math.max(0, Math.round(Number(out.cdSec))) : (Number.isFinite(Number(old?.cdSec)) ? Math.max(0, Math.round(Number(old.cdSec))) : 0);
        const durSec = Number.isFinite(Number(out.durSec)) ? Math.max(0, Math.round(Number(out.durSec))) : (Number.isFinite(Number(old?.durSec)) ? Math.max(0, Math.round(Number(old.durSec))) : 0);
        out.cdSec = cdSec;
        out.durSec = durSec;
        const prevState = old && typeof old.state === 'string' ? old.state : '';
        const nextState = (typeof out.state === 'string' && out.state.trim()) ? out.state.trim() : (prevState || '就绪');
        out.state = nextState;
        if (nextState === '生效中' && prevState !== '生效中') {
          if (!Number.isFinite(Number(out.activeRemainSec)) || Number(out.activeRemainSec) <= 0) {
            if (durSec > 0) out.activeRemainSec = durSec;
          }
          if (!Number.isFinite(Number(out.cdElapsedSec)) || Number(out.cdElapsedSec) === Number(old?.cdElapsedSec)) {
            out.cdElapsedSec = 0;
          }
        } else if (nextState === '冷却中' && prevState !== '冷却中') {
          out.activeRemainSec = 0;
          if (!Number.isFinite(Number(out.cdElapsedSec)) || (cdSec > 0 && Number(out.cdElapsedSec) >= cdSec)) {
            out.cdElapsedSec = 0;
          }
        } else if (nextState === '就绪' && prevState !== '就绪') {
          out.activeRemainSec = 0;
          out.cdElapsedSec = cdSec;
        }
        if (Number.isFinite(Number(out.activeRemainSec))) out.activeRemainSec = Math.max(0, Number(out.activeRemainSec));
        if (Number.isFinite(Number(out.cdElapsedSec))) out.cdElapsedSec = Math.max(0, Number(out.cdElapsedSec));
        return out;
      };
      const merged = clone(pb);
      if (typeof nb.兵种 === 'string' && nb.兵种.trim()) merged.兵种 = nb.兵种.trim().slice(0, 32);
      if (Object.prototype.hasOwnProperty.call(nb, '特殊技能')) merged.特殊技能 = normSkillSlot(nb.特殊技能, pb.特殊技能);
      if (Object.prototype.hasOwnProperty.call(nb, '强化装具')) merged.强化装具 = normSkillSlot(nb.强化装具, pb.强化装具);
      if (Array.isArray(nb.特长)) merged.特长 = clone(nb.特长);
      if (Array.isArray(nb.负面特质)) merged.负面特质 = clone(nb.负面特质);
      if (typeof nb.开局场景备注 === 'string') merged.开局场景备注 = nb.开局场景备注;
      next.Player.角色构建 = merged;
    })();
    if (settleCommissionBoard(next, prev, wantBoard, wantBoardTime, wantBoardSrc, audit) && ecoOnlyBoardChanged) {
      clearBlocked(audit, 'Economy');
    }
    for (const r of ['World', 'FieldState', 'Social']) if (!isObj(next[r]) && isObj(prev[r])) next[r] = clone(prev[r]);
    if (next.World && !isObj(next.World.地区搜索记忆)) next.World.地区搜索记忆 = clone(isObj(prev.World?.地区搜索记忆) ? prev.World.地区搜索记忆 : {});
     
    if (next.World && isObj(prev.World?.地区搜索记忆)) for (const [k, was] of Object.entries(prev.World.地区搜索记忆)) {
      const done = (Array.isArray(was?.容器) ? was.容器 : []).filter(c => c && c.名称 && (c.已搜 || c.searched));
      if (!done.length) continue;
      const now = next.World.地区搜索记忆[k];
      if (!isObj(now) || !Array.isArray(now.容器)) { next.World.地区搜索记忆[k] = clone(was); continue; }
      for (const c of done) { const same = now.容器.find(x => x && (x.名称 || x.name) === c.名称); if (same) same.已搜 = true; else now.容器.push(clone(c)); }
    }
    if (text(next.World?.天气, 32) === false && next.World) next.World.天气 = prev.World?.天气 ?? '';
    settleClock(next, prev, audit);
    const writes = explicitPaths.get(variables) || new Set();
    const foeState=settleField(next, prev, combat, audit, writes);
    if (NS.climate && next.World) NS.climate.note(next, writes.has('World.天气'), prev);
    if (next.FieldState.行踪状态==='交火中' && !Object.values(next.FieldState.战斗信息||{}).some(e=>e&&e.警觉!=='未察觉'&&!(e.警觉==='警觉'&&e.知情==='起疑')&&e.人数!==0&&(e.生命?.当前??1)>0))next.FieldState.行踪状态=Object.keys(next.FieldState.战斗信息||{}).length?'隐蔽渗透':'安全日常';
    settlePeople(next,prev);
     
     
    const CARRY_CONTAINERS = ['战术胸挂', '腰封腿包', '战术背包'];
    const DEFAULT_AMMO_PULL_ORDER = ['战术胸挂', '腰封腿包', '战术背包', '载具货箱', '安全屋储物', '组织或公司库'];
    const normCal = c => String(c || '').replace(/\s+/g, '').replace(/mm$/i, '').toLowerCase();
    const pendingWeaponReloads = [];
     
    for(const it of Array.isArray(next.Inventory?.Weapons)?next.Inventory.Weapons:[]){
      const old=isObj(it)&&(prev.Inventory.Weapons||[]).find(o=>o&&o.wId===it.wId);
      if(!old||same(it.attachments,old.attachments))continue;
      if(old.attachments===undefined)delete it.attachments; else it.attachments=clone(old.attachments);
      audit.tell.push('枪上的配件不能直接改字段，装上或拆下写办理事项 {操作:"改枪",枪:"编号",装上:["配件编号"],拆下:["部位"]}');
    }
    const gunWear = readGunWear(next, prev, combat, effects.has('fire'), audit);
    for(const k of ['Items','Weapons','Collection']){
      const rows=next.Inventory?.[k], prior=prev.Inventory[k]||[];
      const ident=k==='Weapons'?'wId':'uid';
      if(same(rows,prior))continue;
      if(k==='Weapons' && !combat && !pc && !gunAction && Array.isArray(rows) && rows.length===prior.length){
        const ammoDb = (NS.CATALOG && NS.CATALOG.AMMO_DB) || {};
        const hasAmmoDb = Object.keys(ammoDb).length > 0;
        const okWeapons = rows.every((it,i)=>{
          const old=prior[i];
          if(!it||!old||it[ident]!==old[ident]||it.id!==old.id)return false;
          if(same(it,old))return true;
          const restSame = same({...it,magCur:old.magCur,ammoId:old.ammoId},{...old,magCur:old.magCur,ammoId:old.ammoId});
          if(!restSame)return false;
          const magMax = Number(old.magMax) || 0;
          const mc = Number(it.magCur);
          if(!Number.isFinite(mc) || mc < 0 || (magMax > 0 && mc > magMax))return false;
          const nextAmmo = it.ammoId !== undefined ? it.ammoId : old.ammoId;
          const prevMag = Number(old.magCur) || 0;
          const wantMag = Math.round(mc);
          if(nextAmmo !== old.ammoId || wantMag > prevMag){
            if(typeof nextAmmo !== 'string' || !nextAmmo || !hasAmmoDb || !Object.prototype.hasOwnProperty.call(ammoDb, nextAmmo))return false;
            if(normCal(ammoDb[nextAmmo].cal) !== normCal(old.caliber))return false;
          }
          it.magCur = wantMag;
          if(nextAmmo !== undefined) it.ammoId = nextAmmo;
          if(nextAmmo !== old.ammoId || wantMag > prevMag){
            pendingWeaponReloads.push({ idx: i, it, old, prevMag, wantMag, nextAmmo });
          }
          return true;
        });
        if(okWeapons)continue;
        pendingWeaponReloads.length = 0;
      }
      let valid=false;
       
      if(k==='Weapons' && Array.isArray(rows) && rows.length<prior.length){
        const lost=prior.filter(o=>o&&!rows.some(it=>it?.wId===o.wId));
        if(lost.length===prior.length-rows.length && lost.length<=(Number(writes.weaponsRemoved)||0)){
          next.Inventory.Weapons=prior.filter(o=>!lost.includes(o)).map(clone);
          audit.lostWeapons=lost.map(o=>o.wId);
          pushReceipt(next,lost.map(o=>`「${o.name||o.platformId}」已不在手上`).join('，')+'。');
          continue;
        }
      }
       
      if(k==='Items' && Array.isArray(rows)){
        const spent=/^AMMO:/, engine=o=>itemAction&&!pc&&(spent.test(o.id)||/^(?:med_|stim$|repair_|throwable$)/.test(NS.itemDef?.(o.id)?.cat||''));
         
        const list=next.FieldState?.办理事项, listed=new Set();
        for(const q of Array.isArray(list)?list:isObj(list)?[list]:[]){
          if(!isObj(q)||['获赠','收支','接单','推进','购买'].includes(q.操作))continue;
          if(['组装终端','维修终端'].includes(q.操作)){
            const mats=['M114','MAT_TERM_CHIP_B',...(q.操作==='维修终端'?[]:q.编号==='TERM_CORP'?['M112','M113','M115']:['MAT_TERM_CABLE_G','MAT_TERM_CELL_G'])];
            for(const item of prior)if(item&&mats.includes(item.id))listed.add(item.uid);
            continue;
          }
          const refs=[q.编号,q.物品,q.名称,...[].concat(q.交出||[],q.操作==='改枪'?q.装上||[]:[]).map(g=>isObj(g)?g.编号||g.物品:g)].filter(x=>typeof x==='string'&&x);
          for(const r of refs){ const hit=prior.find(o=>o?.uid===r)||prior.find(o=>o&&CARRY_CONTAINERS.includes(o.container)&&(o.id===r||NS.itemDef?.(o.id)?.name===r)); if(hit)listed.add(hit.uid); }
        }
        const byUid=new Map(rows.filter(x=>isObj(x)&&x.uid).map(x=>[x.uid,x])), out=[];
        let odd=rows.some(x=>!isObj(x)||!x.uid||!prior.some(o=>o&&o.uid===x.uid));
        for(const old of prior){
          const it=old&&byUid.get(old.uid);
          if(!old||engine(old)||listed.has(old.uid)){ if(old)out.push(clone(old)); continue; }
          if(!it)continue;
          const e=clone(old), qty=Number(it.qty), had=Number(old.qty)||1, dur=Number(it.dur);
          if(it.qty!=null&&Number.isInteger(qty)&&qty>=0&&qty<=had)e.qty=qty; else if(it.qty!=null&&qty!==had)odd=true;
          if(it.dur!==old.dur){ if(Number.isFinite(dur)&&dur>=0&&dur<=Number(old.dur))e.dur=dur; else odd=true; }
           
          const cap=Number(NS.itemDef?.(old.id)?.durMax)||0;
          if(cap>1&&Number(old.dur)>0&&e.dur===0&&e.qty===old.qty){ e.qty=(Number(e.qty)||1)-1; if(e.qty>0)e.dur=cap; }
          if((e.qty??1)>0)out.push(e);
        }
        next.Inventory.Items=out;
        if(odd)audit.tell.push('背包里添东西或加数量不能直接改 Inventory.Items，得到物品写办理事项 {操作:"获赠",编号,事由,物品,数量}');
        continue;
      }
      valid=Array.isArray(rows)&&rows.length===prior.length&&rows.every((it,i)=>{
        const old=prior[i];
        return !!it&&!!old&&it[ident]===old[ident]&&it.id===old.id&&same(it,old);
      });
      if(!valid){next.Inventory[k]=clone(prior);audit.blocked.push('Inventory.'+k)}
    }
    writeGunWear(next, gunWear);
    if(pendingWeaponReloads.length && Array.isArray(next.Inventory?.Items)){
      const prevItems = Array.isArray(prev.Inventory?.Items) ? prev.Inventory.Items : [];
      const pullOrder = Array.isArray(NS.AMMO_PULL_ORDER) && NS.AMMO_PULL_ORDER.length ? NS.AMMO_PULL_ORDER : DEFAULT_AMMO_PULL_ORDER;
      const canAccess = c => CARRY_CONTAINERS.includes(c) || (typeof NS.containerAccessible === 'function' && !!NS.containerAccessible(next, c));
      const qtyOf = (list, itemId) => list
        .filter(i => i && i.id === itemId && !i.reservedBy && pullOrder.includes(i.container) && canAccess(i.container) && (Number(i.qty) || 0) > 0)
        .reduce((a, i) => a + (Number(i.qty) || 0), 0);
      const alreadyUsedLeft = new Map();
      const getAlreadyUsed = itemId => {
        if(!alreadyUsedLeft.has(itemId)){
          alreadyUsedLeft.set(itemId, Math.max(0, qtyOf(prevItems, itemId) - qtyOf(next.Inventory.Items, itemId)));
        }
        return alreadyUsedLeft.get(itemId);
      };
      const returnOldAmmo = (ammoId, count) => {
        if(!ammoId || count <= 0) return true;
        const itemId = 'AMMO:' + ammoId;
        if(typeof NS.addItem === 'function'){
          return !!NS.addItem(next, itemId, count, '战术胸挂', { allowStash: true });
        }
        const stack = next.Inventory.Items.find(i => i && i.id === itemId && !i.reservedBy && pullOrder.includes(i.container) && canAccess(i.container));
        if(stack){ stack.qty = (Number(stack.qty) || 0) + count; return true; }
        next.Inventory.Items.push({ uid: 'RET_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), id: itemId, container: '战术胸挂', qty: count });
        return true;
      };
      const deductAmmo = (itemId, count) => {
        let rem = count;
        for(const cont of pullOrder){
          if(rem <= 0) break;
          if(!canAccess(cont)) continue;
          const stacks = next.Inventory.Items
            .filter(i => i && i.id === itemId && !i.reservedBy && i.container === cont && (Number(i.qty) || 0) > 0)
            .sort((a, b) => (Number(a.qty) || 0) - (Number(b.qty) || 0));
          for(const st of stacks){
            if(rem <= 0) break;
            const take = Math.min(rem, Number(st.qty) || 0);
            if(typeof NS.consumeItem === 'function') NS.consumeItem(next, st.uid, take);
            else { st.qty -= take; if(st.qty <= 0) next.Inventory.Items = next.Inventory.Items.filter(x => x !== st); }
            rem -= take;
          }
        }
        return count - rem;
      };
      for(const req of pendingWeaponReloads){
        const { it, old, prevMag, wantMag, nextAmmo } = req;
        const switching = nextAmmo !== old.ammoId;
        const need = switching ? wantMag : Math.max(0, wantMag - prevMag);
        const itemId = 'AMMO:' + nextAmmo;
        const availNow = qtyOf(next.Inventory.Items, itemId);
        const availModelUsed = getAlreadyUsed(itemId);
        const availTotal = availNow + availModelUsed;
        if(switching && prevMag > 0 && need > 0 && availTotal <= 0){
          it.ammoId = old.ammoId;
          it.magCur = prevMag;
          if(audit) audit.notes.push(`可用 ${nextAmmo} 弹药不足，已取消换弹`);
          continue;
        }
        if(switching && prevMag > 0){
          const returned = returnOldAmmo(old.ammoId, prevMag);
          if(!returned){
            it.ammoId = old.ammoId;
            it.magCur = prevMag;
            if(audit) audit.notes.push(`随身与可用仓库空间不足，无法退回原弹药，已取消换弹`);
            continue;
          }
        }
        if(need <= 0){
          it.ammoId = nextAmmo;
          it.magCur = switching ? 0 : wantMag;
          continue;
        }
        const canLoad = Math.min(need, availTotal);
        const usedFromAlready = Math.min(canLoad, availModelUsed);
        if(usedFromAlready > 0) alreadyUsedLeft.set(itemId, availModelUsed - usedFromAlready);
        const toDeduct = canLoad - usedFromAlready;
        const actuallyDeducted = toDeduct > 0 ? deductAmmo(itemId, toDeduct) : 0;
        const actualLoaded = usedFromAlready + actuallyDeducted;
        if(actualLoaded <= 0 && switching){
          it.ammoId = old.ammoId;
          it.magCur = prevMag;
          if(audit) audit.notes.push(`可用 ${nextAmmo} 弹药不足，已取消换弹`);
          continue;
        }
        it.ammoId = nextAmmo;
        it.magCur = switching ? actualLoaded : (prevMag + actualLoaded);
        if(actualLoaded < need && audit) audit.notes.push(`可用弹药不足，仅装入 ${actualLoaded} 发`);
      }
    }
    settleTracking(next, prev, wantTrack);
    settleHealth(next, prev, combat, audit);
    settleWorn(next, prev, wantWorn, combat, audit);
    settleStatuses(next, prev, combat, audit);
    const safeChanged = isObj(wantSafe) && !same(wantSafe, prev.Player?.财务与保障?.安全屋);
    const vehChanged = isObj(wantVeh) && typeof wantVeh.型号 === 'string' &&
      wantVeh.型号.trim() !== String(prev.Player?.财务与保障?.载具?.型号 || '').trim();
     
    const order=null;
    if(isObj(next.FieldState.办理事项)&&next.FieldState.办理事项.操作)next.FieldState.办理事项=[next.FieldState.办理事项];
    const cmds=Array.isArray(next.FieldState.办理事项)?next.FieldState.办理事项:[];
    const explicit=op=>cmds.some(x=>x?.操作===op);
    if(explicit('维修终端')||explicit('组装终端')||explicit('换装终端'))clearBlocked(audit,'Player.信息终端');
    else if(prev.Player.信息终端?.状态==='损坏'&&wantTerminal?.状态==='完好'&&!cmds.some(q=>q?.操作==='购买'&&NS.itemDef(q.编号)?.cat==='terminal')){
      next.Player.信息终端.状态='完好';
      clearBlocked(audit,'Player.信息终端');
    }
     
    if(!explicit('投保'))settleInsurance(next, prev, wantIns, cashBudget, combat, audit, safeChanged || vehChanged);
    else next.Player.财务与保障.白十字保单=clone(prev.Player.财务与保障.白十字保单);
    if(safeChanged&&cashBudget.spent>0){
      const other=clone(next);
      const before=money(other);
      for(const q of [...(order?.requests||[]),...cmds.filter(q=>q&&!order?.requests.some(p=>p.操作===q.操作&&p.编号===q.编号))]){
        if(['购买','收支','军需直购','易货','批发','后勤'].includes(q.操作))transact(other,q,id,{preview:true});
      }
      cashBudget.used+=Math.max(0,before-money(other));
    }
    if(!explicit('租房')&&!explicit('退租')&&!explicit('退房'))settleSafehouse(next, prev, wantSafe, cashBudget, combat, audit, writes);
    else {
       
      const deal=cmds.find(x=>x?.操作==='租房');
      if(deal)      for(const k of LEASE_KEYS)if(deal[k]==null&&wantSafe?.[k]!=null&&!same(wantSafe[k],finance(prev).安全屋?.[k]))deal[k]=wantSafe[k];
    }
    if(explicit('租房')||explicit('退租')||explicit('退房'))finance(next).安全屋=clone(finance(prev).安全屋);
    const home = finance(next).安全屋;
    if (home) {
      if (moved(next.FieldState,prev.FieldState) && home.当前在屋内 && finance(prev).安全屋?.当前在屋内
          && !writes.has('Player.财务与保障.安全屋.当前在屋内') && home.节点ID === finance(prev).安全屋?.节点ID) home.当前在屋内 = false;
      home.在屋节点 = home.当前在屋内 ? next.FieldState.所在节点 : '';
    }
    if(!explicit('购车'))settleVehicle(next, prev, wantVeh, cashBudget, combat, audit, writes);
    else finance(next).载具=clone(finance(prev).载具);
    settleContacts(next, prev, audit, writes);
    settleReputation(next, prev, audit);
    settleCareer(next, prev, id, audit);
    let resolvedPc = pc;
    if (!resolvedPc && NS.combat && typeof NS.combat.settleCommands === 'function') {
       
      const cmdsToRun = wantCombatCmds;
      if (cmdsToRun.length) {
        const userIdx = Math.max(0, Number(id) - 1);
        const userMsg = hostWin.SillyTavern?.getContext?.()?.chat?.[userIdx];
        const userText = userMsg ? String(userMsg.mes || userMsg.message || '').trim() : (NS._cachedUserTurn?.text || '');
        const lockedDice = typeof NS.combat.rollTurnDice === 'function'
          ? NS.combat.rollTurnDice(prev, userIdx, userText)
          : (NS._lastTurnDice || null);
        const settled = NS.combat.settleCommands(next, cmdsToRun, {
          messageId: userIdx,
          lockedRoll: lockedDice ? lockedDice.roll : undefined,
          actorSeed: lockedDice?.actorSeed,
          inPlace: true,
          save: false
        });
        for (const row of settled?.skipped || []) pushReceipt(next, `${row.name ? `「${row.name}」` : '有一步动作'}没有结算：${row.why}，弹药和伤势没有变动。`);
        if (settled && settled.commit) {
          if (settled.commit.recon && Number.isInteger(Number(id))) {
            settled.commit.recon.mid = Number(id);
          }
          resolvedPc = settled.commit;
          for (const row of settled.result.steps || []) {
            if (row.status==='未执行'||row.status==='无法执行') pushReceipt(next, row.label+'未执行：'+row.outcome);
          }
        }
      }
    }
    turnInfo.set(variables, { vitals: vitalsOf(prev), prevMin: Number(prev.World?.绝对时间?.累计分钟) || 0, id, order, origin: clone(prev.FieldState), pc: resolvedPc, lost: audit.lostWeapons, downs: audit.downs, refused: audit.refused, rosterChanged:!same(next.FieldState.战斗信息,foeState),
      tell: audit.tell.concat((writes.dropped || []).slice(0, 4).map(x => '这条写法读不出来，没有生效：' + clip(x, 120))),
      base: { foes: Object.keys(foeState), foeState, people: clone([...(prev.Squad?.成员||[]),...Object.values(prev.FieldState?.现场人员||{})]), life: clone(prev.Player.生命与防护), items: clone(prev.Inventory.Items || []), guns: clone(prev.Inventory.Weapons || []), marks: (prev.Player.身体状况 || []).map(statusKey) } });
     
    const cashGap=Number.isSafeInteger(prevCash)&&Number.isFinite(wantCash)?Math.round(wantCash-prevCash):0;
    const paidByList=(next.FieldState.办理事项||[]).some(q=>q?.操作&&!NO_CASH_OPS.has(q.操作)&&!(q.操作==='接单'&&!toInt(q.定金))&&!(['退租','退房'].includes(q.操作)&&!toInt(q.金额)));
    if(cashGap&&!order?.requests.length&&!paidByList){
      const total=Math.max(0,Math.round(wantCash));
      finance(next).个人现金SDU=total;
      clearBlocked(audit,'Player.财务与保障.个人现金SDU');
      record(next,{ok:true,msg:`现金 ${prevCash} → ${total} SDU（${cashGap>0?'+':''}${total-prevCash}）`},{turn:id,op:'现金',source:'对话',delta:total-prevCash});
    }
    if(!order?.requests.length && !next.FieldState.办理事项?.length && audit.blocked.some(k=>k.startsWith('Inventory.'))){
      const msg='未办理：得到物品要写进办理事项，脚本找好格子才能放进去，物品尚未变更。';
      pushReceipt(next,msg);
      const log=(next.RuntimeOps.办理记录 ||= []);
      log.unshift({turn:id,msg,ok:false});log.splice(40);
    }
    NS._lastTurnAudit = audit;
    return audit;
  }

   
   
  function mergeLife(base, now, pc) {
    const out = clone(pc);
    if (!isObj(base) || !isObj(now)) return out;
    const pick = (b, n, p) => same(p, b) ? n : p;
    for (const k of ['饱食度', '口渴度']) if (now[k] !== undefined) out[k] = pick(base[k], now[k], pc[k]);
    if (out.HP && now.HP && base.HP) out.HP.当前 = pick(base.HP.当前, now.HP.当前, pc.HP.当前);
     
    for (const k of ['护甲', '头盔']) if (isObj(base[k]) && isObj(now[k]) && same(pc[k], base[k])) out[k] = clone(now[k]);
    for (const [k, part] of Object.entries(out.部位健康 || {})) {
      const b = base.部位健康?.[k], n = now.部位健康?.[k];
      if (isObj(b) && isObj(n) && same(part, b)) out.部位健康[k] = clone(n);
    }
    return out;
  }
  function mergeItems(base, now, pc) {
    if (!Array.isArray(base) || !Array.isArray(now)) return clone(pc);
    const b = new Map(base.filter(Boolean).map(x => [x.uid, x])), n = new Map(now.filter(Boolean).map(x => [x.uid, x]));
    return clone(pc).filter(x => {
      const was = b.get(x.uid), cur = n.get(x.uid);
      if (!was) return true;
      if (!cur) return false;
       
      if ((Number(cur.qty) || 1) < (Number(x.qty) || 1)) x.qty = cur.qty;
      if (x.dur != null && Number(cur.dur) < Number(x.dur)) x.dur = cur.dur;
      return true;
    });
  }
  function applyCombat(s, pc, info) {
    s.FieldState.现场人员=individualPeople(s.FieldState.现场人员,null,false);
    settlePeople(s);
    if (pc.actorState?.length) {
      const present = [...(s.Squad?.成员||[]),...Object.values(s.FieldState.现场人员 || {})];
      for (const src of pc.actorState) {
        const match=a=>a&&(a.id&&src.id?a.id===src.id:(a.name||a.姓名)===src.name);
        const dst=present.find(match), old=info?.base?.people?.find(match);
        if (!dst||dst.status==='阵亡') continue;
        for (const k of ['hp','status','weapon','magCur','magMax','reserve','armor','armorMax','护甲耐久','头盔耐久','order','lastAction','掩体','aidKits','弹匣余弹','备弹','部位健康','伤情','背包','ammoId','编队','目标','位置']){
          if(src[k]==null||old&&same(old[k],src[k])&&!same(old[k],dst[k]))continue;
          dst[k]=clone(src[k]);
        }
        if(dst.status==='阵亡')dst.hp='0/'+(String(dst.hp).split('/')[1]||100);
        if(dst.生命&&typeof dst.hp==='string'){
          const [cur,cap]=dst.hp.split('/').map(Number);
          dst.生命={当前:cur,最大:cap||100};
        }
        if (src.downRounds==null) delete dst.downRounds; else dst.downRounds=src.downRounds;
      }
    }
    if (pc.playerLife) s.Player.生命与防护 = mergeLife(info?.base?.life, s.Player.生命与防护, pc.playerLife);
    if (pc.playerIncap !== undefined) s.Player.倒地裁定 = pc.playerIncap ? clone(pc.playerIncap) : null;
    if (Array.isArray(pc.playerStatuses)) {
      const commitIds = new Set(pc.playerStatuses.map(x => x && x.id).filter(Boolean));
      const commitNames = new Set(pc.playerStatuses.map(x => x && x.名称).filter(Boolean));
      const extraNarrative = (Array.isArray(s.Player.身体状况) ? s.Player.身体状况 : []).filter(x => x && !commitIds.has(x.id) && !commitNames.has(x.名称) && x.来源 !== '战斗引擎');
       
      const healed = new Set((info?.base?.marks || []).filter(k => k && !(s.Player.身体状况 || []).some(x => statusKey(x) === k)));
      s.Player.身体状况 = clone(pc.playerStatuses).filter(x => !healed.has(statusKey(x))).concat(extraNarrative);
    }
    if (Array.isArray(pc.playerTempMods)) s.Player.临时作战修正 = clone(pc.playerTempMods);
    if (Array.isArray(pc.weapons)) {
       
      const was = info?.base?.guns || [], now = s.Inventory.Weapons || [];
      s.Inventory.Weapons = clone(pc.weapons).map(w => {
        const b = was.find(x => x?.wId === w?.wId), n = now.find(x => x?.wId === w?.wId);
        if (b && n && same(w.dur, b.dur) && same(w.durMax, b.durMax) && n.dur !== undefined) { w.dur = n.dur; if (n.durMax !== undefined) w.durMax = n.durMax; }
        return w;
      });
    }
    if (Array.isArray(pc.items)) s.Inventory.Items = mergeItems(info?.base?.items, s.Inventory.Items, pc.items);
    const ai=individualRoster(s.FieldState.战斗信息), staged=individualRoster(pc.combatInfo);
    const losses=[...(pc.downs||[]),...(info?.downs||[])].filter(d=>!d.nonEnemy);
    const gone=new Set([...(pc.killedEnemies||[]),...losses.map(d=>d.name)]);
    const goneIds=new Set(losses.map(d=>d.e?.id||d.snap?.id).filter(Boolean));
    const baseline=info?.base?.foeState||{};
    const oldNames=new Set(info?.base?.foes||[]);
    const oldIds=new Set(Object.values(baseline).map(a=>a.id).filter(Boolean));
    const people=[...s.Squad.成员.filter(a=>['同行','倒地','阵亡'].includes(a.status)),...Object.values(s.FieldState.现场人员)];
    const missing=(name,e)=>gone.has(name)||goneIds.has(e.id)||departure(e)||people.some(a=>samePerson(a,e,name));
    const final={};
    for(const [name,e] of Object.entries(ai)){
      if(missing(name,e))continue;
      if(pc.endedCombat&&(oldNames.has(name)||oldIds.has(e.id)||Object.hasOwn(staged,name)))continue;
      final[name]=e;
    }
    if(!pc.endedCombat)for(const [name,roll] of Object.entries(staged)){
      if(missing(name,roll))continue;
      const key=Object.keys(final).find(k=>final[k].id&&final[k].id===roll.id)||name;
      const story=final[key],before=baseline[name];
       
      if(!story&&before&&info?.rosterChanged)continue;
      const e={...roll};
      if(story){
        for(const k of ['编队','位置','距离米','掩体','警觉','知情','目标','阵营','势力','来路','状态','背包','伤情','部位健康','武器','magCur','magMax','reserve','护甲耐久','头盔耐久','怎么发现的']){
          if(story[k]==null||same(story[k],before?.[k]))continue;
          if(['位置','编队','距离米','目标','来路','阵营','势力','警觉','知情','怎么发现的'].includes(k)||same(roll[k],before?.[k]))e[k]=clone(story[k]);
        }
        if(e.生命&&story.生命?.当前>0){
          if(before&&same(roll.生命,before.生命))e.生命=clone(story.生命);
          else e.生命.当前=Math.min(e.生命.当前,story.生命.当前);
        }
      }
      if(e.警觉!=='警觉')delete e.知情;
      final[key]=e;
    }
    s.FieldState.战斗信息=final;
    if (!Object.keys(final).length && pc.forcedTrackingState === '交火中') pc = { ...pc, forcedTrackingState: null };
    if (pc.combatProgress) s.FieldState.战斗进度 = clone(pc.combatProgress);
    if (typeof pc.combatTotalSec === 'number') s.FieldState.战斗累计秒 = pc.combatTotalSec;
    if (['阵亡', '重伤倒地', '脱离交火', '交火中'].includes(pc.forcedTrackingState)) {
      s.FieldState.行踪状态 = pc.forcedTrackingState;
    }
    s.RuntimeOps = s.RuntimeOps || {};
    if (pc.echo) s.RuntimeOps.动静 = clone(pc.echo);
    if (pc.recon) s.RuntimeOps.侦察触发 = clone(pc.recon);
    if (pc.lock) s.RuntimeOps.结算锁 = clone(pc.lock);
  }

  function matchingCommit(id, assistant) {
    const pc = NS._pendingCombatCommit || NS._doneCombatCommit;
    if (!pc || !pc.key || pc.lock?.key !== pc.key || (pc.chat && pc.chat !== currentChatKey())) return null;
    if (!Number.isInteger(id)) return null;
    const src = Number(pc.msgId);
    if (!Number.isInteger(src) || id !== src + (assistant ? 1 : 0)) return null;
    const get = NS.hostApi('getChatMessages');
    if (get && NS.combat?.keyForMessage) {
      const list = get(src);
      const m = Array.isArray(list) ? list[0] : list;
       
      if (!m || (m.role !== 'user' && !m.is_user)) return null;
    }
    return pc;
  }

  

  function spanOf(id) {
    const t = NS._turnSpan;
    return t && t.chat === currentChatKey() && Number(t.msgId) + 1 === Number(id) ? Math.max(0, Number(t.sec) || 0) : 0;
  }
  function tickClock(s, sec) {
    const T = s.World?.绝对时间;
    if (!(sec > 0) || !validClock(T) || !Number(T.年)) return 0;
    const ops = s.RuntimeOps ||= {}, total = (Number(ops.时钟零秒) || 0) + sec, add = Math.floor(total / 60);
    ops.时钟零秒 = Math.round(total % 60);
    if (!add) return 0;
    const base = Number(T.累计分钟) || 0;
    s.World.绝对时间 = Object.assign({}, T, fromMinutes(minutesOf(T) + add, base + add));
    if (Array.isArray(s.Player?.身体状况)) s.Player.身体状况 = s.Player.身体状况.filter(x => !(x && x.结束方式 === '计时' && Number.isFinite(x.到期分钟) && base + add >= x.到期分钟));
    return add;
  }
  const vitalsOf = s => { const L = s?.Player?.生命与防护; return L ? { 饱食度: L.饱食度, 口渴度: L.口渴度 } : null; };
   
  function drainVitals(s, sec, before) {
    const L = s.Player?.生命与防护, R = s.RuntimeOps = s.RuntimeOps || {};
    if (!L || !before) return false;
    const rate = 1;
    const left = R.体能零头 = R.体能零头 && typeof R.体能零头 === 'object' ? R.体能零头 : {};
    for (const [k, perHour] of [['饱食度', 4], ['口渴度', 6]]) {
      const cur = Number.isFinite(Number(L[k])) ? Number(L[k]) : 100, was = Number.isFinite(Number(before[k])) ? Number(before[k]) : 100;
      if (cur !== was) { left[k] = 0; continue; }
      const drop = (Number(left[k]) || 0) + sec / 3600 * perHour * rate, whole = Math.floor(drop);
      left[k] = Math.round((drop - whole) * 1000) / 1000;
      if (!whole) continue;
       
      L[k] = Math.max(sec >= 21600 ? Math.min(cur, 40) : 0, cur - whole);
    }
    return true;
  }
   
  const boxesBefore = new WeakMap();
  function finishTurn(s, pc, info, latest) {
    let dirty = false;
    if (pc) {
      applyCombat(s, pc, info); dirty = true;
      if (info?.lost?.length) s.Inventory.Weapons = s.Inventory.Weapons.filter(w => !info.lost.includes(w?.wId));
    }
     
    const pace = s.FieldState?.战斗进度;
    if (latest && pace && (Number(pace.轮次) || 0) > 0 && !Object.keys(s.FieldState.战斗信息 || {}).length) {
      s.FieldState.战斗进度 = { ...pace, 场次: (Number(pace.场次) || 1) + 1, 拍: 0, 轮次: 0 }; dirty = true;
    }
     
    if (latest && !pc && info && NS._judgeMissed != null && Number(NS._judgeMissed) + 1 === info.id) {
      const said = String(NS.rx?.sight?.msgText?.(info.id) || '').includes('<FateCheck>');
      if (said) {
        NS._judgeMissed = null;
        try { hostWin.toastr?.warning?.('行动判定没连上，正文也没登记动作，这一轮没有扣弹和伤害。重新生成一次会再判。', '', { timeOut: 9000 }); } catch (_) {}
        NS.rx?.note?.('变量', '上一层写了判定，却没有写 FieldState.战斗指令，扣弹和伤害没有入账。这一层把上一层已经发生的动作按 战斗指令 补写。', s); dirty = true;
      }
    }
     
    if (NS.downs) {
      const byGun = pc?.downs || [];
      if (NS.downs.add(s, byGun)) dirty = true;
      if(info?.base?.people && NS.downs.lostPeople){
        const present=[...(s.Squad?.成员||[]),...Object.values(s.FieldState?.现场人员||{})];
        if(NS.downs.add(s,NS.downs.lostPeople(s,present,info.base.people)))dirty=true;
      }
      for (const d of info?.downs || []) {
        const n = d.n - byGun.filter(x => !x.nonEnemy && (d.e?.id&&x.actorId?d.e.id===x.actorId:x.name===d.name)).length;
        if (n > 0 && NS.downs.add(s, NS.downs.make(s, d.name, d.kind, d.e, n, `${info.id}|文`))) dirty = true;
      }
      if (latest && info?.tell?.length) NS.rx?.note?.('变量', `上一层有几处没写进去：${[...new Set(info.tell)].slice(0, 5).join('；')}。`, s);
      if (latest && info?.refused?.length) NS.rx?.note?.('敌情', `${info.refused.join('、')}没有登记：${'此名已有伤亡记录。同名新人写新个体=true，现场获救写已获救=true。'}`, s);
    }
     
    if (NS.echo && latest) {
      const E = NS._pendingSeen;
      if (E && !pc && E.chat === currentChatKey() && Number(E.msgId) + 1 === info?.id && NS.echo.roll(s, E.key, { seen: E.seen })) dirty = true;
      if (info && NS.echo.settle(s, info.prevMin)) dirty = true;
      if (NS.echo.calm(s)) dirty = true;
    }
    const turnSec = Number(s.FieldState?.本回合耗时秒) || 0;
    const deltaMin = info ? Math.max(0, (Number(s.World?.绝对时间?.累计分钟) || 0) - info.prevMin) : 0;
    let elapsed = Math.max(deltaMin * 60, turnSec);
    if (info && latest) {
      if (deltaMin > 0) { if (s.RuntimeOps?.时钟零秒) s.RuntimeOps.时钟零秒 = 0; }
      else {
        elapsed = Math.max(turnSec, Number(pc?.elapsedSec) || 0, spanOf(info.id));
        if (elapsed > 0) { tickClock(s, elapsed); dirty = true; }
      }
    }
     
    const floor = latest ? info?.id ?? latestMessageId() : null;
    if (Number.isInteger(floor)) {
      try {
        const sight = NS.rx?.sight, seen = sight?.parse?.(sight.msgText(floor) || '');
        const seal = NS._pendingSeal;
        if (seal && seal.chat === currentChatKey() && Number(seal.msgId) + 1 === info?.id && sight?.regionMemory?.sealHere?.(s)) dirty = true;
        boxesBefore.set(s, (sight?.regionMemory?.getRegion?.(s)?.containers || []).map(c => c.名称));
        if (seen?.length && sight.regionMemory.syncFromSceneBar(s, seen).changed) dirty = true;
      } catch (e) { console.warn('[FE2049] 箱柜登记失败', e); }
    }
    const nowMin = Number(s.World?.绝对时间?.累计分钟) || 0;
    const extra = elapsed - (Number(pc?.elapsedSec) || 0);
    if (extra > 0) { NS.advanceCombatSeconds(s, extra, { skipSkills: true }); dirty = true; }
    if (latest && elapsed > 0 && drainVitals(s, elapsed, info?.vitals)) dirty = true;
    if (s.FieldState && s.FieldState.本回合耗时秒) { s.FieldState.本回合耗时秒 = 0; dirty = true; }
    if (latest && s.Economy && NS.economy && typeof NS.economy.syncClock === 'function' &&
        nowMin > (Number(s.Economy.lastProcessedAt) || 0)) {
      try {
        const lastAt = s.Economy.lastProcessedAt;
        const syncRes = NS.economy.syncClock(s, { save: false });
        if ((syncRes && syncRes.events && syncRes.events.length > 0) || s.Economy.lastProcessedAt !== lastAt) dirty = true;
      } catch (_) {}
    }
    return dirty;
  }

  let _syncingClock = false, _syncEpoch = 0;
  function refreshFromHost(opts) {
    if (opts.clearCache) NS.resetChatCache();
    if (opts.resetPending) { _syncEpoch++; NS.invalidateWrites(); NS._pendingCombatCommit = null; NS._doneCombatCommit = null; }
    NS.publish(NS.readFloor('latest'));
  }
  function consumeTurn() {
     
    if (NS._pendingCombatCommit) NS._doneCombatCommit = NS._pendingCombatCommit;
    NS._pendingCombatCommit = null;
  }
   
  NS.dropPendingTurn = () => {
    const pc = NS._pendingCombatCommit;
    if (pc && isAssistantMessage(Number(pc.msgId) + 1)) return;
    NS._pendingCombatCommit = null;
  };

  const processed = new WeakMap();
  const beforeHandled = new WeakSet();
  function updateProfile(profile, id, assistant) {
    if (!profile?.stat_data?.Player || !profile.stat_data.Inventory) return;
    if (processed.has(profile)) return;
    const info = turnInfo.get(profile);
    const latest = id === latestMessageId();
    if (info ? info.id !== id : !latest) return;
    const pc = (info && info.pc) || (latest ? matchingCommit(id, assistant) : null);
    if (!assistant && !pc) return;
    if (assistant && latest && !pc && NS._pendingCombatCommit && !info) return;
    const s = ready(clone(profile.stat_data));
    if (assistant) {
      if (latest) NS._turnOpen = null;
      finishTurn(s, pc, info, latest);
      processBusiness(s,id,info?.order,info?.origin);
    } else applyCombat(s, pc);
    if (Array.isArray(profile.stat_data?.Inventory?.Collection) && Array.isArray(s.Inventory?.Collection)) {
      const nextCol = clone(s.Inventory.Collection);
      profile.stat_data.Inventory.Collection.splice(0, profile.stat_data.Inventory.Collection.length, ...nextCol);
    }
    if (profile.display_data?.Inventory && Array.isArray(s.Inventory?.Collection)) {
      profile.display_data.Inventory.Collection = clone(s.Inventory.Collection);
    }
    profile.stat_data = s;
    processed.set(profile, id);
    if (!assistant || !latest) return;
    consumeTurn();
    const epoch = _syncEpoch, chat = currentChatKey();
    const expectedCol = Array.isArray(s.Inventory?.Collection) ? clone(s.Inventory.Collection) : null;
    setTimeout(() => {
      if (_syncEpoch !== epoch || chat !== currentChatKey() || id !== latestMessageId()) return;
      try {
        const M = NS.getMvu?.();
        const stored = expectedCol && M?.getMvuData ? M.getMvuData({ type: 'message', message_id: id })?.stat_data?.Inventory?.Collection : null;
        if (expectedCol && Array.isArray(stored)) {
          const expQty = new Map();
          for (const x of expectedCol) {
            if (!x || !x.id) continue;
            const k = String(x.uid || x.id);
            const q = x.qty == null ? 1 : Number(x.qty);
            expQty.set(k, (expQty.get(k) || 0) + (Number.isFinite(q) ? q : 0));
          }
          const gotQty = new Map();
          for (const x of stored) {
            if (!x || !x.id) continue;
            const k = String(x.uid || x.id);
            const q = x.qty == null ? 1 : Number(x.qty);
            gotQty.set(k, (gotQty.get(k) || 0) + (Number.isFinite(q) ? q : 0));
          }
          let mismatch = stored.length > expectedCol.length;
          if (!mismatch) {
            for (const [k, q] of gotQty.entries()) {
              if (q > (expQty.get(k) || 0)) { mismatch = true; break; }
            }
          }
          if (mismatch && typeof NS.saveState === 'function') {
            NS.saveState(clone(s));
          }
        }
      } catch (e) {
        console.warn('[2049] 回合后藏品数组复核失败', e);
      }
      refreshFromHost({});
    }, 0);
  }

  function beforeMessageUpdate(event) {
    const id = event?.message_id ?? turnInfo.get(event?.variables)?.id;
    if (!Number.isInteger(id) || !isAssistantMessage(id)) return;
    const raw = hostWin.SillyTavern?.getContext?.()?.chat?.[id];
    if (id === latestMessageId() && raw && event.swipe_id != null && Number(event.swipe_id) !== Number(raw.swipe_id ?? 0)) return;
    if (event?.variables) {
      if (event.variables.stat_data && !turnInfo.has(event.variables) && !processed.has(event.variables)) {
        const prevFloor = id > 0 ? NS.readFloor(id - 1) : null;
        if (prevFloor) guardModelWrites(event.variables, { stat_data: prevFloor }, id);
      }
      beforeHandled.add(event.variables);
    }
    updateProfile(event.variables, id, true);
  }

   
   
  let shapeCache = null, shapeSrc = null;
  function variableShape() {
    const build = NS.buildMvuZodSchema;
    if (typeof build !== 'function') return null;
    if (shapeCache && shapeSrc === build) return shapeCache;
     
    const node = d => new Proxy(d, { get(t, k) {
      if (k in t || typeof k === 'symbol' || k === 'then') return t[k];
      return (...a) => {
        if (k === 'nullable') return node({ ...t, nullable: true });
        if (k === 'nonnegative') return node({ ...t, min: 0 });
        if (k === 'min' || k === 'max') return node({ ...t, [k]: a[0] });
        return node(t);
      };
    } });
    const z = {
      object: s => node({ t: 'object', props: s || {} }), record: (_k, v) => node({ t: 'object', props: {}, rest: v }),
      array: v => node({ t: 'array', item: v }), number: () => node({ t: 'number' }), string: () => node({ t: 'string' }),
      boolean: () => node({ t: 'boolean' }), any: () => node({ t: 'any' }), unknown: () => node({ t: 'any' }),
      union: () => node({ t: 'strnum' })
    };
    const plain = d => {
      const out = Object.fromEntries(Object.keys(d).map(k => [k, d[k]]));
      if (out.props) out.props = Object.fromEntries(Object.entries(out.props).map(([k, v]) => [k, plain(v)]));
      for (const k of ['item', 'rest']) if (out[k]) out[k] = plain(out[k]);
      return out;
    };
    try { shapeCache = plain(build(z)); shapeSrc = build; } catch (_) { shapeCache = null; }
    return shapeCache;
  }
  const BAD = Symbol('bad');
  const EMPTY_RX = /^(?:无|没有|空|none|null|undefined|n\/a|-)?$/i;
  const pathParts = p => {
    const out = [];
    String(p ?? '').trim().replace(/^[\\"'` ]+(?!\])|[\\"'` ]+$/g, '').replace(/^\//, '')
      .replace(/\[\s*(?:"([^"]*)"|'([^']*)'|([^\]]*))\s*\]|([^.[\]\/]+)/g, (_, a, b, c, d) => { out.push(String(a ?? b ?? c ?? d).trim()); return ''; });
    if (['stat_data', 'status_current_variables'].includes(out[0])) out.shift();
    return out.filter(x => x !== '');
  };
  const getIn = (o, parts) => parts.reduce((v, k) => (v == null ? undefined : v[k]), o);
  function setIn(o, parts, v) {
    let cur = o;
    for (const [i, k] of parts.slice(0, -1).entries()) {
      if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
      cur = cur[k];
    }
    cur[parts.at(-1)] = v;
  }
  function shapeAt(parts) {
    let sh = variableShape();
    for (const k of parts) {
      if (!sh) return null;
      sh = sh.t === 'object' ? (Object.hasOwn(sh.props, k) ? sh.props[k] : sh.rest) : sh.t === 'array' ? sh.item : null;
    }
    return sh || null;
  }
  function parseArg(v) {
    if (typeof v !== 'string') return v;
    let t = v.trim();
    if (t === 'undefined') return undefined;
    try { return JSON.parse(t); } catch (_) {}
    if (/^[\[{]/.test(t)) {
       
      try {
        return JSON.parse(t.replace(/'((?:[^'\\]|\\.)*)'/g, (_, x) => JSON.stringify(x))
          .replace(/([{,]\s*)([A-Za-z_\u4e00-\u9fa5][\w\u4e00-\u9fa5]*)\s*:/g, '$1"$2":').replace(/,\s*([}\]])/g, '$1'));
      } catch (_) { return BAD; }
    }
    t = t.replace(/^[\\"'` ]+|[\\"'` ]+$/g, '');
    return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : t;
  }
  function parseClock(v, old) {
    const base = isObj(old) ? old : {};
    if (isObj(v)) {
      const out = { ...base };
      const names = { 年: ['年', '年份', 'year'], 月: ['月', '月份', 'month'], 日: ['日', '日期', 'day', '号'], 时: ['时', '小时', '点', 'hour'], 分: ['分', '分钟', 'minute'], 累计分钟: ['累计分钟'] };
      let any = false;
      for (const [k, list] of Object.entries(names)) for (const n of list) {
        const x = v[n] == null ? NaN : parseFloat(v[n]);
        if (Number.isFinite(x) && x >= 0) { out[k] = x; any = true; break; }
      }
      return any ? out : BAD;
    }
    const t = String(v ?? '').normalize('NFKC').trim();
    const out = { ...base };
    let any = false;
    const ymd = t.match(/(\d{4})\s*[-\/.年]\s*(\d{1,2})\s*[-\/.月]\s*(\d{1,2})/), md = !ymd && t.match(/(\d{1,2})\s*月\s*(\d{1,2})/);
    if (ymd) { Object.assign(out, { 年: +ymd[1], 月: +ymd[2], 日: +ymd[3] }); any = true; }
    else if (md) { Object.assign(out, { 月: +md[1], 日: +md[2] }); any = true; }
    const hm = t.match(/(\d{1,2})\s*[:点时]\s*(半|\d{1,2})?/);
    if (hm) {
      let h = +hm[1];
      if (/下午|晚上|傍晚|夜里|PM/i.test(t) && h < 12) h += 12;
      if (/凌晨|AM/i.test(t) && h === 12) h = 0;
      Object.assign(out, { 时: h, 分: hm[2] === '半' ? 30 : +(hm[2] || 0) }); any = true;
    }
    return any && (out.时 ?? 0) < 24 && (out.分 ?? 0) < 60 ? out : BAD;
  }
  const SKILL_STATES = [[/生效|激活|启动|开启|使用中|持续|active/i, '生效中'], [/冷却|cooldown|cd/i, '冷却中'], [/就绪|可用|待命|ready/i, '就绪']];
  const skillState = v => (SKILL_STATES.find(([rx]) => rx.test(String(v))) || [])[1];
  const isSkillPath = p => p[0] === 'Player' && p[1] === '角色构建' && ['特殊技能', '强化装具'].includes(p[2]);
  function coerce(sh, v, old, parts) {
    if (!sh || sh.t === 'any') return v;
    const key = parts.join('.');
    if (key === 'World.绝对时间') return parseClock(v, old);
    if (v == null && isSkillPath(parts) && parts.length === 4 && ['number', 'string'].includes(sh.t)) return sh.t === 'number' ? 0 : parts[3] === 'state' ? '就绪' : BAD;
    if (v === null || v === undefined) return sh.nullable ? null : sh.t === 'array' ? [] : sh.rest ? {} : BAD;
    if (sh.t === 'number' || sh.t === 'strnum') {
      if (sh.t === 'strnum') return ['string', 'number'].includes(typeof v) ? v : BAD;
      let n = typeof v === 'boolean' ? Number(v) : typeof v === 'number' ? v : NaN;
      if (typeof v === 'string') {
        const m = v.normalize('NFKC').replace(/(\d),(?=\d{3})/g, '$1').match(/-?\d+(?:\.\d+)?/);
        n = m ? Number(m[0]) : EMPTY_RX.test(v.trim()) ? 0 : NaN;
        if (m && /分钟|min/i.test(v) && /Sec$|秒$/.test(parts.at(-1))) n *= 60;
      }
      if (!Number.isFinite(n)) return sh.nullable && typeof v === 'string' && EMPTY_RX.test(v.trim()) ? null : BAD;
      if (sh.min != null) n = Math.max(sh.min, n);
      if (sh.max != null) n = Math.min(sh.max, n);
      return n;
    }
    if (sh.t === 'boolean') {
      if (typeof v === 'boolean') return v;
      if (/^(?:true|是|已|有|1|yes|在|可用|允许|生效)/i.test(String(v))) return true;
      if (/^(?:false|否|未|无|0|no|不)/i.test(String(v))) return false;
      return BAD;
    }
    if (sh.t === 'string') {
      if (parts.at(-1) === 'state' && isSkillPath(parts)) return typeof v === 'boolean' ? (v ? '生效中' : '就绪') : skillState(v) || String(v);
      if (typeof v === 'string') return v;
      if (['number', 'boolean'].includes(typeof v)) return String(v);
      if (Array.isArray(v) && parts.at(-1) === '容量布局') return v.map(x => Array.isArray(x) ? x.join('x') : String(x)).join('|');
      if (Array.isArray(v) && v.every(x => typeof x === 'string')) return v.join('、');
      const label = isObj(v) && (v.名称 ?? v.name ?? v.描述 ?? v.desc);
      return typeof label === 'string' ? label : BAD;
    }
    if (sh.t === 'array') {
      const named = ['身体状况', '临时作战修正', '近期注射记录', '特长', '负面特质'].includes(parts.at(-1));
      const nameKey = ['特长', '负面特质'].includes(parts.at(-1)) ? 'name' : '名称';
      const wrap = x => named && typeof x === 'string' ? { [nameKey]: x.trim() } : x;
      if (typeof v === 'string') return EMPTY_RX.test(v.trim()) ? [] : v.split(named ? /[、,，;；]+/ : /$^/).map(x => x.trim()).filter(Boolean).map(wrap);
      if (Array.isArray(v)) return v.filter(x => x != null && x !== '').map(wrap);
      if (isObj(v)) {
        const vals = Object.entries(v);
        if (!vals.length) return [];
        const single = ['名称', 'name', 'id', '编号', '操作', '动作', 'title', '标题', '说明'].some(k => k in v)
          || (!named && vals.some(([k, x]) => !/^\d+$/.test(k) && !isObj(x)));
        return single ? [v] : vals.map(([k, x]) => isObj(x) ? (/^\d+$/.test(k) ? x : { 名称: k, ...x }) : /^\d+$/.test(k) ? wrap(x) : { 名称: k, 说明: String(x) });
      }
      return BAD;
    }
    if (sh.t === 'object') {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        const t = String(v).trim();
        if (isSkillPath(parts) && parts.length === 3) {
          const cur = isObj(old) ? old : {};
          if (typeof v === 'boolean') return { ...cur, state: v ? '生效中' : '就绪' };
          if (EMPTY_RX.test(t)) return sh.nullable ? null : BAD;
          return t.length <= 5 && skillState(t) ? { ...cur, state: skillState(t) } : { ...cur, name: t };
        }
        return EMPTY_RX.test(t) && (sh.rest || sh.nullable) ? (sh.nullable ? null : {}) : BAD;
      }
      if (Array.isArray(v)) {
        if (!v.length) return {};
        if (v.length === 1 && isObj(v[0]) && !sh.rest) v = v[0];
        else if (sh.rest && v.every(isObj)) v = Object.fromEntries(v.map((x, i) => [String(x.名称 ?? x.name ?? x.id ?? i), x]));
        else return BAD;
      }
      if (!isObj(v)) return BAD;
      const out = {};
      for (const [k, x] of Object.entries(v)) {
        const child = Object.hasOwn(sh.props, k) ? sh.props[k] : sh.rest;
        const r = coerce(child, x, old?.[k], parts.concat(k));
        if (r !== BAD) out[k] = r;
        else if (old && old[k] !== undefined && coerce(child, old[k], undefined, parts.concat(k)) !== BAD) out[k] = clone(old[k]);
      }
      return out;
    }
    return v;
  }
  const CLOCK_ALIAS = { 小时: '时', 点: '时', 分钟: '分', 年份: '年', 月份: '月', 日期: '日' };
  const SKILL_ALIAS = { 名称: 'name', 描述: 'desc', 效果: 'desc', 说明: 'desc', 状态: 'state', 冷却: 'cdSec', 冷却时间: 'cdSec', 冷却秒数: 'cdSec', 持续: 'durSec', 持续时间: 'durSec', 持续秒数: 'durSec', 剩余: 'activeRemainSec', 剩余时间: 'activeRemainSec', 剩余秒数: 'activeRemainSec', 持续剩余: 'activeRemainSec', 已冷却: 'cdElapsedSec', 已冷却秒数: 'cdElapsedSec' };
  function aliasPath(p) {
    if (p[0] === 'World' && ['时间', '当前时间', '日期', '当前日期', '日期时间'].includes(p[1])) p = ['World', '绝对时间', ...p.slice(2)];
    if (p[0] === 'World' && p[1] === '绝对时间' && CLOCK_ALIAS[p[2]]) p = ['World', '绝对时间', CLOCK_ALIAS[p[2]]];
    if (p[0] === 'Player' && ['特殊技能', '强化装具'].includes(p[1])) p = ['Player', '角色构建', ...p.slice(1)];
    if (p[0] === 'Player' && ['增益状态', '状态', '身体状态', '增益', '减益'].includes(p[1])) p = ['Player', '身体状况', ...p.slice(2)];
    if (isSkillPath(p) && SKILL_ALIAS[p[3]]) p = [...p.slice(0, 3), SKILL_ALIAS[p[3]], ...p.slice(4)];
    return p;
  }
  const dotted = p => p.map((k, i) => /^[\w\u4e00-\u9fa5]+$/.test(k) ? (i ? '.' : '') + k : `["${k}"]`).join('');
   
  const asArg = v => JSON.stringify(v === undefined ? null : v);
   
  function healState(stat) {
    const sh = variableShape();
    if (!sh || !isObj(stat)) return;
    for (const [k, child] of Object.entries(sh.props)) {
      if (!isObj(stat[k])) continue;
      const fixed = coerce(child, stat[k], stat[k], [k]);
      if (fixed !== BAD && !same(fixed, stat[k])) stat[k] = fixed;
    }
  }
  function normalizeCommands(stat, list) {
    if (!variableShape() || !isObj(stat)) return [];
    healState(stat);
    if (list.some(cmd => String(cmd?.args?.[0] ?? '').includes('安全屋') || String(cmd?.args?.[0] ?? '').includes('财务与保障'))) seedLease(stat);
    const sim = clone(stat), dropped = [];
    const drop = cmd => { dropped.push(String(cmd.full_match || cmd.type)); return false; };
    const kept = list.filter(cmd => {
      if (!cmd || !Array.isArray(cmd.args) || !cmd.args.length) return true;
      const type = cmd.type === 'remove' || cmd.type === 'unset' ? 'delete' : cmd.type === 'assign' ? 'insert' : cmd.type;
      const raw = pathParts(cmd.args[0]);
      if (!raw.length || raw.some(k => k.startsWith('_'))) return true;
      const p = aliasPath(raw);
      const skip = !shapeAt([p[0]]);
      if (skip) return true;
      if (p.join('\n') !== raw.join('\n')) cmd.args[0] = dotted(p);
      const old = getIn(sim, p), sh = shapeAt(p);
      if (type === 'set') {
        const src = cmd.args.at(-1);
         
        const v = sh?.t === 'string' && typeof src === 'string' && /^\s*['"][^'"]*['"]\s*$/.test(src) ? src.trim().slice(1, -1) : parseArg(src);
         
        if (v === BAD) return true;
        const r = coerce(sh, v, old, p);
        if (r === BAD) return drop(cmd);
        cmd.args = [cmd.args[0], asArg(r)];
        setIn(sim, p, clone(r) ?? null);
      } else if (type === 'add') {
        const d = parseArg(cmd.args[1]);
        const isNum = sh ? sh.t === 'number' || sh.t === 'strnum' : typeof old === 'number' || (typeof old === 'string' && /^-?\d+(?:\.\d+)?$/.test(old.trim()));
        if (p.join('.') === 'World.绝对时间' || p.join('.') === 'World.绝对时间.累计分钟' || (p[1] === '绝对时间' && p.length === 3)) {
          const unit = { 日: 1440, 时: 60, 分: 1 }[p[2]] || 1, n = parseFloat(d), t = getIn(sim, ['World', '绝对时间']);
          if (!Number.isFinite(n) || n < 0 || !validClock(t)) return drop(cmd);
          let advance=Math.round(n*unit);
          if(['月','年'].includes(p[2])){
            if(!Number.isSafeInteger(n))return drop(cmd);
            const month=Number(t.月)-1+n*(p[2]==='年'?12:1);
            const day=Math.min(t.日,new Date(Date.UTC(t.年,month+1,0)).getUTCDate());
            advance=Date.UTC(t.年,month,day,t.时,t.分)/60000-minutesOf(t);
          }
          if(!Number.isSafeInteger(advance)||!Number.isFinite(new Date((minutesOf(t)+advance)*60000).getTime()))return drop(cmd);
          const next = fromMinutes(minutesOf(t) + advance, (Number(t.累计分钟) || 0) + advance);
          cmd.type = 'set'; cmd.args = ['World.绝对时间', asArg(next)];
          setIn(sim, ['World', '绝对时间'], next);
          return true;
        }
        if (Array.isArray(old) || (sh && sh.t === 'array')) {
          const r = coerce(sh || { t: 'array' }, d, old, p);
          if (r === BAD) return drop(cmd);
          const next = (Array.isArray(old) ? clone(old) : []).concat(r);
          cmd.type = 'set'; cmd.args = [cmd.args[0], asArg(next)];
          setIn(sim, p, next);
          return true;
        }
        if (!isNum) return old == null && !sh ? true : drop(cmd);
        const n = Number(String(d).match(/-?\d+(?:\.\d+)?/)?.[0]);
        if (!Number.isFinite(n)) return drop(cmd);
        const r = coerce(sh || { t: 'number' }, (Number(old) || 0) + n, old, p);
        if (typeof old !== 'number' || r !== old + n) { cmd.type = 'set'; cmd.args = [cmd.args[0], asArg(r)]; }
        setIn(sim, p, r);
      } else if (type === 'insert') {
        const v = parseArg(cmd.args.at(-1));
        if (v === BAD) return true;
        if (sh && sh.t === 'array') {
          const r = coerce(sh, v, undefined, p);
          if (r === BAD) return drop(cmd);
          const next = (Array.isArray(old) ? clone(old) : []);
          const at = cmd.args.length > 2 ? Number(parseArg(cmd.args[1])) : NaN;
          next.splice(Number.isInteger(at) && at >= 0 ? at : next.length, 0, ...r);
          cmd.type = 'set'; cmd.args = [cmd.args[0], asArg(next)];
          setIn(sim, p, next);
        } else if (sh && sh.t === 'object') {
          const k = cmd.args.length > 2 ? String(parseArg(cmd.args[1])) : null;
          const r = coerce(sh, k == null ? v : { [k]: v }, old, p);
          if (r === BAD || r === null) return drop(cmd);
          const next = Object.assign({}, isObj(old) ? clone(old) : {}, r);
          cmd.type = 'set'; cmd.args = [cmd.args[0], asArg(next)];
          setIn(sim, p, next);
        }
      } else if (type === 'delete' && cmd.args.length > 1 && Array.isArray(old)) {
        const k = parseArg(cmd.args[1]);
        const i = typeof k === 'number' ? k : old.findIndex(x => x === k || [x?.名称, x?.name, x?.id, x?.wId, x?.uid, x?.opId, x?.标题].filter(v => v != null).includes(isObj(k) ? k.名称 ?? k.name ?? k.标题 : k));
        if (!(i >= 0 && i < old.length)) return drop(cmd);
        const next = clone(old); next.splice(i, 1);
        cmd.type = 'set'; cmd.args = [cmd.args[0], asArg(next)];
        setIn(sim, p, next);
      } else if (type === 'delete' && sh && !sh.nullable && p.length === 1) return drop(cmd);
      return true;
    });
    if (kept.length !== list.length) list.splice(0, list.length, ...kept);
    if (dropped.length) { NS._lastDroppedWrites = dropped; try { console.warn('[FE2049] 无法识别的变量写入，已跳过：' + dropped.join(' | ')); } catch (_) {} }
    return dropped;
  }

  function dropPlayerCommands(_variables, list) {
    if (!Array.isArray(list) || !list.length) return;
    const id = latestMessageId();
    if (Number.isInteger(id) && !isAssistantMessage(id)) { list.splice(0, list.length); return; }
    if (!_variables || typeof _variables !== 'object') return;
    const removals = (root, key) => list.filter(cmd => {
      if (!['delete', 'remove', 'unset'].includes(cmd?.type)) return false;
      const p = pathParts(cmd.args?.[0] ?? '');
      return p[0] === root && p[1] === key && (p.length === 3 || (p.length === 2 && cmd.args.length > 1));
    }).length;
    const contactsRemoved = removals('Social', '通讯录'), weaponsRemoved = removals('Inventory', 'Weapons');
    let dropped = [];
    try { dropped = normalizeCommands(_variables.stat_data, list) || []; } catch (err) { try { console.warn('[FE2049] 变量写入纠正失败', err); } catch (_) {} }
    const paths = new Set();
    for (const cmd of list) {
      const path = cmd?.path ?? cmd?.args?.[0] ?? cmd?.params?.[0];
       
      if (typeof path !== 'string') continue;
      const key = path.trim().replace(/^['"/]|['"]$/g,'')
        .replace(/\[['"]([^'"\]]+)['"]\]/g,'.$1').replaceAll('/','.').replace(/^\./,'').replace(/^stat_data\./,'');
      paths.add(key);
      if (key === 'Player.财务与保障.安全屋') {
        let val = cmd.value ?? cmd.args?.at(-1);
        if (typeof val === 'string') { try { val = JSON.parse(val); } catch { continue; } }
        if (typeof val?.当前在屋内 === 'boolean') paths.add(key+'.当前在屋内');
      }
    }
    paths.dropped = dropped;
    paths.contactsRemoved = contactsRemoved;
    paths.weaponsRemoved = weaponsRemoved;
    explicitPaths.set(_variables,paths);
  }

  function onUpdateEnded(variables, previous, hasBeforeEvent) {
    const id = latestMessageId();
    const assistant = isAssistantMessage(id);
    if (variables?.stat_data && previous?.stat_data && assistant) guardModelWrites(variables, previous, id);
    const ranBefore = !!(variables && beforeHandled.has(variables));
    if (variables?.stat_data) {
      if (!hasBeforeEvent || !ranBefore || !assistant) updateProfile(variables, id, assistant);
      return;
    }
    if (ranBefore || _syncingClock) return;
     
    const s = NS.getState();
    if (!s) return;
    const pc = Number.isInteger(id) ? matchingCommit(id, assistant) : NS._pendingCombatCommit;
    const prevFloor = Number.isInteger(id) && id > 0 ? NS.readFloor(id - 1) : null;
    const prevMin = Number(prevFloor?.World?.绝对时间?.累计分钟);
    const info = { id, prevMin: Number.isFinite(prevMin) && prevFloor !== null ? prevMin : Number(s.Economy?.lastProcessedAt) || 0, vitals: vitalsOf(prevFloor) };
    let dirty = finishTurn(s, pc, info, true);
    if (assistant && Array.isArray(s.FieldState?.办理事项) && s.FieldState.办理事项.length) {
      processBusiness(s, id, null, prevFloor?.FieldState);
      dirty = true;
    }
    if (dirty) {
      _syncingClock = true;
      try { NS.saveState(s); } finally { NS.flushSave().finally(() => { _syncingClock = false; }); }
    }
    consumeTurn();
    NS.publish(s);
  }

  

  NS.settleMissedTurn = () => {
    const t = NS._turnOpen, id = latestMessageId();
    if (!t || t.chat !== currentChatKey() || id !== Number(t.msgId) + 1 || !isAssistantMessage(id)) return false;
    NS._turnOpen = null;
    onUpdateEnded(null, null, false);
    return true;
  };

   
  NS.mvuTurn = { normalizeCommands, guardModelWrites, finishTurn, processBusiness, applyCombat, settleHealth, settleReputation, settleCommissionBoard, SCRIPT_OWNED: SCRIPT_OWNED.map(p => p.join('.')) };

  const mount = () => {
    const eventOn = NS.hostApi('eventOn');
    const eventOff = NS.hostApi('eventRemoveListener') || NS.hostApi('eventOff');
    if (Array.isArray(NS._mvuEventUnsubs)) NS._mvuEventUnsubs.forEach(fn => { try { fn(); } catch (_) {} });
    NS._mvuEventUnsubs = [];
    const bindEv = (evName, fn) => {
      if (!evName || !eventOn) return;
      try {
        eventOn(evName, fn);
        if (eventOff) NS._mvuEventUnsubs.push(() => eventOff(evName, fn));
      } catch (_) {}
    };
    if (eventOn) {
      const M = NS.getMvu();
      const before = M?.events?.BEFORE_MESSAGE_UPDATE;
      bindEv(M?.events?.COMMAND_PARSED || 'mag_command_parsed', dropPlayerCommands);
      bindEv(M?.events?.VARIABLE_UPDATE_ENDED || 'mag_variable_update_ended',
        (variables, previous) => onUpdateEnded(variables, previous, !!before));
      if (before) bindEv(before, beforeMessageUpdate);
      const te = NS.hostObj('tavern_events');
      if (te) {
        bindEv(te.CHAT_CHANGED, () => {
          try { hostWin.__FE2049_LAST_OPENING_RECEIPT__ = null; } catch (_) {}
          NS._cachedUserTurn = null;
          NS.maybeSeedFloor0Mvu?.();
          refreshFromHost({ clearCache: true, resetPending: true });
        });
        bindEv(te.GENERATION_STOPPED, () => {
          NS.dropPendingTurn();
          NS._cachedUserTurn = null;
        });
        bindEv(te.MESSAGE_SWIPED, () => { NS.maybeSeedFloor0Mvu?.(); refreshFromHost({ resetPending: true }); });
        bindEv(te.MESSAGE_DELETED, () => {
           
          const pc = NS._turnGenerating ? NS._pendingCombatCommit : null;
          const chat = hostWin.SillyTavern?.getContext?.()?.chat;
          refreshFromHost({ resetPending: true });
          if (pc && Array.isArray(chat) && chat[Number(pc.msgId)]?.is_user && Number(pc.msgId) === chat.length - 1) NS._pendingCombatCommit = pc;
        });
      }
    }
    return NS._mvuSchemaStatus;
  };

  function startTurnEvents(){
    mount();
    if (!NS.getMvu()?.events) {
      const wait = NS.hostApi('waitGlobalInitialized');
      if(wait) Promise.resolve(wait('Mvu')).then(()=>{mount();NS.maybeSeedFloor0Mvu?.();}).catch(console.warn);
      else NS.hostApi('eventOn')?.('global_Mvu_initialized',mount);
    }
  }
  if (NS.hostApi) startTurnEvents();
  else hostWin.addEventListener?.('fe2049:access-ready', startTurnEvents, { once: true });
})();

}
}
export const bundle="fe2049_core.js";export const bundleVer="97784f0863";