{
const __feHost=(()=>{try{return window.parent&&window.parent!==window&&window.parent.document?window.parent:window;}catch(_){return window;}})();
const __feRun=String(__feHost.__FE2049_LOADER_RUN_ID__||"standalone");
const __feDone=(__feHost.__FE2049_LOADED_BUNDLES__=__feHost.__FE2049_LOADED_BUNDLES__||{});
if(__feDone["fe2049_armory.js"]!==__feRun){
__feDone["fe2049_armory.js"]=__feRun;


(function () {
  const hostWin = (function () {
    try { if (window.parent && window.parent.document) return window.parent; } catch (_) {}
    return window;
  })();
  const doc = hostWin.document;
  const NS = (hostWin.FRONTLINE_2049 = hostWin.FRONTLINE_2049 || {});

   
  const SLOT_ORDER = ['muzzle', 'barrel', 'gas', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'];
  const SLOT_NAME = { muzzle: '枪口', barrel: '枪管', gas: '导气', handguard: '护木', underbarrel: '前握', side: '战术', mount: '镜桥', optic: '光学', optic_aux: '副镜', grip: '后握', stock: '枪托', mag: '弹匣' };
  const UP_SLOTS = ['optic', 'optic_aux', 'mount', 'gas', 'side', 'muzzle'];
  const SLOT_META = SLOT_ORDER.reduce((acc, sl) => { acc[sl] = { id: sl, name: SLOT_NAME[sl], up: UP_SLOTS.includes(sl) }; return acc; }, {});

  const SYS_SLOTS = {
    AR: ['muzzle', 'barrel', 'gas', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    AR10: ['muzzle', 'barrel', 'gas', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    QBZ: ['muzzle', 'barrel', 'gas', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    AK: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    SVD: ['muzzle', 'handguard', 'optic', 'stock', 'mag'],
    SKS: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'stock', 'mag'],
    VAL: ['handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    SMG: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    PPSH: ['muzzle', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'stock', 'mag'],
    P90: ['muzzle', 'barrel', 'side', 'optic', 'optic_aux', 'mag'],
    AUG: ['muzzle', 'barrel', 'side', 'optic', 'optic_aux', 'mag'],
    FAL: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    SAIGA: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    EBR: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    MP7: ['muzzle', 'underbarrel', 'side', 'optic', 'optic_aux', 'stock', 'mag'],
    VECTOR: ['muzzle', 'barrel', 'underbarrel', 'side', 'optic', 'optic_aux', 'stock', 'mag'],
    SCAR: ['muzzle', 'barrel', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    BOLT: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'mount', 'optic', 'optic_aux', 'stock', 'mag'],
    BULLPUP: ['muzzle', 'side', 'optic', 'optic_aux', 'mag'],
    SHOT: ['muzzle', 'barrel', 'side', 'optic', 'optic_aux', 'stock', 'mag'],
    PUMP: ['muzzle', 'barrel', 'stock', 'mag'],
    LMG: ['muzzle', 'barrel', 'handguard', 'underbarrel', 'side', 'optic', 'optic_aux', 'grip', 'stock', 'mag'],
    PISTOL: ['barrel', 'muzzle', 'optic', 'side', 'mag', 'stock'],
    REVOLVER: ['barrel']
  };
  const FIXED_RAIL_SYS = ['SCAR', 'MP7', 'VECTOR', 'BULLPUP', 'SHOT', 'PISTOL', 'P90', 'AUG', 'EBR'];

   
  const B = (v, h, e, s, hp, r, c, m) => ({ vRec: v, hRec: h, ergo: e, stab: s, hip: hp, range: r, cells: c, magMax: m });
  const PLATFORMS = {
     
    'MPL-1':          { sys: 'PISTOL', th: '9mm', mg: 'p9', b: B(64, 66, 91, 64, 79, 50, 1, 16), kg: 0.72, noise: 69, tier: 1 },
    'G26-X':          { sys: 'PISTOL', th: '9mm', mg: 'p9', b: B(52, 50, 88, 54, 78, 45, 1, 17), kg: 0.62, noise: 70, tier: 1 },
    'G18C Gen6':      { sys: 'PISTOL', th: '9mm', mg: 'p9', b: B(44, 46, 89, 48, 80, 40, 1, 17), kg: 0.68, noise: 71, tier: 1 },
    'P365-Flux49':    { sys: 'PISTOL', th: '9mm', mg: 'p9', b: B(62, 60, 85, 62, 80, 70, 2, 21), kg: 0.72, noise: 70, brace: true, tier: 1 },
    'M49-Magnum':     { sys: 'REVOLVER', th: null, mg: null, b: B(28, 42, 70, 58, 65, 65, 2, 6), kg: 1.4, noise: 90, tier: 1 },
    'VPO-135M':       { sys: 'PPSH', th: '9mm', mg: 'ppsh', b: B(56, 52, 76, 55, 82, 75, 3, 35), kg: 3.6, noise: 76, tier: 1 },
    'PP-19-01M':      { sys: 'SMG', th: '9mm', mg: 'mpx', b: B(68, 66, 82, 64, 78, 95, 3, 30), kg: 2.9, noise: 72, tier: 1 },
    'OP-SKS':         { sys: 'SKS', th: '762R', mg: 'sks', b: B(54, 58, 64, 66, 52, 340, 4, 10), kg: 3.8, noise: 84, tier: 1 },
    'AK-29M':         { sys: 'AK', th: '762R', mg: 'ak', b: B(52, 50, 60, 64, 58, 360, 5, 30), kg: 3.4, noise: 84, tier: 1 },
    'AK-74M3':        { sys: 'AK', th: '545', mg: 'ak545', b: B(62, 60, 64, 66, 60, 380, 5, 30), kg: 3.3, noise: 82, tier: 1 },
    'M700 PCR':       { sys: 'BOLT', th: '762N', mg: 'b762', b: B(46, 62, 56, 80, 32, 820, 6, 5), kg: 4.9, noise: 92, tier: 1 },
    'MP-155 Ultima':  { sys: 'SHOT', th: '12g', mg: 'tube12', b: B(44, 56, 72, 60, 83, 42, 5, 6), kg: 3.2, noise: 92, tier: 1 },
    'M4-Super90':     { sys: 'SHOT', th: '12g', mg: 'tube12', b: B(42, 55, 68, 62, 82, 45, 5, 7), kg: 3.8, noise: 92, tier: 1 },
    'KS-23M4':        { sys: 'PUMP', th: '23', mg: 'ks23', b: B(24, 40, 52, 56, 75, 35, 4, 4), kg: 3.9, noise: 95, tier: 1 },

     
    'FN-57 Mk5':      { sys: 'PISTOL', th: '57', mg: 'p57', b: B(74, 76, 90, 68, 76, 80, 1, 20), kg: 0.62, noise: 72, tier: 2 },
    'HK45CT':         { sys: 'PISTOL', th: '45', mg: 'p45', b: B(58, 64, 86, 66, 76, 55, 1, 10), kg: 0.78, noise: 67, tier: 2 },
    'MP7A5':          { sys: 'MP7', th: '46', mg: 'mp7', b: B(74, 72, 84, 68, 82, 135, 2, 30), kg: 1.9, noise: 72, tier: 2 },
    'QCQ-241':        { sys: 'SMG', th: '9mm', mg: 'mpx', b: B(76, 75, 83, 68, 81, 105, 3, 30), kg: 2.4, noise: 70, tier: 2 },
    'MPX-SD':         { sys: 'SMG', th: '9mm', mg: 'mpx', b: B(80, 78, 79, 72, 79, 115, 3, 30), kg: 2.6, noise: 68, tier: 2 },
    'MP5SD6':         { sys: 'SMG', th: '9mm', mg: 'mpx', b: B(82, 80, 78, 74, 80, 110, 3, 30), kg: 3.1, noise: 56, tier: 2 },
    'FN P90 TR':      { sys: 'P90', th: '57', mg: 'p90', b: B(78, 74, 82, 66, 85, 145, 3, 50), kg: 2.6, noise: 74, tier: 2 },
    'AK-12M2':        { sys: 'AK', th: '545', mg: 'ak545', b: B(69, 68, 70, 70, 64, 400, 5, 30), kg: 3.4, noise: 81, tier: 2 },
    'M4A4-49':        { sys: 'AR', th: '556', mg: 'stanag', b: B(70, 69, 74, 68, 66, 380, 4, 30), kg: 2.9, noise: 80, tier: 2 },
    'MK18-49':        { sys: 'AR', th: '556', mg: 'stanag', b: B(64, 66, 82, 63, 76, 290, 3, 30), kg: 2.7, noise: 82, tier: 2 },
    'K16A3':          { sys: 'AR', th: '556', mg: 'stanag', b: B(71, 72, 75, 66, 66, 350, 4, 30), kg: 2.8, noise: 80, tier: 2 },
    'AUG A4':         { sys: 'AUG', th: '556', mg: 'aug', b: B(70, 71, 73, 72, 74, 430, 4, 30), kg: 3.3, noise: 80, tier: 2 },
    'QBZ-241':        { sys: 'QBZ', th: '58', mg: 'qbz', b: B(66, 68, 72, 69, 62, 420, 4, 30), kg: 3.0, noise: 80, tier: 2 },
    'QBZ-242C':       { sys: 'QBZ', th: '58', mg: 'qbz', b: B(61, 63, 80, 63, 72, 310, 3, 30), kg: 2.7, noise: 82, tier: 2 },
    'SA58 OSW':       { sys: 'FAL', th: '762N', mg: 'fal', b: B(42, 48, 62, 60, 60, 420, 4, 20), kg: 3.9, noise: 87, tier: 2 },
    'Saiga-12K-030':  { sys: 'SAIGA', th: '12g', mg: 'saiga', b: B(48, 54, 66, 60, 81, 48, 5, 8), kg: 3.6, noise: 93, tier: 2 },
    'RPK-49':         { sys: 'AK', th: '762R', mg: 'ak', b: B(56, 54, 45, 72, 46, 520, 6, 75), kg: 4.8, noise: 86, tier: 2 },
    'VSSM Vintorez':  { sys: 'VAL', th: null, mg: 'val', b: B(72, 74, 68, 76, 60, 240, 5, 10), kg: 2.6, noise: 38, tier: 2 },
    'QBU-241':        { sys: 'QBZ', th: '58', mg: 'qbz', b: B(70, 73, 60, 80, 48, 680, 5, 20), kg: 4.2, noise: 84, tier: 2 },

     
    'Vector-49':      { sys: 'VECTOR', th: '9mm', mg: 'vec', b: B(78, 66, 81, 64, 84, 95, 3, 30), kg: 2.7, noise: 70, tier: 3 },
    'HK-437':         { sys: 'AR', th: '556', mg: 'stanag', b: B(72, 73, 73, 72, 66, 390, 4, 30), kg: 3.1, noise: 80, tier: 3 },
    'MCX Spear-LT':   { sys: 'AR', th: '556', mg: 'stanag', b: B(74, 72, 78, 70, 74, 350, 4, 30), kg: 2.9, noise: 79, tier: 4 },
    'Mk47 Resolute':  { sys: 'AR', th: '762R', mg: 'ak', b: B(62, 64, 68, 68, 62, 410, 5, 30), kg: 3.3, noise: 83, tier: 3 },
    'SIG-49 Spear-C': { sys: 'AR', th: '65', mg: 'm65', b: B(62, 64, 66, 70, 60, 480, 4, 30), kg: 3.4, noise: 84, tier: 4 },
    'ASM Val':        { sys: 'VAL', th: null, mg: 'val', b: B(76, 74, 74, 68, 74, 200, 4, 20), kg: 2.5, noise: 36, tier: 4 },
    'SCAR-H Mk22':    { sys: 'SCAR', th: '762N', mg: 'scar', b: B(54, 60, 60, 72, 54, 560, 5, 20), kg: 3.6, noise: 86, tier: 3 },
    'Mk46 Mod 2':     { sys: 'LMG', th: '556', mg: 'belt556', b: B(66, 62, 46, 74, 54, 560, 6, 100), kg: 5.8, noise: 87, tier: 3 },
     
    'ASH-12.7M':      { sys: 'BULLPUP', th: '127s', mg: 'ash', b: B(38, 46, 54, 60, 62, 190, 4, 20), kg: 6.2, noise: 76, tier: 4 },
    'Mk14 Mod 1 EBR': { sys: 'EBR', th: '762N', mg: 'ebr', b: B(52, 58, 52, 78, 48, 660, 6, 20), kg: 5.1, noise: 88, tier: 4 },
    'SR-25M4':        { sys: 'AR10', th: '762N', mg: 'ar10', b: B(64, 70, 56, 80, 44, 740, 5, 20), kg: 4.4, noise: 86, tier: 4 },
    'SVCh-49':        { sys: 'SVD', th: '76254', mg: 'svd', b: B(58, 62, 60, 78, 46, 780, 5, 15), kg: 4.3, noise: 88, tier: 4 },
    'XM250-L':        { sys: 'LMG', th: '65', mg: 'belt', b: B(60, 58, 40, 74, 48, 620, 6, 100), kg: 6.2, noise: 88, tier: 4 },
    'ORSIS-T5000M':   { sys: 'BOLT', th: '338', mg: 'b338', b: B(48, 68, 48, 86, 28, 1100, 6, 5), kg: 6.5, noise: 96, tier: 4 },
    'AXMC-49':        { sys: 'BOLT', th: '338', mg: 'b338', b: B(46, 66, 44, 88, 25, 1180, 6, 5), kg: 6.8, noise: 96, tier: 4 },
    'KSVK-49':        { sys: 'BULLPUP', th: '127', mg: 'ksvk', b: B(24, 46, 26, 84, 15, 1400, 7, 5), kg: 12.5, noise: 99, tier: 4 }
  };

  const ARCH_FALLBACK = { ar: 'HK-437', qbz: 'QBZ-242C', ak: 'AK-29M', smg: 'MPX-SD', pistol: 'FN-57 Mk5', dmr: 'SR-25M4', sniper: 'AXMC-49', shotgun: 'M4-Super90', lmg: 'XM250-L' };
  function platformOf(w) {
    const id = typeof w === 'string' ? w : w && w.platformId;
    if (PLATFORMS[id]) return Object.assign({ id }, PLATFORMS[id]);
    const fb = ARCH_FALLBACK[(w && w.archetype) || ''];
    return fb ? Object.assign({ id: fb }, PLATFORMS[fb]) : null;
  }

  

  const PARTS = {};
  const P = (slot, id, name, price, kg, m, fit, vis, x) => {
    const ext = x || {};
    const tier = ext.tier || (ext.craft ? 1 : price === 0 ? 1 : price >= 3200 ? 3 : price >= 600 ? 2 : 1);
    PARTS[id] = Object.assign({ id, slot, name, tier, price, kg, m: m || {}, fit: fit || {}, vis: vis || {} }, ext, { tier });
  };
  const R3 = { bottom: true, side: true, top: true };

   
  const TH = {
    '556': ['5.56', 'WEST_AR'], '65': ['6.5', 'WEST_AR'], '762N': ['7.62N', 'WEST_AR'],
    '58': ['5.8', 'EAST_QBZ'], '545': ['5.45', 'WARSAW_AK'], '762R': ['7.62', 'WARSAW_AK'], '76254': ['7.62R', 'WARSAW_AK'],
    '9mm': ['9mm', 'INDEP'], '45': ['.45', 'INDEP'], '57': ['5.7', 'INDEP'], '46': ['4.6', 'INDEP'],
    '338': ['.338', 'INDEP'], '127': ['12.7', 'INDEP'], '127s': ['12.7s', 'WARSAW_AK']
  };
  const RIFLE_TH = ['556', '65', '762N', '58', '545', '762R', '76254'];
  RIFLE_TH.forEach(t => {
    const [L, tag] = TH[t], big = t === '762N' || t === '76254' ? 1.1 : 1, isAK = t === '762R' || t === '76254' || t === '545';
    P('muzzle', `mz_${t}_flash`, isAK ? 'AK 斜口' : 'A2 消焰器', isAK ? 260 : 320, 0.06, isAK ? { v: 3, n: -1 } : { n: -2 }, { th: [t] }, { k: isAK ? 'slant' : 'flash' }, { tier: 1, tag, w: 1, h: 1, note: `${L} 制式螺纹接口；${isAK ? '斜切泄气口压制连射上跳。' : '五开槽鸟笼结构抑制枪口焰。'}` });
    P('muzzle', `mz_${t}_trident`, '三叉消焰器', 520, 0.05, { n: -4, e: 1 }, { th: [t] }, { k: 'birdcage' }, { tier: 1, tag, w: 1, h: 1, note: `${L} 开口式三叉消焰器，轻量化且夜间消焰优秀。` });
    P('muzzle', `mz_${t}_comp`, 'HC-1 补偿器', Math.round(980 * big), 0.12, { h: 9, v: 3, n: 4 }, { th: [t] }, { k: 'comp' }, { tier: 2, tag, w: 1, h: 1, note: `${L} 精密侧向开孔水平补偿器，压制横跳效果显著。` });
    P('muzzle', `mz_${t}_brake`, 'MB-2 制退器', Math.round(1100 * big), 0.14, { v: 11, h: 4, e: -2, n: 8 }, { th: [t] }, { k: 'brake' }, { tier: 2, tag, w: 1, h: 1, note: `${L} 双室竞赛级制退器，大幅削减垂直后坐但侧向音浪明显。` });
    P('muzzle', `mz_${t}_spark`, 'EX-0 防爆口', 1400, 0.1, { n: -4, h: 2 }, { th: [t] }, { k: 'flash' }, { tier: 2, tag, w: 1, h: 1, note: `${L} 无火花防爆膛口，在石化厂与油泵区射击不会引燃泄漏油气。` });
    P('muzzle', t === '58' ? 'qbz_muzzle_supp' : `mz_${t}_supp`, 'QD-S 消音器', Math.round(2400 * big), 0.44, { n: -40, vel: 2, v: 5, e: -6, s: -2, c: 1 }, { th: [t] }, { k: 'supp', len: Math.round(178 * big) }, { tier: 2, tag, w: 2, h: 1, note: `${L} 战术快拆多腔消音筒，兼顾消声与轻度控枪增益。` });
    P('muzzle', `mz_${t}_heavy`, 'HD-S 消音器', Math.round(2950 * big), 0.56, { n: -46, vel: 2, v: 6, e: -8, s: -3, c: 1 }, { th: [t] }, { k: 'supp', len: Math.round(214 * big), r: 21 }, { tier: 3, tag, w: 2, h: 1, note: `${L} 重型多腔全焊消音筒，极低声压特征但明显增加枪口惯性。` });
    P('muzzle', `mz_${t}_ti_brake`, 'Ti-3 制退器', Math.round(2600 * big), 0.09, { v: 13, h: 7, e: 1, n: 6 }, { th: [t] }, { k: 'brake' }, { tier: 3, tag, w: 1, h: 1, note: `${L} 钛合金切削三室竞赛制退器，极轻质量下提供顶级后坐控制。` });
    P('muzzle', `mz_${t}_hux`, 'HUX-Ti 消音器', Math.round(5000 * (big > 1 ? 1.12 : 1)), 0.34, { n: -38, v: 9, h: 5, e: -3, vel: 2, c: 1 }, { th: [t] }, { k: 'supp', len: Math.round(166 * big), r: 18 }, { tier: 3, tag, w: 2, h: 1, note: `${L} 3D 打印钛合金直通气流消音器，几乎无火药燃气回吹且控枪极佳。` });
  });
  ['9mm', '45', '57', '46'].forEach(t => {
    const [L] = TH[t];
    P('muzzle', `mz_${t}_none`, '螺纹护帽', 0, 0, {}, { th: [t] }, { k: 'none' }, { tier: 1, note: `${L} 原厂螺纹保护帽。` });
    P('muzzle', `mz_${t}_comp`, '紧凑补偿口', 640, 0.06, { v: 6, h: 3, n: 4 }, { th: [t] }, { k: 'comp' }, { tier: 2, tag: 'INDEP', w: 1, h: 1, note: `${L} 低矮型双孔手枪/微冲补偿器。` });
    P('muzzle', `mz_${t}_supp`, '微声消音管', 1900, 0.28, { n: -38, e: -3, v: 3, c: 1 }, { th: [t] }, { k: 'supp', len: 150, r: 15 }, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: `${L} 轻量化微声铝管消音器。` });
    P('muzzle', `mz_${t}_ti9`, 'Ti-9 短消音', 3200, 0.16, { n: -36, v: 6, e: -1 }, { th: [t] }, { k: 'supp', len: 122, r: 14 }, { tier: 3, tag: 'INDEP', w: 1, h: 1, note: `${L} 钛合金模块化短消音，近战极低操枪损耗。` });
  });
  P('muzzle', 'mz_int', '一体微声罩', 0, 0, { n: -44 }, { sys: ['SMG'] }, { k: 'integral' }, { tier: 2, onlyIntegral: true, note: '随一体微声枪管集成的不可拆消音罩。' });
  ['338', '127', '127s'].forEach(t => {
    P('muzzle', `mz_${t}_brake`, 'MB-3 重制退', 1600, 0.4, { v: 14, h: 6, n: 10 }, { th: [t] }, { k: 'brake' }, { tier: 2, tag: TH[t][1], w: 2, h: 1, note: `${TH[t][0]} 大口径三室重型制退器。` });
    P('muzzle', `mz_${t}_supp`, '大口径钛消音', 4600, 0.9, { n: -34, v: 6, e: -6, c: 1 }, { th: [t] }, { k: 'supp', len: 230, r: 24 }, { tier: 3, tag: TH[t][1], w: 2, h: 1, note: `${TH[t][0]} 钛合金一体车削重型消音筒，显著压低爆震声浪。` });
  });
  P('muzzle', 'mz_12g_cyl', '原厂收束', 0, 0, {}, { th: ['12g'] }, { k: 'none' }, { tier: 1, note: '12G 原厂圆柱收束膛口。' });
  P('muzzle', 'mz_12g_full', '全收束喉管', 420, 0.05, { r: 18, hp: -3 }, { th: ['12g'] }, { k: 'choke' }, { tier: 1, tag: 'INDEP', w: 1, h: 1, note: '收窄 12G 鹿弹散布，显著延长有效杀伤距离。' });
  P('muzzle', 'mz_12g_breach', '破门齿口', 680, 0.12, { e: -2, hp: 2 }, { th: ['12g'] }, { k: 'brake' }, { tier: 2, tag: 'INDEP', w: 1, h: 1, note: '锯齿状顶抵破门膛口，兼顾门锁破坏与贴身抵射防滑。' });
  P('muzzle', 'mz_12g_duck', '鸭嘴扩散口', 920, 0.14, { hp: 8, r: -10, h: 3 }, { th: ['12g'] }, { k: 'comp' }, { tier: 2, tag: 'INDEP', w: 1, h: 1, note: '横向宽扁收束喉管，将弹丸压为水平扇面清扫走廊。' });
  P('muzzle', 'mz_12g_supp', '12G 消音筒', 3600, 0.72, { n: -32, v: 5, e: -7, c: 1 }, { th: ['12g'] }, { k: 'supp', len: 196, r: 22 }, { tier: 3, tag: 'INDEP', w: 2, h: 1, note: '大容积偏心式 12G 霰弹专用消音筒。' });
  P('muzzle', 'mz_23_none', '原厂平口', 0, 0, {}, { th: ['23'] }, { k: 'none' }, { tier: 1, note: '23×75mm 原厂平口。' });
  P('muzzle', 'cr_muz_oilcan', '机滤消音罐', 650, 0.38, { n: -30, e: -14, s: -4, c: 1, rel: -8 }, { th: RIFLE_TH.concat(['9mm', '45', '57', '46']) }, { k: 'can', len: 120 }, { tier: 1, craft: true, w: 2, h: 1, note: '汽车机油滤清器车出螺纹接口改制，连打三个弹匣左右即会烧穿。' });
  P('muzzle', 'cr_muz_soup', '罐头制退器', 280, 0.1, { v: 6, h: 2, n: 10, rel: -4 }, { th: RIFLE_TH }, { k: 'brake' }, { tier: 1, craft: true, w: 1, h: 1, note: '厚铁罐开孔焊制的简易制退筒，耐用度一般。' });

   
  const bar = (sys, id, name, price, kg, m, len, x) => P('barrel', id, name, price, kg, m, { sys: [].concat(sys) }, Object.assign({ len }, (x && x.vis) || {}), x);
  bar('AR', 'ar_barrel_105', '10.5" 短突管', 1450, -0.35, { e: 12, hp: 10, c: -1, vel: -8, r: -20, v: -6, s: -5 }, 245, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: 'CQB 近战短管，牺牲初速换取极快转枪速度。' });
  bar('AR', 'ar_barrel_145', '14.5" 制式管', 1800, 0, {}, 335, { tier: 2, tag: 'WEST_AR', w: 4, h: 1, note: 'AR 系标准军规镀铬枪管。' });
  bar('AR', 'ar_barrel_16fl', '16" 凹槽轻重管', 3400, 0.15, { vel: 6, pen: 2, r: 16, v: 6, s: 7, e: -2 }, 380, { tier: 3, tag: 'WEST_AR', w: 4, h: 1, vis: { fluted: true }, note: '螺旋凹槽冷锻精膛管，散热快且大幅降低前重感。' });
  bar('AR', 'ar_barrel_185', '18.5" 冷锻重管', 2600, 0.55, { vel: 9, pen: 3, r: 30, v: 8, s: 10, e: -12, c: 1 }, 440, { tier: 2, tag: 'WEST_AR', w: 5, h: 1, vis: { heavy: true }, note: '加厚壁精确冷锻长管，弹道平直但明显沉重。' });
  bar('AR', 'cr_barrel_saw', '8.5" 锯短管', 380, -0.45, { e: 16, hp: 12, c: -1, vel: -14, r: -35, v: -10, s: -8, rel: -6 }, 195, { tier: 1, craft: true, w: 2, h: 1, note: '工坊砂轮手工截短的粗制短管，火光极大且精度下滑。' });
  bar('AR10', 'ar10_barrel_16', '16" 卡宾管', 2400, -0.3, { e: 8, r: -12, s: -4 }, 380, { tier: 2, tag: 'WEST_AR', w: 4, h: 1, note: 'AR-10 系机动卡宾枪管。' });
  bar('AR10', 'ar10_barrel_20', '20" 精确管', 3200, 0, {}, 480, { tier: 2, tag: 'WEST_AR', w: 5, h: 1, note: 'AR-10 原厂 20 英寸重型精膛管。' });
  bar('AR10', 'ar10_barrel_22', '22" 凹槽重管', 4600, 0.4, { vel: 6, pen: 2, r: 14, s: 8, e: -8 }, 530, { tier: 3, tag: 'WEST_AR', w: 5, h: 1, vis: { fluted: true }, note: '竞赛级不锈钢凹槽长管，专精超远距首发命中。' });
  bar('QBZ', 'qbz_barrel_115', '11.5" 短突管', 1300, -0.3, { e: 10, hp: 8, c: -1, vel: -7, r: -18, v: -5, s: -4 }, 265, { tier: 2, tag: 'EAST_QBZ', w: 3, h: 1, note: 'QBZ 短卡宾机动枪管。' });
  bar('QBZ', 'qbz_barrel_145', '14.5" 制式管', 1600, 0, {}, 335, { tier: 2, tag: 'EAST_QBZ', w: 4, h: 1, note: '5.8mm 制式镀铬冷锻枪管。' });
  bar('QBZ', 'qbz_barrel_190', '19" 精准重管', 2500, 0.5, { vel: 9, pen: 3, r: 28, v: 8, s: 10, e: -11, c: 1 }, 455, { tier: 2, tag: 'EAST_QBZ', w: 5, h: 1, vis: { heavy: true }, note: 'QBU 精确射手重型长枪管。' });
  bar('AK', 'ak_barrel_10', '10" 短突管', 1100, -0.35, { e: 12, hp: 8, c: -1, vel: -9, r: -22, v: -6, s: -5 }, 230, { tier: 2, tag: 'WARSAW_AK', w: 3, h: 1, note: 'AK 短突击紧凑枪管。' });
  bar('AK', 'ak_barrel_145', '14.5" AK竞技管', 3300, 0.05, { vel: 4, pen: 1, r: 10, v: 5, h: 4, e: 4 }, 345, { tier: 3, tag: 'WARSAW_AK', w: 4, h: 1, vis: { fluted: true }, note: 'AK 竞赛自由浮置精车管，显著收敛连射散布。' });
  bar('AK', 'ak_barrel_16', '16.3" 原厂管', 1200, 0, {}, 380, { tier: 1, tag: 'WARSAW_AK', w: 4, h: 1, note: '华约制式 415mm 标准枪管。' });
  bar('AK', 'ak_barrel_20', '20" RPK 重管', 2100, 0.6, { vel: 8, pen: 2, r: 26, v: 8, s: 9, e: -12, c: 1 }, 470, { tier: 2, tag: 'WARSAW_AK', w: 5, h: 1, vis: { heavy: true }, note: 'RPK 加厚耐热持续压制枪管。' });
  bar('AK', 'cr_barrel_ak_saw', '8" 锯短 AK 管', 340, -0.5, { e: 15, hp: 10, c: -1, vel: -15, r: -38, v: -9, s: -8, rel: -6 }, 185, { tier: 1, craft: true, w: 2, h: 1, note: '手工截短的 AK 枪管，极易拉出巨大火球。' });
  bar('SKS', 'sks_barrel_20', 'SKS 20" 原厂管', 0, 0, {}, 400, { tier: 1, note: 'SKS 原厂 520mm 镀铬长枪管。' });
  bar('SKS', 'sks_barrel_16', 'SKS 16" 短管', 520, -0.35, { e: 10, hp: 8, r: -14, c: -1, v: -3 }, 310, { tier: 1, tag: 'WARSAW_AK', w: 4, h: 1, note: 'SKS 改短卡宾枪管，更利巷战机动。' });
  bar('SMG', 'smg_barrel_45', '4.5" 短枪管', 900, -0.15, { e: 8, hp: 6, r: -15, v: -4 }, 110, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '微冲近战超短枪管。' });
  bar('SMG', 'smg_barrel_65', '6.5" 制式管', 1100, 0, {}, 150, { tier: 1, tag: 'INDEP', w: 2, h: 1, note: '9mm 冲锋枪制式标准管。' });
  bar('SMG', 'smg_barrel_8sd', '8" 微声管', 2600, 0.35, { n: -30, vel: -6, r: -8, e: -6 }, 200, { tier: 2, tag: 'INDEP', w: 3, h: 1, integral: true, note: '泄压孔一体微声枪管，需搭配一体微声罩与 SD 护罩。' });
  bar('P90', 'p90_barrel_10', 'P90 10.4" 管', 0, 0, {}, 50, { tier: 2, note: 'P90 原厂紧凑型 5.7mm 枪管。' });
  bar('P90', 'p90_barrel_16', 'P90 16" 管', 1480, 0.25, { vel: 6, pen: 2, r: 22, v: 4, e: -5, c: 1 }, 140, { tier: 2, tag: 'INDEP', w: 3, h: 1, note: '民用/精确加长 16 英寸 P90 枪管，显著拔高穿甲初速。' });
  bar('AUG', 'aug_barrel_16', 'AUG 16" 管', 0, 0, {}, 170, { tier: 2, note: 'AUG A4 标准快拆 16 英寸枪管。' });
  bar('AUG', 'aug_barrel_20', 'AUG 20" 管', 1650, 0.35, { vel: 7, pen: 2, r: 24, v: 6, s: 7, e: -6, c: 1 }, 240, { tier: 2, tag: 'WEST_AR', w: 4, h: 1, vis: { heavy: true }, note: 'AUG 快拆 20 英寸重型精准长枪管。' });
  bar('FAL', 'fal_barrel_11', 'SA58 11" 管', 1750, -0.35, { e: 11, hp: 9, r: -18, v: -6, c: -1 }, 210, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: 'OSW 短突伞兵管，7.62×51 喷火器。' });
  bar('FAL', 'fal_barrel_16', 'SA58 16" 管', 0, 0, {}, 300, { tier: 2, note: 'SA58 OSW 原厂平衡战斗枪管。' });
  bar('FAL', 'fal_barrel_21', 'SA58 21" 管', 2200, 0.48, { vel: 7, pen: 2, r: 26, v: 8, s: 9, e: -9, c: 1 }, 400, { tier: 2, tag: 'WEST_AR', w: 5, h: 1, vis: { heavy: true }, note: '全长 FAL 制式重管，中远距弹道稳健。' });
  bar('SAIGA', 'saiga_barrel_340', 'Saiga 340管', 0, 0, {}, 270, { tier: 2, vis: { r: 12 }, note: 'Saiga-12K 原厂 340mm 紧凑霰弹管。' });
  bar('SAIGA', 'saiga_barrel_430', 'Saiga 430管', 1420, 0.32, { r: 18, v: 4, s: 4, e: -5, c: 1 }, 360, { tier: 2, tag: 'WARSAW_AK', w: 4, h: 1, vis: { r: 12 }, note: '030 长管套件，大幅提升独头弹与鹿弹有效射程。' });
  bar('EBR', 'ebr_barrel_18', 'EBR 18" 战管', 3800, 0.15, { vel: 5, pen: 2, r: 12, v: 5, s: 6, e: 2 }, 380, { tier: 3, tag: 'WEST_AR', w: 5, h: 1, vis: { fluted: true }, note: 'Mk14 Mod 1 重型精锻比赛枪管，兼顾近中距灵活度。' });
  bar('EBR', 'ebr_barrel_22', 'EBR 22" 长管', 0, 0, {}, 460, { tier: 2, note: 'M14 全尺寸 22 英寸精密枪管。' });
  bar('VECTOR', 'vec_barrel_55', '5.5" 原厂管', 0, 0, {}, 120, { tier: 1, note: 'Vector 原厂短枪管。' });
  bar('VECTOR', 'vec_barrel_65', '6.5" 加长管', 900, 0.12, { r: 12, v: 3, e: -3 }, 150, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '加长枪管套筒，略增初速与可控性。' });
  bar('SCAR', 'scar_barrel_13', '13" CQC 管', 2200, -0.3, { e: 9, r: -14, v: -5 }, 40, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: 'SCAR-H 快拆近战短枪管。' });
  bar('SCAR', 'scar_barrel_16', '16" 制式管', 2500, 0, {}, 110, { tier: 2, tag: 'WEST_AR', w: 4, h: 1, note: 'SCAR-H 原厂 16 英寸标准管。' });
  bar('SCAR', 'scar_barrel_20', '20" 精确管', 3400, 0.45, { vel: 7, pen: 2, r: 20, s: 8, e: -9, c: 1 }, 210, { tier: 3, tag: 'WEST_AR', w: 5, h: 1, note: 'SCAR-H Mk20 精确射手重管。' });
  bar('BOLT', 'bolt_barrel_20', 'M700 20" 管', 1800, -0.5, { e: 8, r: -12, vel: -4 }, 470, { tier: 2, tag: 'INDEP', w: 5, h: 1, vis: { r: 9 }, note: '紧凑战术重型栓动管，便于山地机动与载具携行。' });
  bar('BOLT', 'bolt_barrel_26', '26" 精密管', 4800, 0, {}, 620, { tier: 2, tag: 'INDEP', w: 6, h: 1, vis: { r: 9.5, fluted: true }, note: '标准 26 英寸精密冷锻狙击枪管。' });
  bar('BOLT', 'bolt_barrel_30', '30" 凹槽长管', 7200, 0.7, { vel: 7, pen: 3, r: 16, s: 6, e: -8, c: 1 }, 700, { tier: 3, tag: 'INDEP', w: 7, h: 1, vis: { r: 10, fluted: true }, note: '超长比赛级凹槽枪管，压榨极远距存速与穿甲。' });
  bar('SHOT', 'sg_barrel_14', '14" 破门短管', 1400, -0.4, { e: 10, hp: 6, r: -20 }, 290, { tier: 2, tag: 'INDEP', w: 3, h: 1, vis: { r: 12 }, note: 'CQB 破门用缩短霰弹枪管。' });
  bar('SHOT', 'sg_barrel_185', '18.5" 制式管', 1500, 0, {}, 380, { tier: 1, tag: 'INDEP', w: 4, h: 1, vis: { r: 12 }, note: '12G 半自动霰弹标准枪管。' });
  bar('PUMP', 'ks_barrel_std', '原厂 510 管', 0, 0, {}, 400, { tier: 1, vis: { r: 14 }, note: 'KS-23 原厂重壁线膛管。' });
  bar('PUMP', 'ks_barrel_short', '短截破门管', 900, -0.6, { e: 12, hp: 8, r: -25 }, 270, { tier: 2, tag: 'INDEP', w: 3, h: 1, vis: { r: 14 }, note: '锯短重管套件，转枪更快但散布显著扩大。' });
  bar('LMG', 'lmg_barrel_16', '16" 突击管', 3200, -0.6, { e: 10, r: -12, s: -5 }, 330, { tier: 3, tag: 'WEST_AR', w: 4, h: 1, note: '伞兵短型快换重管，降低机枪前重。' });
  bar('LMG', 'lmg_barrel_20', '20" 制式重管', 3600, 0, {}, 430, { tier: 2, tag: 'WEST_AR', w: 5, h: 1, vis: { r: 8.5, heavy: true }, note: '持续连射用高热容标准机枪管。' });
  bar('PISTOL', 'pis_barrel_std', '原厂枪管', 0, 0, {}, 0, { tier: 1, note: '手枪原厂冷锻枪管。' });
  bar('PISTOL', 'pis_barrel_thread', '螺纹延长管', 680, 0.03, { r: 4 }, 16, { tier: 2, tag: 'INDEP', w: 1, h: 1, thread: true, note: '前置外螺纹延长枪管，用于转接补偿器或消音器。' });
  bar('PISTOL', 'pis_barrel_comp', '竞赛开孔管', 920, 0.05, { v: 6, h: 3, n: 3 }, 26, { tier: 2, tag: 'INDEP', w: 1, h: 1, thread: true, note: '带膛口泄压孔的竞赛延长枪管，支持继续加装枪口件。' });
  bar('REVOLVER', 'rev_barrel_4', '4" 短枪管', 600, -0.25, { e: 10, r: -18 }, 110, { tier: 1, tag: 'INDEP', w: 2, h: 1, note: '便于隐藏携带的短转轮管。' });
  bar('REVOLVER', 'rev_barrel_6', '6" 原厂管', 0, 0, {}, 165, { tier: 1, note: '.44 Magnum 原厂标准枪管。' });
  bar('REVOLVER', 'rev_barrel_8', '8.4" 狩猎管', 900, 0.3, { r: 22, v: 6, e: -8 }, 225, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '长行程重管，充分释放马格南药量。' });

   
  P('gas', 'ar_gas_fsp', 'A2 准星箍', 0, 0, {}, { sys: ['AR', 'AR10'] }, { k: 'fsp' }, { tier: 1, note: '传统固定 A 字准星导气座。' });
  P('gas', 'ar_gas_low', 'LP 低导气箍', 380, -0.05, { e: 1 }, { sys: ['AR', 'AR10'] }, { k: 'low' }, { tier: 1, low: true, tag: 'WEST_AR', w: 1, h: 1, note: '低轮廓微型导气箍，兼容纤细浮置长护木。' });
  P('gas', 'ar_gas_adj', 'ADJ 三档阀', 720, 0.02, { h: 4 }, { sys: ['AR', 'AR10'] }, { k: 'adj' }, { tier: 2, low: true, tag: 'WEST_AR', w: 1, h: 1, note: '三档可调消音导气阀，装消音器连射时减少火药燃气倒灌。' });
  P('gas', 'ar_gas_ti', 'Ti-Adj 导气阀', 2800, -0.04, { h: 7, v: 4, e: 2 }, { sys: ['AR', 'AR10'] }, { k: 'adj' }, { tier: 3, low: true, tag: 'WEST_AR', w: 1, h: 1, note: '钛合金精密微调导气座，最大化消音射击平顺度与操控。' });
  P('gas', 'qbz_gas_std', '原厂低导气', 0, 0, {}, { sys: ['QBZ'] }, { k: 'low' }, { tier: 1, low: true, note: 'QBZ 原厂低轮廓导气座。' });
  P('gas', 'qbz_gas_adj', '华系可调阀', 680, 0.02, { h: 4 }, { sys: ['QBZ'] }, { k: 'adj' }, { tier: 2, low: true, tag: 'EAST_QBZ', w: 1, h: 1, note: '5.8mm 双档/三档可调消音导气阀。' });

   
  const hg = (sys, id, name, price, kg, m, vis, rails, x) => P('handguard', id, name, price, kg, m, { sys: [].concat(sys) }, vis, Object.assign({ rails }, x || {}));
  hg('AR', 'ar_hg_cqb', 'CF-10 短护木', 850, -0.2, { e: 8 }, { k: 'carbon', len: 175 }, R3, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '碳纤镂空短款浮置护木，极致减轻枪头惯性。' });
  hg('AR', 'ar_hg_ris', 'RIS-4 护木', 1250, 0.18, { h: 6, s: 6, e: -4 }, { k: 'quad', len: 265 }, R3, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: '四面皮卡汀尼重型导轨护木，稳固耐用。' });
  hg('AR', 'ar_hg_mlok', 'ML-13 护木', 1600, -0.1, { e: 5, h: 2 }, { k: 'mlok', len: 318 }, R3, { tier: 2, slim: true, tag: 'WEST_AR', w: 4, h: 1, note: '加长纤细 M-LOK 护木，需低轮廓导气箍。' });
  hg('AR', 'ar_hg_cf15', 'CF-15 浮置护木', 3600, -0.26, { e: 9, h: 5, s: 4 }, { k: 'carbon', len: 320 }, R3, { tier: 3, slim: true, tag: 'WEST_AR', w: 4, h: 1, note: '航空级碳纤维全浮置竞技护木，轻量且高刚度。' });
  hg(['AR', 'AR10', 'QBZ'], 'cr_hg_pipe', '水管护木', 180, 0.25, { e: -4, s: 2 }, { k: 'pipe', len: 240 }, { bottom: true }, { tier: 1, craft: true, w: 3, h: 1, note: '镀锌铁管与不锈钢喉箍改装护木，仅保留底部挂点。' });
  hg('AR10', 'ar10_hg_mlok13', 'ML-13 重护木', 1500, 0, {}, { k: 'mlok', len: 330 }, R3, { tier: 2, slim: true, tag: 'WEST_AR', w: 4, h: 1, note: '13 英寸 AR-10 标准 M-LOK 护木。' });
  hg('AR10', 'ar10_hg_mlok15', 'ML-15 长护木', 1900, 0.1, { h: 3, s: 2, e: -2 }, { k: 'mlok', len: 380 }, R3, { tier: 2, slim: true, tag: 'WEST_AR', w: 4, h: 1, note: '15 英寸精确射手加长 M-LOK 护木。' });
  hg('QBZ', 'qbz_hg_short', '短款 M-LOK', 900, -0.1, { e: 6 }, { k: 'mlok', len: 190 }, R3, { tier: 2, tag: 'EAST_QBZ', w: 2, h: 1, note: '华系短款铝合金 M-LOK 护木。' });
  hg('QBZ', 'qbz_hg_mlok', '制式 M-LOK', 1100, 0, {}, { k: 'mlok', len: 260 }, R3, { tier: 2, tag: 'EAST_QBZ', w: 3, h: 1, note: 'QBZ-241 原厂制式 M-LOK 护木。' });
  hg('QBZ', 'qbz_hg_long', 'Q-QUAD 护木', 1500, 0.15, { h: 6, s: 6, e: -5 }, { k: 'quad', len: 320 }, R3, { tier: 2, tag: 'EAST_QBZ', w: 4, h: 1, note: '加长四面皮轨重型护木。' });
  hg('QBZ', 'qbz_hg_cf', 'CF-QBZ 护木', 3400, -0.22, { e: 8, h: 4, s: 4 }, { k: 'carbon', len: 300 }, R3, { tier: 3, tag: 'EAST_QBZ', w: 4, h: 1, note: '碳纤维编织快拆浮置护木，显著提升据枪敏捷度。' });
  hg(['AK', 'SAIGA'], 'ak_hg_wood', '原厂木护木', 0, 0, {}, { k: 'wood', len: 160 }, {}, { tier: 1, note: '经典胡桃木上下护木，无战术挂点。' });
  hg(['AK', 'SAIGA'], 'ak_hg_poly', '聚酯护木', 380, -0.08, { e: 2 }, { k: 'poly', len: 160 }, { bottom: true }, { tier: 1, tag: 'WARSAW_AK', w: 2, h: 1, note: '散热聚合物护木，自带底部短导轨。' });
  hg(['AK', 'SAIGA'], 'ak_hg_zenit', '泽尼特中护木', 1400, 0.2, { h: 6, s: 6, e: -4 }, { k: 'zenit', len: 245 }, R3, { tier: 2, tag: 'WARSAW_AK', w: 3, h: 1, note: 'CNC 铝合金全包围四面轨护木，压枪稳定性显著增强。' });
  hg(['AK', 'SAIGA'], 'ak_hg_b30', 'B-30 护木', 2950, 0.26, { h: 8, v: 5, s: 8, e: -5 }, { k: 'zenit', len: 295 }, R3, { tier: 3, tag: 'WARSAW_AK', w: 4, h: 1, note: '加长型泽尼特 B-30 下护木，可直连 B-33 铰接轨盖。' });
  hg(['AK', 'SAIGA'], 'ak_hg_cf', 'CF-AK 护木', 3500, -0.2, { e: 8, h: 5, s: 3 }, { k: 'carbon', len: 270 }, R3, { tier: 3, tag: 'WARSAW_AK', w: 4, h: 1, note: '超轻碳纤维自由浮置 AK 护木，改善经典头重脚轻手感。' });
  hg('VAL', 'val_hg_std', '原厂聚酯护木', 0, 0, {}, { k: 'poly', len: 150 }, {}, { tier: 1, note: 'VAL/VSS 原厂纤薄隔热护木。' });
  hg('VAL', 'val_hg_b3', 'B-3 三面夹轨', 1180, 0.14, { h: 3, s: 3, e: -1 }, { k: 'quad', len: 170 }, R3, { tier: 2, tag: 'WARSAW_AK', w: 2, h: 1, note: '抱箍在一体微声筒上的三面导轨夹，解锁前握与战术灯挂点。' });
  hg('SKS', 'sks_hg_wood', '原厂桦木托', 0, 0, {}, { k: 'wood', len: 190 }, {}, { tier: 1, note: 'SKS 传统层压桦木枪身护木。' });
  hg('SKS', 'sks_hg_chassis', 'SKS 铝底盘', 1480, 0.1, { h: 5, s: 6, e: 4 }, { k: 'mlok', len: 260 }, R3, { tier: 2, tag: 'WARSAW_AK', w: 3, h: 1, note: '现代化 CNC 铝合金战术底盘护木，提供全套 M-LOK 挂点。' });
  hg('PPSH', 'ppsh_hg_steel', '散热钢罩', 0, 0, {}, { k: 'sd', len: 200 }, {}, { tier: 1, note: '冲压圆孔散热护套。' });
  hg('PPSH', 'ppsh_hg_rail', 'VPO 焊轨罩', 460, 0.14, { h: 2, s: 2, e: -2 }, { k: 'quad', len: 210 }, { bottom: true, side: true }, { tier: 1, tag: 'WARSAW_AK', w: 3, h: 1, note: '老城工坊焊接皮卡汀尼导轨的改装散热护罩。' });
  hg('FAL', 'fal_hg_std', '原厂塑钢护木', 0, 0, {}, { k: 'poly', len: 210 }, {}, { tier: 2, note: 'FAL 标准轻型隔热护木。' });
  hg('FAL', 'fal_hg_mlok', 'SA58 M-LOK', 1680, 0.12, { h: 6, s: 5, e: 2 }, { k: 'mlok', len: 245 }, R3, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: 'DSA 战术铝合金 M-LOK 护木，显著强化可控性。' });
  hg('EBR', 'ebr_hg_std', 'EBR 骨架护木', 0, 0, {}, { k: 'quad', len: 270 }, R3, { tier: 3, note: 'SAGE 原厂 CNC 铝合金模块化骨架护木。' });
  hg('EBR', 'ebr_hg_cf', 'CF-EBR 护木', 3400, -0.35, { e: 8, h: 3 }, { k: 'carbon', len: 280 }, R3, { tier: 3, tag: 'WEST_AR', w: 4, h: 1, note: '减重碳纤维侧板护木，缓解 EBR 重心前倾。' });
  hg('SVD', 'svd_hg_wood', '原厂木护木', 0, 0, {}, { k: 'wood', len: 200 }, {}, { tier: 1, note: '原厂实木通风护木。' });
  hg('SVD', 'svd_hg_poly', '黑色聚酯护木', 520, -0.1, { e: 2 }, { k: 'poly', len: 200 }, {}, { tier: 1, tag: 'WARSAW_AK', w: 3, h: 1, note: '现代聚合物轻量化护木。' });
  hg('SMG', 'smg_hg_k', 'KM-4 短护木', 600, -0.1, { e: 5 }, { k: 'mlok', len: 115 }, R3, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '紧凑 KeyMod 轻量化短护木。' });
  hg('SMG', 'smg_hg_mlok', '制式 M-LOK', 800, 0, {}, { k: 'mlok', len: 140 }, R3, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '冲锋枪制式铝合金 M-LOK 护木。' });
  hg('SMG', 'smg_hg_sd', 'SD 散热罩', 1400, 0.2, { n: -6, e: -3 }, { k: 'sd', len: 185 }, { side: true, top: true }, { tier: 2, needIntegral: true, tag: 'INDEP', w: 3, h: 1, note: '适配一体微声枪管的隔热防烫包裹护罩。' });
  hg('BOLT', 'bolt_hg_12', '12" 短浮置管', 2200, -0.3, { e: 4, s: -2 }, { k: 'tube', len: 300 }, R3, { tier: 2, tag: 'INDEP', w: 3, h: 1, note: '栓动底盘紧凑浮置护木管。' });
  hg('BOLT', 'bolt_hg_15', '15" 浮置管', 2600, 0, {}, { k: 'tube', len: 380 }, R3, { tier: 2, tag: 'INDEP', w: 4, h: 1, note: '栓动精密长款自由浮置护木管。' });
  hg('LMG', 'lmg_hg_quad', '四面轨护木', 1800, 0, {}, { k: 'quad', len: 250 }, R3, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: '机枪标配高强度四面皮轨护木。' });
  hg('LMG', 'lmg_hg_mlok', '轻量 M-LOK', 2100, -0.25, { e: 6, s: -2 }, { k: 'mlok', len: 270 }, R3, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: '减轻机枪前端重量的 M-LOK 导轨护木。' });

   
  const RAILED = ['AR', 'AR10', 'QBZ', 'SMG', 'SCAR', 'BOLT', 'FAL', 'EBR'];
  P('mount', 'mt_flat', '一体顶轨', 0, 0, {}, { sys: RAILED }, { k: 'flat' }, { tier: 1, rail: true, note: '原生铣削一体皮卡汀尼顶轨。' });
  P('mount', 'mt_riser', '增高镜桥', 460, 0.08, { s: 2, hp: -1 }, { sys: RAILED }, { k: 'riser' }, { tier: 1, rail: true, tag: 'WEST_AR', w: 1, h: 1, note: '快拆式 1.93 寸高架镜桥，兼容防毒面具与头戴夜视仪抵肩。' });
  P('mount', 'mt_canted', '45° 侧镜座', 680, 0.07, { hp: 4, e: -1 }, { sys: ['AR', 'AR10', 'QBZ', 'SCAR', 'BOLT', 'FAL', 'EBR'] }, { k: 'canted' }, { tier: 2, rail: true, tag: 'WEST_AR', w: 1, h: 1, note: '近距离交火时歪转枪身即可切用侧置红点瞄准。' });
  P('mount', 'ak_mount_none', '原厂无轨盖', 0, 0, {}, { sys: ['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'] }, { k: 'none' }, { tier: 1, rail: false, note: '无皮轨原生防尘盖，须加装镜桥方可使用光学瞄具。' });
  P('mount', 'ak_mount_dovetail', '燕尾镜桥', 520, 0.18, { e: -2 }, { sys: ['AK', 'VAL', 'SKS', 'SAIGA'] }, { k: 'dovetail' }, { tier: 1, rail: true, tag: 'WARSAW_AK', w: 1, h: 1, note: '华约标准侧装燕尾转皮卡汀尼镜桥。' });
  P('mount', 'ak_mount_dustrail', '铰接轨盖', 1250, 0.12, { e: -1, s: 2 }, { sys: ['AK', 'SAIGA', 'PPSH'] }, { k: 'dustrail' }, { tier: 2, rail: true, tag: 'WARSAW_AK', w: 2, h: 1, note: '带加强筋的铰接皮轨防尘盖，归零稳定性优于老式燕尾座。' });
  P('mount', 'ak_mount_b33', 'B-33 轨盖', 3200, 0.16, { e: 1, s: 5 }, { sys: ['AK', 'SAIGA'] }, { k: 'dustrail' }, { tier: 3, rail: true, tag: 'WARSAW_AK', w: 2, h: 1, note: '泽尼特 B-33 锁死式铰接轨盖，重度连射仍可严守归零。' });

   
  const NO_PIS = ['PISTOL', 'SVD', 'REVOLVER', 'PUMP'];
  P('optic', 'op_iron', '折叠机瞄', 0, 0.08, { e: 3 }, { notSys: NO_PIS }, { k: 'iron' }, { tier: 1, note: '原厂低轮廓折叠机械瞄具。' });
  P('optic', 'op_rds', '微红点', 980, 0.12, { e: -1, r: 2 }, { notSys: NO_PIS }, { k: 'rds' }, { tier: 1, tag: 'WEST_AR', w: 1, h: 1, note: '紧凑全封闭微型红点瞄具，视野开阔且几乎不挡侧视。' });
  P('optic', 'op_holo', '全息瞄具', 1900, 0.34, { e: -2, r: 5 }, { notSys: NO_PIS }, { k: 'holo' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '激光全息衍射分划，快速跟枪与大窗口容错俱佳。' });
  P('optic', 'op_prism', '3× 棱镜', 1600, 0.3, { e: -2, r: 9 }, { notSys: NO_PIS }, { k: 'prism' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '紧凑型蚀刻分划 3 倍棱镜，无电仍可瞄准。' });
  P('optic', 'op_25low', '2.5× 低矮镜', 1420, 0.28, { e: -1, r: 8, hp: 2 }, { notSys: NO_PIS }, { k: 'prism' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '低剖面短身 2.5 倍速瞄棱镜，兼具巷战响应与中距识别。' });
  P('optic', 'op_acog', 'ACOG 4×', 2500, 0.42, { e: -3, r: 15, s: 2 }, { notSys: NO_PIS }, { k: 'acog' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '光纤与氚管双照明 4 倍经典军规光学镜。' });
  P('optic', 'op_qmk', 'QMK 3×', 1800, 0.38, { e: -3, r: 12, s: 1 }, { notSys: NO_PIS }, { k: 'qmk' }, { tier: 2, tag: 'EAST_QBZ', w: 2, h: 1, note: '华系制式 3 倍测距弹道分划镜。' });
  P('optic', 'op_lpvo14', '1-4× 短速瞄', 2200, 0.42, { e: -2, r: 13, s: 2 }, { notSys: NO_PIS.concat(['MP7', 'VECTOR']) }, { k: 'lpvo' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '轻量化低倍率可变倍速瞄，贴近 1× 真倍率视野。' });
  P('optic', 'op_lpvo16', '1-6× LPVO', 2800, 0.48, { e: -2, r: 18, s: 3 }, { notSys: NO_PIS.concat(['MP7', 'VECTOR']) }, { k: 'lpvo' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '主流战术 1-6 倍可变倍率瞄具，兼顾室内与中远距。' });
  P('optic', 'ar_optic_lpvo18', '1-8× LPVO', 3400, 0.52, { e: -3, r: 22, s: 3 }, { notSys: NO_PIS.concat(['MP7', 'VECTOR']) }, { k: 'lpvo' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '前置分划 1-8 倍高精度速瞄镜。' });
  P('optic', 'op_holo_combo', '全息增倍一体', 4800, 0.56, { e: -3, r: 16, hp: 3, s: 2 }, { notSys: NO_PIS.concat(['MP7', 'VECTOR']) }, { k: 'holo' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 1, note: '集成快翻 3× 增倍模块的全息系统，切换近远零位移。' });
  P('optic', 'op_scope416', '4-16× 狙击镜', 4800, 0.78, { e: -5, r: 30, s: 5 }, { sys: ['AR', 'AR10', 'QBZ', 'SCAR', 'BOLT', 'BULLPUP', 'LMG', 'EBR', 'FAL'] }, { k: 'scope' }, { tier: 3, tag: 'WEST_AR', w: 3, h: 1, note: '精确射手与中远距狙击用 4-16 倍第一焦平面瞄镜。' });
  P('optic', 'op_scope525', '5-25× 远距镜', 7600, 0.95, { e: -7, r: 40, s: 6 }, { sys: ['BOLT', 'BULLPUP', 'AR10', 'SCAR', 'EBR'] }, { k: 'scope' }, { tier: 3, tag: 'WEST_AR', w: 3, h: 1, note: '千米级超远距高透光 5-25 倍战术镜，带零位锁定调节塔。' });
  P('optic', 'op_therm', '复合热成像', 9800, 0.62, { e: -6, r: 15 }, { notSys: ['PISTOL', 'REVOLVER', 'PUMP'] }, { k: 'therm' }, { tier: 3, tag: 'electronics', w: 2, h: 1, note: '可看穿普通烟幕与低光伪装，受热遮蔽烟和 EMP 干扰。' });
  P('optic', 'op_rh25', 'RH25 微热瞄', 14500, 0.36, { e: -4, r: 12, hp: 2 }, { notSys: ['PISTOL', 'REVOLVER', 'PUMP'] }, { k: 'therm' }, { tier: 3, tag: 'electronics', w: 1, h: 1, note: '旗舰超微型氧化钒热成像瞄具，体积仅掌心大小且响应极快。' });
  P('optic', 'op_pso', 'PSO-1 4×', 1300, 0.6, { e: -4, r: 20, s: 3 }, { sys: ['SVD', 'VAL'] }, { k: 'pso' }, { tier: 2, tag: 'WARSAW_AK', w: 2, h: 1, note: '华约经典侧装 4 倍测距瞄镜。' });
  P('optic', 'op_pis_iron', '原厂机瞄', 0, 0, {}, { sys: ['PISTOL'] }, { k: 'none' }, { tier: 1, note: '原厂三点荧光机械瞄具。' });
  P('optic', 'op_rmr', 'RMR 红点', 860, 0.05, { e: -1, r: 4, hp: 2 }, { sys: ['PISTOL'] }, { k: 'rmr' }, { tier: 1, tag: 'INDEP', w: 1, h: 1, note: '抗重后坐微型开放红点，适合手枪套筒直装。' });
  P('optic', 'op_sro', 'SRO 竞赛红点', 1350, 0.07, { r: 5, hp: 3 }, { sys: ['PISTOL'] }, { k: 'rmr' }, { tier: 2, tag: 'INDEP', w: 1, h: 1, note: '加大圆形视窗竞赛红点，连射追踪目标极稳。' });
  P('optic', 'cr_opt_binoc', '望远镜改瞄', 420, 0.5, { e: -6, r: 10, s: -2 }, { notSys: NO_PIS }, { k: 'binoc' }, { tier: 1, craft: true, w: 2, h: 1, note: '拆下半具望远镜以管箍固定，归零容易随磕碰跑偏。' });

   
  const AUX_MINI = ['prism', 'acog', 'qmk', 'lpvo', 'scope'], AUX_MAG = ['rds', 'holo'];
  P('optic_aux', 'aux_none', '无', 0, 0, {}, {}, { k: 'none' }, { tier: 1 });
  P('optic_aux', 'aux_mini', '顶置微红点', 860, 0.06, { e: -1, hp: 3 }, { optic: AUX_MINI }, { k: 'mini' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '安装在主镜镜环顶部的应急近战微红点。' });
  P('optic_aux', 'aux_canted_rmr', '45° 侧红点', 1080, 0.08, { e: -1, hp: 5 }, { optic: AUX_MINI }, { k: 'canted' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '与主镜并行斜置的 45° 快切副红点。' });
  P('optic_aux', 'aux_mag3', '3× 增倍镜', 1300, 0.3, { e: -2, r: 8 }, { optic: AUX_MAG }, { k: 'mag' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '侧翻式 3 倍增倍镜，配合全息或红点延伸中距识别。' });

   
  P('underbarrel', 'ub_none', '无', 0, 0, {}, {}, { k: 'none' }, { tier: 1 });
  P('underbarrel', 'ub_stop', '阻手器', 260, 0.04, { e: 6, h: 3 }, {}, { k: 'stop' }, { tier: 1, tag: 'WEST_AR', w: 1, h: 1, note: '低矮紧凑聚合物阻手器，提升贴手握持速度。' });
  P('underbarrel', 'ub_stub', '短截前握', 360, 0.08, { e: 4, v: 4 }, {}, { k: 'stub' }, { tier: 1, tag: 'WEST_AR', w: 1, h: 1, note: '短截型轻便垂直前握把。' });
  P('underbarrel', 'ar_fore_afg', 'AFG 斜握', 420, 0.12, { e: 7, h: 5 }, {}, { k: 'afg' }, { tier: 1, tag: 'WEST_AR', w: 1, h: 1, note: '符合自然腕角的前置斜角握把，兼顾转枪与横向控枪。' });
  P('underbarrel', 'ub_vfg', 'VFG 垂直握', 520, 0.14, { v: 9, s: 4, e: -2 }, {}, { k: 'vfg' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 2, note: '重型防滑竖握把，显著压制垂直上跳。' });
  P('underbarrel', 'ub_se5', 'SE-5 斜直握', 760, 0.09, { v: 6, h: 6, e: 4 }, {}, { k: 'afg' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '介于斜握与竖握之间的轻量复合握把，各项数值均衡。' });
  P('underbarrel', 'ub_rk2', 'RK-2 前握', 2400, 0.24, { v: 13, h: 7, s: 6, e: -4 }, {}, { k: 'vfg' }, { tier: 3, tag: 'WARSAW_AK', w: 1, h: 2, note: '泽尼特重型铝合金长前握，顶级垂直压枪利器。' });
  P('underbarrel', 'ub_sk1', 'SK-1 前握', 2600, 0.08, { v: 8, h: 8, e: 8 }, {}, { k: 'stub' }, { tier: 3, tag: 'WEST_AR', w: 1, h: 1, note: '航空铝镂空比赛级短前握，大幅优化操控速度与双轴抑跳。' });
  P('underbarrel', 'ub_bipod', '折叠两脚架', 980, 0.38, { e: -4, s: 8 }, { sys: ['AR', 'AR10', 'QBZ', 'AK', 'SCAR', 'BOLT', 'LMG', 'FAL', 'EBR'] }, { k: 'bipod' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '架设于掩体或地面时显著提升据枪稳定性。' });
  P('underbarrel', 'ub_m320', 'M320 榴弹', 3800, 1.3, { e: -14 }, { sys: ['AR', 'QBZ', 'AK', 'SCAR'] }, { k: 'gl' }, { tier: 3, tag: 'WEST_AR', w: 3, h: 2, note: '40mm 下挂单发榴弹发射器，可快速破除掩体。' });
  P('underbarrel', 'ub_shotty', '3发破门短喷', 2600, 1.1, { e: -12 }, { sys: ['AR', 'QBZ', 'AK'] }, { k: 'shotty' }, { tier: 3, tag: 'WEST_AR', w: 3, h: 1, note: '下挂 3 发 12G 破门短管霰弹附件。' });
  P('underbarrel', 'cr_ub_bike', '单车前握', 120, 0.16, { v: 5, e: 1 }, {}, { k: 'bike' }, { tier: 1, craft: true, w: 1, h: 2, note: '自行车橡胶把套配合喉箍硬拧而成。' });

   
  P('side', 'sd_none', '无', 0, 0, {}, {}, { k: 'none' }, { tier: 1 });
  P('side', 'sd_light', '战术灯', 620, 0.14, { hp: 4 }, { notSys: ['PISTOL'] }, { k: 'light' }, { tier: 1, tag: 'electronics', w: 1, h: 1, note: '高流明常亮战术强光手电。' });
  P('side', 'sd_strobe', '爆闪灯', 640, 0.15, { hp: 4 }, { notSys: ['PISTOL'] }, { k: 'strobe' }, { tier: 1, tag: 'electronics', w: 1, h: 1, note: '室内 12 米以内可用高频爆闪致盲对手。' });
  P('side', 'sd_laser', '可见激光', 760, 0.1, { hp: 14 }, { notSys: ['PISTOL'] }, { k: 'laser' }, { tier: 1, tag: 'electronics', w: 1, h: 1, note: '红绿可见激光盒，暗处与烟雾中会暴露光束轨迹。' });
  P('side', 'ar_dev_peq', 'PEQ 红外盒', 1650, 0.2, { hp: 16 }, { notSys: ['PISTOL'] }, { k: 'peq' }, { tier: 2, tag: 'electronics', w: 2, h: 1, note: '军规多频红外激光指示器，需配合夜视仪观察。' });
  P('side', 'sd_ngal', 'NGAL 激光盒', 3600, 0.14, { hp: 22, e: 2 }, { notSys: ['PISTOL'] }, { k: 'peq' }, { tier: 3, tag: 'electronics', w: 1, h: 1, note: '下一代超紧凑低特征红外/照明一体指示器，腰射极其精准。' });
  P('side', 'pis_dev_tlr', '手枪激光灯', 890, 0.12, { hp: 14 }, { sys: ['PISTOL'] }, { k: 'light' }, { tier: 2, tag: 'electronics', w: 1, h: 1, note: '下挂式手枪激光与照明一体模块。' });
  P('side', 'pis_dev_laser', '可见激光', 640, 0.07, { hp: 10 }, { sys: ['PISTOL'] }, { k: 'laser' }, { tier: 1, tag: 'electronics', w: 1, h: 1, note: '紧凑型手枪红点激光指示器。' });
  P('side', 'cr_sd_tape', '胶带手电', 90, 0.16, { hp: 3 }, {}, { k: 'tape' }, { tier: 1, craft: true, w: 1, h: 1, note: '工业胶带直接捆扎在护木上的民用强光手电。' });

   
  const AR_GRIP = ['AR', 'AR10', 'SMG', 'SCAR', 'LMG', 'FAL', 'EBR'];
  P('grip', 'gp_a2', 'A2 网纹握', 0, 0, {}, { sys: AR_GRIP }, { k: 'a2' }, { tier: 1, note: '原厂 A2 指槽聚合物后握把。' });
  P('grip', 'gp_k2', 'K2 竖握把', 680, -0.02, { e: 5, s: 3 }, { sys: AR_GRIP.concat(['QBZ']) }, { k: 'rubber' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '陡角度竖直化握把，适合短枪托紧凑贴身据枪姿势。' });
  P('grip', 'gp_skel', '镂空铝握', 560, -0.04, { e: 7, s: -2 }, { sys: AR_GRIP.concat(['QBZ']) }, { k: 'skel' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: 'CNC 镂空铝合金竞技握把，极致轻量化。' });
  P('grip', 'gp_rubber', '橡胶重握', 620, 0.06, { s: 7, v: 3, e: 2 }, { sys: AR_GRIP.concat(['QBZ']) }, { k: 'rubber' }, { tier: 2, tag: 'WEST_AR', w: 1, h: 1, note: '包胶减震握把，湿滑环境下仍能稳固操控。' });
  P('grip', 'gp_cfg', 'CF-G 竞赛握把', 2200, -0.05, { e: 9, s: 5, v: 3 }, { sys: AR_GRIP.concat(['QBZ', 'AK', 'VAL', 'SAIGA']) }, { k: 'skel' }, { tier: 3, tag: 'WEST_AR', w: 1, h: 1, note: '碳纤维一体成型防滑纹竞赛级后握把。' });
  P('grip', 'qbz_grip_std', '华系原握把', 0, 0, {}, { sys: ['QBZ'] }, { k: 'a2' }, { tier: 1, note: 'QBZ 原厂聚合物握把。' });
  P('grip', 'ak_grip_std', '原厂胶木握', 0, 0, {}, { sys: ['AK', 'VAL', 'SAIGA'] }, { k: 'ak' }, { tier: 1, note: '华约制式胶木/聚合物握把。' });
  P('grip', 'ak_grip_wood', '胡桃木握', 380, 0.03, { s: 2 }, { sys: ['AK', 'VAL', 'SAIGA'] }, { k: 'wood' }, { tier: 1, tag: 'WARSAW_AK', w: 1, h: 1, note: '老式胡桃木手工雕刻握把。' });
  P('grip', 'ak_grip_rk3', 'RK-3 握把', 520, -0.02, { e: 6, s: -1 }, { sys: ['AK', 'VAL', 'SAIGA'] }, { k: 'skel' }, { tier: 2, tag: 'WARSAW_AK', w: 1, h: 1, note: '泽尼特 RK-3 铝合金人体工学握把。' });
  P('grip', 'cr_grip_wrench', '扳手握把', 160, 0.12, { e: -3, s: 3, v: 2 }, { sys: AR_GRIP.concat(['QBZ', 'AK', 'VAL', 'SAIGA']) }, { k: 'wrench' }, { tier: 1, craft: true, w: 1, h: 2, note: '开口扳手柄缠胶带改造的粗糙后握把。' });

   
  const AR_STOCK = ['AR', 'AR10', 'SMG', 'LMG', 'SHOT', 'FAL', 'EBR'];
  P('stock', 'st_cap', '截短底盖', 120, -0.6, { e: 14, hp: 8, c: -1, v: -14, s: -28 }, { sys: ['AR', 'AR10', 'SMG', 'VECTOR'] }, { k: 'cap' }, { tier: 1, tag: 'WEST_AR', w: 1, h: 1, note: '移除枪托仅留缓冲管底盖，极限压缩携行尺寸。' });
  P('stock', 'st_skel', '骨架折托', 780, -0.3, { e: 10, hp: 5, c: -1, v: -8, s: -10 }, { sys: AR_STOCK.concat(['BOLT', 'MP7', 'VECTOR']) }, { k: 'skel' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 1, note: '轻量侧折铝合金骨架枪托。' });
  P('stock', 'st_mcx_skel', 'MCX 骨架折托', 2900, -0.22, { e: 11, s: 6, v: 4, c: -1 }, { sys: AR_STOCK.concat(['QBZ', 'AK', 'VAL', 'SAIGA', 'MP7', 'VECTOR']) }, { k: 'skel' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 1, note: 'MCX Spear 原厂极简钛销铰链折叠托，兼顾紧凑与高刚性。' });
  P('stock', 'st_ctr', 'CTR 战术托', 0, 0, {}, { sys: AR_STOCK }, { k: 'ctr' }, { tier: 1, note: '均衡型伸缩战术枪托。' });
  P('stock', 'st_sopmod', 'SOPMOD 托', 980, 0.12, { s: 4, v: 3, e: -2 }, { sys: AR_STOCK }, { k: 'sopmod' }, { tier: 2, tag: 'WEST_AR', w: 2, h: 2, note: '加宽贴腮面与电池仓伸缩托，抵肩舒适度高。' });
  P('stock', 'st_hydra', 'HYD 缓冲托', 2200, 0.35, { v: 12, h: 8, s: 11, e: -3 }, { sys: AR_STOCK.concat(['QBZ']) }, { k: 'hydra' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 2, note: '液压活塞减震缓冲管与重型枪托总成，大幅吸收连射后坐。' });
  P('stock', 'st_prs4', 'PRS Gen4 托', 3400, 0.45, { v: 10, h: 6, s: 15, e: -4 }, { sys: AR_STOCK.concat(['QBZ', 'BOLT']) }, { k: 'prec' }, { tier: 3, tag: 'WEST_AR', w: 3, h: 1, note: '可调贴腮高与底板长度的精确射手第四代重托。' });
  P('stock', 'st_are_red', 'ARE 红管托组', 4600, 0.18, { v: 14, h: 10, s: 8, e: 2 }, { sys: AR_STOCK.concat(['QBZ']) }, { k: 'hydra' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 1, note: '阳极氧化红竞技缓冲管配轻量化竞赛托，极低复进震动。' });
  P('stock', 'qbz_stock_std', '华系原厂托', 0, 0, {}, { sys: ['QBZ'] }, { k: 'ctr' }, { tier: 1, note: 'QBZ 原厂伸缩托。' });
  P('stock', 'qbz_stock_fold', '华系折叠托', 640, -0.15, { e: 6, c: -1, s: -4 }, { sys: ['QBZ'] }, { k: 'fold' }, { tier: 2, tag: 'EAST_QBZ', w: 2, h: 1, note: 'QBZ 侧折叠紧凑枪托。' });
  P('stock', 'ak_stock_wood', '原厂木托', 0, 0, {}, { sys: ['AK', 'SAIGA', 'SKS', 'PPSH'] }, { k: 'wood' }, { tier: 1, note: '原厂实木固定枪托。' });
  P('stock', 'ak_stock_fold', '侧折骨架托', 680, -0.25, { e: 8, hp: 4, c: -1, v: -5, s: -8 }, { sys: ['AK', 'VAL', 'SAIGA', 'SKS'] }, { k: 'fold' }, { tier: 2, tag: 'WARSAW_AK', w: 2, h: 1, note: '华约经典冲压钢侧折骨架托。' });
  P('stock', 'ak_stock_buffer', 'AK 缓冲转接', 1300, 0.2, { v: 4, s: 4, e: -2 }, { sys: ['AK', 'SAIGA', 'SKS'] }, { k: 'buffer' }, { tier: 2, tag: 'WARSAW_AK', w: 2, h: 2, note: '尾榫转 AR 缓冲管配伸缩托，安装后无法折叠。' });
  P('stock', 'ak_stock_pt3', 'PT-3 折叠托', 3200, 0.24, { v: 11, h: 7, s: 9, e: 1 }, { sys: ['AK', 'VAL', 'SAIGA'] }, { k: 'prec' }, { tier: 3, tag: 'WARSAW_AK', w: 2, h: 2, note: '泽尼特 PT-3 全向可调折叠精密托，贴腮高度与长度可无级调节。' });
  P('stock', 'val_stock_wire', 'VAL 折叠托', 0, 0, {}, { sys: ['VAL'] }, { k: 'wire' }, { tier: 1, note: 'ASM Val 原厂侧折管状枪托。' });
  P('stock', 'svd_stock_thumb', '原厂拇指托', 0, 0, {}, { sys: ['SVD', 'VAL'] }, { k: 'thumbhole' }, { tier: 1, note: 'VSS/SVD 经典木质拇指孔狙击托。' });
  P('stock', 'svd_stock_fold', '聚合物折托', 1100, -0.3, { e: 6, c: -1, s: -4 }, { sys: ['SVD'] }, { k: 'fold' }, { tier: 1, tag: 'WARSAW_AK', w: 2, h: 1, note: '空降型轻质聚合物侧折托。' });
  P('stock', 'smg_stock_wire', '钢丝伸缩托', 0, 0, {}, { sys: ['SMG', 'MP7'] }, { k: 'wire' }, { tier: 1, note: '冲锋枪原厂双轨钢丝伸缩托。' });
  P('stock', 'smg_stock_fold', '聚合物折托', 620, 0.1, { s: 5, v: 3, e: -2 }, { sys: ['SMG', 'VECTOR'] }, { k: 'fold' }, { tier: 1, tag: 'INDEP', w: 2, h: 1, note: '聚合物侧折抵肩托，稳定性优于钢丝托。' });
  P('stock', 'scar_stock_std', 'SCAR 折叠托', 0, 0, {}, { sys: ['SCAR'] }, { k: 'scar' }, { tier: 2, note: 'SCAR 原厂可调贴腮折叠托。' });
  P('stock', 'scar_stock_prs', 'SSR 狙击托', 1900, 0.4, { s: 10, v: 6, e: -6 }, { sys: ['SCAR'] }, { k: 'prec' }, { tier: 2, tag: 'WEST_AR', w: 3, h: 1, note: 'FN Mk20 SSR 重型精密狙击托。' });
  P('stock', 'bolt_stock_prec', '精密底盘托', 0, 0, {}, { sys: ['BOLT'] }, { k: 'prec' }, { tier: 2, note: '可调式重型精密狙击底盘托。' });
  P('stock', 'sg_stock_fixed', '固定喷子托', 520, 0.2, { s: 4, e: -2 }, { sys: ['SHOT'] }, { k: 'fixed' }, { tier: 1, tag: 'INDEP', w: 3, h: 1, note: '全长实心战术固定枪托，吸收重装鹿弹后坐。' });
  P('stock', 'ks_stock_wood', '原厂木托', 0, 0, {}, { sys: ['PUMP'] }, { k: 'wood' }, { tier: 1, note: 'KS-23 原厂桦木枪托。' });
  P('stock', 'ks_stock_fold', '上折金属托', 980, -0.4, { e: 8, c: -1, v: -6 }, { sys: ['PUMP'] }, { k: 'fold' }, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: '顶部折叠式紧凑金属托。' });
  P('stock', 'pis_brace_none', '无托', 0, 0, {}, { plat: ['P365-Flux49'] }, { k: 'none' }, { tier: 1 });
  P('stock', 'pis_brace_fold', 'Flux 微冲架', 1200, 0.35, { s: 14, v: 10, e: -6, c: 1 }, { plat: ['P365-Flux49'] }, { k: 'wire' }, { tier: 2, tag: 'INDEP', w: 2, h: 1, note: 'Flux 弹簧一键弹出微冲稳定托架。' });
  P('stock', 'cr_stock_pipe', '钢管焊托', 220, 0.6, { s: 4, v: 4, e: -4, rel: -2 }, { sys: ['AR', 'AR10', 'SMG', 'AK', 'QBZ', 'SKS', 'SAIGA', 'PPSH'] }, { k: 'pipe' }, { tier: 1, craft: true, w: 3, h: 1, note: '焊工手工拼焊的方钢管骨架托，沉重但抗造。' });

   
  const mag = (mg, id, name, price, kg, n, m, vis, x) => P('mag', id, name, price, kg, Object.assign({ mag: n }, m || {}), { mg: [].concat(mg) }, Object.assign({ n }, vis), Object.assign({ w: 1, h: n > 45 ? 2 : 1 }, x || {}));
  mag('stanag', 'mg_stanag_20', '20发短匣', 280, -0.06, 20, { e: 6 }, { k: 'stanag' }, { tier: 1, tag: 'WEST_AR' });
  mag('stanag', 'mg_stanag_30', '30发窗匣', 0, 0, 30, {}, { k: 'stanag' }, { tier: 1 });
  mag('stanag', 'mg_stanag_dual', '并联双匣', 520, 0.26, 30, { e: -2 }, { k: 'dual' }, { tier: 2, tag: 'WEST_AR', note: '胶带并联双弹匣，首次换弹时间减半。' });
  mag('stanag', 'mg_stanag_45', '45发长匣', 820, 0.14, 45, { e: -7 }, { k: 'stanag' }, { tier: 2, tag: 'WEST_AR' });
  mag('stanag', 'mg_stanag_60', '60发四排匣', 2400, 0.36, 60, { e: -9 }, { k: 'stanag' }, { tier: 3, tag: 'WEST_AR', h: 2, note: '四排交错紧凑供弹匣，压制火力翻倍且不易卡弹。' });
  mag('stanag', 'mg_stanag_100', '100发双鼓', 3600, 0.95, 100, { e: -22, rel: -3 }, { k: 'drum' }, { tier: 3, tag: 'WEST_AR', h: 2, w: 2 });
  mag('aug', 'mg_aug_30', 'AUG 30匣', 0, 0, 30, {}, { k: 'stanag' }, { tier: 2 });
  mag('aug', 'mg_aug_42', 'AUG 42匣', 860, 0.14, 42, { e: -6 }, { k: 'stanag' }, { tier: 2, tag: 'WEST_AR' });
  mag('m65', 'mg_65_20', '6.5 20匣', 0, 0, 20, { e: 4 }, { k: 'stanag' }, { tier: 2 });
  mag('m65', 'mg_65_30', '6.5 30匣', 420, 0.08, 30, {}, { k: 'stanag' }, { tier: 2, tag: 'WEST_AR' });
  mag('ar10', 'mg_ar10_20', '7.62 20匣', 0, 0, 20, {}, { k: 'box' }, { tier: 2 });
  mag('ar10', 'mg_ar10_10', '7.62 10匣', 320, -0.1, 10, { e: 6 }, { k: 'box' }, { tier: 1, tag: 'WEST_AR' });
  mag('ar10', 'mg_ar10_25', '7.62 25匣', 760, 0.1, 25, { e: -5 }, { k: 'box' }, { tier: 2, tag: 'WEST_AR' });
  mag('scar', 'mg_scar_20', 'SCAR 20匣', 0, 0, 20, {}, { k: 'box' }, { tier: 2 });
  mag('scar', 'mg_scar_30', 'SCAR 30匣', 880, 0.14, 30, { e: -6 }, { k: 'box' }, { tier: 2, tag: 'WEST_AR' });
  mag('fal', 'mg_fal_20', 'SA58 20匣', 0, 0, 20, {}, { k: 'box' }, { tier: 2 });
  mag('fal', 'mg_fal_30', 'SA58 30匣', 940, 0.18, 30, { e: -6 }, { k: 'box' }, { tier: 2, tag: 'WEST_AR' });
  mag('fal', 'mg_fal_50', 'SA58 50鼓', 3200, 0.72, 50, { e: -15, rel: -2 }, { k: 'drum' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 2 });
  mag('ebr', 'mg_ebr_20', 'EBR 20匣', 0, 0, 20, {}, { k: 'box' }, { tier: 2 });
  mag('ebr', 'mg_ebr_10', 'EBR 10匣', 360, -0.12, 10, { e: 6 }, { k: 'box' }, { tier: 1, tag: 'WEST_AR' });
  mag('ebr', 'mg_ebr_30', 'EBR 30匣', 1100, 0.22, 30, { e: -6 }, { k: 'box' }, { tier: 2, tag: 'WEST_AR' });
  mag('qbz', 'mg_qbz_20', '5.8 20匣', 260, -0.06, 20, { e: 6 }, { k: 'qbz' }, { tier: 1, tag: 'EAST_QBZ' });
  mag('qbz', 'mg_qbz_30', '5.8 30匣', 0, 0, 30, {}, { k: 'qbz' }, { tier: 1 });
  mag('qbz', 'mg_qbz_45', '5.8 45匣', 760, 0.15, 45, { e: -7 }, { k: 'qbz' }, { tier: 2, tag: 'EAST_QBZ' });
  mag('qbz', 'mg_qbz_75', '5.8 75鼓', 2600, 0.8, 75, { e: -18, rel: -3 }, { k: 'drum' }, { tier: 3, tag: 'EAST_QBZ', w: 2, h: 2 });
  mag('ak', 'mg_ak_30', '7.62 30匣', 0, 0, 30, {}, { k: 'ak' }, { tier: 1 });
  mag('ak', 'mg_ak_poly30', '7.62 塑匣', 320, -0.08, 30, { e: 2 }, { k: 'ak' }, { tier: 1, tag: 'WARSAW_AK' });
  mag('ak', 'mg_ak_45', 'RPK 45匣', 680, 0.2, 45, { e: -7 }, { k: 'ak' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('ak', 'mg_ak_75', '75发弹鼓', 2200, 0.95, 75, { e: -18, rel: -3 }, { k: 'drum' }, { tier: 3, tag: 'WARSAW_AK', w: 2, h: 2 });
  mag('ak545', 'mg_545_30', '5.45 30匣', 0, 0, 30, {}, { k: 'ak' }, { tier: 1 });
  mag('ak545', 'mg_545_45', '5.45 45匣', 740, 0.16, 45, { e: -6 }, { k: 'ak' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('ak545', 'mg_545_60', '60发四排匣', 2450, 0.34, 60, { e: -9 }, { k: 'ak' }, { tier: 3, tag: 'WARSAW_AK', h: 2, note: '5.45×39 四排 60 发弹匣，压制持久度远超常规弹匣。' });
  mag('ak545', 'mg_545_95', '5.45 95鼓', 3200, 0.9, 95, { e: -20, rel: -3 }, { k: 'drum' }, { tier: 3, tag: 'WARSAW_AK', w: 2, h: 2 });
  mag('sks', 'mg_sks_10', 'SKS 10仓', 0, 0, 10, {}, { k: 'box' }, { tier: 1 });
  mag('sks', 'mg_sks_20', 'SKS 20 匣', 460, 0.18, 20, { e: -3 }, { k: 'ak' }, { tier: 1, tag: 'WARSAW_AK', note: 'ProMag 改制 20 发快拆弹匣。' });
  mag('val', 'mg_val_10', 'Val 10匣', 0, 0, 10, { e: 3 }, { k: 'box' }, { tier: 2 });
  mag('val', 'mg_val_20', 'Val 20匣', 780, 0.12, 20, {}, { k: 'ak' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('val', 'mg_val_30', 'Val 30匣', 2400, 0.24, 30, { e: -5 }, { k: 'ak' }, { tier: 3, tag: 'WARSAW_AK', note: 'SR-3M 钢制 30 发扩容弹匣，显著缓解亚音速高射速续航焦虑。' });
  mag('svd', 'mg_svd_10', '10发原匣', 0, 0, 10, {}, { k: 'box' }, { tier: 1 });
  mag('svd', 'mg_svd_20', '20发长匣', 900, 0.18, 20, { e: -5 }, { k: 'box' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('ppsh', 'mg_ppsh_35', 'PPSh 35 匣', 0, 0, 35, {}, { k: 'smg' }, { tier: 1 });
  mag('ppsh', 'mg_ppsh_71', 'PPSh 71鼓', 2200, 0.85, 71, { e: -14, rel: -2 }, { k: 'drum' }, { tier: 3, tag: 'WARSAW_AK', w: 2, h: 2, note: '经典 71 发圆盘弹鼓，倾泻火力极度恐怖。' });
  mag('p90', 'mg_p90_50', 'P90 50匣', 0, 0, 50, {}, { k: 'box' }, { tier: 2, note: '水平顶置透明 50 发旋供弹匣。' });
  mag('mpx', 'mg_mpx_20', '9mm 20匣', 220, -0.05, 20, { e: 5 }, { k: 'smg' }, { tier: 1, tag: 'INDEP' });
  mag('mpx', 'mg_mpx_30', '9mm 30匣', 0, 0, 30, {}, { k: 'smg' }, { tier: 1 });
  mag('mpx', 'mg_mpx_41', '9mm 41匣', 560, 0.1, 41, { e: -5 }, { k: 'smg' }, { tier: 2, tag: 'INDEP' });
  mag('mpx', 'mg_mpx_50', '9mm 50鼓', 1800, 0.45, 50, { e: -12 }, { k: 'drum' }, { tier: 2, tag: 'INDEP', w: 2, h: 2 });
  mag('mp7', 'mg_mp7_20', '4.6 20匣', 0, 0, 20, { e: 3 }, { k: 'grip' }, { tier: 2 });
  mag('mp7', 'mg_mp7_40', '4.6 40匣', 640, 0.1, 40, { e: -4 }, { k: 'grip' }, { tier: 2, tag: 'INDEP' });
  mag('vec', 'mg_vec_17', '9mm 17匣', 0, 0, 17, { e: 4 }, { k: 'smg' }, { tier: 1 });
  mag('vec', 'mg_vec_33', '9mm 33匣', 480, 0.1, 33, { e: -4 }, { k: 'smg' }, { tier: 2, tag: 'INDEP' });
  mag('ash', 'mg_ash_10', '12.7 10匣', 0, 0, 10, { e: 3 }, { k: 'box' }, { tier: 2 });
  mag('ash', 'mg_ash_20', '12.7 20匣', 900, 0.3, 20, { e: -5 }, { k: 'box' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('b762', 'mg_762_5', 'M700 5匣', 0, 0, 5, {}, { k: 'box' }, { tier: 1 });
  mag('b762', 'mg_762_10', 'M700 10匣', 720, 0.14, 10, { e: -3 }, { k: 'box' }, { tier: 2, tag: 'INDEP' });
  mag('b338', 'mg_338_5', '.338 5匣', 0, 0, 5, {}, { k: 'box' }, { tier: 2 });
  mag('b338', 'mg_338_10', '.338 10匣', 1200, 0.2, 10, { e: -4 }, { k: 'box' }, { tier: 2, tag: 'INDEP' });
  mag('ksvk', 'mg_ksvk_5', '12.7 5匣', 0, 0, 5, {}, { k: 'box' }, { tier: 3 });
  mag('saiga', 'mg_saiga_5', 'Saiga 5匣', 0, 0, 5, { e: 4 }, { k: 'box' }, { tier: 1 });
  mag('saiga', 'mg_saiga_8', 'Saiga 8匣', 480, 0.14, 8, {}, { k: 'box' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('saiga', 'mg_saiga_10', 'Saiga 10匣', 980, 0.24, 10, { e: -4 }, { k: 'box' }, { tier: 2, tag: 'WARSAW_AK' });
  mag('saiga', 'mg_saiga_20', 'Saiga 20鼓', 3200, 0.95, 20, { e: -16, rel: -2 }, { k: 'drum' }, { tier: 3, tag: 'WARSAW_AK', w: 2, h: 2, note: '20 发 12G 霰弹巨鼓，室内破点无解。' });
  mag('tube12', 'mg_tube_6', '6发管仓', 0, 0, 6, {}, { k: 'tube' }, { tier: 1 });
  mag('tube12', 'mg_tube_7', '7发管仓', 0, 0, 7, {}, { k: 'tube' }, { tier: 1 });
  mag('tube12', 'mg_tube_9', '+2 延长仓', 620, 0.18, 9, { e: -3 }, { k: 'tube' }, { tier: 2, tag: 'INDEP', w: 2, h: 1 });
  mag('ks23', 'mg_ks23_3', '3发管仓', 0, 0, 3, {}, { k: 'tube' }, { tier: 1 });
  mag('ks23', 'mg_ks23_5', '5发延长仓', 900, 0.3, 5, { e: -4 }, { k: 'tube' }, { tier: 2, tag: 'INDEP', w: 2, h: 1 });
  mag('belt', 'mg_belt_100', '100发链箱', 0, 0, 100, {}, { k: 'belt' }, { tier: 2 });
  mag('belt', 'mg_belt_200', '200发软弹包', 2400, 1.4, 200, { e: -8 }, { k: 'belt' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 2, note: '尼龙防噪 200 发软弹包，减轻撞击异响。' });
  mag('belt556', 'mg_belt556_100', '100发链箱', 0, 0, 100, {}, { k: 'belt' }, { tier: 2 });
  mag('belt556', 'mg_belt556_200', '200发软弹包', 2200, 1.25, 200, { e: -8 }, { k: 'belt' }, { tier: 3, tag: 'WEST_AR', w: 2, h: 2, note: '5.56 班用轻机枪软体弹链包。' });
  mag('p9', 'mg_p9_15', '9mm 15匣', 0, 0, 15, {}, { k: 'pistol' }, { tier: 1 });
  mag('p9', 'mg_p9_21', '9mm 21匣', 260, 0.04, 21, { e: -2 }, { k: 'pistol' }, { tier: 1, tag: 'INDEP' });
  mag('p9', 'mg_p9_33', 'G18 33匣', 480, 0.09, 33, { e: -5 }, { k: 'pistol' }, { tier: 2, tag: 'INDEP' });
  mag('p45', 'mg_p45_10', '.45 10匣', 0, 0, 10, {}, { k: 'pistol' }, { tier: 1 });
  mag('p45', 'mg_p45_15', '.45 15匣', 540, 0.08, 15, { e: -3 }, { k: 'pistol' }, { tier: 2, tag: 'INDEP' });
  mag('p57', 'pis_mag_20', '5.7 20匣', 0, 0, 20, {}, { k: 'pistol' }, { tier: 1 });
  mag('p57', 'pis_mag_30', '5.7 30匣', 520, 0.07, 30, { e: -3 }, { k: 'pistol' }, { tier: 2, tag: 'INDEP' });

   
  const DEF_BY_SYS = {
    AR: { barrel: 'ar_barrel_145', gas: 'ar_gas_fsp', handguard: 'ar_hg_ris', underbarrel: 'ub_none', side: 'sd_none', mount: 'mt_flat', optic: 'op_iron', optic_aux: 'aux_none', grip: 'gp_a2', stock: 'st_ctr', mag: 'mg_stanag_30' },
    AR10: { barrel: 'ar10_barrel_20', gas: 'ar_gas_low', handguard: 'ar10_hg_mlok13', underbarrel: 'ub_bipod', side: 'sd_none', mount: 'mt_flat', optic: 'op_scope416', optic_aux: 'aux_none', grip: 'gp_rubber', stock: 'st_hydra', mag: 'mg_ar10_20' },
    QBZ: { barrel: 'qbz_barrel_145', gas: 'qbz_gas_std', handguard: 'qbz_hg_mlok', underbarrel: 'ub_none', side: 'sd_none', mount: 'mt_flat', optic: 'op_iron', optic_aux: 'aux_none', grip: 'qbz_grip_std', stock: 'qbz_stock_std', mag: 'mg_qbz_30' },
    AK: { barrel: 'ak_barrel_16', handguard: 'ak_hg_wood', underbarrel: 'ub_none', side: 'sd_none', mount: 'ak_mount_none', optic: 'op_iron', optic_aux: 'aux_none', grip: 'ak_grip_std', stock: 'ak_stock_wood', mag: 'mg_ak_30' },
    SVD: { handguard: 'svd_hg_wood', optic: 'op_pso', stock: 'svd_stock_thumb', mag: 'mg_svd_10' },
    SKS: { muzzle: 'mz_762R_flash', barrel: 'sks_barrel_20', handguard: 'sks_hg_wood', mount: 'ak_mount_none', optic: 'op_iron', stock: 'ak_stock_wood', mag: 'mg_sks_10' },
    VAL: { handguard: 'val_hg_std', mount: 'ak_mount_none', optic: 'op_iron', grip: 'ak_grip_std', stock: 'val_stock_wire', mag: 'mg_val_20' },
    PPSH: { muzzle: 'mz_9mm_none', handguard: 'ppsh_hg_steel', mount: 'ak_mount_none', optic: 'op_iron', stock: 'ak_stock_wood', mag: 'mg_ppsh_35' },
    P90: { muzzle: 'mz_57_none', barrel: 'p90_barrel_10', side: 'sd_none', optic: 'op_rds', optic_aux: 'aux_none', mag: 'mg_p90_50' },
    AUG: { muzzle: 'mz_556_flash', barrel: 'aug_barrel_16', side: 'sd_none', optic: 'op_prism', optic_aux: 'aux_none', mag: 'mg_aug_30' },
    FAL: { muzzle: 'mz_762N_flash', barrel: 'fal_barrel_16', handguard: 'fal_hg_std', mount: 'mt_flat', optic: 'op_iron', optic_aux: 'aux_none', grip: 'gp_a2', stock: 'st_ctr', mag: 'mg_fal_20' },
    SAIGA: { muzzle: 'mz_12g_cyl', barrel: 'saiga_barrel_340', handguard: 'ak_hg_poly', mount: 'ak_mount_none', optic: 'op_iron', grip: 'ak_grip_std', stock: 'ak_stock_fold', mag: 'mg_saiga_8' },
    EBR: { muzzle: 'mz_762N_flash', barrel: 'ebr_barrel_22', handguard: 'ebr_hg_std', underbarrel: 'ub_bipod', side: 'sd_none', mount: 'mt_flat', optic: 'op_lpvo16', optic_aux: 'aux_none', grip: 'gp_rubber', stock: 'st_prs4', mag: 'mg_ebr_20' },
    SMG: { barrel: 'smg_barrel_65', handguard: 'smg_hg_mlok', underbarrel: 'ub_none', side: 'sd_none', mount: 'mt_flat', optic: 'op_iron', optic_aux: 'aux_none', grip: 'gp_a2', stock: 'smg_stock_wire', mag: 'mg_mpx_30' },
    MP7: { underbarrel: 'ub_stub', side: 'sd_none', optic: 'op_rds', optic_aux: 'aux_none', stock: 'smg_stock_wire', mag: 'mg_mp7_40', muzzle: 'mz_46_none' },
    VECTOR: { barrel: 'vec_barrel_55', underbarrel: 'ub_none', side: 'sd_none', optic: 'op_rds', optic_aux: 'aux_none', stock: 'smg_stock_fold', mag: 'mg_vec_33', muzzle: 'mz_9mm_none' },
    SCAR: { barrel: 'scar_barrel_16', underbarrel: 'ub_none', side: 'sd_none', mount: 'mt_flat', optic: 'op_acog', optic_aux: 'aux_none', grip: 'gp_a2', stock: 'scar_stock_std', mag: 'mg_scar_20' },
    BOLT: { barrel: 'bolt_barrel_26', handguard: 'bolt_hg_15', underbarrel: 'ub_bipod', side: 'sd_none', mount: 'mt_flat', optic: 'op_scope525', optic_aux: 'aux_none', stock: 'bolt_stock_prec', mag: 'mg_338_5' },
    BULLPUP: { side: 'sd_none', optic: 'op_scope416', optic_aux: 'aux_none' },
    SHOT: { barrel: 'sg_barrel_185', side: 'sd_none', optic: 'op_rds', optic_aux: 'aux_none', stock: 'st_ctr', mag: 'mg_tube_7', muzzle: 'mz_12g_cyl' },
    PUMP: { barrel: 'ks_barrel_std', stock: 'ks_stock_wood', mag: 'mg_ks23_3', muzzle: 'mz_23_none' },
    LMG: { barrel: 'lmg_barrel_20', handguard: 'lmg_hg_quad', underbarrel: 'ub_bipod', side: 'sd_none', optic: 'op_holo', optic_aux: 'aux_none', grip: 'gp_a2', stock: 'st_skel', mag: 'mg_belt_100' },
    PISTOL: { barrel: 'pis_barrel_std', optic: 'op_pis_iron', side: 'sd_none', mag: 'mg_p9_15' },
    REVOLVER: { barrel: 'rev_barrel_6' }
  };
  const DEF_BY_PLAT = {
    'MPL-1': { mag: 'mg_p9_15' },
    'G26-X': { mag: 'mg_p9_15' },
    'G18C Gen6': { mag: 'mg_p9_15' },
    'P365-Flux49': { stock: 'pis_brace_fold', mag: 'mg_p9_21' },
    'FN-57 Mk5': { barrel: 'pis_barrel_thread', muzzle: 'mz_57_supp', optic: 'op_rmr', side: 'pis_dev_tlr', mag: 'pis_mag_20' },
    'HK45CT': { barrel: 'pis_barrel_thread', muzzle: 'mz_45_none', side: 'pis_dev_tlr', mag: 'mg_p45_10' },
    'VPO-135M': { muzzle: 'mz_9mm_none', mag: 'mg_ppsh_35' },
    'PP-19-01M': { muzzle: 'mz_9mm_comp', stock: 'smg_stock_fold', mag: 'mg_mpx_30' },
    'QCQ-241': { muzzle: 'mz_9mm_comp', optic: 'op_rds', mag: 'mg_mpx_30' },
    'MPX-SD': { barrel: 'smg_barrel_8sd', handguard: 'smg_hg_sd', muzzle: 'mz_int' },
    'MP5SD6': { barrel: 'smg_barrel_8sd', handguard: 'smg_hg_sd', muzzle: 'mz_int', stock: 'smg_stock_wire' },
    'FN P90 TR': { muzzle: 'mz_57_none', optic: 'op_rds', mag: 'mg_p90_50' },
    'OP-SKS': { barrel: 'sks_barrel_20', handguard: 'sks_hg_wood', mag: 'mg_sks_10' },
    'AK-29M': { muzzle: 'mz_762R_flash' },
    'AK-74M3': { muzzle: 'mz_545_flash', handguard: 'ak_hg_poly', stock: 'ak_stock_fold', mag: 'mg_545_30' },
    'AK-12M2': { muzzle: 'mz_545_comp', handguard: 'ak_hg_zenit', mount: 'ak_mount_dustrail', optic: 'op_rds', stock: 'ak_stock_buffer', mag: 'mg_545_30' },
    'RPK-49': { barrel: 'ak_barrel_20', muzzle: 'mz_762R_flash', mag: 'mg_ak_75', handguard: 'ak_hg_zenit', underbarrel: 'ub_bipod' },
    'VSSM Vintorez': { stock: 'svd_stock_thumb', mount: 'ak_mount_dovetail', optic: 'op_pso', mag: 'mg_val_10' },
    'ASM Val': { stock: 'val_stock_wire', mag: 'mg_val_20' },
    'HK-437': { muzzle: 'mz_556_supp', optic: 'op_acog', underbarrel: 'ub_vfg', stock: 'st_sopmod', side: 'ar_dev_peq' },
    'MK18-49': { barrel: 'ar_barrel_105', handguard: 'ar_hg_cqb', gas: 'ar_gas_low', muzzle: 'mz_556_flash', optic: 'op_holo', underbarrel: 'ar_fore_afg' },
    'M4A4-49': { muzzle: 'mz_556_flash', optic: 'op_rds' },
    'K16A3': { handguard: 'ar_hg_mlok', gas: 'ar_gas_low', muzzle: 'mz_556_comp', optic: 'op_lpvo16', underbarrel: 'ub_stop' },
    'AUG A4': { muzzle: 'mz_556_flash', optic: 'op_prism', mag: 'mg_aug_30' },
    'MCX Spear-LT': { muzzle: 'mz_556_comp', handguard: 'ar_hg_mlok', gas: 'ar_gas_low', optic: 'op_holo', stock: 'st_mcx_skel', underbarrel: 'ub_se5' },
    'Mk47 Resolute': { muzzle: 'mz_762R_comp', handguard: 'ar_hg_mlok', gas: 'ar_gas_low', optic: 'op_lpvo16', mag: 'mg_ak_30' },
    'SIG-49 Spear-C': { muzzle: 'mz_65_brake', handguard: 'ar_hg_mlok', gas: 'ar_gas_low', optic: 'op_lpvo16', mag: 'mg_65_30' },
    'SR-25M4': { muzzle: 'mz_762N_brake' },
    'SCAR-H Mk22': { muzzle: 'mz_762N_flash' },
    'SA58 OSW': { muzzle: 'mz_762N_brake', barrel: 'fal_barrel_16', handguard: 'fal_hg_mlok', stock: 'st_skel', mag: 'mg_fal_20' },
    'Mk14 Mod 1 EBR': { muzzle: 'mz_762N_brake', barrel: 'ebr_barrel_18', handguard: 'ebr_hg_std', optic: 'op_scope416', mag: 'mg_ebr_20' },
    'QBZ-241': { muzzle: 'mz_58_flash', optic: 'op_qmk' },
    'QBZ-242C': { barrel: 'qbz_barrel_115', handguard: 'qbz_hg_short', muzzle: 'mz_58_flash' },
    'QBU-241': { barrel: 'qbz_barrel_190', handguard: 'qbz_hg_long', muzzle: 'mz_58_brake', optic: 'op_scope416', underbarrel: 'ub_bipod', stock: 'st_hydra', mag: 'mg_qbz_20' },
    'SVCh-49': { muzzle: 'mz_76254_flash' },
    'ASH-12.7M': { muzzle: 'mz_127s_supp', mag: 'mg_ash_20', optic: 'op_holo' },
    'KSVK-49': { muzzle: 'mz_127_brake', mag: 'mg_ksvk_5' },
    'M700 PCR': { barrel: 'bolt_barrel_20', muzzle: 'mz_762N_brake', optic: 'op_lpvo16', mag: 'mg_762_5' },
    'AXMC-49': { muzzle: 'mz_338_brake' },
    'ORSIS-T5000M': { muzzle: 'mz_338_supp', barrel: 'bolt_barrel_30' },
    'MP-155 Ultima': { muzzle: 'mz_12g_cyl', mag: 'mg_tube_6', stock: 'sg_stock_fixed', optic: 'op_rds' },
    'Saiga-12K-030': { muzzle: 'mz_12g_cyl', barrel: 'saiga_barrel_340', mag: 'mg_saiga_8' },
    'Mk46 Mod 2': { muzzle: 'mz_556_flash', mag: 'mg_belt556_100', optic: 'op_holo', stock: 'st_sopmod' },
    'XM250-L': { muzzle: 'mz_65_flash' }
  };

   
  const LEGACY_ATT_ALIAS = {
    ATT_QBZ_SUPP: 'ATT:qbz_muzzle_supp',
    ATT_AR_LPVO: 'ATT:ar_optic_lpvo18',
    ATT_AR_AFG: 'ATT:ar_fore_afg',
    ATT_AK_MOUNT: 'ATT:ak_mount_dovetail',
    'ATT:qbz_muzzle_supp': 'ATT_QBZ_SUPP',
    'ATT:ar_optic_lpvo18': 'ATT_AR_LPVO',
    'ATT:ar_fore_afg': 'ATT_AR_AFG',
    'ATT:ak_mount_dovetail': 'ATT_AK_MOUNT'
  };
  const LEGACY_SLOT = { fore: 'underbarrel', device: 'side' };
  const LEGACY_ID = { ar_muz_kac: 'mz_556_supp', ar_muz_wrap: 'mz_556_heavy', ar_muz_a2: 'mz_556_flash', ar_muz_brake: 'mz_556_brake', ar_muz_comp: 'mz_556_comp', ar_optic_iron: 'op_iron', ar_optic_rds: 'op_rds', ar_optic_holo: 'op_holo', ar_optic_acog: 'op_acog', ar_optic_therm: 'op_therm', ar_fore_vfg: 'ub_vfg', ar_fore_none: 'ub_none', ar_fore_bipod: 'ub_bipod', ar_fore_m203: 'ub_m320', ar_mount_flat: 'mt_flat', ar_mount_riser: 'mt_riser', ar_mount_canted: 'mt_canted', ar_grip_a2: 'gp_a2', ar_grip_skel: 'gp_skel', ar_grip_rubber: 'gp_rubber', ar_stock_cap: 'st_cap', ar_stock_ctr: 'st_ctr', ar_stock_sopmod: 'st_sopmod', ar_stock_hydra: 'st_hydra', ar_mag_20: 'mg_stanag_20', ar_mag_30: 'mg_stanag_30', ar_mag_dual: 'mg_stanag_dual', ar_mag_45: 'mg_stanag_45', ar_mag_drum: 'mg_stanag_100', ar_dev_none: 'sd_none', ar_dev_vis: 'sd_laser', ar_dev_strobe: 'sd_strobe', qbz_muz_flash: 'mz_58_flash', qbz_muz_brake: 'mz_58_brake', ak_muz_slant: 'mz_762R_flash', ak_muz_brake: 'mz_762R_brake', ak_muz_supp: 'mz_762R_supp', ak_optic_iron: 'op_iron', ak_optic_rds: 'op_rds', ak_optic_holo: 'op_holo', smg_muz_supp: 'mz_9mm_supp', smg_muz_int: 'mz_int', smg_optic_iron: 'op_iron', smg_optic_rds: 'op_rds', smg_grip_std: 'gp_a2', smg_mag_30: 'mg_mpx_30', pis_muz_supp: 'mz_57_supp', pis_optic_rmr: 'op_rmr', pis_optic_iron: 'op_pis_iron' };

  function resolvePartId(raw) {
    if (!raw) return null;
    const id = String(raw);
    if (PARTS[id]) return id;
    if (id.startsWith('ATT:')) {
      const pid = id.slice(4);
      if (PARTS[pid]) return pid;
      if (LEGACY_ID[pid] && PARTS[LEGACY_ID[pid]]) return LEGACY_ID[pid];
      return null;
    }
    const aliased = LEGACY_ATT_ALIAS[id];
    if (aliased && aliased.startsWith('ATT:')) {
      const pid = aliased.slice(4);
      if (PARTS[pid]) return pid;
    }
    const def = NS.itemDef && NS.itemDef(id);
    if (def && def.partId) {
      const pid = LEGACY_ID[def.partId] || def.partId;
      if (PARTS[pid]) return pid;
    }
    if (LEGACY_ID[id] && PARTS[LEGACY_ID[id]]) return LEGACY_ID[id];
    return null;
  }
  function canonicalAttId(raw) {
    const pid = resolvePartId(raw);
    return pid ? 'ATT:' + pid : null;
  }
  function getPart(id) {
    if (!id) return null;
    if (PARTS[id]) return PARTS[id];
    const pid = resolvePartId(id);
    return pid ? PARTS[pid] : null;
  }
  function fitsPlatform(p, pl) {
    const f = p.fit || {};
    if (f.notSys && f.notSys.includes(pl.sys)) return false;
    if (f.sys && !f.sys.includes(pl.sys)) return false;
    if (f.th && !f.th.includes(pl.th)) return false;
    if (f.mg && !f.mg.includes(pl.mg)) return false;
    if (f.plat && !f.plat.includes(pl.id)) return false;
    return true;
  }
  const RAIL_MOUNT_SYS = ['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'];
  function slotsFor(pl, cfg) {
    const base = SYS_SLOTS[pl.sys] || [];
    const g = sl => PARTS[cfg[sl]] || {};
    const rails = FIXED_RAIL_SYS.includes(pl.sys) ? R3 : (g('handguard').rails || {});
    return base.filter(sl => {
      if (sl === 'stock' && pl.sys === 'PISTOL') return !!pl.brace;
      if (sl === 'muzzle' && pl.sys === 'PISTOL') return !!g('barrel').thread;
      if (sl === 'optic' && RAIL_MOUNT_SYS.includes(pl.sys)) return !!g('mount').rail;
      if (sl === 'optic_aux') {
        if (RAIL_MOUNT_SYS.includes(pl.sys) && !g('mount').rail) return false;
        const k = (g('optic').vis || {}).k;
        return AUX_MINI.includes(k) || AUX_MAG.includes(k);
      }
      if (sl === 'underbarrel') return pl.sys === 'MP7' || !!rails.bottom;
      if (sl === 'side') return !!(rails.side || rails.top);
      return true;
    });
  }
  function partsFor(w, slot, cfg) {
    const pl = platformOf(w);
    if (!pl) return [];
    const c = cfg || {};
    const opt = PARTS[c.optic] ? (PARTS[c.optic].vis || {}).k : null;
    return Object.values(PARTS).filter(p => p.slot === slot && fitsPlatform(p, pl) && !(p.fit.optic && !p.fit.optic.includes(opt)) && !(p.onlyIntegral && !(PARTS[c.barrel] || {}).integral));
  }
  function conflicts(w, cfg) {
    const pl = platformOf(w);
    const g = sl => PARTS[cfg[sl]] || {};
    const out = [];
    const live = slotsFor(pl, cfg);
    const b = g('barrel'), h = g('handguard');
    if (live.includes('handguard') && live.includes('barrel') && b.vis && h.vis && h.vis.len && b.vis.len && h.vis.len > b.vis.len - 12) out.push({ slots: ['handguard', 'barrel'], msg: `${h.name}比枪管长，燃气会在护木腔内炸开。` });
    if (live.includes('gas') && h.slim && !g('gas').low) out.push({ slots: ['gas', 'handguard'], msg: '纤细长护木塞不进 A2 准星导气箍，需低轮廓导气箍。' });
    if (pl.sys === 'SMG') {
      if (b.integral && cfg.muzzle !== 'mz_int') out.push({ slots: ['muzzle', 'barrel'], msg: '一体微声枪管只能配一体微声罩。' });
      if (h.needIntegral && !b.integral) out.push({ slots: ['handguard', 'barrel'], msg: 'SD 散热护罩只适配一体微声枪管。' });
    }
    live.forEach(sl => { const p = g(sl); if (!p.id || !partsFor(w, sl, cfg).some(x => x.id === p.id)) out.push({ slots: [sl], msg: `${SLOT_NAME[sl]}需要重新选择。` }); });
    return out;
  }
  function defaultBuild(platId) {
    const pl = platformOf(platId);
    if (!pl) return {};
    const cfg = Object.assign({}, DEF_BY_SYS[pl.sys] || {}, DEF_BY_PLAT[pl.id] || {});
    return sanitize(pl.id, cfg);
  }
  function sanitize(w, cfg, keep) {
    const pl = platformOf(w);
    const out = Object.assign({}, cfg);
    const fallback = sl => {
      const pool = partsFor(w, sl, out);
      if (!pool.length) return null;
      const def = (DEF_BY_PLAT[pl.id] || {})[sl] || (DEF_BY_SYS[pl.sys] || {})[sl];
      const legit = pool.filter(p => !p.craft);
      return (pool.find(p => p.id === def) || legit.find(p => /_flash$/.test(p.id) && sl === 'muzzle') || (legit.length ? legit : pool).slice().sort((a, b) => a.price - b.price)[0]).id;
    };
    for (let pass = 0; pass < 5; pass++) {
      const live = slotsFor(pl, out);
      Object.keys(out).forEach(sl => { if (!live.includes(sl)) delete out[sl]; });
      live.forEach(sl => { if (!partsFor(w, sl, out).some(p => p.id === out[sl])) { const f = fallback(sl); if (f) out[sl] = f; else delete out[sl]; } });
      const bad = conflicts(w, out);
      if (!bad.length) break;
      bad.forEach(c => {
        const sl = c.slots.find(x => x !== keep) || c.slots[0];
        const pool = partsFor(w, sl, out).slice().sort((a, b) => (a.craft - b.craft) || a.price - b.price);
        const fix = pool.find(p => !conflicts(w, Object.assign({}, out, { [sl]: p.id })).some(cc => cc.slots.includes(sl)));
        if (fix) out[sl] = fix.id;
      });
    }
    return out;
  }
  function migrateIds(a) {
    const out = {};
    Object.keys(a || {}).forEach(k => { const sl = LEGACY_SLOT[k] || k; const id = LEGACY_ID[a[k]] || a[k]; if (PARTS[id] && PARTS[id].slot === sl) out[sl] = id; });
    return out;
  }
  function ensureBuild(w) {
    const pl = platformOf(w);
    if (!w || !pl || w.family === 'MELEE') return w;
    const has = w.attachments && Object.keys(w.attachments).length;
    const base = has ? Object.assign(defaultBuild(pl.id), migrateIds(w.attachments)) : defaultBuild(pl.id);
    w.attachments = sanitize(w, base);
    w.calib = Object.assign({ fore: 0, weight: 0, cheek: 0, gas: 0 }, w.calib || {});
    w.tier = pl.tier || w.tier || 1;
    const st = computeStats(w, w.attachments, w.calib);
    if (st && st.magMax) { w.magMax = st.magMax; w.magCur = Math.min(w.magCur == null ? st.magMax : w.magCur, w.magMax); }
    return w;
  }

   
  const BASE_FOOTPRINT = {
    'MPL-1': [2, 1], 'G26-X': [2, 1], 'G18C Gen6': [2, 1], 'P365-Flux49': [2, 1], 'FN-57 Mk5': [2, 1], 'HK45CT': [2, 1], 'M49-Magnum': [2, 1],
    'MP7A5': [3, 2], 'Vector-49': [3, 2], 'MPX-SD': [3, 2], 'VPO-135M': [3, 2], 'PP-19-01M': [3, 2], 'QCQ-241': [3, 2], 'MP5SD6': [3, 2], 'FN P90 TR': [3, 2],
    'MK18-49': [4, 2], 'QBZ-242C': [4, 2], 'ASH-12.7M': [4, 2], 'OP-SKS': [4, 2], 'AUG A4': [4, 2], 'SA58 OSW': [4, 2], 'MCX Spear-LT': [4, 2], 'ASM Val': [4, 2],
    'HK-437': [5, 2], 'M4A4-49': [5, 2], 'K16A3': [5, 2], 'QBZ-241': [5, 2], 'AK-29M': [5, 2], 'AK-74M3': [5, 2], 'AK-12M2': [5, 2], 'Mk47 Resolute': [5, 2],
    'SIG-49 Spear-C': [5, 2], 'SCAR-H Mk22': [5, 2], 'M4-Super90': [5, 2], 'MP-155 Ultima': [5, 2], 'Saiga-12K-030': [5, 2], 'KS-23M4': [5, 2], 'VSSM Vintorez': [5, 2],
    'QBU-241': [6, 2], 'SR-25M4': [6, 2], 'SVCh-49': [6, 2], 'Mk14 Mod 1 EBR': [6, 2], 'RPK-49': [6, 2],
    'Mk46 Mod 2': [6, 2], 'XM250-L': [6, 2], 'M700 PCR': [6, 2], 'AXMC-49': [6, 2], 'ORSIS-T5000M': [6, 2],
    'KSVK-49': [7, 2]
  };

  function calcFootprint(w, cfgOpt) {
    if (w && typeof w === 'object' && (w.family === 'MELEE' || w.platformId === 'KNIFE-TAC' || w.platformId === 'KNIFE-HF' || w.archetype === 'melee')) {
      return { w: 1, h: 2, cells: 2 };
    }
    if (typeof w === 'string' && (w === 'KNIFE-TAC' || w === 'KNIFE-HF')) return { w: 1, h: 2, cells: 2 };
    const pl = platformOf(w);
    if (!pl) return { w: 5, h: 2, cells: 10 };
    const cfg = cfgOpt || (w && typeof w === 'object' && w.attachments && Object.keys(w.attachments).length ? w.attachments : null);
    const isFlux = pl.id === 'P365-Flux49';
    const hasBrace = isFlux && (cfg ? cfg.stock !== 'pis_brace_none' : true);
    let [fw, fh] = isFlux ? (hasBrace ? [3, 2] : [2, 1]) : (BASE_FOOTPRINT[pl.id] || [5, 2]);
    if (cfg) {
      const defCfg = Object.assign({}, DEF_BY_SYS[pl.sys] || {}, DEF_BY_PLAT[pl.id] || {});
      let wDelta = 0;
      const mz = PARTS[cfg.muzzle];
      if (mz && ((mz.vis && (mz.vis.k === 'supp' || mz.vis.k === 'can' || mz.vis.k === 'oilcan')) || (mz.m && mz.m.c > 0))) {
        wDelta += 1;
      }
      const br = PARTS[cfg.barrel];
      const defBr = PARTS[defCfg.barrel];
      const brC = (br && br.m && br.m.c) || 0;
      const defBrC = (defBr && defBr.m && defBr.m.c) || 0;
      if (brC > defBrC) wDelta += 1;
      else if (brC < defBrC) wDelta -= 1;
      else if (br && defBr && br.vis && defBr.vis && br.vis.len && defBr.vis.len && br.vis.len <= defBr.vis.len - 50) wDelta -= 1;

      if (!isFlux) {
        const st = PARTS[cfg.stock];
        if (st) {
          if ((st.m && st.m.c < 0) || (/(fold|wire|none|cap)/i.test(st.id) && st.id !== defCfg.stock)) wDelta -= 1;
          else if (st.m && st.m.c > 0) wDelta += 1;
        }
      }

      const magPart = PARTS[cfg.mag];
      const effMag = (magPart && magPart.m && magPart.m.mag) || (w && typeof w === 'object' && w.magMax) || pl.b.magMax || 0;
      const hasDrum = effMag >= 60 || !!(magPart && magPart.vis && magPart.vis.k === 'drum');
      const ubId = String(cfg.underbarrel || '');
      const ubPart = PARTS[ubId];
      const hasGL = ubId === 'ub_m320' || ubId === 'ub_gp49' || !!(ubPart && ubPart.vis && ubPart.vis.k === 'gl');
      if (hasDrum || hasGL) fh = Math.min(3, fh + 1);

      const isUnbracedPistol = (pl.sys === 'PISTOL' || pl.sys === 'REVOLVER') && !hasBrace;
      const isPdw = pl.sys === 'MP7' || pl.sys === 'VECTOR' || pl.sys === 'SMG' || pl.sys === 'PPSH' || pl.sys === 'P90';
      const minW = isUnbracedPistol ? 2 : hasBrace ? 3 : isPdw ? 2 : 3;
      const maxW = isUnbracedPistol ? 3 : hasBrace ? 4 : isPdw ? 5 : 7;
      fw = Math.max(minW, Math.min(maxW, fw + wDelta));
      fh = Math.max(1, Math.min(3, fh));
    }
    return { w: fw, h: fh, cells: fw * fh };
  }

  function partModScore(p) {
    if (!p || !p.price) return 0;
    if (p.craft) return 0.4;
    const t = Number(p.tier) || 1;
    if (t >= 3) return 1.4;
    if (t === 2) return (Number(p.price) || 0) >= 1800 ? 1.15 : 1.0;
    return 0.6;
  }

  function isHighTierPart(p) {
    if (!p || !p.price || p.craft) return false;
    const t = Number(p.tier) || 1;
    return t >= 3 || (t === 2 && (Number(p.price) || 0) >= 1800);
  }

  function evaluateModGrade(w, cfgOpt) {
    const empty = {
      grade: '白板', tierIndex: 0, ratio: 0, score: 0, maxScore: 0,
      effectiveSlots: 0, moddedSlots: 0, highTierSlots: 0,
      isFullMod: false, isPrecisionMod: false,
      hitBonus: 0, burstBonus: 0, aimPrecisionBonus: 0,
      detail: '无有效改装槽位'
    };
    if (!w || w.family === 'MELEE' || w.archetype === 'melee') {
      return Object.assign({}, empty, { grade: '无', detail: '近战武器不参与改枪评级' });
    }
    const pl = platformOf(w);
    if (!pl) return empty;
    const cfg = cfgOpt || (w.attachments && Object.keys(w.attachments).length ? w.attachments : defaultBuild(pl.id));
    const live = slotsFor(pl, cfg);
    let score = 0, maxScore = 0, effectiveSlots = 0, moddedSlots = 0, highTierSlots = 0;
    live.forEach(sl => {
      const pool = partsFor(w, sl, cfg).filter(x => x && !x.onlyIntegral);
       
      const floor = Math.min(...pool.filter(x=>!x.craft).map(x=>Number(x.price)||0));
      const paidPool = pool.filter(x => x.price > floor && !x.craft);
      if (!paidPool.length) return;
      effectiveSlots += 1;
      const slotMax = Math.min(1.4, paidPool.reduce((m, x) => Math.max(m, partModScore(x)), 0.6));
      maxScore += slotMax;
      const p = PARTS[cfg[sl]];
      if (p && p.price > floor) {
        moddedSlots += 1;
        score += Math.min(slotMax, partModScore(p));
        if (isHighTierPart(p)) highTierSlots += 1;
      }
    });
    let ratio = maxScore > 0 ? Math.min(1, score / maxScore) : 0;
    const isSig = !!(w.sigCode && NS.CATALOG && NS.CATALOG.SIG_WEAPONS && NS.CATALOG.SIG_WEAPONS[w.sigCode]);
    if (isSig && effectiveSlots <= 3 && moddedSlots >= effectiveSlots && ratio >= 0.7) {
      ratio = Math.max(ratio, 0.88);
    } else if (isSig && ratio < 0.72) {
      ratio = Math.min(1, ratio + 0.14);
    }
    const minFullSlots = Math.min(3, Math.max(1, effectiveSlots));
    let grade = '白板', tierIndex = 0;
    if (moddedSlots === 0 && !isSig) {
      grade = '白板'; tierIndex = 0;
    } else if (ratio >= 0.85 && moddedSlots >= minFullSlots) {
      grade = '满改'; tierIndex = 4;
    } else if (ratio >= 0.66) {
      grade = '精改'; tierIndex = 3;
    } else if (ratio >= 0.42) {
      grade = '半改'; tierIndex = 2;
    } else if (ratio >= 0.18 || moddedSlots >= 1) {
      grade = '轻改'; tierIndex = 1;
    }
    const isFullMod = tierIndex === 4;
    const isPrecisionMod = tierIndex >= 3;
    return {
      grade,
      tierIndex,
      ratio: +ratio.toFixed(3),
      score: +score.toFixed(2),
      maxScore: +maxScore.toFixed(2),
      effectiveSlots,
      moddedSlots,
      highTierSlots,
      isFullMod,
      isPrecisionMod,
      hitBonus: isFullMod ? 1 : 0,
      burstBonus: isFullMod ? 1 : 0,
      aimPrecisionBonus: isFullMod ? 20 : isPrecisionMod ? 10 : 0,
      detail: `${grade}（已改${moddedSlots}/${effectiveSlots}槽，紫金${highTierSlots}件，完成度${Math.round(ratio * 100)}%）`
    };
  }

  function computeStats(w, cfg, calib) {
    const pl = platformOf(w);
    if (!pl) return null;
    const Bs = pl.b;
    const t = { v: 0, h: 0, e: 0, s: 0, hp: 0, r: 0, vel: 0, pen: 0, n: 0, c: 0, rel: 0 };
    let kg = pl.kg, mag = Bs.magMax;
    slotsFor(pl, cfg || {}).forEach(sl => {
      const p = PARTS[(cfg || {})[sl]];
      if (!p) return;
      kg += p.kg;
      Object.keys(p.m).forEach(k => { if (k === 'mag') mag = p.m.mag; else t[k] = (t[k] || 0) + p.m[k]; });
    });
    const c = calib || {};
    const f = +c.fore || 0, wt = +c.weight || 0, ch = +c.cheek || 0, gs = +c.gas || 0;
    t.h += 4 * f; t.e -= 3 * f;
    t.s += 4 * wt; t.v += 2 * wt; t.e -= 4 * wt; kg += 0.15 * wt;
    t.s += 2 * ch; t.hp -= 3 * ch;
    t.v -= 3 * gs; t.h -= 1 * gs; t.rel += 6 * gs;
    const cl = v => Math.max(5, Math.min(99, Math.round(v)));
    const fp = calcFootprint(w, cfg);
    return {
      vRec: cl(Bs.vRec + t.v), hRec: cl(Bs.hRec + t.h), ergo: cl(Bs.ergo + t.e), stab: cl(Bs.stab + t.s), hip: cl(Bs.hip + t.hp),
      range: Math.round(Bs.range * (1 + t.r / 100)), velPct: t.vel, penBonus: t.pen,
      noise: Math.max(8, Math.min(99, Math.round(pl.noise + t.n))), cells: Math.max(1, Bs.cells + t.c),
      gridW: fp.w, gridH: fp.h, gridCells: fp.cells,
      weightKg: +kg.toFixed(2), magMax: mag, reliability: Math.round(t.rel)
    };
  }
  function calcWeaponStats(w) {
    if (!w || !platformOf(w) || w.family === 'MELEE') return null;
    if (!w.attachments || !Object.keys(w.attachments).length || Object.keys(w.attachments).some(k => LEGACY_SLOT[k] || !PARTS[w.attachments[k]])) ensureBuild(w);
    return computeStats(w, w.attachments, w.calib);
  }

  function getPlatformTier(id) {
    const cw = NS.CATALOG && NS.CATALOG.WEAPONS && NS.CATALOG.WEAPONS[id];
    if (cw && Number.isFinite(Number(cw.tier))) return Number(cw.tier);
    const pl = PLATFORMS[id];
    return (pl && pl.tier) || 1;
  }
  function listPlatformsByTier(tier) {
    const t = Number(tier);
    return Object.keys(PLATFORMS).filter(id => !t || getPlatformTier(id) === t);
  }
  function getPartTier(partId) {
    const p = getPart(partId);
    return (p && p.tier) || 1;
  }
  function getPartInfo(partId) {
    const p = getPart(partId);
    if (!p) return null;
    return Object.assign({}, p, { m: Object.assign({}, p.m), fit: Object.assign({}, p.fit), vis: Object.assign({}, p.vis) });
  }
  function _pickPresetAmmo(caliber, presetLevel) {
    const ammoDb = (NS.CATALOG && NS.CATALOG.AMMO_DB) || {};
    const norm = String(caliber || '').replace(/mm$/i, '').toLowerCase();
    const list = Object.keys(ammoDb).filter(k => String(ammoDb[k].cal || '').replace(/mm$/i, '').toLowerCase() === norm);
    if (!list.length) return '';
    const pref = ['full','precision'].includes(presetLevel) ? ['金', '紫', '红', '蓝', '绿'] : presetLevel === 'semi' ? ['蓝', '紫', '绿', '金', '红'] : ['绿', '蓝', '紫', '金', '红'];
    list.sort((a, b) => pref.indexOf(ammoDb[a].quality) - pref.indexOf(ammoDb[b].quality));
    return list[0];
  }
   
  const presetCache = new Map();
  const presetGrades = ['stock','light','semi','precision','full'];
  function presetBuild(platformId, level) {
    const key = platformId + '|' + level;
    if (presetCache.has(key)) return {...presetCache.get(key)};
    const w = {platformId}, pl = PLATFORMS[platformId], target = presetGrades.indexOf(level);
    let cfg = defaultBuild(platformId);
    let grade = evaluateModGrade(w,cfg);
    const weight = g => Math.abs(g.tierIndex-target)*2 + Math.abs(g.ratio-[0,.28,.55,.76,1][target]);
    const order = ['mount','handguard','barrel','gas','muzzle','optic','optic_aux','underbarrel','side','grip','stock','mag'];
    for (let pass=0; pass<3 && grade.tierIndex !== target; ++pass) {
      const before = weight(grade);
      const live = slotsFor(pl,cfg);
      for (const sl of new Set([...order,...live])) {
        if (!slotsFor(pl,cfg).includes(sl)) continue;
        const sign = grade.tierIndex < target ? 1 : -1;
        const pool = partsFor(w,sl,cfg).filter(p=> !p.craft && !p.onlyIntegral && !['op_therm','ub_m320','ub_shotty'].includes(p.id))
          .sort((a,b)=>sign*(partModScore(b)-partModScore(a) || b.price-a.price));
        const basePrice = Math.min(...pool.map(p=>Number(p.price)||0));
        const score = p => p?.price > basePrice ? partModScore(p) : 0;
        const current = score(PARTS[cfg[sl]]);
        for (const p of pool) {
          if (sign*(score(p)-current)<=0) continue;
          const candidate = sanitize(w,{...cfg,[sl]:p.id},sl);
          if (candidate[sl] !== p.id || conflicts(w,candidate).length) continue;
          const next = evaluateModGrade(w,candidate);
          if (weight(next) >= weight(grade)) continue;
          cfg = candidate; grade = next; break;
        }
        if (grade.tierIndex === target) break;
      }
      if (weight(grade) >= before) break;
    }
    presetCache.set(key,{...cfg});
    return cfg;
  }
  function buildPresetWeapon(platformId, presetLevel) {
    const pl = PLATFORMS[platformId];
    if (!pl) return null;
    const request = presetGrades.includes(presetLevel) ? presetLevel : 'stock';
    return assembleWeapon(platformId, presetBuild(platformId, request));
  }
   
  function buildRandomWeapon(platformId, rng, opts) {
    if (!PLATFORMS[platformId]) return null;
    const o = Object.assign({ chance: 0.5, tierWeights: [70, 25, 5] }, opts || {});
    let cfg = presetBuild(platformId, 'stock');
    if (rng() < o.chance) {
      const w = { platformId };
      const want = 1 + Math.floor(rng() * 8);
      const slots = slotsFor(PLATFORMS[platformId], cfg).slice();
      for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
      let done = 0;
      for (const sl of slots) {
        if (done >= want) break;
        if (!slotsFor(PLATFORMS[platformId], cfg).includes(sl)) continue;
        const pool = partsFor(w, sl, cfg).filter(p => !p.craft && !p.onlyIntegral && p.id !== cfg[sl] && !['op_therm', 'ub_m320', 'ub_shotty'].includes(p.id));
        const base = Math.min(...pool.map(p => Number(p.price) || 0));
        const total = o.tierWeights.reduce((a, b) => a + b, 0);
        let r = rng() * total, tier = 1;
        for (let t = 0; t < o.tierWeights.length; t++) { r -= o.tierWeights[t]; if (r < 0) { tier = t + 1; break; } }
        const real = pool.filter(p => (Number(p.price) || 0) > base);
        const same = real.filter(p => (p.tier || 1) === tier);
        const list = same.length ? same : real.filter(p => (p.tier || 1) < tier);
        if (!list.length) continue;
        const p = list[Math.floor(rng() * list.length)];
        const next = sanitize(w, { ...cfg, [sl]: p.id }, sl);
        if (next[sl] !== p.id || conflicts(w, next).length || evaluateModGrade(w, next).tierIndex > 2) continue;
        cfg = next; done++;
      }
    }
    return assembleWeapon(platformId, cfg);
  }
   
  const stockParts = {};
  function missingStockValue(w) {
    if (!w || !PLATFORMS[w.platformId]) return 0;
    const std = stockParts[w.platformId] ||= buildPresetWeapon(w.platformId, 'stock').attachments || {};
    const cur = w.attachments || {}, worth = id => Number(PARTS[id]?.price) || 0;
    return Object.keys(std).reduce((n, sl) => n + Math.max(0, worth(std[sl]) - worth(cur[sl])), 0);
  }
  function assembleWeapon(platformId, cfg) {
    const pl = PLATFORMS[platformId];
    const lv = presetGrades[evaluateModGrade({platformId}, cfg).tierIndex];
    const calib = { fore: 0, weight: 0, cheek: 0, gas: 0 };
    const stats = computeStats(platformId, cfg, calib);
    const fp = calcFootprint(platformId, cfg);
    const cw = (NS.CATALOG && NS.CATALOG.WEAPONS && NS.CATALOG.WEAPONS[platformId]) || {};
    const cal = cw.caliber || '';
    const ammoId = _pickPresetAmmo(cal, lv);
    const partPrice = Object.values(cfg).reduce((sum, pid) => sum + ((PARTS[pid] && PARTS[pid].price) || 0), 0);
    const cwTier = getPlatformTier(platformId);
    const basePrice = Number(cw.price) || (cwTier === 4 ? 52000 : cwTier === 3 ? 28000 : cwTier === 2 ? 14000 : 6000);
    const price = basePrice + (lv === 'stock' ? 0 : Math.round(partPrice * 0.85));
    const f = cw.family || '';
    let archetype = 'ar', family = 'WEST_AR', classTag = '压制';
    if (f === 'pistol') { archetype = platformId === 'M49-Magnum' ? 'revolver' : 'pistol'; family = 'INDEP'; classTag = '快拔'; }
    else if (f === 'pdw') { archetype = 'smg'; family = 'INDEP'; classTag = '缠斗'; }
    else if (f === 'qbz') { archetype = platformId === 'QBU-241' ? 'dmr' : 'qbz'; family = 'EAST_QBZ'; classTag = platformId === 'QBU-241' ? '致命瞄准' : '压制'; }
    else if (f === 'ak') {
      if (platformId === 'SVCh-49' || platformId === 'VSSM Vintorez') { archetype = 'dmr'; classTag = '致命瞄准'; }
      else if (platformId === 'RPK-49') { archetype = 'lmg'; classTag = '火力泼洒'; }
      else { archetype = 'ak'; classTag = '压制'; }
      family = 'WARSAW_AK';
    } else if (f === 'dmr') {
      archetype = 'dmr'; family = (platformId === 'OP-SKS' || platformId === 'VSSM Vintorez') ? 'WARSAW_AK' : 'WEST_AR'; classTag = '致命瞄准';
    } else if (f === 'battle_rifle') {
      archetype = platformId === 'Mk14 Mod 1 EBR' ? 'dmr' : 'ar'; family = 'WEST_AR'; classTag = platformId === 'Mk14 Mod 1 EBR' ? '致命瞄准' : '压制';
    } else if (f === 'sniper') { archetype = 'sniper'; family = 'INDEP'; classTag = '致命瞄准'; }
    else if (f === 'shotgun') { archetype = 'shotgun'; family = 'INDEP'; classTag = '近距爆发'; }
    else if (f === 'lmg') { archetype = 'lmg'; family = 'WEST_AR'; classTag = '火力泼洒'; }
    else if (platformId === 'SR-25M4') { archetype = 'dmr'; classTag = '致命瞄准'; }
    return {
      platformId,
      name: platformId,
      tier: pl.tier || 1,
      presetLevel: lv,
      archetype,
      family,
      classTag,
      caliber: cal,
      ammoId,
      magCur: stats ? stats.magMax : (pl.b.magMax || 30),
      magMax: stats ? stats.magMax : (pl.b.magMax || 30),
      attachments: cfg,
      calib,
      w: fp.w,
      h: fp.h,
      cells: fp.cells,
      price,
      stats
    };
  }

   
  function partQuality(p) {
    if (p.craft) return p.price >= 500 ? '绿' : '白';
    const t = p.tier || 1;
    if (t >= 3) return '金';
    if (t === 2) return p.price >= 1800 ? '紫' : '蓝';
    return '绿';
  }
  function registerItems() {
    const DB = NS.CATALOG && NS.CATALOG.ITEM_DB;
    if (!DB) return;
    Object.keys(LEGACY_ATT_ALIAS).forEach(legacyKey => {
      if (legacyKey.startsWith('ATT:')) return;
      const canon = LEGACY_ATT_ALIAS[legacyKey];
      const pid = canon && canon.startsWith('ATT:') ? canon.slice(4) : null;
      const p = pid && PARTS[pid];
      if (p && DB[legacyKey]) {
        DB[legacyKey].partId = p.id;
        DB[legacyKey].price = p.price;
        DB[legacyKey].tier = p.tier || 1;
        DB[legacyKey].note = p.note || '';
      }
    });
    if (DB.ATT_QBZ_SUPP) DB.ATT_QBZ_SUPP.price = 2400;
    Object.values(PARTS).forEach(p => {
      if (!p.price) return;
      const key = 'ATT:' + p.id;
      const rec = {
        name: p.name,
        quality: partQuality(p),
        tier: p.tier || 1,
        note: p.note || '',
        w: p.w || 1,
        h: p.h || 1,
        kg: Math.max(0.03, Math.abs(p.kg) || 0.1),
        cat: 'attachment',
        partId: p.id,
        price: p.price
      };
      if (!DB[key]) DB[key] = rec;
      else Object.assign(DB[key], { name: p.name, quality: rec.quality, tier: rec.tier, note: rec.note, price: p.price });
    });
  }
  registerItems();
  try {
    if (hostWin.addEventListener) {
      if (NS._gsCatalogReadyFn && hostWin.removeEventListener) hostWin.removeEventListener('fe2049:catalog-ready', NS._gsCatalogReadyFn);
      NS._gsCatalogReadyFn = () => { try { registerItems(); } catch (_) {} };
      hostWin.addEventListener('fe2049:catalog-ready', NS._gsCatalogReadyFn);
    }
  } catch (_) {}

   
  const WORKSHOPS = { L26: { name: '黑铁工坊', npc: '梁峭', contact: 'CH24' }, L38: { name: '红锚鬼市', npc: '许清欢', contact: null } };
  const CARRY = ['战术胸挂', '腰封腿包', '战术背包'];
  const MAX_ARMORY_DISCOUNT = 0.35;

  const CRAFT_RECIPES = {
    cr_muz_oilcan: { id: 'ATT_CR_OILCAN', partId: 'cr_muz_oilcan', name: '机滤消音罐', inputs: [{ id: 'M281', qty: 1, label: '半合成汽车机油' }, { id: 'M286', qty: 1, label: '折叠美工刀' }], feeSdu: 120 },
    cr_muz_soup: { id: 'ATT_CR_SOUP', partId: 'cr_muz_soup', name: '罐头制退器', inputs: [{ id: 'M273', qty: 1, label: '不锈钢螺丝杂件盒' }, { id: 'M286', qty: 1, label: '折叠美工刀' }], feeSdu: 60 },
    cr_barrel_saw: { id: 'ATT:cr_barrel_saw', partId: 'cr_barrel_saw', name: '8.5" 锯短管', inputs: [{ id: 'M286', qty: 1, label: '折叠美工刀' }, { id: 'M299', qty: 1, label: '工业砂纸与钢丝球' }], feeSdu: 90 },
    cr_barrel_ak_saw: { id: 'ATT:cr_barrel_ak_saw', partId: 'cr_barrel_ak_saw', name: '8" 锯短 AK 管', inputs: [{ id: 'M286', qty: 1, label: '折叠美工刀' }, { id: 'M299', qty: 1, label: '工业砂纸与钢丝球' }], feeSdu: 80 },
    cr_hg_pipe: { id: 'ATT_CR_PIPE_HG', partId: 'cr_hg_pipe', name: '水管护木', inputs: [{ id: 'M271', qty: 1, label: '工业银灰布基胶带卷' }, { id: 'M272', qty: 1, label: '重型尼龙战术扎带' }], feeSdu: 50 },
    cr_opt_binoc: { id: 'ATT_CR_BINOC', partId: 'cr_opt_binoc', name: '望远镜改瞄', inputs: [{ id: 'M271', qty: 1, label: '工业银灰布基胶带卷' }, { id: 'M273', qty: 1, label: '不锈钢螺丝杂件盒' }], feeSdu: 80 },
    cr_ub_bike: { id: 'ATT:cr_ub_bike', partId: 'cr_ub_bike', name: '单车前握', inputs: [{ id: 'M272', qty: 1, label: '重型尼龙战术扎带' }, { id: 'M273', qty: 1, label: '不锈钢螺丝杂件盒' }], feeSdu: 40 },
    cr_sd_tape: { id: 'ATT:cr_sd_tape', partId: 'cr_sd_tape', name: '胶带手电', inputs: [{ id: 'M271', qty: 1, label: '工业银灰布基胶带卷' }, { id: 'M275', qty: 1, label: '5号碱性干电池排装' }], feeSdu: 30 },
    cr_grip_wrench: { id: 'ATT:cr_grip_wrench', partId: 'cr_grip_wrench', name: '扳手握把', inputs: [{ id: 'M289', qty: 1, label: '重型开口扳手' }, { id: 'M271', qty: 1, label: '工业银灰布基胶带卷' }], feeSdu: 50 },
    cr_stock_pipe: { id: 'ATT_CR_STOCK', partId: 'cr_stock_pipe', name: '钢管焊托', inputs: [{ id: 'M273', qty: 1, label: '不锈钢螺丝杂件盒' }, { id: 'M289', qty: 1, label: '重型开口扳手' }], feeSdu: 70 }
  };

  function getBenchLevel(s) {
    if (NS.economy && typeof NS.economy.getEffectiveFacilityLevel === 'function') {
      const info = NS.economy.getEffectiveFacilityLevel(s, 'bench_ammo');
      return Number(info && info.effectiveLevel) || 0;
    }
    return Number(s && s.BlackSite && s.BlackSite.facilities && s.BlackSite.facilities.bench_ammo && s.BlackSite.facilities.bench_ammo.level) || 0;
  }
  function getOrgInfo(s) {
    if (NS.economy && typeof NS.economy.getOrgStatus === 'function') return NS.economy.getOrgStatus(s);
    const career = (s && s.Career) || {};
    const unlocked = career.当前态 === '编内干员';
    const arc = career.编内档案 || {};
    const orgs = (NS.CATALOG && NS.CATALOG.META && NS.CATALOG.META.organizations) || [];
    const org = unlocked ? orgs.find(o => o.id === arc.组织ID) || null : null;
    return { unlocked, careerMode: career.当前态 || '独身单兵', org, orgId: org ? org.id : null, rankLevel: unlocked ? (Number(arc.权限等级) || 1) : 0 };
  }
  function getArmoryModifiers(s, opts) {
    const o = opts || {};
    const benchLv = getBenchLevel(s);
    const benchDiscount = benchLv >= 3 ? 0.18 : benchLv >= 2 ? 0.10 : 0;
    const orgSt = getOrgInfo(s);
    const isPmc = !!(s && s.PMC && s.PMC.已注册);
    const curRegion = (NS.resolveRegionCode && NS.resolveRegionCode(s && s.FieldState && s.FieldState.所在大区)) || String((s && s.FieldState && s.FieldState.所在大区) || '').split(' ')[0];
    const atOrgBase = !!(orgSt && orgSt.unlocked && orgSt.org && (o.atOrgBase || (orgSt.org.region && curRegion === orgSt.org.region)));
    let orgDiscount = 0, hasArmorySpecialty = false;
    if (orgSt && orgSt.unlocked && orgSt.org) {
      const depts = orgSt.org.specialtyDepts || [];
      hasArmorySpecialty = depts.includes('combat') || depts.includes('tactical');
      if (hasArmorySpecialty) orgDiscount = Number(orgSt.org.extraDiscount) || 0.08;
      else if (atOrgBase) orgDiscount = 0.05;
    }
    const extra = Number(o.extraDiscount) || 0;
    const totalDiscount = Math.min(MAX_ARMORY_DISCOUNT, Math.max(0, +(benchDiscount + orgDiscount + extra).toFixed(4)));
    const hasOrgStorage = !!((orgSt && orgSt.unlocked) || isPmc) && (!NS.containerAccessible || NS.containerAccessible(s, '组织或公司库'));
    return { benchLv, benchDiscount, orgSt, isPmc, atOrgBase, hasArmorySpecialty, orgDiscount, totalDiscount, hasOrgStorage };
  }

   
  const DEAL_RANGE = { shop: [10, 25], bench: [8, 20] };
  function dealOf(s, kind, spot) {
    const [lo, hi] = DEAL_RANGE[kind];
    return (lo + fnv(`FE2049_MOD_DEAL|${resolveDateKey(s)}|${kind}|${spot || ''}`) % (hi - lo + 1)) / 100;
  }
  const pct = x => `${Math.round(x * 100)}%`;
  const capOff = x => Math.min(MAX_ARMORY_DISCOUNT, +x.toFixed(4));
  const relOff = (s, ws) => {
    const c = (s.Social && s.Social.通讯录 || []).find(x => x.id === ws.contact);
    return c && (parseInt(String(c.relation).replace(/[^\d-]/g, ''), 10) || 0) >= 30 ? 0.10 : 0;
  };
   
  function dealBoard(s) {
    const mod = getArmoryModifiers(s), out = Object.keys(WORKSHOPS).map(k => {
      const there = getArmoryModifiers(Object.assign({}, s, { FieldState: Object.assign({}, s.FieldState, { 所在节点: k, 秩序层级: '' }) }));
      return { name: WORKSHOPS[k].name, code: k, off: capOff(relOff(s, WORKSHOPS[k]) + there.totalDiscount + dealOf(s, 'shop', k)) };
    });
    if (mod.benchLv >= 1) out.push({ name: '特勤处军械台', off: capOff(mod.totalDiscount + dealOf(s, 'bench', '')) });
    return out;
  }
   
  function noteSaved(s, pid, saved) {
    if (!(saved > 0)) return;
    const R = s.RuntimeOps = s.RuntimeOps || {}, book = R.配件优惠 = R.配件优惠 && typeof R.配件优惠 === 'object' ? R.配件优惠 : {};
    const [n, sum] = book['ATT:' + pid] || [0, 0];
    book['ATT:' + pid] = [n + 1, Math.round(sum + saved)];
  }
  function clawback(s, id, qty, peek) {
    const book = s?.RuntimeOps?.配件优惠, key = String(id || ''), rec = book && (book[key] || book['ATT:' + (resolvePartId(key) || '')]);
    if (!Array.isArray(rec) || !(rec[0] > 0)) return 0;
    const k = book[key] ? key : 'ATT:' + resolvePartId(key), take = Math.min(rec[0], Math.max(1, Math.floor(Number(qty) || 1))), back = Math.round(rec[1] * take / rec[0]);
    if (!peek) { if (take >= rec[0]) delete book[k]; else book[k] = [rec[0] - take, rec[1] - back]; }
    return back;
  }

   
  function forgetSaved(s, w) { Object.values(w?.attachments || {}).forEach(pid => PARTS[pid]?.price && clawback(s, 'ATT:' + pid, 1)); }

   
  function savedOnStock(s, w) {
    const std = stockParts[w?.platformId] || (missingStockValue(w), stockParts[w?.platformId]) || {}, cur = w?.attachments || {};
    return Object.keys(std).reduce((n, sl) => n + (cur[sl] && cur[sl] === std[sl] ? clawback(s, 'ATT:' + cur[sl], 1, true) : 0), 0);
  }

  function context(s) {
    const rawNode = String((s.FieldState && s.FieldState.所在节点) || '').trim();
    const node = (NS.resolveNodeCode ? NS.resolveNodeCode(rawNode) : '') || rawNode.split(' ')[0];
    const fin = (s.Player && s.Player.财务与保障) || {};
    const trunk = NS.containerAccessible ? NS.containerAccessible(s, '载具货箱') : !!(fin.载具 && fin.载具.当前停放节点 === node);
    const ws = !(NS.isLeavingNode && NS.isLeavingNode(rawNode))
      ? (WORKSHOPS[node] || ((NS.sceneCan?.(s, '工坊') ?? (NS.isAtWorkshopNode && NS.isAtWorkshopNode(rawNode) && /(?:军械|改枪|枪匠|黑铁|工坊|维修)/.test(rawNode))) ? { npc: rawNode.replace(/^[LJ]\d{2}[\s\-·]*/i, '').trim() || '维修工坊', title: '战术改装工位', discount: 1 } : null))
      : null;
    const mod = getArmoryModifiers(s);
    const isSafehouse = NS.matchesSafehouse
      ? NS.matchesSafehouse(s, rawNode)
      : (NS.containerAccessible ? NS.containerAccessible(s, '安全屋储物') : !!(fin.安全屋 && fin.安全屋.节点ID === node));
    const stashHere = NS.containerAccessible(s, '安全屋储物') && !!NS.containerLayout(s, '安全屋储物');
    const isPmcBase = !isSafehouse && NS.ownBases(s).length > 0 && (stashHere || !!NS.baseHere(s));
    const baseInfo = { benchLv: mod.benchLv, benchDiscount: mod.benchDiscount, orgDiscount: mod.orgDiscount, totalDiscount: mod.totalDiscount, hasOrgStorage: mod.hasOrgStorage, freeCalib: false };

    if (s.FieldState && s.FieldState.行踪状态 === '交火中') {
      return Object.assign(baseInfo, { mode: 'combat', label: '交火中', note: '交火中无法改枪', storages: [], market: false, craft: false, returnTo: CARRY });
    }
    if (isSafehouse || isPmcBase || stashHere || mod.atOrgBase) {
      const storages = [];
      if (stashHere) storages.push('安全屋储物');
      if (mod.hasOrgStorage) storages.push('组织或公司库');
      if (trunk) storages.push('载具货箱');
      const craftUnlocked = mod.benchLv >= 2;
      const freeCalib = mod.benchLv >= 1;
      const label = isSafehouse ? '藏身处' : isPmcBase ? (mod.isPmc ? 'PMC 基地' : '据点') : stashHere && !mod.atOrgBase ? '藏身处' : `${(mod.orgSt.org && (mod.orgSt.org.shortName || mod.orgSt.org.name)) || '组织'}军械库`;
      const npc = craftUnlocked ? (isPmcBase && mod.isPmc ? 'PMC 军械台' : isSafehouse || isPmcBase || !mod.atOrgBase ? '基地军械台' : `${(mod.orgSt.org && (mod.orgSt.org.shortName || mod.orgSt.org.name)) || '组织'}军械台`) : null;
      const deal = mod.benchLv >= 1 || (mod.atOrgBase && !isSafehouse && !isPmcBase) ? dealOf(s, 'bench', '') : 0;
      const off = Math.min(MAX_ARMORY_DISCOUNT, +(mod.totalDiscount + deal).toFixed(4));
      const craftDiscount = +(1 - off).toFixed(4);
      const extraNotes = [];
      if (craftUnlocked) extraNotes.push(`军械台 Lv${mod.benchLv} 改件可用`);
      else if (freeCalib) extraNotes.push('免费基础精校');
      if (off > 0) extraNotes.push(`今天改枪便宜 ${pct(off)}${deal ? '，明天换价' : ''}`);
      const prefix = isSafehouse ? (fin.安全屋.档位 || '藏身处') : label;
      return Object.assign(baseInfo, {
        mode: 'hideout', label,
        note: `${prefix}，可调用仓库库存与交易行现货${extraNotes.length ? '，' + extraNotes.join('，') : ''}`,
        storages, market: true, craft: craftUnlocked, baseWorkshop: craftUnlocked, freeCalib, craftDiscount, deal, off, npc, returnTo: storages.concat(CARRY)
      });
    }
    if (ws) {
      const relDisc = relOff(s, ws);
      const deal = dealOf(s, 'shop', WORKSHOPS[node] ? node : '');
      const combinedCraftDisc = capOff(relDisc + mod.totalDiscount + deal);
      const storages = (mod.hasOrgStorage ? ['组织或公司库'] : []).concat(trunk ? ['载具货箱'] : []);
      return Object.assign(baseInfo, {
        mode: 'workshop', label: ws.name,
        note: `${ws.npc}坐镇，可用交易行现货与工坊自制改件，今天改枪便宜 ${pct(combinedCraftDisc)}，明天换价`,
        storages, market: true, craft: true, freeCalib: true, deal: +(deal + relDisc).toFixed(4), off: combinedCraftDisc,
        craftDiscount: Math.max(1 - MAX_ARMORY_DISCOUNT, +(1 - combinedCraftDisc).toFixed(4)),
        npc: ws.npc, returnTo: (trunk ? ['载具货箱'] : []).concat(mod.hasOrgStorage ? ['组织或公司库'] : [], CARRY)
      });
    }
    const order = NS.canTerminalDeliver ? NS.canTerminalDeliver(s) : { ok: false };
    if (order.ok) {
      const storages = (mod.hasOrgStorage ? ['组织或公司库'] : []).concat(trunk ? ['载具货箱'] : []);
      return Object.assign(baseInfo, {
        mode: 'zone', label: '终端改枪',
        note: `可在终端按市场价买配件直接装。今天去这些地方改更便宜：${dealBoard(s).map(x => `${x.name} ${pct(x.off)}`).join('、')}`,
        storages, market: true, craft: false, craftDiscount: 1, deal: 0, off: 0,
        returnTo: (trunk ? ['载具货箱'] : []).concat(mod.hasOrgStorage ? ['组织或公司库'] : [], CARRY)
      });
    }
    return Object.assign(baseInfo, { mode: 'field', label: '野外', note: '只能使用随身携带的散件，回到安全区或秩序区就能在终端买配件', storages: [], market: false, craft: false, returnTo: CARRY });
  }

  function fnv(str) { let h = 2166136261 >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function resolveDateKey(s) {
    if (NS.economy && typeof NS.economy.getDateKey === 'function') return NS.economy.getDateKey(s);
    if (NS.getDateKey) return NS.getDateKey(s);
    const t = (s && s.World && s.World.绝对时间) || { 年: 2049, 月: 4, 日: 14 };
    return `${t.年 || 2049}-${String(t.月 || 1).padStart(2, '0')}-${String(t.日 || 1).padStart(2, '0')}`;
  }
  function quote(s, partOrId, opts) {
    const p = typeof partOrId === 'object' && partOrId ? partOrId : getPart(partOrId);
    if (!p || !p.price) return 0;
    const o = opts || {};
    const state = s || (NS.getState && NS.getState());
    const mod = (o.raw || o.noDiscount) ? { totalDiscount: 0 } : getArmoryModifiers(state, o);
    const discMult = Math.max(1 - MAX_ARMORY_DISCOUNT, +(1 - mod.totalDiscount).toFixed(4));
    if (NS.economy && typeof NS.economy.getLivePrice === 'function') {
      const attKey = 'ATT:' + p.id;
      const live = NS.economy.getLivePrice(state, attKey, o.channel || 'mercury', o);
      let baseLive = (live && Number.isFinite(live.unitPrice) && live.unitPrice > 0) ? live.unitPrice : p.price;
      const eco = state && state.Economy;
      const ovMap = eco && eco.exchangeOverrides;
      if (ovMap && live && live.id !== attKey && ovMap[live.id] === undefined && ovMap[attKey] !== undefined) {
        const winKey = NS.economy.getExchangeWindowKey ? NS.economy.getExchangeWindowKey(state) : '';
        if (!eco.exchangeWindowKey || eco.exchangeWindowKey === winKey) {
          const ov = ovMap[attKey];
          if (typeof ov === 'number' && Number.isFinite(ov) && ov > 0) baseLive = Math.max(1, Math.round(baseLive * Math.max(0.35, Math.min(5, ov))));
          else if (ov && typeof ov === 'object') {
            if (ov.price != null && Number.isFinite(Number(ov.price)) && Number(ov.price) > 0) baseLive = Math.round(Number(ov.price));
            else if (ov.mult != null && Number.isFinite(Number(ov.mult)) && Number(ov.mult) > 0) baseLive = Math.max(1, Math.round(baseLive * Math.max(0.35, Math.min(5, Number(ov.mult)))));
          }
        }
      }
      return Math.max(1, Math.round(baseLive * discMult));
    }
    const key = resolveDateKey(state);
    let mult = 1;
    try {
      const hot = (state && state.World && Array.isArray(state.World.热点事件)) ? state.World.热点事件 : [];
      const cachedEv = state && state.World && state.World.内网缓存 && state.World.内网缓存[key] && state.World.内网缓存[key].activeEvent;
      const evs = hot.length ? hot : (cachedEv ? [cachedEv] : []);
      for (const ev of evs) {
        if (!ev) continue;
        const tag = ev.tag;
        if (tag && ((tag === 'western_ammo' && p.tag === 'WEST_AR') || (tag === 'ammo_762' && p.tag === 'WARSAW_AK') || (tag === 'ammo_58' && p.tag === 'EAST_QBZ') || (tag === 'electronics' && p.tag === 'electronics'))) mult *= Number(ev.mult) || 1;
      }
    } catch (_) {}
    const jitter = 0.92 + (fnv(key + p.id) % 1700) / 10000;
    return Math.max(10, Math.round(p.price * mult * jitter * discMult / 10) * 10);
  }
  function craftPrice(ctx, p) { return Math.round(p.price * (ctx.craftDiscount || 1) / 10) * 10; }
  function ownedItems(s, partId, containers) {
    const pid = resolvePartId(partId);
    if (!pid || !s || !s.Inventory || !Array.isArray(s.Inventory.Items)) return [];
    return s.Inventory.Items.filter(i => i && !i.reservedBy && containers.includes(i.container) && resolvePartId(i.id) === pid && i.qty > 0);
  }

  function evaluatePartCraft(s, partOrId, opts) {
    const state = s || (NS.getState && NS.getState());
    const o = opts || {};
    const pid = resolvePartId(typeof partOrId === 'object' && partOrId ? partOrId.id : partOrId);
    const rec = pid ? CRAFT_RECIPES[pid] : null;
    if (!rec) return { ok: false, blockReason: '未找到对应的工坊改件配方' };
    const ctx = context(state);
    const discMult = ctx.craftDiscount != null ? ctx.craftDiscount : 1;
    const effRec = Object.assign({}, rec, { feeSdu: Math.max(0, Math.round((Number(rec.feeSdu) || 0) * discMult)) });
    const qty = Math.max(1, Math.floor(o.qty || 1));
    if (NS.economy && typeof NS.economy.evaluateExchange === 'function') {
      const ev = NS.economy.evaluateExchange(state, 'gunsmith_part', pid, qty, Object.assign({ recipe: effRec }, o));
      if (ev && ev.ok && !ev.blockReason && !ctx.craft && !o.ignoreLocation) {
        ev.blockReason = '需前往黑铁工坊或将弹药/军械台升至 Lv2';
        ev.canExecuteNoFill = false;
        ev.canExecuteWithFill = false;
      }
      if (ev) ev.recipe = effRec;
      return ev;
    }
    let fillMaterialsCost = 0, hasMissing = false;
    const ingredients = effRec.inputs.map(inp => {
      const need = Math.max(1, (Number(inp.qty) || 1) * qty);
      const owned = NS.countById ? NS.countById(state, inp.id, { requireFullDur: true, requireAccessible: false }) : 0;
      const missing = Math.max(0, need - owned);
      if (missing > 0) hasMissing = true;
      const def = NS.itemDef && NS.itemDef(inp.id);
      const unitMercuryPrice = Number(def && def.price) || 200;
      const fillCost = missing * unitMercuryPrice;
      fillMaterialsCost += fillCost;
      return { key: inp.id, id: inp.id, name: inp.label || (def && def.name) || inp.id, need, owned, missing, unitMercuryPrice, fillCost, fillItemId: inp.id, checked: true };
    });
    const feeSdu = effRec.feeSdu * qty;
    const totalOutOfPocket = fillMaterialsCost + feeSdu;
    const cash = Number(state && state.Player && state.Player.财务与保障 && state.Player.财务与保障.个人现金SDU) || 0;
    let blockReason = ctx.mode === 'combat' ? '交火中无法改枪' : (!ctx.craft && !o.ignoreLocation ? '需前往黑铁工坊或将弹药/军械台升至 Lv2' : '');
    if (!blockReason && cash < totalOutOfPocket) blockReason = `资金不足（需要 ${totalOutOfPocket} SDU）`;
    return {
      ok: true, kind: 'gunsmith_part', targetKey: pid, qty,
      targetId: effRec.id, targetName: effRec.name, targetKind: 'item', targetQty: qty,
      ingredients, feeSdu, fillMaterialsCost, totalOutOfPocket,
      hasMissing, canExecuteNoFill: !blockReason && !hasMissing && cash >= feeSdu,
      canExecuteWithFill: !blockReason && cash >= totalOutOfPocket,
      canAfford: cash >= (hasMissing ? totalOutOfPocket : feeSdu),
      blockReason, recipe: effRec
    };
  }

  function sourceOf(s, ctx, w, sl, p) {
    if (!p) return { kind: 'none', ok: false, label: '' };
    if (w.attachments && w.attachments[sl] === p.id) return { kind: 'installed', ok: true, label: '已装' };
    if (!p.price) return { kind: 'factory', ok: true, label: '原厂' };
    const c = ownedItems(s, p.id, CARRY);
    if (c.length) return { kind: 'carry', ok: true, label: `随身×${c.reduce((a, i) => a + i.qty, 0)}`, uid: c[0].uid };
    const st = ownedItems(s, p.id, ctx.storages);
    if (st.length) {
      const fromOrg = st[0].container === '组织或公司库';
      return { kind: 'storage', ok: true, label: `${fromOrg ? '组织库' : '仓库'}×${st.reduce((a, i) => a + i.qty, 0)}`, uid: st[0].uid, container: st[0].container };
    }
    if (p.craft) return ctx.craft ? { kind: 'craft', ok: true, label: `${ctx.npc || '工坊'}制作`, cost: craftPrice(ctx, p) } : { kind: 'locked', ok: false, label: '需到枪匠铺或 Lv2 军械台' };
    if (ctx.market) return { kind: 'buy', ok: true, label: '交易行', cost: quote(s, p, ctx.mode === 'zone' ? { raw: true } : { extraDiscount: ctx.deal || 0 }) };
    return { kind: 'locked', ok: false, label: '需回安全区或秩序区' };
  }

   
  function plan(s, w, draft, calib, story) {
    const ctx = story ? Object.assign(context(s), { market: false, craft: false }) : context(s);
    const pl = platformOf(w);
    const now = w.attachments || {};
    const changes = [], blocked = [];
    let cost = 0;
    slotsFor(pl, draft).forEach(sl => {
      if (now[sl] === draft[sl]) return;
      const p = PARTS[draft[sl]];
      const src = sourceOf(s, ctx, w, sl, p);
      changes.push({ sl, from: now[sl], to: draft[sl], src });
      if (!src.ok) blocked.push(p ? p.name : SLOT_NAME[sl]);
      cost += src.cost || 0;
    });
    const removed = [];
    Object.keys(now).forEach(sl => { if (now[sl] !== draft[sl] && PARTS[now[sl]] && PARTS[now[sl]].price) removed.push(now[sl]); });
    const calibChanged = ['fore', 'weight', 'cheek', 'gas'].some(k => (+((w.calib || {})[k]) || 0) !== (+((calib || {})[k]) || 0));
    return { ctx, changes, removed, blocked, cost, calibChanged };
  }

   
  function tellStory(s, msg) { NS.rx?.note?.('枪械', msg, s); }
  function applyBuild(wId, draft, calib) {
    const s0 = NS.getState();
    const s = NS.cloneState ? NS.cloneState(s0) : JSON.parse(JSON.stringify(s0));
    const r = installBuild(s, wId, draft, calib);
    if (r.ok) NS.saveState(s, r.msg);
    return r;
  }
   
  function installBuild(s, wId, draft, calib, opts) {
    const story = !!(opts && opts.story);
    const w = s.Inventory.Weapons.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    ensureBuild(w);
    const normDraft = {};
    Object.keys(draft || {}).forEach(sl => { normDraft[sl] = resolvePartId(draft[sl]) || draft[sl]; });
    const cfg = sanitize(w, normDraft);
    const bad = conflicts(w, cfg);
    if (bad.length) return { ok: false, msg: bad[0].msg };
    if (!(w.位置 === '持握' || NS.containerAccessible(s, w.位置))) return { ok: false, msg: `这把枪在${w.位置}，到达后才能改装。` };
    const pln = plan(s, w, cfg, calib || w.calib, story);
    if (pln.ctx.mode === 'combat') return { ok: false, msg: '交火中无法改枪。' };
    if (pln.blocked.length) return { ok: false, msg: `缺少：${pln.blocked.join('、')}。${pln.ctx.mode === 'field' ? '野外只能装随身携带的散件。' : ''}` };
    const fin = s.Player.财务与保障;
    if (pln.cost > fin.个人现金SDU) return { ok: false, msg: `资金不足：需要 ${pln.cost.toLocaleString()} SDU，现有 ${fin.个人现金SDU.toLocaleString()} SDU。` };
    const bought = [], used = [];
    pln.changes.forEach(c => {
      const p = PARTS[c.to];
      if (c.src.kind === 'carry' || c.src.kind === 'storage') {
        NS.consumeItem(s, c.src.uid, 1);
        used.push(`${p.name}（${c.src.kind === 'carry' ? '随身' : c.src.container === '组织或公司库' ? '组织/公司库' : '仓库'}）`);
      } else if (c.src.kind === 'buy' || c.src.kind === 'craft') {
        noteSaved(s, p.id, quote(s, p, { raw: true }) - c.src.cost);
        bought.push(`${p.name}（${c.src.kind === 'craft' ? (pln.ctx.npc || '工坊') + '制作' : '交易行'} ${c.src.cost} SDU）`);
      }
    });
    const stored = [];
    for (const id of pln.removed) {
      const key = 'ATT:' + id, def = NS.itemDef(key);
      if (!def) continue;
      const slot = NS.findSlotIn(s, pln.ctx.returnTo, def.w, def.h, null);
      if (!slot) return { ok: false, msg: `拆下的${PARTS[id].name}没有地方放，先腾出空间。` };
      s.Inventory.Items.push(NS.makeItem(key, slot.container, 1, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot }));
      const contLabel = slot.container === '腰封腿包' ? '口袋' : slot.container === '安全屋储物' ? '安全屋' : slot.container === '组织或公司库' ? '组织/公司库' : slot.container;
      stored.push(`${PARTS[id].name}→${contLabel}`);
    }
    fin.个人现金SDU -= pln.cost;
    const before = computeStats(w, w.attachments, w.calib);
    w.attachments = cfg;
    w.calib = Object.assign({ fore: 0, weight: 0, cheek: 0, gas: 0 }, calib || w.calib);
    const after = computeStats(w, w.attachments, w.calib);
    w.magMax = after.magMax; w.magCur = Math.min(w.magCur, w.magMax);
    let resizeNote = '';
    if (w.位置 !== '持握' && w.pouch) {
      const fp = calcFootprint(w, w.attachments);
      const curW = w.rot ? fp.h : fp.w;
      const curH = w.rot ? fp.w : fp.h;
      const canStay = NS.canPlaceWeapon && NS.canPlaceWeapon(s, w.wId, w.位置, w.pouch, w.x || 0, w.y || 0, curW, curH);
      if (canStay) {
        w.w = curW; w.h = curH;
      } else {
        const sl = NS.findSlot && NS.findSlot(s, w.位置, fp.w, fp.h, w.wId);
        if (sl) {
          w.pouch = sl.pouch; w.x = sl.x; w.y = sl.y; w.w = sl.w; w.h = sl.h; w.rot = sl.rot;
          resizeNote = `；枪械尺寸变为 ${fp.w}×${fp.h}，已在${w.位置}内自动重排`;
        } else {
          const fallbackContainers = ['安全屋储物', '载具货箱', '组织或公司库', '战术背包'].filter(c => c !== w.位置);
          const alt = NS.findSlotIn && NS.findSlotIn(s, fallbackContainers, fp.w, fp.h, w.wId);
          if (alt) {
            w.位置 = alt.container; w.槽位 = '格位'; w.pouch = alt.pouch; w.x = alt.x; w.y = alt.y; w.w = alt.w; w.h = alt.h; w.rot = alt.rot;
            resizeNote = `；枪械尺寸变为 ${fp.w}×${fp.h}，已自动转存至${alt.container}`;
          } else if (['载具货箱', '安全屋储物', '组织或公司库'].includes(w.位置)) {
            w.槽位 = '枪架';
            delete w.pouch; delete w.x; delete w.y; delete w.w; delete w.h; delete w.rot;
            resizeNote = `；枪械尺寸变为 ${fp.w}×${fp.h}，已改放至${w.位置}枪架`;
          } else {
            return { ok: false, msg: `改装后「${w.platformId}」占格变为 ${fp.w}×${fp.h}，${w.位置}与可用仓库均放不下，请先腾出空间。` };
          }
        }
      }
    }
    const changed = pln.changes.map(c => `${SLOT_NAME[c.sl]}→${PARTS[c.to].name}`);
    const delta = (k, n) => (after[k] !== before[k] ? `${n}${before[k]}→${after[k]}` : '');
    const statTxt = [delta('vRec', '垂直'), delta('hRec', '水平'), delta('ergo', '操控'), delta('stab', '稳定'), delta('range', '射程'), delta('noise', '噪声'), delta('magMax', '弹容'), delta('weightKg', '重量')].filter(Boolean).join('，');
    const where = story ? '' : pln.ctx.mode === 'workshop' ? `在${pln.ctx.label}` : pln.ctx.mode === 'hideout' ? `在${pln.ctx.label}` : pln.ctx.mode === 'zone' ? '在终端下单，' : '在野外';
    const msg = `${where}改装 ${w.platformId}：${changed.join('、') || '精校调整'}${pln.cost ? `；花费 ${pln.cost.toLocaleString()} SDU` : ''}${stored.length ? `；拆下件 ${stored.slice(0, 3).join('、')}${stored.length > 3 ? '等' : ''}` : ''}${resizeNote}。`;
    const prevMods = Array.isArray(s.RuntimeOps.改装记录) ? s.RuntimeOps.改装记录 : [];
    const newModRec = { 时间: resolveDateKey(s), 地点: pln.ctx.label, 枪: w.platformId, 变更: changed, 购入: bought, 使用库存: used, 拆下去向: stored, 花费SDU: pln.cost, 数值: statTxt, 已注入: false };
    if (!story) s.RuntimeOps.改装记录 = prevMods.filter(r => r && !r.已注入).concat([newModRec], prevMods.filter(r => r && r.已注入)).slice(0, 12);
    return { ok: true, msg };
  }

   
  const SLOT_WORDS = { 枪口: 'muzzle', 枪管: 'barrel', 导气: 'gas', 护木: 'handguard', 前握: 'underbarrel', 下挂: 'underbarrel', 侧挂: 'side', 战术: 'side', 镜桥: 'mount', 瞄具: 'optic', 光学: 'optic', 副镜: 'optic_aux', 握把: 'grip', 后握: 'grip', 枪托: 'stock', 弹匣: 'mag' };
  const PART_KINDS = {
    optic: { 红点: ['rds', 'rmr'], 全息: ['holo'], 定倍镜: ['prism', 'acog', 'qmk', 'pso'], 变倍镜: ['lpvo'], 狙击镜: ['scope'], 热成像: ['therm'] },
    optic_aux: { 红点: ['mini', 'canted'], 增倍镜: ['mag'] },
    muzzle: { 消音器: ['supp'], 制退器: ['brake'], 消焰器: ['flash', 'birdcage', 'slant'], 补偿器: ['comp'] },
    side: { 战术灯: ['light', 'strobe'], 激光: ['laser', 'peq'] },
    underbarrel: { 垂直握把: ['vfg', 'stub'], 斜握把: ['afg'], 阻手器: ['stop'], 两脚架: ['bipod'], 榴弹发射器: ['gl'], 下挂霰弹: ['shotty'] },
    stock: { 折叠托: ['fold', 'skel'], 缓冲托: ['hydra', 'buffer', 'sopmod'], 精确托: ['prec'] }
  };
  const PART_GUIDE = { 部位: ['枪口', '枪管', '导气', '护木', '前握', '侧挂', '镜桥', '瞄具', '副镜', '握把', '枪托', '弹匣'], 类型: PART_KINDS };
  const slotKey = v => { const t = String(v || '').trim(); return SLOT_NAME[t] ? t : SLOT_WORDS[t] || ''; };
  const plainName = v => String(v || '').normalize('NFKC').replace(/[\s\-·×"'“”「」（）()]/g, '').toLowerCase();
  const nameCloseness = (a, b) => {
    const cut = t => new Set(Array.from({ length: Math.max(0, t.length - 1) }, (_, i) => t.slice(i, i + 2))), x = cut(plainName(a)), y = cut(plainName(b));
    return x.size && y.size ? 2 * [...x].filter(k => y.has(k)).length / (x.size + y.size) : 0;
  };
  function gunByRef(s, ref) {
    const k = plainName(ref);
    if (!k) return null;
    const list = guns(s).slice().sort((a, b) => (b.位置 === '持握') - (a.位置 === '持握'));
    return list.find(w => w.wId === String(ref).trim()) || list.find(w => [w.槽位, w.platformId, w.name].some(x => plainName(x) === k)) || null;
  }
   
  function matchStoryPart(s, q) {
    const sl = slotKey(q.部位);
    if (!sl) throw Error('部位只能填 ' + PART_GUIDE.部位.join('、'));
    const gun = gunByRef(s, q.适配), pl = gun ? platformOf(gun) : PLATFORMS[String(q.适配 || '').trim()] ? platformOf(String(q.适配).trim()) : null;
    const mine = pl ? [pl] : guns(s).sort((a, b) => (b.位置 === '持握') - (a.位置 === '持握')).map(platformOf);
    const all = Object.values(PARTS).filter(p => p.slot === sl && p.price && !p.craft);
    let pool = all.filter(p => mine.some(x => (SYS_SLOTS[x.sys] || []).includes(sl) && fitsPlatform(p, x)));
    if (!pool.length) pool = all;
    const kind = String(q.类型 ?? '').trim(), kinds = (PART_KINDS[sl] || {})[kind], num = parseFloat((kind.match(/\d+(?:\.\d+)?/) || [])[0]), tier = Math.max(0, Math.min(3, Math.round(Number(q.档次)) || 0));
    if (sl === 'mag' && num && pl && Object.values(PARTS).some(p => p.slot === 'mag' && !p.price && fitsPlatform(p, pl) && p.m.mag === num) && !pool.some(p => p.m.mag === num && nameCloseness(q.物品 || q.名称, p.name) >= 0.4)) return { free: true, sl, gun };
    const score = p => {
      let v = nameCloseness(q.物品 || q.名称, p.name) * 12;
      if (kinds) v += kinds.includes((p.vis || {}).k) ? 100 : 0;
      if (num && sl === 'mag') v -= Math.abs((p.m.mag || 0) - num) * 2;
      if (num && sl === 'barrel') v -= Math.abs((parseFloat(p.name.match(/\d+(?:\.\d+)?/)?.[0]) || 99) - num) * 4;
      if (tier) v -= Math.abs((p.tier || 1) - tier) * 10;
       
      const at = mine.findIndex(x => fitsPlatform(p, x));
      return v - (at < 0 ? 9 : at) * 3;
    };
    const best = pool.map(p => ({ p, v: score(p) })).sort((a, b) => b.v - a.v || a.p.price - b.p.price)[0];
    if (!best) throw Error('没有对得上的配件');
    return { pid: best.p.id, sl, gun };
  }
   
  function whyNot(w, cfg, p) {
    const pl = platformOf(w), f = p.fit || {}, sl = p.slot;
    if (!(SYS_SLOTS[pl.sys] || []).includes(sl)) return `这把枪没有${SLOT_NAME[sl]}位`;
    if (!fitsPlatform(p, pl)) {
      if (f.plat && !f.plat.includes(pl.id)) return `只能装在 ${f.plat.join('、')} 上`;
      if (f.th && !f.th.includes(pl.th)) return '枪口口径不对';
      if (f.mg && !f.mg.includes(pl.mg)) return '弹匣制式不对';
      return '和这把枪不是一个枪系';
    }
    if (!slotsFor(pl, cfg).includes(sl)) {
      if (sl === 'optic') return '要先装带导轨的镜桥';
      if (sl === 'optic_aux') return '要先装能配副镜的主镜';
      if (sl === 'underbarrel' || sl === 'side') return '要先换带导轨的护木';
      if (sl === 'muzzle') return '要先换带螺纹的枪管';
      return `这把枪没有${SLOT_NAME[sl]}位`;
    }
    if (f.optic && !partsFor(w, sl, cfg).includes(p)) return '和现在的主镜配不上';
    if (p.onlyIntegral && !(PARTS[cfg.barrel] || {}).integral) return '只能配一体微声枪管';
    const bad = conflicts(w, sanitize(w, Object.assign({}, cfg, { [sl]: p.id }), sl)).find(c => c.slots.includes(sl));
    return bad ? bad.msg : '';
  }
   
  function storyMod(s, ref, on, off) {
    const w = gunByRef(s, ref);
    if (!w) throw Error('没有找到要改的枪，枪 写它的编号或型号');
    ensureBuild(w);
    let cfg = Object.assign({}, w.attachments);
    const spots = CARRY.concat(['载具货箱', '安全屋储物', '组织或公司库'].filter(c => NS.containerAccessible(s, c)));
     
    const first = p => { const n = ['barrel', 'gas', 'handguard', 'mount', 'optic'].indexOf(p.slot); return n < 0 ? 9 : n; };
    const want = on.map(x => {
      const k = String(x || '').trim(), it = s.Inventory.Items.find(i => i && spots.includes(i.container) && !i.reservedBy && (i.uid === k || i.id === k || plainName((NS.itemDef(i.id) || {}).name) === plainName(k) && k));
      const pid = it && resolvePartId(it.id);
      if (!it) throw Error(`手头没有 ${k}`);
      if (!pid) throw Error(`${(NS.itemDef(it.id) || {}).name || k} 还没登记成配件，先用 认配件`);
      return PARTS[pid];
    }).sort((a, b) => first(a) - first(b));
    for (const x of off) {
      const sl = slotKey(x);
      if (!sl) throw Error('拆下 只能填部位：' + PART_GUIDE.部位.join('、'));
      if (want.some(p => p.slot === sl)) continue;
      const fits = partsFor(w, sl, cfg).filter(p => p.id !== cfg[sl]);
      let plain = fits.find(p => !p.price && !p.craft) || fits.find(p => ownedItems(s, p.id, CARRY).length);
       
      if (!plain && sl === 'muzzle') {
        const stock = fits.filter(p => !p.craft).sort((a, b) => a.price - b.price)[0];
        if (stock && NS.addItem(s, 'ATT:' + stock.id, 1, '战术背包')) { noteSaved(s, stock.id, stock.price); plain = stock; }
      }
      if (!plain) throw Error(`${SLOT_NAME[sl]}拆下来枪就不能用了，要换就把新的一起写进 装上`);
      cfg = sanitize(w, Object.assign({}, cfg, { [sl]: plain.id }), sl);
    }
    for (const p of want) {
      const why = whyNot(w, cfg, p);
      if (why) throw Error(`${p.name}装不到 ${w.platformId} 上：${why}`);
      cfg = sanitize(w, Object.assign({}, cfg, { [p.slot]: p.id }), p.slot);
    }
    const lost = want.find(p => cfg[p.slot] !== p.id);
    if (lost) throw Error(`${lost.name}和一起装的别的配件冲突`);
    if (JSON.stringify(cfg) === JSON.stringify(w.attachments)) return `${w.platformId} 已经是这样的配置`;
    const r = installBuild(s, w.wId, cfg, w.calib, { story: true });
    if (!r.ok) throw Error(r.msg);
    return r.msg;
  }

  function mount(wId, slotOrPartId, partIdOpt) {
    const s = NS.getState();
    const w = s && s.Inventory && s.Inventory.Weapons.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    ensureBuild(w);
    const rawPart = partIdOpt !== undefined ? partIdOpt : slotOrPartId;
    const pid = resolvePartId(rawPart);
    const p = pid && PARTS[pid];
    if (!p) return { ok: false, msg: `未知配件：${rawPart}` };
    const sl = partIdOpt !== undefined ? (LEGACY_SLOT[slotOrPartId] || slotOrPartId) : p.slot;
    return applyBuild(wId, sanitize(w, Object.assign({}, w.attachments, { [sl]: pid }), sl), w.calib);
  }
  function unmount(wId, slot) {
    const s = NS.getState();
    const w = s && s.Inventory && s.Inventory.Weapons.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    ensureBuild(w);
    const sl = LEGACY_SLOT[slot] || slot;
    const pool = partsFor(w, sl, w.attachments).filter(p => !p.craft && !p.price);
    if (!pool.length) return { ok: false, msg: `${SLOT_NAME[sl] || sl}没有可替换的原厂空位。` };
    return applyBuild(wId, sanitize(w, Object.assign({}, w.attachments, { [sl]: pool[0].id }), sl), w.calib);
  }
  function strip(wId) {
    const s = NS.getState();
    const w = s && s.Inventory && s.Inventory.Weapons.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    ensureBuild(w);
    const next = Object.assign({}, w.attachments);
    slotsFor(platformOf(w), next).forEach(sl => {
      const free = partsFor(w, sl, next).find(p => !p.craft && !p.price);
      if (free) next[sl] = free.id;
    });
    return applyBuild(wId, sanitize(w, next), w.calib);
  }
  function buyAndMount(wId, slotOrPartId, partIdOpt) { return mount(wId, slotOrPartId, partIdOpt); }
  function calibrate(wId, calibPatch) {
    const s = NS.getState();
    const w = s && s.Inventory && s.Inventory.Weapons.find(x => x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    ensureBuild(w);
    const next = Object.assign({ fore: 0, weight: 0, cheek: 0, gas: 0 }, w.calib || {});
    ['fore', 'weight', 'cheek', 'gas'].forEach(k => {
      if (calibPatch && calibPatch[k] !== undefined) next[k] = Math.max(-1, Math.min(1, +(+calibPatch[k] || 0).toFixed(1)));
    });
    return applyBuild(wId, w.attachments, next);
  }

   
  function _normDur(w) {
    if (typeof NS.normalizeWeaponDurability === 'function') return NS.normalizeWeaponDurability(w);
    if (!w || typeof w !== 'object') return w;
    const dm = Number(w.durMax);
    w.durMax = Number.isFinite(dm) && dm > 0 ? Math.max(1, Math.min(100, Math.round(dm * 10) / 10)) : 100;
    const d = Number(w.dur);
    w.dur = Number.isFinite(d) ? Math.max(0, Math.min(w.durMax, Math.round(d * 10) / 10)) : w.durMax;
    const rf = Number(w.roundsFired);
    w.roundsFired = Number.isFinite(rf) && rf >= 0 ? Math.floor(rf) : 0;
    return w;
  }

  function _resolveStateArg(stateOrId, secondArg, thirdArg) {
    if (stateOrId && typeof stateOrId === 'object' && stateOrId.Inventory) {
      return { passedState: true, state: stateOrId, a: secondArg, b: thirdArg };
    }
    const s0 = NS.getState ? NS.getState() : null;
    const cloned = s0 ? (NS.cloneState ? NS.cloneState(s0) : JSON.parse(JSON.stringify(s0))) : null;
    return { passedState: false, state: cloned, a: stateOrId, b: secondArg };
  }

  function _storeRemovedPart(s, returnTo, partId, allowPending) {
    const p = PARTS[partId];
    if (!p) return { ok: false, reason: '未知配件' };
    const key = 'ATT:' + partId;
    const def = (NS.itemDef && NS.itemDef(key)) || { name: p.name, w: p.w || 1, h: p.h || 1 };
    const slot = NS.findSlotIn && NS.findSlotIn(s, returnTo, def.w || 1, def.h || 1, null);
    if (slot) {
      const it = NS.makeItem
        ? NS.makeItem(key, slot.container, 1, { pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot })
        : { uid: 'ATT_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), id: key, qty: 1, container: slot.container, pouch: slot.pouch, x: slot.x, y: slot.y, w: slot.w, h: slot.h, rot: slot.rot };
      s.Inventory.Items.push(it);
      const contLabel = slot.container === '腰封腿包' ? '口袋' : slot.container === '安全屋储物' ? '安全屋' : slot.container === '组织或公司库' ? '组织/公司库' : slot.container;
      return { ok: true, where: contLabel, pending: false, item: it };
    }
    if (allowPending) {
      s.Economy = s.Economy || {};
      s.Economy.pendingPickups = Array.isArray(s.Economy.pendingPickups) ? s.Economy.pendingPickups : [];
      s.Economy.pendingPickups.push({
        pickupId: 'PKP_ATT_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
        kind: 'item',
        id: key,
        name: p.name,
        qty: 1,
        source: 'gunsmith_strip'
      });
      return { ok: true, where: '待领区', pending: true };
    }
    return { ok: false, reason: `拆下的${p.name}没有空间存放` };
  }

  function stripParts(stateOrWId, wIdOrOpts, optsMaybe) {
    const resolved = _resolveStateArg(stateOrWId, wIdOrOpts, optsMaybe);
    const s = resolved.state;
    const wId = resolved.a;
    const opts = (resolved.b && typeof resolved.b === 'object') ? resolved.b : {};
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const ctx = context(s);
    if (ctx.mode === 'combat' && !opts.ignoreCombat) return { ok: false, msg: '交火中无法拆卸配件。' };
    const w = (s.Inventory.Weapons || []).find(x => x && x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    if (w.family === 'MELEE' || w.archetype === 'melee' || !platformOf(w)) return { ok: false, msg: '近战武器没有可拆配件。' };
    if (!(w.位置 === '持握' || (NS.containerAccessible && NS.containerAccessible(s, w.位置))) && !opts.ignoreLocation) {
      return { ok: false, msg: `这把枪在${w.位置}，到达后才能拆件。` };
    }
    ensureBuild(w);
    const mode = opts.mode === 'high_tier' ? 'high_tier' : 'all';
    const pl = platformOf(w);
    const cur = Object.assign({}, w.attachments);
    const next = Object.assign({}, cur);
    const toStrip = [];
    slotsFor(pl, cur).forEach(sl => {
      const pid = cur[sl];
      const p = PARTS[pid];
      if (!p || !p.price) return;
      if (mode === 'high_tier' && !isHighTierPart(p)) return;
      const free = partsFor(w, sl, next).find(x => !x.craft && !x.price);
      if (free) {
        next[sl] = free.id;
        toStrip.push({ sl, pid, name: p.name });
      }
    });
    if (!toStrip.length) {
      return { ok: false, msg: mode === 'high_tier' ? '这把枪上没有可拆下的紫金高阶配件。' : '这把枪上没有可拆下的付费配件。' };
    }
    const cleanNext = sanitize(w, next);
    const removedIds = [];
    Object.keys(cur).forEach(sl => {
      const oldId = cur[sl];
      if (oldId && oldId !== cleanNext[sl] && PARTS[oldId] && PARTS[oldId].price) {
        removedIds.push(oldId);
      }
    });
    const stored = [], pending = [];
    const returnTo = Array.isArray(opts.returnTo) && opts.returnTo.length ? opts.returnTo : ctx.returnTo;
    for (const pid of removedIds) {
      const stRes = _storeRemovedPart(s, returnTo, pid, opts.allowPending !== false);
      if (!stRes.ok) return { ok: false, msg: stRes.reason + '，请先腾出空间。' };
      const label = `${PARTS[pid].name}→${stRes.where}`;
      if (stRes.pending) pending.push(label); else stored.push(label);
    }
    w.attachments = cleanNext;
    const after = computeStats(w, w.attachments, w.calib);
    if (after && after.magMax) { w.magMax = after.magMax; w.magCur = Math.min(w.magCur || 0, w.magMax); }
    const msg = `已从 ${w.platformId} 拆下 ${removedIds.length} 件${mode === 'high_tier' ? '紫金' : ''}配件：${stored.concat(pending).slice(0, 4).join('、')}${removedIds.length > 4 ? '等' : ''}。`;
    if (!resolved.passedState || opts.save) { tellStory(s, msg); NS.saveState(s, msg); }
    return { ok: true, msg, removed: removedIds, stored, pending, state: s };
  }

  function stripHighTierParts(stateOrWId, wIdOrOpts, optsMaybe) {
    const resolved = _resolveStateArg(stateOrWId, wIdOrOpts, optsMaybe);
    const opts = Object.assign({}, (resolved.b && typeof resolved.b === 'object') ? resolved.b : {}, { mode: 'high_tier' });
    return resolved.passedState ? stripParts(resolved.state, resolved.a, opts) : stripParts(resolved.a, opts);
  }

  function transferParts(stateOrFrom, fromOrTo, toOrOpts, optsMaybe) {
    let passedState = false, s, fromId, toId, opts;
    if (stateOrFrom && typeof stateOrFrom === 'object' && stateOrFrom.Inventory) {
      passedState = true; s = stateOrFrom; fromId = fromOrTo; toId = toOrOpts; opts = optsMaybe || {};
    } else {
      const s0 = NS.getState ? NS.getState() : null;
      s = s0 ? (NS.cloneState ? NS.cloneState(s0) : JSON.parse(JSON.stringify(s0))) : null;
      fromId = stateOrFrom; toId = fromOrTo; opts = toOrOpts || {};
    }
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    if (fromId === toId) return { ok: false, msg: '源枪与目标枪不能相同。' };
    const ctx = context(s);
    if (ctx.mode === 'combat' && !opts.ignoreCombat) return { ok: false, msg: '交火中无法转移配件。' };
    const ws = s.Inventory.Weapons || [];
    const fromW = ws.find(x => x && x.wId === fromId);
    const toW = ws.find(x => x && x.wId === toId);
    if (!fromW || !toW) return { ok: false, msg: '找不到指定的源枪或目标枪。' };
    if (!platformOf(fromW) || !platformOf(toW) || fromW.family === 'MELEE' || toW.family === 'MELEE') {
      return { ok: false, msg: '仅支持枪械之间转移配件。' };
    }
    ensureBuild(fromW);
    ensureBuild(toW);
    const mode = opts.mode === 'all' ? 'all' : 'high_tier';
    const plFrom = platformOf(fromW), plTo = platformOf(toW);
    const nextFrom = Object.assign({}, fromW.attachments);
    const nextTo = Object.assign({}, toW.attachments);
    const moved = [], swappedOut = [], skipped = [];
    const order = ['mount', 'barrel', 'gas', 'handguard', 'muzzle', 'optic', 'optic_aux', 'underbarrel', 'side', 'grip', 'stock', 'mag'];
    order.forEach(sl => {
      if (!slotsFor(plFrom, nextFrom).includes(sl)) return;
      const pid = nextFrom[sl];
      const p = PARTS[pid];
      if (!p || !p.price) return;
      if (mode === 'high_tier' && !isHighTierPart(p)) return;
      if (!slotsFor(plTo, nextTo).includes(sl)) { skipped.push(`${p.name}(目标无${SLOT_NAME[sl]}槽)`); return; }
      const fits = partsFor(toW, sl, nextTo).some(x => x.id === pid);
      if (!fits) { skipped.push(`${p.name}(不兼容)`); return; }
      if (nextTo[sl] === pid) return;
      const trialTo = sanitize(toW, Object.assign({}, nextTo, { [sl]: pid }), sl);
      if (trialTo[sl] !== pid || conflicts(toW, trialTo).length) { skipped.push(`${p.name}(结构冲突)`); return; }
      const freeFrom = partsFor(fromW, sl, nextFrom).find(x => !x.craft && !x.price);
      if (!freeFrom) { skipped.push(`${p.name}(源枪无原厂替换件)`); return; }
      const oldToPid = nextTo[sl];
      if (oldToPid && oldToPid !== pid && PARTS[oldToPid] && PARTS[oldToPid].price) {
        swappedOut.push(oldToPid);
      }
      nextTo[sl] = pid;
      Object.assign(nextTo, trialTo);
      nextFrom[sl] = freeFrom.id;
      moved.push({ sl, pid, name: p.name });
    });
    if (!moved.length) {
      return { ok: false, msg: `没有可从 ${fromW.platformId} 转移至 ${toW.platformId} 的兼容${mode === 'high_tier' ? '紫金' : ''}配件。`, skipped };
    }
    const cleanFrom = sanitize(fromW, nextFrom);
    const cleanTo = sanitize(toW, nextTo);
    const returnTo = Array.isArray(opts.returnTo) && opts.returnTo.length ? opts.returnTo : ctx.returnTo;
    const returned = [];
    for (const oldPid of swappedOut) {
      const stRes = _storeRemovedPart(s, returnTo, oldPid, opts.allowPending !== false);
      if (!stRes.ok) return { ok: false, msg: stRes.reason + '，转移已取消。' };
      returned.push(`${PARTS[oldPid].name}→${stRes.where}`);
    }
    fromW.attachments = cleanFrom;
    toW.attachments = cleanTo;
    const stFrom = computeStats(fromW, fromW.attachments, fromW.calib);
    const stTo = computeStats(toW, toW.attachments, toW.calib);
    if (stFrom && stFrom.magMax) { fromW.magMax = stFrom.magMax; fromW.magCur = Math.min(fromW.magCur || 0, fromW.magMax); }
    if (stTo && stTo.magMax) { toW.magMax = stTo.magMax; toW.magCur = Math.min(toW.magCur || 0, toW.magMax); }
    const msg = `已从 ${fromW.platformId} 向 ${toW.platformId} 转移 ${moved.length} 件配件：${moved.map(m => m.name).join('、')}${returned.length ? `；换下件入库：${returned.join('、')}` : ''}。`;
    if (!passedState || opts.save) { tellStory(s, msg); NS.saveState(s, msg); }
    return { ok: true, msg, moved, returned, skipped, state: s };
  }

  function quoteScrapWeapon(state, wId, opts) {
    const s = state || (NS.getState && NS.getState());
    const o = opts || {};
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const w = (s.Inventory.Weapons || []).find(x => x && x.wId === wId);
    if (!w) return { ok: false, msg: '找不到这把枪。' };
    if (w.family === 'MELEE' || w.archetype === 'melee' || !platformOf(w)) return { ok: false, msg: '近战武器不可按废枪壳折价卖出。' };
    _normDur(w);
    ensureBuild(w);
    const tier = getPlatformTier(w.platformId);
    const cw = (NS.CATALOG && NS.CATALOG.WEAPONS && NS.CATALOG.WEAPONS[w.platformId]) || {};
    const isSig = !!(w.sigCode && NS.CATALOG && NS.CATALOG.SIG_WEAPONS && NS.CATALOG.SIG_WEAPONS[w.sigCode]);
    const basePrice = Number(cw.price) || (tier === 4 ? 52000 : tier === 3 ? 28000 : tier === 2 ? 14000 : 6000);
    const tierRate = ({ 1: 0.28, 2: 0.32, 3: 0.36, 4: 0.40 }[tier]) || 0.30;
    const durFactor = 0.25 + 0.75 * (Math.max(0, Math.min(100, w.dur)) / 100);
    const maxFactor = 0.40 + 0.60 * (Math.max(10, Math.min(100, w.durMax)) / 100);
    const sigMult = isSig ? 1.15 : 1.0;
    const rawShell = basePrice * tierRate * durFactor * maxFactor * sigMult;
    const shellValue = Math.max(150, Math.round((NS.economy?.gunSaleValue ? NS.economy.gunSaleValue(s, w, rawShell) : rawShell) / 10) * 10);
    const paidParts = Object.values(w.attachments || {}).map(pid => PARTS[pid]).filter(p => p && p.price > 0);
    const partsValue = paidParts.reduce((sum, p) => sum + Math.round((Number(p.price) || 0) * 0.9), 0);
    const sellWithParts = !!o.sellWithParts;
    return {
      ok: true,
      wId: w.wId,
      platformId: w.platformId,
      tier,
      dur: w.dur,
      durMax: w.durMax,
      lockedOut: w.dur < 10,
      shellValue,
      partsValue,
      paidPartCount: paidParts.length,
      totalValue: sellWithParts ? shellValue + partsValue : shellValue,
      sellWithParts
    };
  }

  function sellScrapWeapon(stateOrWId, wIdOrOpts, optsMaybe) {
    const resolved = _resolveStateArg(stateOrWId, wIdOrOpts, optsMaybe);
    const s = resolved.state;
    const wId = resolved.a;
    const opts = (resolved.b && typeof resolved.b === 'object') ? resolved.b : {};
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const ctx = context(s);
    if (ctx.mode === 'combat' && !opts.ignoreCombat) return { ok: false, msg: '交火中无法变卖枪械。' };
    const idx = (s.Inventory.Weapons || []).findIndex(x => x && x.wId === wId);
    if (idx < 0) return { ok: false, msg: '找不到这把枪。' };
    const w = s.Inventory.Weapons[idx];
    if (w.family === 'MELEE' || w.archetype === 'melee' || !platformOf(w)) return { ok: false, msg: '近战武器不可按废枪壳折价卖出。' };
    if (!(w.位置 === '持握' || (NS.containerAccessible && NS.containerAccessible(s, w.位置))) && !opts.ignoreLocation) {
      return { ok: false, msg: `这把枪在${w.位置}，到达后才能处置。` };
    }
    const q = quoteScrapWeapon(s, wId, opts);
    if (!q.ok) return q;
    const strippedParts = [];
    if (!opts.sellWithParts && opts.stripParts !== false && q.paidPartCount > 0) {
      const returnTo = Array.isArray(opts.returnTo) && opts.returnTo.length ? opts.returnTo : ctx.returnTo;
      for (const pid of Object.values(w.attachments || {})) {
        const p = PARTS[pid];
        if (!p || !p.price) continue;
        const stRes = _storeRemovedPart(s, returnTo, pid, opts.allowPending !== false);
        if (!stRes.ok) return { ok: false, msg: stRes.reason + '，请先腾出空间或选择连同配件折价卖出。' };
        strippedParts.push(`${p.name}→${stRes.where}`);
      }
    }
    if ((w.magCur || 0) > 0 && w.ammoId && typeof NS.addItem === 'function') {
      try { NS.addItem(s, 'AMMO:' + w.ammoId, w.magCur, ctx.returnTo[0] || '战术背包'); } catch (_) {}
    }
    if (opts.sellWithParts) forgetSaved(s, w);
    s.Inventory.Weapons.splice(idx, 1);
    s.Player = s.Player || {};
    s.Player.财务与保障 = s.Player.财务与保障 || {};
    const fin = s.Player.财务与保障;
    fin.个人现金SDU = Math.round((Number(fin.个人现金SDU) || 0) + q.totalValue);
    const msg = `已将旧枪壳 ${w.platformId}（T${q.tier}，工况 ${q.dur}/${q.durMax}）折价卖出，实得 ${q.totalValue.toLocaleString()} SDU${strippedParts.length ? `；已拆回配件 ${strippedParts.length} 件` : (opts.sellWithParts && q.paidPartCount ? `（含 ${q.paidPartCount} 件配件折价）` : '')}。`;
    if (!resolved.passedState || opts.save) { tellStory(s, msg); NS.saveState(s, msg); }
    return {
      ok: true, msg,
      shellValue: q.shellValue,
      partsValue: opts.sellWithParts ? q.partsValue : 0,
      totalValue: q.totalValue,
      strippedParts,
      state: s
    };
  }

  function _findMaintenanceKit(s, kitItemId) {
    const items = (s && s.Inventory && Array.isArray(s.Inventory.Items)) ? s.Inventory.Items : [];
    const accessible = new Set(CARRY.concat(['安全屋储物', '载具货箱', '组织或公司库']).filter(c => CARRY.includes(c) || !NS.containerAccessible || NS.containerAccessible(s, c)));
    const matchByUid = items.find(i => i && i.uid === kitItemId && accessible.has(i.container) && (i.qty === undefined || i.qty > 0));
    if (matchByUid) return matchByUid;
    const candidates = items.filter(i => i && i.id === kitItemId && accessible.has(i.container) && (i.qty === undefined || i.qty > 0));
    if (!candidates.length) return null;
    candidates.sort((a, b) => {
      const ca = CARRY.includes(a.container) ? 0 : 1;
      const cb = CARRY.includes(b.container) ? 0 : 1;
      if (ca !== cb) return ca - cb;
      return (Number(a.dur) || 999) - (Number(b.dur) || 999);
    });
    return candidates[0];
  }

  function _consumeMaintenanceCharge(s, item, def) {
    const durMax = Number(def && def.durMax) || 1;
    if (durMax > 1) {
      const cur = Number.isFinite(Number(item.dur)) ? Number(item.dur) : durMax;
      const next = cur - 1;
      if (next <= 0) {
        if ((item.qty || 1) > 1) {
          item.qty -= 1;
          item.dur = durMax;
          return { remaining: item.dur, removed: false };
        }
        s.Inventory.Items = (s.Inventory.Items || []).filter(x => x !== item);
        return { remaining: 0, removed: true };
      }
      item.dur = next;
      return { remaining: next, removed: false };
    }
    if (typeof NS.consumeItem === 'function') NS.consumeItem(s, item.uid, 1);
    else {
      item.qty = (item.qty || 1) - 1;
      if (item.qty <= 0) s.Inventory.Items = (s.Inventory.Items || []).filter(x => x !== item);
    }
    return { remaining: 0, removed: true };
  }

  function maintainWeaponWithKit(stateOrWId, weaponIdOrKit, kitItemIdOrOpts, optsMaybe) {
    let passedState = false, s, weaponId, kitItemId, opts;
    if (stateOrWId && typeof stateOrWId === 'object' && stateOrWId.Inventory) {
      passedState = true; s = stateOrWId; weaponId = weaponIdOrKit; kitItemId = kitItemIdOrOpts; opts = optsMaybe || {};
    } else {
      const s0 = NS.getState ? NS.getState() : null;
      s = s0 ? (NS.cloneState ? NS.cloneState(s0) : JSON.parse(JSON.stringify(s0))) : null;
      weaponId = stateOrWId; kitItemId = weaponIdOrKit; opts = kitItemIdOrOpts || {};
    }
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const ctx = context(s);
    if (ctx.mode === 'combat' && !opts.ignoreCombat) return { ok: false, msg: '交火中无法进行枪械保养与精密维修。' };
    const w = (s.Inventory.Weapons || []).find(x => x && x.wId === weaponId);
    if (!w) return { ok: false, msg: '找不到指定的枪械。' };
    if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器无需枪械保养包。' };
    _normDur(w);
    const kit = _findMaintenanceKit(s, kitItemId);
    if (!kit) return { ok: false, msg: '随身与可用仓库中未找到对应的枪械保养/维修包。' };
    const def = (NS.itemDef && NS.itemDef(kit.id)) || {};
    const kind = def.kind || (kit.id === 'REP_GUN_CLEAN' ? 'weapon_clean' : kit.id === 'REP_GUN_KIT' ? 'weapon_kit' : '');
    if (kind !== 'weapon_clean' && kind !== 'weapon_kit') {
      return { ok: false, msg: `${def.name || kit.id} 不是枪械保养或维修包。` };
    }
    const before = { dur: w.dur, durMax: w.durMax };
    if (w.dur >= w.durMax - 0.05) {
      return { ok: false, msg: `${w.platformId} 当前工况已达上限（${w.dur}/${w.durMax}），无需维护。`, before };
    }
    let repaired = 0, maxLoss = 0, unlockedLockout = false, detail = '';
    if (kind === 'weapon_clean') {
      const minNoLoss = Number(def.minDurNoLoss) || 60;
      const healDur = Number(def.healDur) || 22;
      if (w.dur < 10) {
        return {
          ok: false,
          lockedOut: true,
          msg: `${w.platformId} 已彻底结构锁死（工况 ${w.dur}/${w.durMax}，低于 10 点），战地清碳保养包无法修复机械故障，请使用军械级精密维修包或回据点找军械师大修。`,
          before
        };
      }
      if (w.dur >= minNoLoss) {
        const nextDur = Math.min(w.durMax, Math.round((w.dur + healDur) * 10) / 10);
        repaired = Math.round((nextDur - w.dur) * 10) / 10;
        w.dur = nextDur;
        detail = '无损清碳保养，最大耐久上限未下降';
      } else {
        const minorHeal = Math.max(6, Math.round(healDur * 0.55));
        const capTarget = Math.min(w.durMax, minNoLoss);
        const nextDur = Math.min(capTarget, Math.round((w.dur + minorHeal) * 10) / 10);
        repaired = Math.round((nextDur - w.dur) * 10) / 10;
        w.dur = nextDur;
        detail = '工况偏低，已做应急清碳小修（不降上限，建议尽快使用精密维修包或军械师大修）';
      }
    } else {
      const wasLocked = w.dur < 10;
      const gap = Math.max(0, w.durMax - w.dur);
      const baseLoss = Number.isFinite(Number(def.baseLoss)) ? Number(def.baseLoss) : 0.1;
      maxLoss = Math.round(gap * baseLoss * 10) / 10;
      const nextMax = Math.max(20, Math.round((w.durMax - maxLoss) * 10) / 10);
      w.durMax = nextMax;
      repaired = Math.round(Math.max(0, nextMax - w.dur) * 10) / 10;
      w.dur = nextMax;
      unlockedLockout = wasLocked && w.dur >= 10;
      detail = `精密维修恢复至上限，最大耐久 -${maxLoss}${unlockedLockout ? '，已解除结构锁死' : ''}`;
    }
    const useRes = _consumeMaintenanceCharge(s, kit, def);
    const after = { dur: w.dur, durMax: w.durMax };
    const msg = `使用「${def.name || kit.id}」维护 ${w.platformId}：工况 ${before.dur}/${before.durMax} → ${after.dur}/${after.durMax}（${detail}）。`;
    if (!passedState || opts.save) { tellStory(s, msg); NS.saveState(s, msg); }
    return {
      ok: true, msg, kind,
      before, after, repaired, maxLoss, unlockedLockout,
      kitRemaining: useRes.remaining,
      state: s
    };
  }

  function quoteWeaponOverhaul(state, weaponId, opts) {
    const s = state || (NS.getState && NS.getState());
    const o = opts || {};
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const w = (s.Inventory.Weapons || []).find(x => x && x.wId === weaponId);
    if (!w) return { ok: false, msg: '找不到指定的枪械。' };
    if (w.family === 'MELEE' || w.archetype === 'melee') return { ok: false, msg: '近战武器无需军械师大修。' };
    _normDur(w);
    const gap = Math.max(0, Math.round((w.durMax - w.dur) * 10) / 10);
    if (gap <= 0.05) return { ok: false, msg: `${w.platformId} 当前工况已达上限（${w.dur}/${w.durMax}），无需大修。`, gap: 0 };
    const ctx = context(s);
    const tier = getPlatformTier(w.platformId);
    const cw = (NS.CATALOG && NS.CATALOG.WEAPONS && NS.CATALOG.WEAPONS[w.platformId]) || {};
    const basePrice = Number(cw.price) || (tier === 4 ? 52000 : tier === 3 ? 28000 : tier === 2 ? 14000 : 6000);
    const trait = cw.reliabilityTrait || '';
    const wasLocked = w.dur < 10;
    let lossRate = 0.12;
    if (wasLocked) lossRate += 0.04;
    else if (w.dur < 35) lossRate += 0.02;
    if (trait === '高压玻璃炮' || tier >= 4) lossRate += 0.02;
    if (ctx.mode === 'workshop' || (ctx.benchLv || 0) >= 2) lossRate -= 0.02;
    lossRate = Math.max(0.12, Math.min(0.18, +lossRate.toFixed(3)));
    const maxLoss = Math.round(gap * lossRate * 10) / 10;
    const nextMax = Math.max(20, Math.round((w.durMax - maxLoss) * 10) / 10);
    const discMult = Math.max(1 - MAX_ARMORY_DISCOUNT, +(1 - (ctx.off || ctx.totalDiscount || 0)).toFixed(4));
    const rawFee = (basePrice * 0.0012 + tier * 6) * gap + (wasLocked ? tier * 180 : 0);
    const cost = Math.max(120, Math.round((rawFee * discMult) / 10) * 10);
    const locationOk = !!(o.ignoreLocation || ctx.mode === 'workshop' || ctx.mode === 'hideout');
    return {
      ok: true,
      wId: w.wId,
      platformId: w.platformId,
      tier,
      before: { dur: w.dur, durMax: w.durMax },
      after: { dur: nextMax, durMax: nextMax },
      gap,
      lossRate,
      maxLoss,
      cost,
      wasLocked,
      locationOk,
      ctxLabel: ctx.label
    };
  }

  function overhaulWeaponAtGunsmith(stateOrWId, weaponIdOrOpts, optsMaybe) {
    const resolved = _resolveStateArg(stateOrWId, weaponIdOrOpts, optsMaybe);
    const s = resolved.state;
    const weaponId = resolved.a;
    const opts = (resolved.b && typeof resolved.b === 'object') ? resolved.b : {};
    if (!s || !s.Inventory) return { ok: false, msg: '存档状态不可用。' };
    const ctx = context(s);
    if (ctx.mode === 'combat' && !opts.ignoreCombat) return { ok: false, msg: '交火中无法找军械师大修。' };
    const q = quoteWeaponOverhaul(s, weaponId, opts);
    if (!q.ok) return q;
    if (!q.locationOk) return { ok: false, msg: '需返回安全屋/藏身处或前往据点枪匠铺，方可进行军械师大修。' };
    const fin = (s.Player && s.Player.财务与保障) || {};
    const cash = Number(fin.个人现金SDU) || 0;
    if (cash < q.cost) {
      return { ok: false, msg: `资金不足：军械师大修需 ${q.cost.toLocaleString()} SDU，当前现金 ${cash.toLocaleString()} SDU。`, cost: q.cost };
    }
    const w = (s.Inventory.Weapons || []).find(x => x && x.wId === weaponId);
    if (!w) return { ok: false, msg: '找不到指定的枪械。' };
    fin.个人现金SDU = Math.round(cash - q.cost);
    w.durMax = q.after.durMax;
    w.dur = q.after.dur;
    const msg = `在${q.ctxLabel || '据点军械台'}完成 ${w.platformId} 付费大修（花费 ${q.cost.toLocaleString()} SDU）：工况 ${q.before.dur}/${q.before.durMax} → ${q.after.dur}/${q.after.durMax}（永久降上限 ${Math.round(q.lossRate * 100)}%，-${q.maxLoss}${q.wasLocked ? '，已修复结构锁死' : ''}）。`;
    if (!resolved.passedState || opts.save) { tellStory(s, msg); NS.saveState(s, msg); }
    return {
      ok: true, msg,
      cost: q.cost,
      lossRate: q.lossRate,
      maxLoss: q.maxLoss,
      before: q.before,
      after: q.after,
      unlockedLockout: q.wasLocked && w.dur >= 10,
      state: s
    };
  }

   
  const ui = { wId: null, draft: null, calib: null, open: null, zoom: false };
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const short = n => String(n).replace(/^(自制)\s*[·：:]\s*/, '').replace(/（.*?）/g, '');
  const clip = (t, n) => (String(t).length > n ? String(t).slice(0, n - 1) + '…' : t);
  function guns(s) { return s.Inventory.Weapons.filter(w => w.family !== 'MELEE' && platformOf(w)); }
  function current(s) {
    const list = guns(s);
    const w = list.find(x => x.wId === ui.wId) || list[0];
    if (!w) return null;
    ensureBuild(w);
     
    const on = w.platformId + JSON.stringify(SLOT_ORDER.map(sl => w.attachments[sl] || '')) + JSON.stringify(w.calib);
    if (ui.wId !== w.wId || !ui.draft || ui.on !== on) { ui.on = on; ui.wId = w.wId; ui.draft = Object.assign({}, w.attachments); ui.calib = Object.assign({}, w.calib); ui.open = null; }
    return w;
  }
  const placeName = c => ({ 战术胸挂: '胸挂', 腰封腿包: '口袋', 战术背包: '背包', 安全屋储物: '仓库', 载具货箱: '车上', 组织或公司库: '公司库' })[c] || c;
   
   
  function gunLabel(s, x) {
    const nm = w => (NS.weaponLabel ? NS.weaponLabel(w) : w.platformId), same = guns(s).filter(w => nm(w) === nm(x));
    return same.length < 2 ? nm(x) : `${nm(x)}（${x.位置 === '持握' ? x.槽位 : placeName(x.位置)}，工况 ${Math.round(Number(x.dur ?? 100))}）`;
  }
  function ownedPanel(s, w, canEdit) {
    const rows = new Map(), open = new Set(CARRY.concat(context(s).storages));
    for (const i of s.Inventory.Items) {
      const pid = i && i.qty > 0 && !i.reservedBy && String((NS.itemDef(i.id) || {}).cat) === 'attachment' && resolvePartId(i.id), p = pid && PARTS[pid];
      if (!p || !p.price) continue;
      const k = pid + '|' + i.container, r = rows.get(k) || { p, at: i.container, n: 0 };
      r.n += i.qty; rows.set(k, r);
    }
    if (!rows.size) return '';
    const list = [...rows.values()].map(r => { const on = ui.draft[r.p.slot] === r.p.id && w.attachments[r.p.slot] !== r.p.id; return Object.assign(r, { why: whyNot(w, ui.draft, r.p) || (open.has(r.at) ? '' : `放在${placeName(r.at)}，要到那里才能用`), on }); })
      .sort((a, b) => !!a.why - !!b.why || SLOT_ORDER.indexOf(a.p.slot) - SLOT_ORDER.indexOf(b.p.slot));
    return `<div class="gs-own"><div class="gs-pick-h"><b>手上的配件</b><span>${list.filter(r => !r.why).length} 件能装</span></div><div class="gs-list">${list.map(r => `<button class="gs-opt" ${r.why || !canEdit ? 'disabled' : `data-gs-own="${r.p.id}"`}><span class="ic">${NS.weaponArt && r.p.vis ? NS.weaponArt.partIcon(r.p.id, { compact: true }) : ''}</span><span><span class="nm"><b>${esc(r.p.name)}</b>${r.n > 1 ? `<span>×${r.n}</span>` : ''}</span><em>${SLOT_NAME[r.p.slot]}，${placeName(r.at)}</em>${r.on ? '<p>已选上，确认装配后生效</p>' : r.why ? `<p>${esc(r.why)}</p>` : ''}</span></button>`).join('')}</div></div>`;
  }
  function editable(s, w) { return w.位置 === '持握' || NS.containerAccessible(s, w.位置); }

  function injectStyles() {
    if (doc.getElementById('fe2049-gunsmith-styles')) return;
    const st = doc.createElement('style');
    st.id = 'fe2049-gunsmith-styles';
    st.textContent = `
.gs-wrap{display:flex;flex-direction:column;gap:10px}
.gs-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
.gs-sel{min-width:260px;background:var(--fe-card);color:var(--fe-ink);border:1px solid var(--fe-line-dark);padding:6px 10px;font:700 13px var(--fe-sans);letter-spacing:.5px;outline:none;cursor:pointer}.gs-sel:focus{border-color:var(--fe-ink)}
.gs-ctx{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font:11.5px var(--fe-mono);color:var(--fe-ink-2)}.gs-ctx b{font:700 11px var(--fe-mono);letter-spacing:1px;padding:2px 7px;border:1px solid currentColor;background:var(--fe-card)}
.gs-ctx b.field{color:var(--fe-yellow)}.gs-ctx b.hideout{color:var(--fe-ok)}.gs-ctx b.workshop{color:var(--fe-ink)}.gs-ctx b.zone{color:var(--fe-ok)}.gs-ctx b.combat{color:var(--fe-red)}
.gs-stage{position:relative;border:1px solid var(--fe-line-dark);background:#0E1115;overflow:hidden}
.gs-stage.zoom{overflow-x:auto;-webkit-overflow-scrolling:touch}.gs-stage.zoom .gs-tree{min-width:960px}
.gs-tree{display:block;width:100%;height:auto;user-select:none}
.gs-tree.compact .wa-gun *{vector-effect:non-scaling-stroke}
.gs-node{cursor:pointer}.gs-node rect.box{fill:#12161B;stroke:rgba(255,255,255,.26);stroke-width:.9}.gs-node:hover rect.box{stroke:#F0F3F6;fill:#1A1F26}
.gs-node.on rect.box{stroke:#24D69B;stroke-width:1.8;fill:#15201E}.gs-node.ch rect.box{stroke:#F0F3F6;stroke-dasharray:3 2}
.gs-node.compact rect.box{stroke-width:1.1;vector-effect:non-scaling-stroke}.gs-node.compact.on rect.box{stroke-width:1.8;fill:#13211E}
.gs-node text.k{fill:#8C96A2;font-family:var(--fe-mono);font-weight:600;letter-spacing:1px}.gs-node text.v{fill:#F0F3F6;font-family:var(--fe-sans);font-weight:600}.gs-node text.s{font-family:var(--fe-mono)}
.gs-node text.mk{fill:#A6B0B9;font-family:var(--fe-sans);font-weight:700}.gs-node.on text.mk{fill:#24D69B}
.gs-lead{stroke:#C8D0DA;stroke-width:.7;fill:none;opacity:.78}.gs-lead.on{stroke:#24D69B;stroke-width:1.35;opacity:1}.gs-lead.compact{vector-effect:non-scaling-stroke;stroke-width:1px}.gs-lead.compact.on{stroke-width:1.6px}
.gs-pick{border:1px solid var(--fe-line-dark);background:var(--fe-card)}
.gs-pick-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px;padding:7px 10px;border-bottom:1px solid var(--fe-line);background:var(--fe-panel)}.gs-pick-h b{font-size:13px;letter-spacing:1px;color:var(--fe-ink)}.gs-pick-h span{font:11px var(--fe-mono);color:var(--fe-muted)}
.gs-tgrp{display:flex;align-items:center;justify-content:space-between;padding:4px 10px;font:700 10.5px var(--fe-mono);letter-spacing:1px;border-top:1px solid var(--fe-line);border-bottom:1px solid var(--fe-line);background:#14181E;color:var(--fe-muted)}
.gs-tgrp.mine,.gs-mine{color:var(--fe-mint,#24D69B)}.gs-own{margin-top:10px;border:1px solid var(--fe-line)}.gs-tgrp.t3{color:#F2C14E}.gs-tgrp.t2{color:#5DA9FF}.gs-tgrp.t1{color:#7AD39A}
.gs-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1px;background:var(--fe-line)}
.gs-list-wrap{max-height:360px;overflow:auto}
.gs-opt{display:grid;grid-template-columns:58px 1fr;gap:8px;align-items:center;background:var(--fe-card);padding:6px 9px;cursor:pointer;text-align:left;border:0;color:var(--fe-ink);font:12px var(--fe-sans)}
.gs-opt:hover{background:#1D2229}.gs-opt.sel{box-shadow:inset 3px 0 0 var(--fe-mint,#24D69B);background:#1A2224}.gs-opt[disabled]{opacity:.38;cursor:not-allowed}
.gs-opt .ic{height:34px;background:#0C0F13;border:1px solid var(--fe-line);display:flex;align-items:center;justify-content:center;padding:2px}.gs-opt .ic svg{max-width:54px;max-height:30px}
.gs-opt .nm{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.gs-opt b{font-weight:700;font-size:12px;line-height:1.25;color:var(--fe-ink)}
.gs-tier{font:700 9.5px var(--fe-mono);padding:0 4px;border:1px solid currentColor;line-height:1.35;white-space:nowrap}
.gs-tier.t3{color:#F2C14E}.gs-tier.t2{color:#5DA9FF}.gs-tier.t1{color:#7AD39A}
.gs-opt em{font:10.5px var(--fe-mono);font-style:normal;color:var(--fe-muted);display:flex;flex-wrap:wrap;gap:3px 8px;margin-top:3px}
.gs-opt em i{font-style:normal}.gs-opt p{margin:3px 0 0;font-size:10.5px;line-height:1.4;color:var(--fe-ink-2)}.gs-price{display:inline-block;margin-top:2px;font:700 11px var(--fe-mono);color:var(--fe-ink)}.gs-opt em i.up{color:var(--fe-ok)}.gs-opt em i.dn{color:var(--fe-red)}
.gs-src{font:700 10px var(--fe-mono);padding:0 5px;border:1px solid currentColor;white-space:nowrap}.gs-src.carry,.gs-src.storage,.gs-src.installed{color:var(--fe-ok)}.gs-src.buy{color:var(--fe-ink)}.gs-src.craft{color:var(--fe-yellow)}.gs-src.factory{color:var(--fe-muted)}.gs-src.locked{color:var(--fe-red)}
.gs-foot{padding:6px 10px;font:11px var(--fe-mono);color:var(--fe-muted);border-top:1px solid var(--fe-line)}
.gs-main{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:10px;align-items:start}
.gs-side{display:flex;flex-direction:column;gap:10px}
.gs-stats,.gs-cal,.gs-bill{background:var(--fe-card);border:1px solid var(--fe-line);padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.gs-stat{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;font-size:12px}.gs-stat span{font-weight:700;color:var(--fe-muted);min-width:78px;text-align:right;white-space:nowrap}.gs-stat b{font:700 12px var(--fe-mono);text-align:right;min-width:62px;white-space:nowrap}
.gs-stat .bar{height:5px;background:var(--fe-recess);position:relative}.gs-stat .bar i{position:absolute;left:0;top:0;bottom:0;background:var(--fe-ink-2)}.gs-stat .bar u{position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--fe-ink)}
.gs-cal label{display:grid;grid-template-columns:76px 1fr 34px;gap:8px;align-items:center;font-size:12px;font-weight:700;color:var(--fe-muted)}.gs-cal input{width:100%;accent-color:var(--fe-ink)}.gs-cal b{font:12px var(--fe-mono);text-align:right;color:var(--fe-ink)}
.gs-bill div{display:flex;justify-content:space-between;gap:8px;font-size:12px}.gs-bill div span{color:var(--fe-ink-2)}.gs-bill div b{font:700 12px var(--fe-mono);white-space:nowrap;color:var(--fe-ink)}
.gs-bill .tot{border-top:1px solid var(--fe-line);padding-top:6px}.gs-bill .tot b{font-size:14px;color:var(--fe-ink)}
.gs-note{border:1px dashed var(--fe-line-dark);background:var(--fe-card);color:var(--fe-ink-2);padding:7px 10px;font-size:12px}
.gs-alert{border:1px solid var(--fe-red);background:rgba(201,54,54,.06);color:var(--fe-red);padding:6px 10px;font-size:12px;font-weight:700}
@media (max-width:1180px) and (min-width:701px){.gs-main{grid-template-columns:1fr}.gs-side{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gs-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1040px){.gs-main{grid-template-columns:1fr}}
@media (max-width:900px){.gs-stage{overflow-x:auto;-webkit-overflow-scrolling:touch}.gs-tree{min-width:680px}}
@media (max-width:700px){.gs-stage{overflow:hidden}.gs-stage.zoom{overflow-x:auto;-webkit-overflow-scrolling:touch}.gs-tree{min-width:0;width:100%}.gs-stage.zoom .gs-tree{min-width:900px}.gs-sel{flex:1;min-width:0}.gs-list{grid-template-columns:1fr}.gs-list-wrap{max-height:300px}.gs-stat span{min-width:70px}}
@media (hover:none),(pointer:coarse){.gs-opt{min-height:48px;padding:8px 10px}.gs-pick .gs-opt{touch-action:manipulation}.gs-cal input[type=range]{height:28px}.gs-sel,.gs-btn{min-height:36px;touch-action:manipulation}.gs-opt:hover{background:inherit}}
`;
    doc.head.appendChild(st);
  }

  function isCompactMode() {
    if (ui.zoom) return false;
    try {
      const panel = doc.getElementById('fe2049-panel');
      const wPx = (panel && panel.clientWidth > 0) ? panel.clientWidth : (hostWin.innerWidth || 1024);
      return wPx <= 700;
    } catch (_) { return false; }
  }

  function treeOverlay(s, w, liveSlots, changes, compact) {
    return (anchors, vb) => {
      const [x0, y0, vw, vh] = vb;
      const items = liveSlots.map(sl => ({ sl, a: anchors[sl] || [x0 + vw / 2, y0 + vh / 2] }));
      const up = items.filter(i => UP_SLOTS.includes(i.sl)).sort((a, b) => a.a[0] - b.a[0]);
      const dn = items.filter(i => !UP_SLOTS.includes(i.sl)).sort((a, b) => a.a[0] - b.a[0]);
      const ch = new Set(changes.map(c => c.sl));
      const ctx = context(s);

      if (compact) {
        const n = Math.max(up.length, dn.length, 5);
        const gap = vw * 0.018;
        const bs = Math.min(vw * 0.145, (vw * 0.94 - gap * (n - 1)) / n);
        const placeSq = (row, y) => {
          if (!row.length) return;
          const total = row.length * bs + (row.length - 1) * gap;
          const centre = row.reduce((a, i) => a + i.a[0], 0) / row.length;
          const start = Math.max(x0 + vw * 0.03, Math.min(x0 + vw * 0.97 - total, centre - total / 2));
          row.forEach((it, i) => { it.bx = start + i * (bs + gap); it.by = y; it.up = row === up; });
        };
        placeSq(up, y0 + vh * 0.135);
        placeSq(dn, y0 + vh * 0.97 - bs);
        const dotR = Math.max(2.6, vw * 0.0055);
        return items.map((it, idx) => {
          const p = PARTS[ui.draft[it.sl]];
          const ex = it.bx + bs / 2, ey = it.up ? it.by + bs : it.by;
          const on = ui.open === it.sl, isCh = ch.has(it.sl);
          const lane = it.up ? ey + (it.a[1] - ey) * (0.34 + (idx % 3) * 0.14) : ey - (ey - it.a[1]) * (0.34 + (idx % 3) * 0.14);
          const hasIcon = !!(NS.weaponArt && NS.weaponArt.partIcon && p && p.vis && !['none', 'integral'].includes(p.vis.k));
          const cx = it.bx + bs / 2, cy = it.by + bs * 0.41, arm = bs * 0.14;
          const iconSvg = hasIcon
            ? NS.weaponArt.partIcon(p.id, { compact: true, x: it.bx + bs * 0.09, y: it.by + bs * 0.07, width: bs * 0.82, height: bs * 0.65 })
            : `<g stroke="${on ? '#24D69B' : '#6C757E'}" stroke-width="1.2" vector-effect="non-scaling-stroke" opacity=".75"><line x1="${(cx - arm).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + arm).toFixed(1)}" y2="${cy.toFixed(1)}"/><line x1="${cx.toFixed(1)}" y1="${(cy - arm).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy + arm).toFixed(1)}"/></g>`;
          const chDot = isCh ? `<circle cx="${(it.bx + bs - bs * 0.14).toFixed(1)}" cy="${(it.by + bs * 0.14).toFixed(1)}" r="${(bs * 0.055).toFixed(1)}" fill="#24D69B"/>` : '';
          return `<path class="gs-lead compact ${on ? 'on' : ''}" d="M${it.a[0].toFixed(1)},${it.a[1].toFixed(1)} L${it.a[0].toFixed(1)},${lane.toFixed(1)} L${ex.toFixed(1)},${lane.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}"/>
<circle cx="${it.a[0].toFixed(1)}" cy="${it.a[1].toFixed(1)}" r="${dotR.toFixed(1)}" fill="${on ? '#24D69B' : isCh ? '#F0F3F6' : '#8C96A2'}"/>
<g class="gs-node compact ${on ? 'on' : ''} ${isCh ? 'ch' : ''}" data-gs-node="${it.sl}">
<title>${SLOT_NAME[it.sl]}：${esc(p ? p.name : '无')}</title>
<rect class="box" x="${it.bx.toFixed(1)}" y="${it.by.toFixed(1)}" width="${bs.toFixed(1)}" height="${bs.toFixed(1)}" rx="${(bs * 0.08).toFixed(1)}"/>
${iconSvg}${chDot}
<text class="mk" x="${(it.bx + bs / 2).toFixed(1)}" y="${(it.by + bs * 0.91).toFixed(1)}" text-anchor="middle" style="font-size:${(bs * 0.175).toFixed(1)}px">${SLOT_NAME[it.sl]}</text>
</g>`;
        }).join('');
      }

      const n = Math.max(up.length, dn.length, 6);
      const gap = vw * 0.01, bw = Math.min(vw / 7.4, (vw * 0.94 - gap * (n - 1)) / n), bh = vh * 0.1;
      const place = (row, y) => {
        if (!row.length) return;
        const total = row.length * bw + (row.length - 1) * gap;
        const centre = row.reduce((a, i) => a + i.a[0], 0) / row.length;
        const start = Math.max(x0 + vw * 0.03, Math.min(x0 + vw * 0.97 - total, centre - total / 2));
        row.forEach((it, i) => { it.bx = start + i * (bw + gap); it.by = y; it.up = row === up; });
      };
      place(up, y0 + vh * 0.16);
      place(dn, y0 + vh * 0.84 - bh);
      const fs = bh * 0.22;
      return items.map((it, idx) => {
        const p = PARTS[ui.draft[it.sl]];
        const ex = it.bx + bw / 2, ey = it.up ? it.by + bh : it.by;
        const on = ui.open === it.sl, isCh = ch.has(it.sl);
        const src = isCh ? sourceOf(s, ctx, w, it.sl, p) : null;
        const tag = src && src.cost ? `${src.cost.toLocaleString()}` : '';
        const lane = it.up ? ey + (it.a[1] - ey) * (0.35 + (idx % 3) * 0.12) : ey - (ey - it.a[1]) * (0.35 + (idx % 3) * 0.12);
        return `<path class="gs-lead ${on ? 'on' : ''}" d="M${it.a[0].toFixed(1)},${it.a[1].toFixed(1)} L${it.a[0].toFixed(1)},${lane.toFixed(1)} L${ex.toFixed(1)},${lane.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}"/>
<circle cx="${it.a[0].toFixed(1)}" cy="${it.a[1].toFixed(1)}" r="${(fs * 0.3).toFixed(1)}" fill="${on ? '#24D69B' : isCh ? '#F0F3F6' : '#8C96A2'}"/>
<g class="gs-node ${on ? 'on' : ''} ${isCh ? 'ch' : ''}" data-gs-node="${it.sl}">
<rect class="box" x="${it.bx.toFixed(1)}" y="${it.by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5"/>
<text class="k" x="${(it.bx + fs * .6).toFixed(1)}" y="${(it.by + fs * 1.25).toFixed(1)}" style="font-size:${(fs * .82).toFixed(1)}px">${SLOT_NAME[it.sl]}</text>
${tag ? `<text class="s" x="${(it.bx + bw - fs * .5).toFixed(1)}" y="${(it.by + fs * 1.25).toFixed(1)}" text-anchor="end" style="font-size:${(fs * .74).toFixed(1)}px;fill:#E5E7EB">${esc(tag)}</text>` : ''}
<text class="v" x="${(it.bx + fs * .6).toFixed(1)}" y="${(it.by + bh - fs * .85).toFixed(1)}" style="font-size:${(fs * 1.02).toFixed(1)}px">${esc(clip(short(p ? p.name : '—'), 10))}</text>
</g>`;
      }).join('');
    };
  }

  function renderHtml() {
    injectStyles();
    const s = NS.getState();
    const w = current(s);
    if (!w) return '<div class="gs-note">没有可改装的枪械。</div>';
    const pl = platformOf(w);
    ui.draft = sanitize(w, ui.draft);
    const live = slotsFor(pl, ui.draft);
    if (!ui.open || !live.includes(ui.open)) ui.open = live.includes('optic') ? 'optic' : live[0];
    const pln = plan(s, w, ui.draft, ui.calib);
    const ctx = pln.ctx;
    const canEdit = editable(s, w) && ctx.mode !== 'combat';
    const now = computeStats(w, w.attachments, w.calib), nxt = computeStats(w, ui.draft, ui.calib);
    const pending = pln.changes.length || pln.calibChanged;
    const cash = s.Player.财务与保障.个人现金SDU;
    const compact = isCompactMode();
    const art = NS.weaponArt ? NS.weaponArt.draw(w, ui.draft, {
      grid: true, title: true, titleText: w.platformId,
      aspect: compact ? 1.48 : 2.1, pad: compact ? 80 : 130,
      maxGunHeightRatio: compact ? 0.36 : 0,
      cls: compact ? 'gs-tree compact' : 'gs-tree',
      overlay: treeOverlay(s, w, live, pln.changes, compact)
    }) : null;
    const statRows = [['垂直后坐控制', 'vRec'], ['水平后坐控制', 'hRec'], ['操控速度', 'ergo'], ['据枪稳定性', 'stab'], ['腰射精度', 'hip'], ['枪口噪声', 'noise', true]];
    const stat = (k, key, inv) => { const a = now[key], b = nxt[key], d = b - a, good = inv ? d < 0 : d > 0; return `<div class="gs-stat"><span>${k}</span><div class="bar"><i style="width:${b}%"></i><u style="left:${a}%"></u></div><b style="color:${d ? (good ? 'var(--fe-ok)' : 'var(--fe-red)') : 'var(--fe-ink)'}">${b}${d ? ` (${d > 0 ? '+' : ''}${d})` : ''}</b></div>`; };
    const plain = (k, a, b, u) => `<div class="gs-stat"><span>${k}</span><div></div><b style="color:${a !== b ? 'var(--fe-ink)' : 'var(--fe-ink-2)'}">${b}${u || ''}</b></div>`;
    const cal = (k, key, l, r) => `<label>${k}<input type="range" min="-1" max="1" step="0.1" value="${ui.calib[key] || 0}" data-gs-cal="${key}" ${canEdit ? '' : 'disabled'} title="${l} ← → ${r}"><b>${(+ui.calib[key] || 0).toFixed(1)}</b></label>`;

    let pick = '';
    if (ui.open) {
      const sl = ui.open;
      const rows = partsFor(w, sl, ui.draft).map(p => ({ p, src: sourceOf(s, ctx, w, sl, p) }));
      const shown = rows.filter(r => r.src.ok);
      const order = ['installed', 'factory', 'carry', 'storage', 'craft', 'buy'];
      const base = computeStats(w, ui.draft, ui.calib);
      const chips = p => {
        const st = computeStats(w, sanitize(w, Object.assign({}, ui.draft, { [sl]: p.id }), sl), ui.calib);
        return [['垂直', 'vRec'], ['水平', 'hRec'], ['操控', 'ergo'], ['稳定', 'stab'], ['腰射', 'hip'], ['噪声', 'noise', 1], ['射程', 'range'], ['弹容', 'magMax']].map(([nm, k, inv]) => {
          const d = st[k] - base[k];
          return d ? `<i class="${(inv ? d < 0 : d > 0) ? 'up' : 'dn'}">${nm}${d > 0 ? '+' : ''}${d}</i>` : '';
        }).join('') + (p.m.rel ? `<i class="dn">可靠性${p.m.rel}</i>` : '');
      };
      const own = src => src.kind === 'carry' || src.kind === 'storage';
      const renderOpt = ({ p, src }) => {
        const t = p.tier || 1;
        return `<button class="gs-opt ${ui.draft[sl] === p.id ? 'sel' : ''}" data-gs-pick="${p.id}" ${canEdit ? '' : 'disabled'}>
<span class="ic">${NS.weaponArt && p.vis && !['none', 'integral'].includes(p.vis.k) ? NS.weaponArt.partIcon(p.id, { compact: true }) : '<span style="font:10px var(--fe-mono);color:var(--fe-muted)">—</span>'}</span>
<span><span class="nm"><b>${esc(p.name)}</b><span class="gs-tier t${t}">T${t}</span></span>${src.cost ? `<span class="gs-price">${src.cost.toLocaleString()} SDU</span>` : own(src) ? `<span class="gs-price gs-mine">${esc(src.label)}</span>` : ''}<em>${chips(p)}</em>${p.note ? `<p>${esc(p.note)}</p>` : ''}</span></button>`;
      };
      const mine = shown.filter(r => own(r.src)).sort((a, b) => (b.p.tier || 1) - (a.p.tier || 1));
      const mineHtml = mine.length ? `<div class="gs-tgrp mine"><span>手上有的</span><span>${mine.length}</span></div><div class="gs-list">${mine.map(renderOpt).join('')}</div>` : '';
      const tierGroups = mineHtml + [
        [3, 'T3 精锐'],
        [2, 'T2 制式'],
        [1, 'T1 基础 / 自制']
      ].map(([t, label]) => {
        const list = shown.filter(r => !own(r.src) && (r.p.tier || 1) === t);
        if (!list.length) return '';
        list.sort((a, b) => order.indexOf(a.src.kind) - order.indexOf(b.src.kind) || a.p.price - b.p.price);
        return `<div class="gs-tgrp t${t}"><span>${label}</span><span>${list.length}</span></div><div class="gs-list">${list.map(renderOpt).join('')}</div>`;
      }).join('');
      const curPart = PARTS[ui.draft[sl]];
      pick = `<div class="gs-pick"><div class="gs-pick-h"><b>${SLOT_NAME[sl]}</b><span>当前：${esc(curPart ? curPart.name : '无')}</span></div><div class="gs-list-wrap">${tierGroups}</div></div>`;
    }
    const bill = pln.changes.length ? pln.changes.map(c => `<div><span>${SLOT_NAME[c.sl]}：${esc(short(PARTS[c.to].name))}</span><b style="color:${c.src.ok ? 'var(--fe-accent)' : 'var(--fe-red)'}">${c.src.cost ? c.src.cost.toLocaleString() : c.src.ok ? '' : '缺件'}</b></div>`).join('') : '';
    const applyLabel = !pending ? '装配已同步' : pln.cost ? `确认购买并装配（${pln.cost.toLocaleString()} SDU）` : '确认装配';
    const blockedMsg = ctx.mode === 'combat' ? '交火中无法改枪。' : !editable(s, w) ? `这把枪放在${w.位置}，到达后才能动手改装；现在只能查看。` : pln.blocked.length ? `缺少：${pln.blocked.join('、')}。` : pln.cost > cash ? `资金不足：需 ${pln.cost.toLocaleString()} SDU。` : '';
    return `<div class="gs-wrap">
<div class="gs-bar">
<select class="gs-sel" data-gs-select>${guns(s).map(x => `<option value="${x.wId}" ${x.wId === w.wId ? 'selected' : ''}>${esc(gunLabel(s, x))}</option>`).join('')}</select>
<div class="gs-ctx"><b class="${ctx.mode}">${esc(ctx.label)}</b><span>${esc(ctx.note)}</span><button class="fe-btn sm gs-zoom" data-gs-tool="zoom">${ui.zoom ? '缩小' : '放大'}</button></div>
</div>
<div class="gs-stage${ui.zoom ? ' zoom' : ''}">${art ? art.svg : ''}</div>
${blockedMsg ? `<div class="${pln.blocked.length || pln.cost > cash ? 'gs-alert' : 'gs-note'}">${esc(blockedMsg)}</div>` : ''}
<div class="gs-main">
<div>${pick}${ownedPanel(s, w, canEdit)}</div>
<div class="gs-side">
<div class="gs-stats">${statRows.map(([k, key, inv]) => stat(k, key, inv)).join('')}
${plain('有效射程', now.range, nxt.range, ' m')}${plain('弹容', now.magMax, nxt.magMax, ' 发')}${plain('全重', now.weightKg, nxt.weightKg, ' kg')}${plain('占格长度', now.cells, nxt.cells, ' 格')}${nxt.reliability || now.reliability ? plain('可靠性', now.reliability, nxt.reliability, '') : ''}</div>
<div class="gs-bill">${bill}<div class="tot"><span>需支付</span><b>${pln.cost.toLocaleString()} SDU</b></div>
${pending ? '<button class="fe-btn" data-gs-tool="revert">撤销改动</button>' : ''}<button class="fe-btn primary" data-gs-tool="apply" ${pending && canEdit && !pln.blocked.length && pln.cost <= cash ? '' : 'disabled'}>${applyLabel}</button></div>
<div class="gs-cal">${cal('前握位置', 'fore', '机匣侧偏操控', '枪口侧偏水平')}${cal('枪托配重', 'weight', '偏轻增操控', '偏重增稳定')}${cal('贴腮高度', 'cheek', '偏低利腰射', '偏高利开镜')}${cal('导气开度', 'gas', '关小偏柔和', '开大偏可靠')}</div>
</div></div></div>`;
  }

  function bind(root, rerender) {
    if (!root) return;
    const R = () => (rerender ? rerender() : null);
    root.querySelectorAll('[data-gs-select]').forEach(sel => { sel.onchange = () => { ui.wId = sel.value; ui.draft = null; ui.open = null; R(); }; });
    root.querySelectorAll('[data-gs-node]').forEach(g => g.addEventListener('click', () => { ui.open = g.getAttribute('data-gs-node'); R(); }));
    root.querySelectorAll('[data-gs-pick]').forEach(b => { b.onclick = () => { const w = current(NS.getState()); selectPart(w, ui.open, b.getAttribute('data-gs-pick')); R(); }; });
    root.querySelectorAll('[data-gs-own]').forEach(b => { b.onclick = () => { const id = b.getAttribute('data-gs-own'), w = current(NS.getState()); ui.open = PARTS[id].slot; selectPart(w, ui.open, id); R(); }; });
    root.querySelectorAll('[data-gs-cal]').forEach(inp => { inp.oninput = () => { ui.calib[inp.getAttribute('data-gs-cal')] = +inp.value; }; inp.onchange = () => R(); });
    root.querySelectorAll('[data-gs-tool]').forEach(b => {
      b.onclick = () => {
        const t = b.getAttribute('data-gs-tool');
        const w = current(NS.getState());
        if (t === 'zoom') ui.zoom = !ui.zoom;
        else if (t === 'revert') { ui.draft = Object.assign({}, w.attachments); ui.calib = Object.assign({}, w.calib); }
        else if (t === 'apply') confirmApply();
        R();
      };
    });
  }
  function selectPart(w, sl, id) { ui.draft = sanitize(w, Object.assign({}, ui.draft, { [sl]: id }), sl); }
  function confirmApply() {
    const r = applyBuild(ui.wId, ui.draft, ui.calib);
    if (!r.ok) { NS.saveState(NS.getState(), r.msg); return r; }
    const w2 = NS.getState().Inventory.Weapons.find(x => x.wId === ui.wId);
    ui.draft = Object.assign({}, w2.attachments); ui.calib = Object.assign({}, w2.calib); ui.open = null;
    return r;
  }

  function pendingModNote(s) {
    const list = (s && s.RuntimeOps && Array.isArray(s.RuntimeOps.改装记录))
      ? s.RuntimeOps.改装记录.filter(r => r && !r.已注入)
      : [];
    if (!list.length) return '';
    return list.map(rec => `${rec.地点}改装${rec.枪}：${(rec.变更 || []).join('、') || '精校调整'}${rec.购入 && rec.购入.length ? `；现场购入 ${rec.购入.join('、')}` : ''}${rec.使用库存 && rec.使用库存.length ? `；用掉库存 ${rec.使用库存.join('、')}` : ''}${rec.拆下去向 && rec.拆下去向.length ? `；拆下件 ${rec.拆下去向.join('、')}` : ''}${rec.花费SDU ? `；共花 ${rec.花费SDU} SDU` : ''}${rec.数值 ? `；数值 ${rec.数值}` : ''}`).join(' | ');
  }
  function buildSummary(w) {
    const pl = platformOf(w);
    if (!pl || !w.attachments) return '';
    return ['optic', 'muzzle', 'underbarrel', 'side', 'mag'].filter(sl => slotsFor(pl, w.attachments).includes(sl)).map(sl => PARTS[w.attachments[sl]]).filter(p => p && p.price).map(p => short(p.name)).join('/');
  }

  NS.gunsmith = {
    missingStockValue, savedOnStock, clawback, forgetSaved, dealBoard,
    PARTS, PLATFORMS, SLOT_NAME, SLOT_ORDER, SLOT_META, LEGACY_ATT_ALIAS, CRAFT_RECIPES,
    presetBuild, getPart, resolvePartId, canonicalAttId, partsFor, slotsFor, conflicts, sanitize, ensureBuild, defaultBuild, platformOf,
    getPlatformTier, listPlatformsByTier, getPartTier, getPartInfo, buildPresetWeapon, buildRandomWeapon,
    evaluateModGrade, isHighTierPart,
    PART_GUIDE, matchStoryPart, storyMod, whyNot, gunByRef,
    calcFootprint, computeStats, calcWeaponStats, context, quote, sourceOf, plan, applyBuild,
    mount, unmount, strip, stripParts, stripHighTierParts, transferParts,
    quoteScrapWeapon, sellScrapWeapon,
    maintainWeaponWithKit, quoteWeaponOverhaul, overhaulWeaponAtGunsmith,
    buyAndMount, calibrate, evaluatePartCraft,
    renderHtml, bind, selectPart, confirmApply, pendingModNote, buildSummary, registerItems, ui, focus: wId => { ui.wId = wId; ui.draft = null; ui.open = null; },
    ARCH_SLOTS: SYS_SLOTS
  };

  NS.evaluateWeaponModGrade = evaluateModGrade;
  NS.stripWeaponParts = stripParts;
  NS.stripHighTierParts = stripHighTierParts;
  NS.transferWeaponParts = transferParts;
  NS.quoteScrapWeapon = quoteScrapWeapon;
  NS.sellScrapWeapon = sellScrapWeapon;
  NS.maintainWeaponWithKit = maintainWeaponWithKit;
  NS.quoteWeaponOverhaul = quoteWeaponOverhaul;
  NS.overhaulWeaponAtGunsmith = overhaulWeaponAtGunsmith;
})();

;


(function () {
  const hostWin = (function () {
    try { if (window.parent && window.parent.document) return window.parent; } catch (_) {}
    return window;
  })();
  const NS = (hostWin.FRONTLINE_2049 = hostWin.FRONTLINE_2049 || {});

  const C = { bg: '#0E1115', main: '#E8EDF2', fine: '#98A2AE', hid: '#4D5560', glass: '#C7D1DC' };
  const T = { bg: '#0E1115', fill: '#1A1F26', subFill: '#14181E', main: '#E5EAF0', fine: '#98A2AE', accent: '#24D69B' };
  const W1 = 0.95, W2 = 0.5, W3 = 0.45;
  const SVG_CACHE_MAX = 600;
  let SEQ = 0;
  const ID_TOK = '__WAID__';
  const _drawCache = new Map();
  const _thumbCache = new Map();
  const _partIconCache = new Map();
  function fnvId(str) {
    let h = 2166136261 >>> 0;
    const t = String(str || '');
    for (let i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(36);
  }
  function cachePut(map, k, v) {
    if (map.size >= SVG_CACHE_MAX) {
      const first = map.keys().next().value;
      if (first !== undefined) map.delete(first);
    }
    map.set(k, v);
    return v;
  }
  function cfgKey(cfg) {
    if (!cfg || typeof cfg !== 'object') return '';
    return Object.keys(cfg).sort().map(k => k + ':' + String(cfg[k] == null ? '' : cfg[k])).join('|');
  }
  function optsKey(opts) {
    if (!opts || typeof opts !== 'object') return '';
    return Object.keys(opts).filter(k => typeof opts[k] !== 'function').sort().map(k => k + ':' + String(opts[k] == null ? '' : opts[k])).join('|');
  }

   
  function Builder(id, compact) {
    const o = [];
    const b = { o, id, compact: !!compact, onGun: false, anchors: {}, box: [Infinity, Infinity, -Infinity, -Infinity] };
    const grow = (x, y) => { if (x < b.box[0]) b.box[0] = x; if (y < b.box[1]) b.box[1] = y; if (x > b.box[2]) b.box[2] = x; if (y > b.box[3]) b.box[3] = y; };
    const growD = d => { const n = String(d).match(/-?\d+(\.\d+)?/g) || []; for (let i = 0; i + 1 < n.length; i += 2) grow(+n[i] + b.tx, +n[i + 1]); };
    b.tx = 0;
    if (compact) {
      const ve = ' vector-effect="non-scaling-stroke"';
      b.A = s => {
        const str = String(s || '');
        if (str.includes(C.glass)) {
          o.push(str.split(C.glass).join(T.accent).replace(/\/>$/, `${ve}/>`));
        } else {
          o.push(str);
        }
      };
      b.P = (d, w = W1) => { growD(d); const sw = w >= W1 ? '1.1' : '0.7'; o.push(`<path d="${d}" fill="${T.fill}" stroke="${T.main}" stroke-width="${sw}" stroke-linejoin="round"${ve}/>`); };
      b.R = (x, y, w, h, rx = 0, sw = W1, stroke = C.main, fill = C.bg) => {
        grow(x + b.tx, y); grow(x + w + b.tx, y + h);
        const f = fill === 'none' ? 'none' : T.subFill;
        const sc = stroke === C.main ? T.main : T.fine;
        const lw = sw >= W1 ? '0.9' : '0.55';
        o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${sc}" stroke-width="${lw}"${ve}/>`);
      };
      b.L = (x1, y1, x2, y2, c = C.fine) => {
        const sc = c === C.glass ? T.accent : c === C.main ? T.main : T.fine;
        o.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${sc}" stroke-width="0.5" stroke-opacity="0.72"${ve}/>`);
      };
      b.H = () => {};
      b.D = (d, c = C.fine) => {
        const sc = c === C.glass ? T.accent : c === C.main ? T.main : T.fine;
        const lw = c === C.glass ? '0.9' : c === C.main ? '0.85' : '0.5';
        o.push(`<path d="${d}" fill="none" stroke="${sc}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"${ve}/>`);
      };
      b.DH = () => {};
      b.Ci = (cx, cy, r, sw = W2, c = C.fine, fill = C.bg) => {
        grow(cx - r + b.tx, cy - r); grow(cx + r + b.tx, cy + r);
        const sc = c === C.glass ? T.accent : c === C.main ? T.main : T.fine;
        o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill === 'none' ? 'none' : T.subFill}" stroke="${sc}" stroke-width="${sw >= W1 ? '0.85' : '0.55'}"${ve}/>`);
      };
      b.T = () => {};
      b.hatch = () => {};
      b.screw = () => {};
      b.knurl = () => {};
      b.pica = (x1, x2, yBase, up = true) => { b.R(x1, up ? yBase - 6 : yBase, x2 - x1, 6, 0, W2, C.fine, C.bg); };
      b.sideRail = (x1, x2, y, h) => { b.R(x1, y, x2 - x1, h, 0.6, W2, C.fine, C.bg); };
      b.trig = (x1, y1, x2, y2, opts) => {
        opts = opts || {};
        const bot = y2 != null ? y2 : y1 + 19, w = opts.wall || 5.2;
        const rB = opts.square ? 4 : 9, tx = opts.tx != null ? opts.tx : x1 + (x2 - x1) * 0.44;
        b.P(`M${x1},${y1} L${x1 + 3},${bot - rB} Q${x1 + 4},${bot} ${x1 + rB + 3},${bot} L${x2 - rB},${bot} Q${x2 - 2},${bot} ${x2},${bot - rB} L${x2 + 2},${y1} L${x2 - w},${y1} L${x2 - w - 1},${bot - w - 3} Q${x2 - w - 2},${bot - w} ${x2 - w - rB * .6},${bot - w} L${x1 + w + rB * .6},${bot - w} Q${x1 + w + 1},${bot - w} ${x1 + w},${bot - w - 3} L${x1 + w},${y1} Z`, W1);
        if (!opts.noShoe) b.P(`M${tx - 2.2},${y1} L${tx + 2.6},${y1} Q${tx + 6.4},${(y1 + bot - w) * .52} ${tx + 2.4},${bot - w - 1.5} L${tx - 1.2},${bot - w - 2.2} Q${tx + 2.2},${(y1 + bot - w) * .52} ${tx - 2.2},${y1} Z`, W1);
      };
      b.A = s => o.push(s);
      b.anchor = (slot, x, y) => { b.anchors[slot] = [x + b.tx, y]; };
      b.shift = (dx, fn) => { const t0 = b.tx; b.tx += dx; o.push(`<g transform="translate(${dx},0)">`); fn(); o.push('</g>'); b.tx = t0; };
      return b;
    }
    b.A = s => o.push(s);
    b.P = (d, w = W1) => { growD(d); o.push(`<path d="${d}" fill="${C.bg}" stroke="${C.main}" stroke-width="${w}" stroke-linejoin="round"/>`); };
    b.R = (x, y, w, h, rx = 0, sw = W1, stroke = C.main, fill = C.bg) => { grow(x + b.tx, y); grow(x + w + b.tx, y + h); o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`); };
    b.L = (x1, y1, x2, y2, c = C.fine, w = W2, ex = '') => o.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${ex}/>`);
    b.H = (x1, y1, x2, y2) => b.L(x1, y1, x2, y2, C.hid, W3, 'stroke-dasharray="4 2.5"');
    b.D = (d, c = C.fine, w = W2) => o.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`);
    b.DH = d => o.push(`<path d="${d}" fill="none" stroke="${C.hid}" stroke-width="${W3}" stroke-dasharray="4 2.5"/>`);
    b.Ci = (cx, cy, r, sw = W2, c = C.fine, fill = C.bg) => { grow(cx - r + b.tx, cy - r); grow(cx + r + b.tx, cy + r); o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`); };
    b.T = (x, y, s, size = 3.6, anchor = 'start') => o.push(`<text x="${x}" y="${y}" font-size="${size}" fill="${C.fine}" font-family="monospace" text-anchor="${anchor}">${s}</text>`);
    b.hatch = (d, kind = 'h') => o.push(`<path d="${d}" fill="url(#${id}${kind})" stroke="none"/>`);
    b.screw = (cx, cy, r, kind = 'hex') => {
      b.Ci(cx, cy, r, W2, C.main);
      if (kind === 'cross') { b.L(cx - r * .55, cy, cx + r * .55, cy, C.fine, .45); b.L(cx, cy - r * .55, cx, cy + r * .55, C.fine, .45); }
      else if (kind === 'slot') b.L(cx - r * .6, cy - r * .3, cx + r * .6, cy + r * .3, C.fine, .55);
      else if (kind === 'pin') b.Ci(cx, cy, r * .4, .35);
      else { const p = [...Array(6)].map((_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(cx + Math.cos(a) * r * .5).toFixed(2)},${(cy + Math.sin(a) * r * .5).toFixed(2)}`; }).join(' '); o.push(`<polygon points="${p}" fill="none" stroke="${C.fine}" stroke-width=".45"/>`); }
    };
    b.knurl = (cx, cy, r1, r2, step = 30) => { for (let a = 0; a < 360; a += step) { const t = a * Math.PI / 180; b.L(cx + Math.cos(t) * r1, cy + Math.sin(t) * r1, cx + Math.cos(t) * r2, cy + Math.sin(t) * r2, C.fine, .35); } };
     
    b.pica = (x1, x2, yBase, up = true, num = false) => {
      b.R(x1, up ? yBase - 4 : yBase, x2 - x1, 4, 0, W1);
      let n = 1;
      for (let x = x1 + 2.4; x + 5.3 <= x2 - 1; x += 10) {
        b.R(x, up ? yBase - 8 : yBase + 4, 5.3, 4, 0.3, W2);
        if (num && n % 2 === 1) b.T(x + 2.65, yBase - 1.2, n, 2.6, 'middle');
        n++;
      }
    };
    b.sideRail = (x1, x2, y, h) => { b.R(x1, y, x2 - x1, h, 0.6, W2); for (let x = x1 + 2.4; x + 5.3 <= x2 - 1; x += 10) b.R(x, y + 1.4, 5.3, h - 2.8, 0.4, .4, C.fine); };
     
    b.trig = (x1, y1, x2, y2, opts) => {
      opts = opts || {};
      const bot = y2 != null ? y2 : y1 + 20;
      const w = opts.wall || 5.2;
      const yr = opts.yr != null ? opts.yr : y1;
      const rL = opts.square ? 4 : opts.round ? 11 : 8;
      const rR = opts.square ? 5 : opts.round ? 11 : 8;
      const fLean = opts.fLean != null ? opts.fLean : (opts.square ? 1 : 4);
      const bLean = opts.bLean != null ? opts.bLean : 2;
       
      const hk = opts.hook ? ` L${x2 + fLean - 2},${bot - 1.5} Q${x2 + fLean + 2.5},${bot - 5} ${x2 + fLean + 1},${bot - 11}` : '';
      const outer = opts.undercut
        ? `M${x1},${y1 + 2} Q${x1 - 1},${bot - 1} ${x1 + rL + 2},${bot} L${x2 - rR},${bot} Q${x2 + fLean},${bot} ${x2 + fLean},${bot - rR} L${x2 + fLean - 1},${yr}`
        : `M${x1},${y1} L${x1 + bLean},${bot - rL} Q${x1 + bLean + 1},${bot} ${x1 + bLean + rL},${bot} L${x2 - rR},${bot}${hk} Q${x2 + fLean},${bot} ${x2 + fLean},${bot - rR} L${x2 + fLean - 1},${yr}`;
      const inner = `L${x2 + fLean - w - 0.8},${yr} L${x2 + fLean - w},${bot - w - Math.max(2, rR * .55)} Q${x2 + fLean - w},${bot - w} ${x2 - Math.max(4, rR * .7)},${bot - w} L${x1 + bLean + Math.max(4, rL * .7) + 1},${bot - w} Q${x1 + bLean + w},${bot - w} ${x1 + bLean + w - 0.5},${bot - w - Math.max(2, rL * .55)} L${x1 + w},${y1} Z`;
      b.P(outer + ' ' + inner, W1);
      if (opts.ears) { b.screw(x1 + w * 0.55, y1 + 3.5, 1.4, 'pin'); b.screw(x2 + fLean - w * 0.55, yr + 3.5, 1.4, 'pin'); }
      if (opts.serr) { for (let yy = yr + 3; yy <= bot - 4; yy += 3.1) b.L(x2 + fLean - 0.6, yy, x2 + fLean + 2.2, yy, C.fine, .42); }
      if (!opts.noShoe) {
        const tx = opts.tx != null ? opts.tx : x1 + (x2 - x1) * 0.44;
        const midY = (y1 + bot - w) * 0.54;
        const tipY = bot - w - 1.6;
        if (opts.flat) {
          b.P(`M${tx - 2.6},${y1 + 0.5} L${tx + 2.2},${y1 + 0.5} L${tx + 0.6},${tipY} L${tx - 4.0},${tipY} Z`, W1);
        } else {
          b.P(`M${tx - 2.8},${y1 + 0.5} L${tx + 2.2},${y1 + 0.5} Q${tx + 6.4},${midY} ${tx + 2.6},${tipY} L${tx - 1.4},${tipY - 0.8} Q${tx + 2.1},${midY} ${tx - 2.8},${y1 + 0.5} Z`, W1);
        }
        if (opts.blade) b.L(tx + 2.4, y1 + 6, tx + 3.6, tipY - 2, C.fine, .75);
      }
    };
    b.anchor = (slot, x, y) => { b.anchors[slot] = [x + b.tx, y]; };
    b.shift = (dx, fn) => { const t0 = b.tx; b.tx += dx; o.push(`<g transform="translate(${dx},0)">`); fn(); o.push('</g>'); b.tx = t0; };
    return b;
  }

   
   
  function drawBarrel(B, x0, len, v) {
    const r = (v && v.r) || 7.5, x1 = x0 + len;
    const step = Math.min(22, len * 0.25);
    B.P(`M${x0},${-r - 1.2} L${x0 + step},${-r - 1.2} L${x0 + step},${-r} L${x1},${-r * .88} L${x1},${r * .88} L${x0 + step},${r} L${x0 + step},${r + 1.2} L${x0},${r + 1.2} Z`);
    if (v && v.fluted) for (let x = x0 + 30; x < x1 - 30; x += 46) B.R(x, -r * .38, 34, r * .76, r * .38, .4, C.fine);
    if (v && v.heavy) B.L(x0 + step + 2, -r * .48, x1 - 4, -r * .42, C.fine, .4);
    B.anchor('barrel', x0 + len * 0.82, r);
    return x1;
  }

  function drawMuzzle(B, x, v, cal) {
    const pid = (v && v._id) || '';
    const mz22 = pid && NS._mz22 && NS._mz22(pid);
    if (mz22) return mz22(B, x, cal);
    const k = (v && v.k) || 'none', R = cal === 'big' ? 1.35 : cal === 'pistol' ? 0.62 : cal === 'smg' ? 0.82 : 1;
    if (k === 'none' || k === 'integral') { B.anchor('muzzle', x, 0); return x; }
    if (/^mz_(127|127s|338)_brake$/.test(pid)) {
       
      const l = /127/.test(pid) ? 74 : 64, r = /127/.test(pid) ? 18 : 15, rc = r * 0.62;
      B.P(`M${x},${-rc} L${x + 10},${-rc} L${x + 16},${-r} L${x + l - 8},${-r + 2} L${x + l},${-rc * .85} L${x + l},${rc * .85} L${x + l - 8},${r - 2} L${x + 16},${r} L${x + 10},${rc} L${x},${rc} Z`, W1);
      B.L(x + 10, -rc, x + 10, rc, C.fine, .5);
      for (let i = 0; i < 2; i++) {
        const bx = x + 21 + i * 21;
        B.P(`M${bx},${-r + 2.5} L${bx + 13},${-r + 3.2} L${bx + 9},${-2.2} L${bx - 4},${-2.2} Z`, W2);
        B.P(`M${bx - 4},${2.2} L${bx + 9},${2.2} L${bx + 13},${r - 3.2} L${bx},${r - 2.5} Z`, W2);
      }
      B.screw(x + 5, 0, 2, 'hex');
      B.anchor('muzzle', x + l * .55, -r); return x + l;
    }
    if (pid === 'mz_12g_breach') {
       
      const l = 48, r = 13.5;
      B.P(`M${x},${-r + 1.5} L${x + 10},${-r} L${x + l - 7},${-r} L${x + l},${-r} L${x + l - 5},${-r * .55} L${x + l},${-r * .18} L${x + l - 5},0 L${x + l},${r * .18} L${x + l - 5},${r * .55} L${x + l},${r} L${x + 10},${r} L${x},${r - 1.5} Z`, W1);
      B.hatch(`M${x + 2},${-r + 2} L${x + 11},${-r + 2} L${x + 11},${r - 2} L${x + 2},${r - 2} Z`, 'k');
      B.L(x + 11, -r, x + 11, r, C.fine, .5);
      for (let i = 0; i < 3; i++) {
        B.Ci(x + 19 + i * 7.5, -5.5, 2.1, W2, C.main);
        B.Ci(x + 19 + i * 7.5, 5.5, 2.1, W2, C.main);
      }
      B.anchor('muzzle', x + l * .5, -r); return x + l;
    }
    if (pid === 'cr_muz_soup') {
       
      const l = 68, r = 16;
      B.R(x, -9, 12, 18, 1, W1); B.screw(x + 6, -6, 2, 'slot');
      B.P(`M${x + 10},${-r} L${x + l},${-r} L${x + l},${r} L${x + 10},${r} Z`, W1);
      for (let xx = x + 18; xx < x + l - 6; xx += 11) {
        B.L(xx, -r, xx, r, C.fine, .4);
        B.Ci(xx + 5.5, -7, 2.2, .45, C.main); B.Ci(xx + 5.5, 0, 2.2, .45, C.main); B.Ci(xx + 5.5, 7, 2.2, .45, C.main);
      }
      B.anchor('muzzle', x + l * .55, -r); return x + l;
    }
    if (k === 'flash' || k === 'birdcage') {
      const l = 52 * R, r = 9.5 * R, rc = 8.4 * R;
       
      B.P(`M${x},${-rc} L${x + 4 * R},${-rc} L${x + 4 * R},${rc} L${x},${rc} Z`);
      B.P(`M${x + 4 * R},${-r} L${x + 15 * R},${-r} L${x + 15 * R},${r} L${x + 4 * R},${r} Z`);
      B.L(x + 4 * R, -r * .42, x + 15 * R, -r * .42, C.fine, .45);
      B.L(x + 4 * R, r * .42, x + 15 * R, r * .42, C.fine, .45);
      B.P(`M${x + 15 * R},${-rc * .9} L${x + 21 * R},${-rc * .9} L${x + 21 * R},${rc * .9} L${x + 15 * R},${rc * .9} Z`);
      B.P(`M${x + 21 * R},${-r} L${x + l - 3 * R},${-r} L${x + l},${-r + 1.8 * R} L${x + l},${r - 1.8 * R} L${x + l - 3 * R},${r} L${x + 21 * R},${r} Z`);
       
      const sx1 = x + 25 * R, sw = l - 32 * R;
      B.R(sx1, -2.4 * R, sw, 4.8 * R, 1.8 * R, .55, C.main);
      B.R(sx1 + 1 * R, -r + 1.4 * R, sw - 2 * R, 2.6 * R, 1.1 * R, .45, C.fine);
      B.R(sx1 + 1 * R, r - 4.0 * R, sw - 2 * R, 2.6 * R, 1.1 * R, .45, C.fine);
      B.L(x + l - 5 * R, -r, x + l - 5 * R, r, C.fine, .45);
      B.anchor('muzzle', x + l * .62, -r); return x + l;
    }
    if (k === 'slant') {  
      if (v && v._id === 'mz_76254_flash') {
         
        const l = 70 * R, r = 9.6 * R;
        B.P(`M${x},${-r} L${x + 14 * R},${-r} L${x + 16 * R},${-r + 1.2 * R} L${x + l - 4 * R},${-r + 1.2 * R} L${x + l},${-r + 3 * R} L${x + l},${r - 3 * R} L${x + l - 4 * R},${r - 1.2 * R} L${x + 16 * R},${r - 1.2 * R} L${x + 14 * R},${r} L${x},${r} Z`, W1);
        B.L(x + 14 * R, -r, x + 14 * R, r, C.fine, .5);
        B.L(x + l - 6 * R, -r + 1.2 * R, x + l - 6 * R, r - 1.2 * R, C.fine, .48);
        B.R(x + 21 * R, -r + 2.8 * R, l - 31 * R, 3.6 * R, 1.6 * R, .5, C.main);
        B.R(x + 21 * R, r - 6.4 * R, l - 31 * R, 3.6 * R, 1.6 * R, .5, C.main);
        B.anchor('muzzle', x + l * .55, -r); return x + l;
      }
      const l = 58 * R, r = 10.8 * R, rc = 9.2 * R;
      B.P(`M${x},${-rc} L${x + 11 * R},${-rc} L${x + 14 * R},${-r} L${x + l - 6 * R},${-r} L${x + l},${-r + 2 * R} L${x + l},${-3.2 * R} L${x + l - 4 * R},${-2 * R} L${x + l - 4 * R},${2 * R} L${x + l},${3.2 * R} L${x + l},${r - 2 * R} L${x + l - 6 * R},${r} L${x + 14 * R},${r} L${x + 11 * R},${rc} L${x},${rc} Z`);
      B.L(x + 11 * R, -rc, x + 11 * R, rc, C.fine, .5);
      B.L(x + 33 * R, -r, x + 33 * R, r, C.fine, .5);
      B.R(x + 17 * R, -r + 2.4 * R, 12 * R, r * 2 - 4.8 * R, 1.4, .5, C.fine);
      B.R(x + 37 * R, -r + 2.4 * R, 11 * R, r * 2 - 4.8 * R, 1.4, .5, C.fine);
      B.L(x + 4 * R, -rc, x + 4 * R, rc, C.fine, .4);
      B.anchor('muzzle', x + l * .56, -r); return x + l;
    }
    if (k === 'brake' || k === 'comp') {
      const l = (k === 'brake' ? 60 : 52) * R, r = (k === 'brake' ? 11.5 : 10) * R;
      B.P(`M${x},${-r + 2} L${x + 5},${-r} L${x + l},${-r} L${x + l},${r} L${x + 5},${r} L${x},${r - 2} Z`);
      const n = k === 'brake' ? 3 : 4;
      for (let i = 0; i < n; i++) B.R(x + 10 + i * (l - 16) / n, -r + 2.4, (l - 16) / n - 4, k === 'brake' ? r * 2 - 4.8 : r * .92, 1, .45, C.fine);
      if (k === 'comp') for (let i = 0; i < 4; i++) B.Ci(x + 14 + i * 9, -r + 2.6, 1.4, .35);
      B.anchor('muzzle', x + l * .55, -r); return x + l;
    }
    if (k === 'choke') {
       
      const l = 38, r = 12.5;
      B.P(`M${x},${-r + 1.5} L${x + 6},${-r + 1.5} L${x + 8},${-r} L${x + l - 3},${-r + .6} L${x + l},${-r + 2.5} L${x + l},${r - 2.5} L${x + l - 3},${r - .6} L${x + 8},${r} L${x + 6},${r - 1.5} L${x},${r - 1.5} Z`, W1);
      B.hatch(`M${x + 25},${-r + 1.5} L${x + l - 4},${-r + 1.5} L${x + l - 4},${r - 1.5} L${x + 25},${r - 1.5} Z`, 'k');
      B.L(x + 8, -r, x + 8, r, C.fine, .45); B.L(x + 25, -r + .5, x + 25, r - .5, C.fine, .5);
      for (let i = 0; i < 3; i++) { B.R(x + 11 + i * 4.2, -r + 2.4, 2.2, 5.2, .9, .45, C.main); B.R(x + 11 + i * 4.2, r - 7.6, 2.2, 5.2, .9, .45, C.main); }
      B.anchor('muzzle', x + l * .5, -r); return x + l;
    }
    if (k === 'can') {  
      const l = Math.min(v.len || 110, 128), r = 19.5;
      B.P(`M${x},-6 L${x + 16},-6 L${x + 16},6 L${x},6 Z`);
      for (let i = 0; i < 4; i++) B.L(x + 3 + i * 3.5, -6, x + 3 + i * 3.5, 6, C.fine, .35);
      B.P(`M${x + 16},${-r + 3.5} Q${x + 16},${-r} ${x + 21},${-r} L${x + 16 + l},${-r} Q${x + 21 + l},${-r} ${x + 21 + l},${-r + 5} L${x + 21 + l},${r - 5} Q${x + 21 + l},${r} ${x + 16 + l},${r} L${x + 21},${r} Q${x + 16},${r} ${x + 16},${r - 3.5} Z`);
      for (let xx = x + 28; xx < x + 12 + l; xx += 8) B.L(xx, -r, xx, r, C.fine, .35);
      B.R(x + 38, -r - 1.5, l - 38, 3, 1, .45, C.fine);
      B.H(x + 16, 0, x + 21 + l, 0);
      B.anchor('muzzle', x + 16 + l / 2, -r); return x + 21 + l;
    }
     
    const l = (v.len || 176) * (cal === 'pistol' ? 0.82 : cal === 'big' ? 0.78 : 1);
    const r = cal === 'pistol'
      ? Math.min(v.r || 13, 13.5)
      : cal === 'smg'
      ? Math.min(v.r || 15, 16)
      : (v.r ? Math.min(v.r, 18.5) : (cal === 'big' ? 18 : 16.5));
    const qd = v.qd !== false && cal !== 'pistol';
    let x0 = x;
    if (qd) { B.P(`M${x},-11 L${x + 17},-11 L${x + 17},11 L${x},11 Z`); for (let xx = x + 2; xx < x + 16; xx += 2.4) B.L(xx, -11, xx, 11, C.fine, .35); x0 = x + 17; }
    B.P(`M${x0},${-r + 2} Q${x0},${-r} ${x0 + 3},${-r} L${x0 + l - 6},${-r} Q${x0 + l},${-r} ${x0 + l},${-r + 6} L${x0 + l},${r - 6} Q${x0 + l},${r} ${x0 + l - 6},${r} L${x0 + 3},${r} Q${x0},${r} ${x0},${r - 2} Z`);
    if (v.knurl !== false) { B.hatch(`M${x0 + 4},${-r} L${x0 + 32},${-r} L${x0 + 32},${r} L${x0 + 4},${r} Z`, 'k'); B.L(x0 + 32, -r, x0 + 32, r, C.fine, .5); }
    B.L(x0 + l - 16, -r, x0 + l - 16, r, C.fine, .5);
    for (let xx = x0 + 44; xx < x0 + l - 22; xx += 14) B.DH(`M${xx},${-r + 4} L${xx + 9},0 L${xx},${r - 4}`);
    B.H(x0, 0, x0 + l, 0);
    B.R(x0 + l - 2, -5, 3, 10, .8, .45, C.fine);
    B.anchor('muzzle', x0 + l * .5, -r);
    return x0 + l;
  }

   
  function drawHandguard(B, xF, v, top, bot, opt) {
    opt = opt || {};
    const k = (v && v.k) || 'quad', len = (v && v.len) || 260, x1 = xF + len, pid = (v && v._id) || '';
    const rails = { top: false, bottom: false, side: false };
    if ((k === 'quad' || k === 'zenit') && (pid === 'lmg_hg_quad' || opt.artId === 'XM250-L')) {
       
      B.P(`M${xF},${top} L${x1 - 8},${top} L${x1},${top + 6} L${x1},${bot - 2} L${x1 - 14},${bot + 4} L${xF + 24},${bot + 4} L${xF + 16},${bot + 8} L${xF},${bot + 8} Z`, W1);
      if (opt.topRail !== false) { B.pica(xF + 2, x1 - 10, top, true); rails.top = true; }
      B.pica(xF + 34, x1 - 16, bot + 4, false); rails.bottom = true;
      B.sideRail(x1 - 84, x1 - 14, -6, 11); rails.side = true;
      for (let x = xF + 22; x < x1 - 92; x += 34) {
        B.R(x, top + 6, 24, 5.5, 2.5, .5, C.main);
        B.R(x, 4, 24, 5.5, 2.5, .5, C.fine);
      }
      B.L(xF + 16, top + 14, x1 - 8, top + 14, C.fine, .45);
      B.screw(xF + 10, top + 7, 2.2, 'hex'); B.screw(xF + 10, bot + 1, 2.2, 'hex');
      B.R(xF + 4, -4, 14, 7, 1.5, W2, C.main);  
      B.anchor('handguard', xF + len * .45, bot + 10);
      return { x1, rails, bot: bot + 12, top: top - (rails.top ? 8 : 0) };
    }
    if (k === 'quad' || k === 'zenit') {
      B.P(`M${xF},${top} L${x1},${top} L${x1},${bot} L${xF},${bot} Z`);
      if (opt.topRail !== false) { B.pica(xF, x1, top, true); rails.top = true; }
      B.pica(xF, x1, bot, false); rails.bottom = true;
      B.sideRail(xF + 6, x1 - 6, (top + bot) / 2 - 6, 12); rails.side = true;
      for (let x = xF + 17; x < x1 - 16; x += 22) { B.R(x, bot - 10.5, 12, 5, 2.5, .45, C.fine); B.R(x, top + 3, 12, 4.5, 2.2, .45, C.fine); }
      B.R(xF, top - 1, 14, bot - top + 2, 0.8, W2, C.main);
      B.screw(xF + 7, bot - 6, 2.2, 'hex'); B.screw(x1 - 9, bot - 6, 2.2, 'hex');
      B.screw(xF + 7, top + 5, 2, 'cross'); B.screw(x1 - 9, top + 5, 2, 'cross');
      B.R(x1 - 6, top - 4, 7, bot - top + 8, 1.5, W1);
    } else if (k === 'moe') {
       
      const t = top - 1, bt = bot + 1;
      const bodyEnd = x1 - 14;
      B.P(`M${xF},${t + 1} L${xF + 6},${t} L${bodyEnd - 6},${t} Q${bodyEnd + 2},${t} ${bodyEnd + 5},${t + 5} L${x1},${t + 6} L${x1},${bt - 6} L${bodyEnd + 6},${bt - 4} Q${bodyEnd + 2},${bt + 1} ${bodyEnd - 8},${bt + 1} L${xF + 8},${bt + 1} Q${xF},${bt + 1} ${xF},${bt - 4} Z`);
       
      for (let x = xF + 18; x < bodyEnd - 12; x += 20) {
        B.L(x, t + 1.5, x + 12, t + 1.5, C.fine, .45);
        B.L(x - 1, t + 4.5, x + 13, t + 4.5, C.hid, .35);
      }
       
      const slotY = t + 11.5, slotArea = bodyEnd - xF - 38;
      const nSlots = slotArea >= 100 ? 3 : 2;
      const sGap = 9, sW = (slotArea - sGap * (nSlots - 1)) / nSlots;
      for (let i = 0; i < nSlots; i++) {
        const sx = xF + 19 + i * (sW + sGap);
        B.R(sx, slotY - 2.8, sW, 5.6, 2.3, W2, C.main, '#252C36');
        B.R(sx + 1.8, slotY - 1.2, sW - 3.6, 2.4, 1.1, .35, C.fine, C.hid);
      }
       
      const splitY = t + 21.5;
      B.D(`M${xF + 6},${splitY} L${bodyEnd - 2},${splitY} L${bodyEnd + 6},${splitY + 5}`, C.main, .55);
      const bayX1 = xF + 14, bayX2 = bodyEnd - 10, nBays = 5;
      const bayW = (bayX2 - bayX1) / nBays;
      B.D(`M${bayX1},${bt - 3.5} L${bayX2},${bt - 3.5}`, C.fine, .45);
      for (let i = 0; i <= nBays; i++) {
        const bx = bayX1 + i * bayW;
        B.L(bx, splitY + 1, bx, bt - 1, C.main, .55);
        if (i < nBays) {
          B.R(bx + 4, splitY + 4.5, bayW - 8, 5, 1.4, .4, C.fine, 'none');
        }
      }
       
      B.L(xF + 7, t + 1, xF + 7, bt, C.fine, .45);
      B.R(xF + 12, bt - 1, bodyEnd - xF - 24, 3, 0.8, W2, C.main);
      B.D(`M${bodyEnd - 6},${t + 1} L${bodyEnd - 2},${t + 8} L${bodyEnd - 2},${bt - 6} L${bodyEnd - 8},${bt + 1}`, C.fine, .5);
      B.anchor('handguard', xF + len * .45, bt + 2);
      return { x1, rails: { top: false, bottom: true, side: true }, bot: bt + 2, top: t };
    } else if (k === 'mlok' || k === 'carbon') {
      const hasTop = opt.topRail !== false;
      const t = top, bt = bot + 2;
      B.P(`M${xF},${t} L${x1 - 5},${t} L${x1},${t + 3} L${x1},${bt - 3} L${x1 - 5},${bt} L${xF},${bt} Z`, W1);
      if (hasTop) { B.pica(xF, x1 - 4, t, true); rails.top = true; }
      B.L(xF + 18, t + 5, x1 - 6, t + 5, C.fine, .44);
      B.L(xF + 18, bt - 5, x1 - 6, bt - 5, C.fine, .42);
      for (let x = xF + 26; x < x1 - 26; x += 32) {
        B.R(x, (t + bt) / 2 - 3.2, 24, 6.4, 3.2, .55, C.main);
        B.R(x + 2, (t + bt) / 2 - 1.5, 20, 3.0, 1.5, .35, C.fine);
        if (k === 'carbon') { B.R(x + 4, t + 6.5, 16, 3.6, 1.8, .4, C.fine); B.R(x + 4, bt - 10.1, 16, 3.6, 1.8, .4, C.fine); }
        else { B.R(x + 4, bt - 9.8, 16, 3.8, 1.8, .45, C.fine); }
      }
      if (k === 'carbon') {
        B.hatch(`M${xF + 2},${t + 1} L${xF + 16},${t + 1} L${xF + 16},${bt - 1} L${xF + 2},${bt - 1} Z`, 'h');
        B.hatch(`M${x1 - 18},${t + 1} L${x1 - 4},${t + 1} L${x1 - 4},${bt - 1} L${x1 - 18},${bt - 1} Z`, 'h');
      }
      B.L(xF + 18, t + 1, xF + 18, bt - 1, C.fine, .48);
      B.screw(xF + 9, (t + bt) / 2 - 5.5, 2.2, 'hex');
      B.screw(xF + 9, (t + bt) / 2 + 5.5, 2.2, 'hex');
      rails.bottom = true; rails.side = true;  
    } else if (k === 'wood' || k === 'poly') {
      if (/^svd_hg_/.test(pid) || opt.sys === 'SVD') {
         
        const gx1 = x1, topY = -26, botY = 21;
        B.P(`M${xF + 6},${topY} L${gx1 - 8},${topY + 1} L${gx1},${topY + 5} L${gx1},${botY - 4} L${gx1 - 8},${botY} L${xF + 6},${botY + 1} Z`, W1);
         
        B.R(xF, topY - 1, 7, botY - topY + 3, .8, W1);
        B.R(gx1 - 7, topY, 8, botY - topY + 1, .8, W1);
        B.D(`M${gx1 - 3},${topY + 5} L${gx1 + 4},${topY - 2}`, C.main, 1.5);
         
        const span = gx1 - xF - 32, sw = Math.max(18, (span - 22) / 3);
        for (let i = 0; i < 3; i++) {
          const sx = xF + 16 + i * (sw + 11);
          B.R(sx, topY + 6, sw, 6.2, 3, W2, C.main, '#1E242C');
          B.R(sx, topY + 16.5, sw, 5.8, 2.8, .5, C.fine, '#1E242C');
        }
        B.L(xF + 8, botY - 9, gx1 - 9, botY - 9, C.fine, .45);
        if (k === 'wood') {
          for (let i = 0; i < 2; i++) B.D(`M${xF + 12},${botY - 6 + i * 3.5} Q${(xF + gx1) / 2},${botY - 4 + i * 3.5} ${gx1 - 12},${botY - 6 + i * 3.5}`, C.hid, .36);
        } else {
          for (let xx = xF + 16; xx < gx1 - 14; xx += 10) B.L(xx, botY - 8, xx, botY - 2, C.fine, .38);
        }
        B.anchor('handguard', xF + len * .48, botY + 2);
        return { x1, rails, bot: botY + 2, top: topY };
      }
       
      const gx1 = x1;
      const topY = Math.min(-28, top);
      const botY = Math.max(25, bot);
      const splitY = -5;
      if (k === 'poly') {
         
        B.P(`M${xF},${topY} L${gx1},${topY} L${gx1},${splitY} L${xF},${splitY} Z`);
         
        B.P(`M${xF},${splitY} L${gx1},${splitY} L${gx1},${botY - 6} Q${gx1},${botY} ${gx1 - 8},${botY} L${xF + 10},${botY + 2} Q${xF},${botY + 2} ${xF},${botY - 5} Z`);
         
        for (let x = xF + 16; x < gx1 - 44; x += 26) B.R(x, topY + 6, 18, 9, 2.2, .5, C.fine);
         
        const padX = Math.max(xF + 26, gx1 - 38);
        B.R(padX, topY + 3, 28, 17, 1.4, W2, C.main);
        [[padX + 7, topY + 8], [padX + 19, topY + 8], [padX + 7, topY + 15], [padX + 19, topY + 15]].forEach(([sx, sy]) => B.Ci(sx, sy, 1.8, .45, C.fine));
         
        B.D(`M${xF + 14},${splitY + 5} L${gx1 - 16},${splitY + 5} L${gx1 - 24},${botY - 8} L${xF + 18},${botY - 6} Z`, C.fine, .5);
        B.L(xF + 22, splitY + 11, gx1 - 26, splitY + 11, C.fine, .45);
        B.L(xF + 22, splitY + 16, gx1 - 28, splitY + 16, C.fine, .4);
         
        B.L(xF, splitY, gx1, splitY, C.main, W2);
        B.R(xF, topY, 6, botY - topY + 1, 0.5, W1);
        B.R(gx1 - 6, topY - 1, 7, botY - topY + 2, 0.8, W1);
         
        for (let x = Math.max(xF + 24, gx1 - 92); x + 5.3 <= gx1 - 10; x += 10) {
          B.R(x, botY, 5.3, 3.6, 0.3, .45, C.fine);
        }
      } else {
         
        B.P(`M${xF},${topY + 2} L${gx1 - 4},${topY + 2} Q${gx1},${topY + 2} ${gx1},${topY + 8} L${gx1},${splitY} L${xF},${splitY} Z`);
        B.P(`M${xF},${splitY} L${gx1},${splitY} L${gx1},${botY - 6} Q${gx1 - 4},${botY} ${gx1 - 16},${botY} L${xF + 14},${botY + 2} Q${xF},${botY + 2} ${xF},${botY - 6} Z`);
         
        B.R(xF + 18, splitY - 2.5, gx1 - xF - 36, 5, 2.2, .5, C.fine);
        B.D(`M${xF + 20},${splitY + 9} Q${(xF + gx1) / 2},${splitY + 14} ${gx1 - 22},${splitY + 9}`, C.fine, .45);
        for (let y = splitY + 6; y < botY - 4; y += 6) B.D(`M${xF + 16},${y} Q${(xF + gx1) / 2},${y + 2.6} ${gx1 - 16},${y}`, C.hid, .35);
        B.D(`M${xF + 16},${topY + 12} Q${(xF + gx1) / 2},${topY + 14.5} ${gx1 - 16},${topY + 12}`, C.hid, .35);
        B.R(xF, topY + 1, 7, botY - topY + 1, 0.6, W1);
        B.R(gx1 - 6, topY + 1, 7, botY - topY, 0.8, W1);
      }
      B.anchor('handguard', xF + len * .45, botY + (k === 'poly' ? 4 : 1));
      return { x1, rails, bot: botY + (k === 'poly' ? 4 : 1), top: topY };
    } else if (k === 'sd') {
       
      B.P(`M${xF},${top} Q${xF},${top - 3} ${xF + 6},${top - 3} L${x1 - 6},${top - 3} Q${x1},${top - 3} ${x1},${top + 3} L${x1},${bot - 3} Q${x1},${bot + 3} ${x1 - 6},${bot + 3} L${xF + 6},${bot + 3} Q${xF},${bot + 3} ${xF},${bot} Z`);
      if (opt.topRail !== false) { B.pica(xF, x1 - 4, top - 3, true); rails.top = true; }
      B.R(xF, top - 1, 10, bot - top + 2, 0.8, W2, C.main);
      B.screw(xF + 5, (top + bot) / 2, 2, 'hex');
      B.R(x1 - 9, top - 1, 9, bot - top + 2, 0.8, W2, C.main);
      for (let x = xF + 16; x + 7 < x1 - 12; x += 14) {
        B.R(x, top + 3.5, 7, bot - top - 7, 3.2, .5, C.main, '#20262E');
        B.L(x + 3.5, top + 5.5, x + 3.5, bot - 5.5, C.hid, .4);
      }
      B.H(xF, 0, x1, 0);
      rails.bottom = true; rails.side = true;
    } else if (k === 'pipe') {  
      B.P(`M${xF},${top + 2} L${x1},${top + 2} L${x1},${bot - 2} L${xF},${bot - 2} Z`);
      [xF + 18, x1 - 22].forEach(x => { B.R(x, top - 2, 12, bot - top + 4, 1.5, W1); B.screw(x + 6, top + 1, 2, 'hex'); });
      for (let x = xF + 40; x < x1 - 40; x += 3.6) B.L(x, top + 2, x, bot - 2, C.hid, .3);
      
      rails.bottom = true;
    } else if (k === 'tube') {  
      const isAx = opt.artId === 'AXMC-49';
      B.P(`M${xF},${top} L${x1 - 6},${top} L${x1},${top + 4} L${x1},${bot - 3} L${x1 - 8},${bot} L${xF},${bot} Z`, W1);
      if (opt.topRail !== false) { B.pica(xF, x1 - 6, top, true); rails.top = true; }
       
      B.L(xF + 18, top + 7, x1 - 6, top + 7, C.fine, .48);
      B.L(xF + 18, bot - 6.5, x1 - 8, bot - 6.5, C.fine, .48);
      B.L(xF + 18, top, xF + 18, bot, C.fine, .5);
      B.screw(xF + 9, top + 7, 2, 'hex'); B.screw(xF + 9, bot - 7, 2, 'hex');
      if (isAx) {
         
        for (let x = xF + 28; x < x1 - 28; x += 34) {
          [-10.5, 0.5].forEach(yy => {
            B.Ci(x + 4, yy, 3.1, .5, C.main);
            B.R(x + 6.5, yy - 1.9, 15, 3.8, 1.8, .48, C.fine);
          });
        }
      } else {
         
        for (let x = xF + 26; x < x1 - 26; x += 36) {
          B.R(x, top + 2.2, 24, 3.6, 1.8, .45, C.fine);
          B.R(x, (top + bot) / 2 - 2.8, 26, 5.6, 2.6, .52, C.main);
          B.R(x + 3, bot - 5.2, 20, 3.2, 1.6, .45, C.fine);
        }
      }
       
      B.pica(x1 - 86, x1 - 10, bot, false);
      rails.bottom = true; rails.side = true;
    }
    B.anchor('handguard', xF + len * .4, bot + (rails.bottom && (k === 'quad' || k === 'zenit') ? 8 : 0));
    return { x1, rails, bot: k === 'wood' || k === 'poly' ? 17 : bot + (k === 'quad' || k === 'zenit' ? 8 : 0), top: k === 'wood' || k === 'poly' ? -33 : top - (rails.top ? 8 : 0) };
  }

   
  function drawOptic(B, cx, y, v, auxV) {
    const k = (v && v.k) || 'iron', pid = (v && v._id) || '';
    if (pid === 'op_holo_combo' && !auxV) auxV = { k: 'mag' };
    let top = y;
    const mountBase = (x1, x2, h = 10) => { B.P(`M${x1},${y} L${x2},${y} L${x2},${y - h + 2} L${x2 - 6},${y - h} L${x1 + 6},${y - h} L${x1},${y - h + 2} Z`); };
    if (k === 'iron') {
       
      B.P(`M${cx - 72},${y} L${cx - 48},${y} L${cx - 48},${y - 7} L${cx - 72},${y - 7} Z`, W1);
      B.screw(cx - 60, y - 3.5, 2.1, 'slot');
      B.P(`M${cx - 68},${y - 7} L${cx - 53},${y - 7} L${cx - 55},${y - 21} Q${cx - 56},${y - 24} ${cx - 60.5},${y - 24} Q${cx - 65},${y - 24} ${cx - 66},${y - 21} Z`, W1);
      B.Ci(cx - 60.5, y - 16.5, 3.2, W2, C.main); B.Ci(cx - 60.5, y - 16.5, 1.2, .4, C.fine);
      B.R(cx - 53, y - 19, 3, 6, .8, W2, C.main);
      B.anchor('optic', cx - 60.5, y - 24); return y - 24;
    }
    if (k === 'rmr') {
      if (pid === 'op_sro') {
         
        B.P(`M${cx - 17},${y} L${cx + 17},${y} L${cx + 17},${y - 6} L${cx - 17},${y - 6} Z`, W1);
        B.R(cx - 13, y - 9, 14, 3, .8, W2, C.main);  
        B.P(`M${cx - 15},${y - 6} L${cx - 11},${y - 16} Q${cx - 6},${y - 26} ${cx + 4},${y - 26} Q${cx + 15},${y - 26} ${cx + 16},${y - 14} L${cx + 16},${y - 6} Z`, W1);
        B.Ci(cx + 4, y - 15.5, 7.5, W2, C.fine, 'none');
        B.A(`<path d="M${cx + 12},${y - 22} Q${cx + 15},${y - 15} ${cx + 13},${y - 8}" stroke="${C.glass}" stroke-width=".85" fill="none"/>`);
        B.R(cx - 12, y - 11, 4, 3.2, .8, .45, C.fine); B.screw(cx + 2, y - 3, 1.8, 'hex');
        B.anchor('optic', cx + 2, y - 26); return y - 26;
      }
       
      B.P(`M${cx - 17},${y} L${cx + 17},${y} L${cx + 17},${y - 5.5} L${cx - 17},${y - 5.5} Z`, W1);
      B.P(`M${cx - 17},${y - 5.5} L${cx - 15},${y - 14} Q${cx - 14},${y - 17} ${cx - 10},${y - 16} L${cx + 4},${y - 16} Q${cx + 10},${y - 18.5} ${cx + 14},${y - 18.5} Q${cx + 17},${y - 18.5} ${cx + 17},${y - 14} L${cx + 17},${y - 5.5} Z`, W1);
      B.D(`M${cx - 12},${y - 8} L${cx + 13},${y - 8} L${cx + 13},${y - 15.5}`, C.fine, .45);
      B.A(`<path d="M${cx + 14.5},${y - 17} L${cx + 14.5},${y - 7}" stroke="${C.glass}" stroke-width=".85"/>`);
      B.Ci(cx - 6, y - 10.5, 2.4, W2, C.main); B.L(cx - 7.4, y - 10.5, cx - 4.6, y - 10.5, C.fine, .45);
      B.R(cx + 2, y - 11.5, 4.5, 3.4, .8, .45, C.fine);
      B.anchor('optic', cx, y - 18.5); return y - 18.5;
    }
    if (k === 'rds') {
       
      B.P(`M${cx - 19},${y} L${cx + 19},${y} L${cx + 17},${y - 13} L${cx - 17},${y - 13} Z`, W1);
      B.P(`M${cx - 10},${y - 3.5} L${cx + 10},${y - 3.5} L${cx + 8},${y - 10} L${cx - 8},${y - 10} Z`, W2);  
      B.screw(cx - 13, y - 3.5, 2, 'hex'); B.screw(cx + 13, y - 3.5, 2, 'hex');
      B.P(`M${cx - 21},${y - 13} L${cx + 21},${y - 13} L${cx + 21},${y - 33} Q${cx + 21},${y - 38} ${cx + 15},${y - 38} L${cx - 15},${y - 38} Q${cx - 21},${y - 38} ${cx - 21},${y - 33} Z`, W1);
      B.R(cx - 6, y - 40.5, 12, 2.5, .8, W2, C.main);  
      B.R(cx - 16, y - 34, 32, 17, 2.5, .45, C.fine, 'none');
      B.Ci(cx + 1, y - 25, 7.2, W1, C.main); B.knurl(cx + 1, y - 25, 4.6, 6.8, 30); B.Ci(cx + 1, y - 25, 2.8, .4, C.fine);
      B.L(cx - 19, y - 35, cx - 19, y - 15, C.fine, .45); B.L(cx + 19, y - 35, cx + 19, y - 15, C.fine, .45);
      B.A(`<ellipse cx="${cx + 21.6}" cy="${y - 25.5}" rx="1.6" ry="9.5" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-width=".55"/>`);
      top = y - 40.5;
    } else if (k === 'holo') {
       
      B.P(`M${cx - 42},${y} L${cx + 30},${y} L${cx + 30},${y - 9} L${cx + 76},${y - 9} L${cx + 84},${y - 11} L${cx + 84},${y - 14} L${cx - 42},${y - 14} Z`);
       
      B.L(cx - 39, y - 6.5, cx + 27, y - 6.5, C.fine, .45);
      B.screw(cx - 26, y - 5, 2.6, 'hex');
      B.screw(cx + 15, y - 5, 2.6, 'hex');
       
      B.P(`M${cx + 16},${y - 14} L${cx + 86},${y - 14} L${cx + 86},${y - 23} Q${cx + 86},${y - 31} ${cx + 77},${y - 31} L${cx + 26},${y - 31} L${cx + 18},${y - 14} Z`);
      B.L(cx + 29, y - 27, cx + 80, y - 27, C.fine, .42);
      B.L(cx + 22, y - 16.5, cx + 84, y - 16.5, C.fine, .45);
       
      B.P(`M${cx - 42},${y - 14} L${cx + 26},${y - 14} L${cx + 30},${y - 20} L${cx + 24},${y - 35} Q${cx + 16},${y - 40} ${cx + 12},${y - 58} Q${cx + 11},${y - 62} ${cx + 7},${y - 62} L${cx - 20},${y - 62} Q${cx - 24},${y - 62} ${cx - 25},${y - 58} L${cx - 31},${y - 38} L${cx - 42},${y - 31} Z`);
       
      B.D(`M${cx - 34},${y - 18} L${cx + 20},${y - 18} L${cx + 15},${y - 35} L${cx + 6},${y - 57} L${cx - 19},${y - 57} L${cx - 26},${y - 38} Z`, C.fine, .45);
      B.A(`<path d="M${cx + 6},${y - 55} L${cx + 14},${y - 34} L${cx + 18},${y - 20}" stroke="${C.glass}" stroke-width="0.9" fill="none"/>`);
       
      B.Ci(cx - 11, y - 38.5, 7.6, W1, C.main); B.Ci(cx - 11, y - 38.5, 5.2, .45, C.fine); B.L(cx - 15.2, y - 38.5, cx - 6.8, y - 38.5, C.main, .9);
      B.Ci(cx + 8.5, y - 32.5, 7.4, W1, C.main); B.Ci(cx + 8.5, y - 32.5, 5, .45, C.fine); B.L(cx + 4.3, y - 32.5, cx + 12.7, y - 32.5, C.main, .9);
       
      B.screw(cx - 34, y - 16, 1.8, 'pin');
      B.screw(cx + 22, y - 16, 1.8, 'pin');
      top = y - 62;
    } else if (k === 'prism' || k === 'acog' || k === 'lpvo' || k === 'scope' || k === 'qmk') {
      const S = { prism: [68, 22, 28, 34], acog: [108, 24, 34, 42], qmk: [98, 24, 32, 36], lpvo: [172, 28, 38, 34], scope: [232, 30, 44, 54] }[k];
      const [len, d, ocu, obj] = S, x1 = cx - len / 2, x2 = cx + len / 2;
      const h = k === 'acog' || k === 'prism' || k === 'qmk' ? 13 : 21, yc = y - h - d / 2;
       
      if (k === 'acog' || k === 'prism' || k === 'qmk') {
        B.P(`M${cx - 38},${y} L${cx + 38},${y} L${cx + 38},${y - 8} L${cx + 28},${y - 13.5} L${cx - 28},${y - 13.5} L${cx - 38},${y - 8} Z`, W1);
        B.L(cx - 35, y - 5.5, cx + 35, y - 5.5, C.fine, .42);
        [[cx - 21], [cx + 21]].forEach(([xx]) => { B.Ci(xx, y - 5.5, 4.6, W1, C.main); B.knurl(xx, y - 5.5, 2.8, 4.2, 36); });
      } else {
         
        B.P(`M${cx - 66},${y} L${cx + 66},${y} L${cx + 64},${y - 8} L${cx - 64},${y - 8} Z`, W1);
        [cx - 48, cx - 16, cx + 16, cx + 48].forEach(xx => B.screw(xx, y - 4, 1.9, 'hex'));
        [cx - 44, cx + 44].forEach(xx => {
          B.P(`M${xx - 11},${y - 8} L${xx + 11},${y - 8} L${xx + 9},${yc + d / 2} L${xx - 9},${yc + d / 2} Z`, W1);
          B.R(xx - 9.5, yc - d / 2 - 2.5, 19, d + 5, 1.5, W1);
          B.screw(xx - 5, yc - d / 2 + 2.5, 1.5, 'hex'); B.screw(xx + 5, yc - d / 2 + 2.5, 1.5, 'hex');
          B.screw(xx - 5, yc + d / 2 - 2.5, 1.5, 'hex'); B.screw(xx + 5, yc + d / 2 - 2.5, 1.5, 'hex');
        });
      }
       
      B.P(`M${x1 + ocu * .48},${yc - d / 2} L${x2 - obj * .52},${yc - d / 2} L${x2 - obj * .52},${yc + d / 2} L${x1 + ocu * .48},${yc + d / 2} Z`, W1);
      if (k === 'lpvo' || k === 'scope') {
        const sx = cx - 6;
        B.R(sx - 13, yc - d / 2 - 1.5, 26, d + 3, 1.5, W2, C.main);
      }
       
      B.P(`M${x1 + 3},${yc - ocu / 2} Q${x1 - 2},${yc} ${x1 + 3},${yc + ocu / 2} L${x1 + ocu * .62},${yc + ocu / 2 - 2} L${x1 + ocu * .62},${yc - ocu / 2 + 2} Z`, W1);
      B.L(x1 + 9, yc - ocu / 2 + 1, x1 + 9, yc + ocu / 2 - 1, C.fine, .48);
      for (let yy = yc - ocu / 2 + 3; yy <= yc + ocu / 2 - 3; yy += 3.5) B.L(x1 + 3, yy, x1 + 8.5, yy, C.fine, .38);
      if (k === 'lpvo' || k === 'scope') {
        const zx = x1 + ocu * .66;
        B.R(zx, yc - d / 2 - 2, 14, d + 4, 1, W2, C.main);
        for (let yy = yc - d / 2; yy <= yc + d / 2; yy += 3.2) B.L(zx + 2, yy, zx + 12, yy, C.fine, .38);
        B.P(`M${zx + 4},${yc - d / 2 - 2} L${zx + 10},${yc - d / 2 - 2} L${zx + 8},${yc - d / 2 - 10} L${zx + 5},${yc - d / 2 - 10} Z`, W1);  
      }
       
      if (k === 'lpvo') {
        B.P(`M${x2 - 24},${yc - d / 2} L${x2},${yc - d / 2 - 1.5} L${x2},${yc + d / 2 + 1.5} L${x2 - 24},${yc + d / 2} Z`, W1);
        B.L(x2 - 8, yc - d / 2 - 1, x2 - 8, yc + d / 2 + 1, C.fine, .45);
        B.A(`<ellipse cx="${x2 + .6}" cy="${yc}" rx="2" ry="${d / 2}" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-width=".6"/>`);
      } else {
        B.P(`M${x2 - obj * .74},${yc - d / 2} Q${x2 - obj * .42},${yc - obj / 2} ${x2 - obj * .24},${yc - obj / 2} L${x2},${yc - obj / 2} L${x2},${yc + obj / 2} L${x2 - obj * .24},${yc + obj / 2} Q${x2 - obj * .42},${yc + obj / 2} ${x2 - obj * .74},${yc + d / 2} Z`, W1);
        B.L(x2 - obj * .24, yc - obj / 2, x2 - obj * .24, yc + obj / 2, C.fine, .48);
        B.A(`<ellipse cx="${x2 + .6}" cy="${yc}" rx="2.4" ry="${obj / 2 - 1.5}" fill="${C.glass}" fill-opacity=".15" stroke="${C.glass}" stroke-width=".6"/>`);
      }
      if (k === 'acog') {
         
        B.P(`M${x1 + 26},${yc - d / 2} L${x1 + 30},${yc - d / 2 - 6} L${x2 - 16},${yc - obj / 2 - 4.5} L${x2 - 12},${yc - obj / 2} Z`, W1);
        B.A(`<line x1="${x1 + 31}" y1="${yc - d / 2 - 3.5}" x2="${x2 - 17}" y2="${yc - obj / 2 - 2.5}" stroke="${C.glass}" stroke-width="1.2"/>`);
        B.P(`M${x2 - 8},${yc - obj / 2} L${x2 - 3},${yc - obj / 2} L${x2 - 4},${yc - obj / 2 - 6} L${x2 - 7},${yc - obj / 2 - 6} Z`, W2);
        B.P(`M${x1 + 12},${yc - ocu / 2} L${x1 + 19},${yc - ocu / 2} L${x1 + 18},${yc - ocu / 2 - 5.5} L${x1 + 13},${yc - ocu / 2 - 5.5} Z`, W2);
      } else if (k === 'qmk') {
         
        B.P(`M${cx - 18},${yc - d / 2} L${cx + 22},${yc - d / 2} L${cx + 20},${yc - d / 2 - 5.5} L${cx - 16},${yc - d / 2 - 5.5} Z`, W1);
        B.pica(cx - 16, cx + 20, yc - d / 2 - 5.5, true);
      }
       
      const tx = cx + (k === 'acog' || k === 'qmk' || k === 'prism' ? 2 : -6), th = k === 'scope' ? 15 : k === 'lpvo' ? 11 : 7.5;
      B.R(tx - 8.5, yc - d / 2 - th, 17, th, 1.4, W1);
      B.L(tx - 8, yc - d / 2 - th + 3.5, tx + 8, yc - d / 2 - th + 3.5, C.fine, .45);
      for (let xx = tx - 6.5; xx <= tx + 6.5; xx += 2.2) B.L(xx, yc - d / 2 - th + 4, xx, yc - d / 2 - 1, C.fine, .35);
      B.Ci(tx, yc, k === 'scope' ? 9.5 : 7.2, W1, C.main); B.knurl(tx, yc, k === 'scope' ? 5.5 : 4, k === 'scope' ? 9 : 6.8, 30);
      top = yc - Math.max(d / 2 + th, obj / 2 + (k === 'acog' ? 6 : 1));
      if (auxV && auxV.k === 'mini') {  
        const mx = cx - len * .16, my = yc - d / 2 - (k === 'acog' ? 6 : k === 'scope' ? 3 : 2);
        B.P(`M${mx - 14},${my} L${mx + 14},${my} L${mx + 14},${my - 9} Q${mx + 14},${my - 12.5} ${mx + 9},${my - 12.5} L${mx - 13},${my - 11.5} Z`, W1);
        B.D(`M${mx + 9},${my - 11} L${mx + 12},${my - 11} L${mx + 12},${my - 3}`, C.glass, .75);
        B.anchor('optic_aux', mx, my - 12.5); top = Math.min(top, my - 12.5);
      }
      B.anchor('optic', cx - len * .08, top);
    } else if (k === 'pso') {  
      const yc = y - 24, x1 = cx - 80, x2 = cx + 74;
       
      B.P(`M${cx - 34},${y + 8} L${cx + 28},${y + 8} L${cx + 22},${yc + 10} L${cx - 28},${yc + 10} Z`, W1);
      B.P(`M${cx - 20},${y + 2} L${cx + 12},${y + 2} L${cx + 10},${yc + 14} L${cx - 18},${yc + 14} Z`, W2);
      B.R(cx - 26, y + 2, 26, 4.5, 1.5, W2, C.main); B.Ci(cx - 24, y + 4.2, 3.2, W2, C.main);
       
      B.P(`M${x1 + 32},${yc - 10} L${x2 - 26},${yc - 10} L${x2 - 26},${yc + 10} L${x1 + 32},${yc + 10} Z`, W1);
      B.P(`M${x2 - 26},${yc - 11} L${x2},${yc - 14.5} L${x2},${yc + 14.5} L${x2 - 26},${yc + 11} Z`, W1);
      B.L(x2 - 12, yc - 13, x2 - 12, yc + 13, C.fine, .45);
      B.A(`<ellipse cx="${x2 + .6}" cy="${yc}" rx="2" ry="13" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-width=".6"/>`);
       
      B.P(`M${x1},${yc - 13} L${x1 + 32},${yc - 11} L${x1 + 32},${yc + 11} L${x1 + 4},${yc + 13} Z`, W1);
      for (let xx = x1 + 5; xx < x1 + 29; xx += 4.2) B.L(xx, yc - 11.5, xx + 1.5, yc + 11.5, C.fine, .45);
       
      B.R(cx - 9, yc - 21, 16, 11, 1.2, W1);
      for (let xx = cx - 7; xx <= cx + 5; xx += 2.4) B.L(xx, yc - 19.5, xx, yc - 11, C.fine, .35);
      B.Ci(cx - 1, yc, 6.8, W1, C.main); B.knurl(cx - 1, yc, 3.8, 6.3, 30);
      B.R(cx + 12, yc - 5, 13, 12, 2, W2, C.main);  
      top = yc - 21; B.anchor('optic', cx, top);
    } else if (k === 'therm') {
       
      const compact = pid === 'op_rh25';
      const xL = cx - (compact ? 46 : 56), xR = cx + (compact ? 42 : 48);
      B.P(`M${cx - 32},${y} L${cx + 30},${y} L${cx + 26},${y - 9} L${cx - 28},${y - 9} Z`, W1);
      B.R(cx - 22, y - 6.5, 18, 4, 1, W2, C.main); B.screw(cx + 16, y - 4.5, 2.2, 'hex');
       
      B.P(`M${xL + 14},${y - 9} L${xR - 14},${y - 9} L${xR - 10},${y - 14} L${xR - 10},${y - 42} L${xR - 16},${y - 46} L${xL + 18},${y - 46} L${xL + 14},${y - 41} Z`, W1);
      B.D(`M${xL + 18},${y - 16} L${xR - 14},${y - 16} M${xL + 18},${y - 38} L${xR - 14},${y - 38}`, C.fine, .45);
       
      B.P(`M${xL},${y - 39} L${xL + 14},${y - 37} L${xL + 14},${y - 15} L${xL},${y - 13} Z`, W1);
      for (let xx = xL + 3; xx < xL + 13; xx += 3.2) B.L(xx, y - 38, xx, y - 14, C.fine, .4);
       
      B.R(xR - 10, y - 41, 8, 28, 1, W1);
      for (let yy = y - 39; yy <= y - 15; yy += 3.5) B.L(xR - 9, yy, xR - 3, yy, C.fine, .4);
      B.P(`M${xR - 2},${y - 43} L${xR + 8},${y - 44} L${xR + 8},${y - 10} L${xR - 2},${y - 11} Z`, W1);
      B.R(xR + 4, y - 47, 5, 4, 1, W2, C.main);  
      B.A(`<ellipse cx="${xR + 8.5}" cy="${y - 27}" rx="1.8" ry="14" fill="${C.glass}" fill-opacity=".18" stroke="${C.glass}" stroke-width=".65"/>`);
       
      B.R(cx - 16, y - 50, 30, 4, 1.4, W2, C.main);
      [-10, -1, 8].forEach(dx => B.R(cx + dx - 3, y - 52, 6, 2.2, .8, W2, C.main));
      B.Ci(cx - 4, y - 27, 8.5, W1, C.main); B.knurl(cx - 4, y - 27, 5.5, 8, 30); B.L(cx - 8, y - 27, cx, y - 27, C.main, .8);
      top = y - 52; B.anchor('optic', cx, top);
    } else if (k === 'binoc') {  
      B.P(`M${cx - 30},${y} L${cx + 30},${y} L${cx + 30},${y - 6} L${cx - 30},${y - 6} Z`, W2);
      [cx - 18, cx + 18].forEach(xx => { B.R(xx - 6, y - 26, 12, 22, 1, W1); B.screw(xx, y - 8, 2, 'hex'); });
      B.P(`M${cx - 62},${y - 34} L${cx + 6},${y - 36} L${cx + 52},${y - 44} L${cx + 52},${y - 12} L${cx + 6},${y - 20} L${cx - 62},${y - 22} Z`);
      B.R(cx - 72, y - 36, 12, 16, 3, W1);
      B.A(`<ellipse cx="${cx + 52.6}" cy="${y - 28}" rx="2" ry="14" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-width=".6"/>`);
      B.D(`M${cx - 10},${y - 35} L${cx - 10},${y - 21} M${cx + 20},${y - 39} L${cx + 20},${y - 17}`, C.fine, .4);
      top = y - 44; B.anchor('optic', cx, top);
    }
    if (auxV && auxV.k === 'mag' && (k === 'holo' || k === 'rds')) {  
      const mx = cx - 62, yc = y - 24;
      B.P(`M${mx - 6},${y} L${mx + 22},${y} L${mx + 22},${y - 8} L${mx - 6},${y - 8} Z`, W2);
      B.P(`M${mx - 24},${yc - 11} L${mx + 26},${yc - 11} L${mx + 26},${yc + 11} L${mx - 24},${yc + 11} Z`);
      B.P(`M${mx - 34},${yc - 13} Q${mx - 38},${yc} ${mx - 34},${yc + 13} L${mx - 22},${yc + 12} L${mx - 22},${yc - 12} Z`);
      B.Ci(mx + 6, y - 4, 3, W2, C.main);
      B.anchor('optic_aux', mx, yc - 11); top = Math.min(top, yc - 13);
    }
    if (auxV && auxV.k === 'canted') {
      const mx = cx + 24, my = y;
      B.P(`M${mx},${my} L${mx + 22},${my} L${mx + 22},${my + 10} L${mx},${my + 10} Z`, W2);
      B.P(`M${mx + 2},${my + 10} L${mx + 20},${my + 10} L${mx + 20},${my + 22} Q${mx + 18},${my + 25} ${mx + 14},${my + 25} L${mx + 2},${my + 25} Z`, W2);
      B.D(`M${mx + 14},${my + 24} L${mx + 18},${my + 24} L${mx + 18},${my + 17}`, C.glass, .7);
      B.anchor('optic_aux', mx + 11, my + 25);
    }
    if (k !== 'none' && !B.anchors.optic) B.anchor('optic', cx, top);
    return top;
  }

  function drawUnder(B, x, y, v) {
    const k = (v && v.k) || 'none';
    if (k === 'none') { B.anchor('underbarrel', x, y); return; }
    const clamp = (w = 34) => { B.P(`M${x - w / 2},${y} L${x + w / 2},${y} L${x + w / 2},${y + 9} L${x - w / 2},${y + 9} Z`, W1); B.screw(x, y + 4.5, 2.4, 'slot'); };
    if (k === 'vfg') {
       
      B.P(`M${x - 19},${y} L${x + 19},${y} L${x + 17},${y + 10} L${x - 17},${y + 10} Z`, W1);
      B.screw(x - 10, y + 5, 1.9, 'hex'); B.screw(x + 10, y + 5, 1.9, 'hex');
      B.P(`M${x - 13.5},${y + 10} L${x + 13.5},${y + 10} L${x + 12},${y + 78} L${x - 12},${y + 78} Z`, W1);
      B.R(x - 9, y + 18, 18, 48, 3, .48, C.fine, 'none');
      for (let yy = y + 23; yy <= y + 62; yy += 5.2) B.L(x - 7.5, yy, x + 7.5, yy, C.fine, .42);
       
      B.P(`M${x - 13},${y + 78} L${x + 13},${y + 78} L${x + 11},${y + 88} Q${x},${y + 92} ${x - 11},${y + 88} Z`, W1);
      for (let xx = x - 9; xx <= x + 9; xx += 3) B.L(xx, y + 79, xx, y + 87, C.fine, .38);
      B.anchor('underbarrel', x, y + 91);
    } else if (k === 'afg') {
       
      B.P(`M${x - 42},${y} L${x + 42},${y} L${x + 42},${y + 9} L${x + 39},${y + 17} Q${x + 35},${y + 20} ${x + 31},${y + 15} L${x + 29},${y + 10} L${x + 12},${y + 10} L${x - 20},${y + 34} Q${x - 26},${y + 38} ${x - 30},${y + 32} L${x - 42},${y + 9} Z`);
       
      B.L(x - 40, y + 4.8, x + 40, y + 4.8, C.fine, .5);
      B.L(x - 38, y + 8.5, x + 38, y + 8.5, C.main, .55);
      B.screw(x - 1, y + 4.5, 2.8, 'slot');
      B.screw(x + 35, y + 13, 1.9, 'pin');
      B.screw(x - 26, y + 31, 1.9, 'pin');
       
      B.P(`M${x - 30},${y + 11.5} L${x + 3},${y + 11.5} L${x - 22},${y + 28} Z`, W2);
      B.L(x - 27, y + 14.5, x - 4, y + 14.5, C.fine, .4);
      B.L(x + 10, y + 11, x - 18, y + 31, C.fine, .45);
       
      for (let i = 0; i < 4; i++) {
        const tx = x + 8 - i * 6.5, ty = y + 13 + i * 4.8;
        B.L(tx, ty, tx + 2.8, ty + 2.8, C.hid, .4);
      }
      B.anchor('underbarrel', x - 8, y + 35);
    } else if (k === 'stub' || k === 'stop') {
      if (k === 'stub') {
         
        B.P(`M${x - 19},${y} L${x + 19},${y} L${x + 17},${y + 8.5} L${x - 17},${y + 8.5} Z`, W1);
        B.screw(x, y + 4.2, 2.2, 'hex');
        B.P(`M${x - 13},${y + 8.5} L${x + 13},${y + 8.5} L${x + 16},${y + 44} Q${x + 16},${y + 50} ${x + 9},${y + 50} L${x - 7},${y + 49} Q${x - 13},${y + 48} ${x - 12},${y + 41} Z`, W1);
        for (let yy = y + 15; yy <= y + 41; yy += 4.6) B.L(x - 9.5 + (yy - y) * .05, yy, x + 11.5 + (yy - y) * .06, yy, C.fine, .42);
        B.L(x - 11, y + 45, x + 14, y + 46, C.fine, .48);
        B.anchor('underbarrel', x + 2, y + 50);
      } else {
         
        B.P(`M${x - 18},${y} L${x + 18},${y} L${x + 16},${y + 7.5} L${x + 7},${y + 9} Q${x + 4},${y + 23} ${x - 2},${y + 25} Q${x - 8},${y + 25} ${x - 9},${y + 16} L${x - 14},${y + 8} Z`, W1);
        B.screw(x - 10, y + 3.8, 1.7, 'hex'); B.screw(x + 10, y + 3.8, 1.7, 'hex');
        B.L(x - 6, y + 11, x + 4, y + 11, C.fine, .42);
        B.anchor('underbarrel', x - 2, y + 25);
      }
    } else if (k === 'bipod') {
       
      B.P(`M${x - 18},${y} L${x + 18},${y} L${x + 16},${y + 9} L${x - 16},${y + 9} Z`, W1);
      B.screw(x - 8, y + 4.5, 2, 'hex'); B.R(x + 2, y + 2.5, 10, 4, 1, W2, C.main);
      B.P(`M${x - 11},${y + 9} L${x + 11},${y + 9} L${x + 9},${y + 22} L${x - 9},${y + 22} Z`, W2);
      B.Ci(x, y + 16, 5.6, W1, C.main); B.knurl(x, y + 16, 3, 5.2, 36);
       
      B.P(`M${x + 5},${y + 13} L${x + 98},${y + 16} L${x + 98},${y + 24} L${x + 5},${y + 21} Z`, W1);
      for (let xx = x + 22; xx < x + 90; xx += 14) B.R(xx, y + 17.8, 8, 3.2, 1.2, .4, C.fine);
      B.P(`M${x + 98},${y + 17.5} L${x + 144},${y + 19} L${x + 144},${y + 23.5} L${x + 98},${y + 22} Z`, W2);
      for (let xx = x + 104; xx < x + 140; xx += 6) B.L(xx, y + 18, xx, y + 23, C.fine, .4);
      B.R(x + 94, y + 15, 7, 10, 1.2, W2, C.main);  
      B.P(`M${x + 144},${y + 15} L${x + 156},${y + 14} Q${x + 160},${y + 21.5} ${x + 156},${y + 29} L${x + 144},${y + 27.5} Z`, W1);
      for (let yy = y + 17; yy <= y + 26; yy += 3) B.L(x + 147, yy, x + 156, yy, C.fine, .4);
       
      let sp = `M${x + 8},${y + 11}`;
      for (let xx = x + 14; xx <= x + 76; xx += 4) sp += ` L${xx},${y + (xx % 8 === 0 ? 9.5 : 12.5)}`;
      B.D(sp, C.fine, .42);
      B.anchor('underbarrel', x + 78, y + 24);
    } else if (k === 'gl' || k === 'shotty') {
      if (k === 'gl') {
         
        B.P(`M${x - 66},${y} L${x + 136},${y} L${x + 132},${y + 9} L${x - 66},${y + 9} Z`, W1);
        B.screw(x - 46, y + 4.5, 2.2, 'hex'); B.screw(x + 86, y + 4.5, 2.2, 'hex');
         
        B.P(`M${x - 68},${y + 9} L${x - 22},${y + 9} L${x - 22},${y + 48} L${x - 44},${y + 48} L${x - 54},${y + 84} Q${x - 56},${y + 90} ${x - 64},${y + 89} L${x - 76},${y + 85} Q${x - 81},${y + 82} ${x - 78},${y + 74} L${x - 68},${y + 38} Z`, W1);
        B.hatch(`M${x - 68},${y + 44} L${x - 50},${y + 46} L${x - 58},${y + 80} L${x - 74},${y + 76} Z`, 'd');
         
        B.trig(x - 44, y + 48, x - 8, y + 70, { wall: 4.8, tx: x - 26 });
        B.R(x - 38, y + 18, 12, 6, 1.5, W2, C.main); B.Ci(x - 56, y + 22, 3.2, W2, C.main);
         
        B.P(`M${x - 22},${y + 9} L${x + 154},${y + 9} L${x + 154},${y + 49} L${x - 22},${y + 49} Z`, W1);
        B.R(x - 22, y + 9, 10, 40, .8, W2, C.main);
        for (let xx = x - 4; xx < x + 144; xx += 18) B.L(xx, y + 11, xx, y + 47, C.fine, .42);
        B.L(x - 12, y + 20, x + 152, y + 20, C.fine, .45);
        B.H(x - 12, y + 29, x + 154, y + 29);
        B.anchor('underbarrel', x + 50, y + 49);
      } else {
         
        B.P(`M${x - 62},${y} L${x + 92},${y} L${x + 88},${y + 8} L${x - 62},${y + 8} Z`, W1);
        B.screw(x - 42, y + 4, 2, 'hex'); B.screw(x + 62, y + 4, 2, 'hex');
         
        B.P(`M${x - 64},${y + 8} L${x + 56},${y + 8} L${x + 56},${y + 38} L${x - 64},${y + 38} Z`, W1);
        B.R(x - 12, y + 13, 44, 12, 1.5, W2, C.main);
        B.R(x - 48, y + 18, 26, 6, 2, W2, C.main); B.Ci(x - 46, y + 21, 3.8, W1, C.main);
         
        B.P(`M${x - 20},${y + 38} L${x + 28},${y + 38} L${x + 32},${y + 72} L${x - 16},${y + 74} Z`, W1);
        B.L(x - 14, y + 50, x + 26, y + 49, C.fine, .45); B.L(x - 12, y + 62, x + 28, y + 61, C.fine, .45);
        B.R(x - 18, y + 71, 52, 5, 1, W2, C.main);
         
        B.P(`M${x + 56},${y + 11} L${x + 122},${y + 11} L${x + 122},${y + 31} L${x + 56},${y + 31} Z`, W1);
        B.P(`M${x + 122},${y + 9.5} L${x + 148},${y + 9.5} L${x + 144},${y + 15} L${x + 148},${y + 20.5} L${x + 144},${y + 26} L${x + 148},${y + 32.5} L${x + 122},${y + 32.5} Z`, W1);
        for (let i = 0; i < 2; i++) { B.Ci(x + 130 + i * 6, y + 15, 1.6, .4, C.fine); B.Ci(x + 130 + i * 6, y + 26, 1.6, .4, C.fine); }
        B.anchor('underbarrel', x + 10, y + 74);
      }
    } else if (k === 'bike') {  
      B.R(x - 18, y, 36, 8, 1.5, W1); [x - 10, x + 10].forEach(xx => B.screw(xx, y + 4, 2, 'hex'));
      B.P(`M${x - 6},${y + 8} L${x + 6},${y + 8} L${x + 18},${y + 60} Q${x + 20},${y + 72} ${x + 10},${y + 74} Q${x + 2},${y + 74} ${x},${y + 64} Z`);
      for (let yy = y + 30; yy < y + 70; yy += 4) B.L(x + 3 + (yy - y) * .2, yy, x + 14 + (yy - y) * .08, yy, C.fine, .4);
      B.anchor('underbarrel', x + 10, y + 74);
    }
  }

  function drawSide(B, x, y, v, onTop) {
    const k = (v && v.k) || 'none', pid = (v && v._id) || '';
    if (k === 'none') { B.anchor('side', x, y); return; }
    if (k === 'peq' || k === 'laser' || k === 'ir') {
       
      const isNgal = pid === 'sd_ngal', isPis = pid === 'pis_dev_laser';
      const w = k === 'peq' ? (isNgal ? 64 : 76) : (isPis ? 44 : 54);
      const h = k === 'peq' ? (isNgal ? 21 : 24) : (isPis ? 16 : 19);
      const yb = onTop ? y : y + h / 2, x0 = x - w / 2;
       
      B.P(`M${x0},${yb} L${x0 + w - 6},${yb} L${x0 + w - 6},${yb - h + 3} L${x0 + 14},${yb - h} L${x0 + 4},${yb - h + 3} L${x0},${yb - h + 8} Z`, W1);
       
      B.R(x0 + 10, yb - 5.5, w - 24, 5.5, .8, W2, C.main);
      B.screw(x0 + 18, yb - 2.8, 2, 'hex');
      if (w >= 60) B.screw(x0 + w - 22, yb - 2.8, 2, 'slot');
       
      B.R(x0 + w - 6, yb - h + 3, 8, h * .46, 1, W1);
      for (let yy = yb - h + 4.5; yy < yb - h * .54; yy += 2.6) B.L(x0 + w - 5, yy, x0 + w + 1, yy, C.fine, .38);
      B.R(x0 + w - 6, yb - h * .46, 6, h * .38, 1, W2, C.main);
      B.A(`<line x1="${x0 + w + 2.2}" y1="${yb - h + 4}" x2="${x0 + w + 2.2}" y2="${yb - h * .55}" stroke="${C.glass}" stroke-width="1"/>`);
       
      B.R(x0 - 4, yb - h * .72, 4, h * .5, 1, W2, C.main);
      B.Ci(x0 + w * .48, yb - h * .56, h * .24, W2, C.main);
      B.L(x0 + w * .48, yb - h * .56, x0 + w * .48 + h * .18, yb - h * .56 - h * .12, C.main, .8);
      if (k === 'peq') {
        B.R(x0 + 16, yb - h - 3.5, 13, 3.5, 1.2, W2, C.main);  
        B.R(x0 + 34, yb - h - 2.2, 8, 2.2, .6, .45, C.fine);  
      }
      B.L(x0 + 8, yb - h * .34, x0 + w - 10, yb - h * .34, C.fine, .4);
      B.anchor('side', x, yb - h - (k === 'peq' ? 3.5 : 0));
    } else if (k === 'light' || k === 'strobe') {
       
      const isPis = pid === 'pis_dev_tlr';
      const yy = onTop ? y - 13 : y;
      if (isPis) {
         
        B.P(`M${x - 24},${yy - 10} L${x + 14},${yy - 10} L${x + 22},${yy - 13} L${x + 30},${yy - 13} L${x + 30},${yy + 11} L${x + 22},${yy + 11} L${x + 14},${yy + 8} L${x - 22},${yy + 8} L${x - 26},${yy + 3} Z`, W1);
        B.R(x - 16, yy - 13, 24, 3.5, .8, W2, C.main); B.screw(x - 4, yy - 6.5, 2.2, 'slot');
        B.P(`M${x - 31},${yy - 5} L${x - 24},${yy - 7} L${x - 24},${yy + 5} L${x - 31},${yy + 3} Z`, W2);  
        for (let xx = x + 6; xx <= x + 13; xx += 2.4) B.L(xx, yy - 10, xx, yy + 8, C.fine, .4);
        B.A(`<ellipse cx="${x + 30.5}" cy="${yy - 1}" rx="1.6" ry="10.5" fill="${C.glass}" fill-opacity=".15" stroke="${C.glass}" stroke-width=".6"/>`);
        B.anchor('side', x, yy - 13); return;
      }
       
      B.R(x - 18, onTop ? y - 5 : yy + 7, 28, 5, .8, W2, C.main);
      B.screw(x - 10, onTop ? y - 2.5 : yy + 9.5, 1.8, 'hex'); B.screw(x + 2, onTop ? y - 2.5 : yy + 9.5, 1.8, 'hex');
       
      B.P(`M${x - 34},${yy - 7.5} L${x + 10},${yy - 7.5} L${x + 14},${yy - 9.5} L${x + 22},${yy - 9.5} L${x + 27},${yy - 12.5} L${x + 38},${yy - 12.5} L${x + 36},${yy - 8} L${x + 38},${yy - 3} L${x + 38},${yy + 3} L${x + 36},${yy + 8} L${x + 38},${yy + 12.5} L${x + 27},${yy + 12.5} L${x + 22},${yy + 9.5} L${x + 14},${yy + 9.5} L${x + 10},${yy + 7.5} L${x - 34},${yy + 7.5} Z`, W1);
      B.hatch(`M${x - 28},${yy - 7} L${x - 4},${yy - 7} L${x - 4},${yy + 7} L${x - 28},${yy + 7} Z`, 'k');
      B.L(x - 28, yy - 7.5, x - 28, yy + 7.5, C.fine, .45); B.L(x - 4, yy - 7.5, x - 4, yy + 7.5, C.fine, .45);
      for (let xx = x + 15; xx <= x + 21; xx += 2.2) B.L(xx, yy - 9.5, xx, yy + 9.5, C.fine, .45);  
      B.L(x + 27, yy - 12.5, x + 27, yy + 12.5, C.fine, .5);
      B.A(`<ellipse cx="${x + 37.5}" cy="${yy}" rx="1.6" ry="11" fill="${C.glass}" fill-opacity=".15" stroke="${C.glass}" stroke-width=".6"/>`);
       
      B.R(x - 45, yy - 6.5, 11, 13, 1.5, W1);
      B.R(x - 49, yy - 3, 4, 6, 1, W2, C.main);
      if (k === 'strobe') { B.R(x + 1, yy - 10.5, 8, 3, 1, W2, C.main); }  
      B.anchor('side', x, yy - 12.5);
    } else if (k === 'tape') {  
      B.P(`M${x - 42},${y - 8} L${x + 16},${y - 8} L${x + 24},${y - 13} L${x + 34},${y - 13} L${x + 34},${y + 13} L${x + 24},${y + 13} L${x + 16},${y + 8} L${x - 42},${y + 8} Z`, W1);
      B.R(x - 46, y - 4, 4, 8, 1.2, W2, C.main);
      [x - 26, x + 2].forEach(xx => { B.R(xx, y - 10.5, 10, 21, 1, W2, C.main); B.hatch(`M${xx},${y - 10.5} L${xx + 10},${y - 10.5} L${xx + 10},${y + 10.5} L${xx},${y + 10.5} Z`, 'h'); });
      B.A(`<ellipse cx="${x + 34.5}" cy="${y}" rx="1.6" ry="11.5" fill="${C.glass}" fill-opacity=".14" stroke="${C.glass}" stroke-width=".55"/>`);
      B.anchor('side', x, y - 13);
    }
  }

  function drawGrip(B, gx, gy, v, ang) {
    const k = (v && v.k) || 'a2', pid = (v && v._id) || '';
    if (k === 'wrench') {  
      B.P(`M${gx + 2},${gy} L${gx + 28},${gy} L${gx + 24},${gy + 16} L${gx + 8},${gy + 84} Q${gx + 4},${gy + 92} ${gx - 4},${gy + 88} L${gx - 6},${gy + 82} L${gx + 8},${gy + 16} Z`);
      B.Ci(gx + 1, gy + 80, 3.6, W2, C.main);
      B.anchor('grip', gx + 8, gy + 54); return;
    }
    if (pid === 'ak_grip_rk3') {
       
      B.P(`M${gx + 2},${gy} L${gx + 30},${gy} L${gx + 31},${gy + 9} Q${gx + 24},${gy + 14} ${gx + 21},${gy + 22} L${gx + 8},${gy + 74} Q${gx + 6},${gy + 81} ${gx - 2},${gy + 80} L${gx - 18},${gy + 76} Q${gx - 24},${gy + 73} ${gx - 21},${gy + 65} L${gx - 4},${gy + 16} Q${gx - 4},${gy + 5} ${gx - 7},${gy + 1} Z`, W1);
      for (let i = 0; i < 5; i++) {
        const yy = gy + 24 + i * 9.5, dx = -i * 2.2;
        B.R(gx - 8 + dx, yy, 20, 4.2, 1.5, .48, C.fine);
      }
      B.P(`M${gx - 21},${gy + 71} L${gx + 7},${gy + 78} L${gx + 5},${gy + 83} L${gx - 22},${gy + 76} Z`, W1);
      B.screw(gx - 7, gy + 77, 1.8, 'hex');
      B.anchor('grip', gx - 1, gy + 50); return;
    }
    if (pid === 'gp_cfg') {
       
      B.P(`M${gx - 6},${gy - 3} L${gx + 30},${gy} L${gx + 32},${gy + 7} Q${gx + 23},${gy + 13} ${gx + 20},${gy + 22} L${gx + 6},${gy + 74} Q${gx + 4},${gy + 80} ${gx - 4},${gy + 78} L${gx - 20},${gy + 73} Q${gx - 26},${gy + 70} ${gx - 23},${gy + 62} L${gx - 4},${gy + 14} Q${gx - 3},${gy + 4} ${gx - 8},${gy + 1} Z`, W1);
      B.hatch(`M${gx - 4},${gy + 2} L${gx + 28},${gy + 5} L${gx + 26},${gy + 14} L${gx - 4},${gy + 11} Z`, 'h');
      B.P(`M${gx + 1},${gy + 18} L${gx + 14},${gy + 21} L${gx + 7},${gy + 34} L${gx - 5},${gy + 30} Z`, W2);
      B.P(`M${gx - 6},${gy + 36} L${gx + 6},${gy + 40} L${gx},${gy + 53} L${gx - 12},${gy + 49} Z`, W2);
      B.P(`M${gx - 13},${gy + 55} L${gx - 1},${gy + 59} L${gx - 6},${gy + 70} L${gx - 18},${gy + 66} Z`, W2);
      B.P(`M${gx - 22},${gy + 69} L${gx + 4},${gy + 77} L${gx + 2},${gy + 81} L${gx - 23},${gy + 74} Z`, W2);
      B.anchor('grip', gx - 1, gy + 50); return;
    }
    if (k === 'wood' || k === 'ak') {
      if (k === 'wood') {
        B.P(`M${gx + 2},${gy} L${gx + 28},${gy} L${gx + 28},${gy + 7} Q${gx + 24},${gy + 16} ${gx + 20},${gy + 26} L${gx + 6},${gy + 74} Q${gx + 4},${gy + 82} ${gx - 4},${gy + 82} L${gx - 20},${gy + 78} Q${gx - 26},${gy + 75} ${gx - 24},${gy + 66} L${gx - 4},${gy + 14} Q${gx - 5},${gy + 4} ${gx - 8},${gy + 2} Z`, W1);
        const wp = `M${gx + 2},${gy + 14} L${gx + 17},${gy + 18} L${gx + 3},${gy + 67} L${gx - 14},${gy + 62} Z`;
        B.D(wp, C.fine, .48); B.hatch(wp, 'd');
        B.P(`M${gx - 23},${gy + 72} L${gx + 5},${gy + 79} L${gx + 3},${gy + 84} L${gx - 24},${gy + 77} Z`, W2);
        B.screw(gx + 2, gy + 42, 2.0, 'slot');
        B.anchor('grip', gx - 2, gy + 50); return;
      }
      B.P(`M${gx},${gy} L${gx + 30},${gy} L${gx + 31},${gy + 8} Q${gx + 23},${gy + 14} ${gx + 25},${gy + 22} Q${gx + 26},${gy + 28} ${gx + 20},${gy + 33} Q${gx + 22},${gy + 40} ${gx + 17},${gy + 45} Q${gx + 19},${gy + 52} ${gx + 13},${gy + 59} L${gx + 7},${gy + 74} Q${gx + 5},${gy + 82} ${gx - 4},${gy + 82} L${gx - 22},${gy + 77} Q${gx - 28},${gy + 74} ${gx - 25},${gy + 64} Q${gx - 18},${gy + 42} ${gx - 8},${gy + 22} Q${gx - 3},${gy + 11} ${gx - 6},${gy + 2} Z`, W1);
      const kp = `M${gx + 4},${gy + 14} Q${gx + 14},${gy + 15} ${gx + 16},${gy + 22} L${gx + 6},${gy + 64} Q${gx + 3},${gy + 72} ${gx - 6},${gy + 70} L${gx - 16},${gy + 67} Q${gx - 20},${gy + 64} ${gx - 18},${gy + 56} L${gx - 6},${gy + 20} Z`;
      B.D(kp, C.fine, .48);
      B.P(`M${gx - 24},${gy + 73} L${gx + 6},${gy + 80} L${gx + 4},${gy + 84} L${gx - 25},${gy + 77} Z`, W2);
      B.screw(gx + 1, gy + 41, 2.0, 'hex');
      B.anchor('grip', gx - 2, gy + 50); return;
    }
    if (k === 'a2') {
      B.P(`M${gx - 10},${gy - 4} L${gx + 34},${gy} L${gx + 36},${gy + 6} Q${gx + 26},${gy + 12} ${gx + 22},${gy + 24} L${gx + 17},${gy + 34} L${gx + 20},${gy + 38} L${gx + 14},${gy + 43} L${gx - 1},${gy + 76} Q${gx - 4},${gy + 82} ${gx - 11},${gy + 79} L${gx - 31},${gy + 69} Q${gx - 36},${gy + 66} ${gx - 33},${gy + 59} Q${gx - 20},${gy + 36} ${gx - 8},${gy + 15} Q${gx - 5},${gy + 4} ${gx - 12},${gy + 1} Z`, W1);
      const panel = `M${gx + 3},${gy + 14} L${gx + 16},${gy + 20} L${gx - 7},${gy + 67} L${gx - 23},${gy + 59} Z`;
      B.D(panel, C.fine, .48); B.hatch(panel, 'd');
      B.P(`M${gx - 33},${gy + 65} L${gx - 2},${gy + 79} L${gx - 4},${gy + 83} L${gx - 35},${gy + 69} Z`, W2);
      B.anchor('grip', gx - 4, gy + 50); return;
    }
     
    const isSteep = pid === 'gp_k2' || pid === 'qbz_grip_std';
    const rdx = isSteep ? -16 : k === 'rubber' ? -24 : -22;
    const fdx = isSteep ? 10 : 4;
    B.P(`M${gx - 8},${gy - 3} L${gx + 32},${gy} L${gx + 34},${gy + 6} Q${gx + 25},${gy + 11} ${gx + 21},${gy + 22} L${gx + fdx},${gy + 75} Q${gx + fdx - 2},${gy + 81} ${gx + fdx - 10},${gy + 79} L${gx + rdx},${gy + 72} Q${gx + rdx - 6},${gy + 69} ${gx + rdx - 3},${gy + 61} Q${gx - 14},${gy + 38} ${gx - 5},${gy + 14} Q${gx - 4},${gy + 4} ${gx - 10},${gy + 1} Z`, W1);
    const panel = `M${gx + 2},${gy + 13} L${gx + 16},${gy + 18} L${gx + fdx - 6},${gy + 67} L${gx + rdx + 5},${gy + 62} Z`;
    B.D(panel, C.fine, .48);
    if (k === 'skel') {
      B.P(`M${gx},${gy + 21} L${gx + 10},${gy + 24} L${gx + 4},${gy + 40} L${gx - 6},${gy + 37} Z`, W2);
      B.P(`M${gx - 8},${gy + 44} L${gx + 2},${gy + 47} L${gx - 4},${gy + 63} L${gx + rdx + 8},${gy + 60} Z`, W2);
    } else if (k === 'rubber') {
      B.hatch(panel, 'd');
      B.D(`M${gx + 18},${gy + 26} Q${gx + 12},${gy + 30} ${gx + 14},${gy + 35} Q${gx + 8},${gy + 40} ${gx + 10},${gy + 46}`, C.fine, .45);
    } else if (isSteep) {
      for (let i = 0; i < 6; i++) {
        const yy = gy + 22 + i * 7.8;
        B.L(gx - 2 + rdx * (i / 10), yy, gx + 12 + fdx * (i / 12), yy + 1.5, C.fine, .42);
      }
    } else {
      B.hatch(panel, 'd');
    }
    B.P(`M${gx + rdx - 2},${gy + 69} L${gx + fdx - 6},${gy + 78} L${gx + fdx - 8},${gy + 83} L${gx + rdx - 4},${gy + 74} Z`, W2);
    B.anchor('grip', gx - 2, gy + 50);
  }

   
  function drawStock(B, sx, sy, v, sys, artId) {
    const k = (v && v.k) || 'ctr', pid = (v && v._id) || '';
    const tube = len => {
       
      B.R(sx - len, sy - 13.5, len - 11, 27, 1.5, W1);
      B.L(sx - len, sy + 9, sx - 12, sy + 9, C.fine, .45);
      B.P(`M${sx - 11},${sy - 16.5} L${sx - 2},${sy - 16.5} L${sx - 2},${sy + 16.5} L${sx - 11},${sy + 16.5} Z`, W1);
      for (let x = sx - 9.2; x <= sx - 3.6; x += 2.8) B.L(x, sy - 16.5, x, sy + 16.5, C.fine, .5);
      B.R(sx - 2, sy - 15.5, 4, 31, 0.4, W1);
    };
    let rear = sx;
    if (k === 'cap') {  
      B.P(`M${sx - 11},${sy - 16} L${sx},${sy - 16} L${sx},${sy + 16} L${sx - 11},${sy + 16} Z`); B.R(sx - 34, sy - 14, 23, 28, 4, W1); B.Ci(sx - 23, sy, 4, .45);
      rear = sx - 34;
    } else if (k === 'ctr' || k === 'sopmod' || k === 'hydra' || k === 'buffer') {
      if (sys === 'SHOT' && k === 'ctr') {
         
        B.P(`M${sx},${sy - 11} L${sx - 188},${sy + 14} L${sx - 186},${sy + 28} L${sx},${sy + 4} Z`, W1);
        B.R(sx - 16, sy - 14, 16, 22, 1.5, W1);  
         
        B.P(`M${sx - 68},${sy - 4} L${sx - 162},${sy + 8} L${sx - 166},${sy - 4} Q${sx - 164},${sy - 10} ${sx - 154},${sy - 10} L${sx - 76},${sy - 14} Q${sx - 68},${sy - 13} ${sx - 68},${sy - 4} Z`, W1);
         
        B.P(`M${sx - 88},${sy + 14} L${sx - 196},${sy + 12} L${sx - 192},${sy + 82} L${sx - 174},${sy + 80} L${sx - 84},${sy + 24} Z`, W1);
        B.P(`M${sx - 112},${sy + 24} L${sx - 178},${sy + 23} L${sx - 176},${sy + 64} Z`, W2);
        B.R(sx - 86, sy + 16, 24, 8, 2, W2, C.main); B.Ci(sx - 66, sy + 20, 2.5, .45, C.fine);
         
        B.P(`M${sx - 210},${sy + 4} Q${sx - 202},${sy + 3} ${sx - 196},${sy + 10} L${sx - 191},${sy + 84} Q${sx - 198},${sy + 88} ${sx - 208},${sy + 86} Q${sx - 205},${sy + 44} ${sx - 210},${sy + 4} Z`, W1);
        for (let yy = sy + 12; yy <= sy + 78; yy += 6.5) B.L(sx - 208, yy, sx - 198, yy, C.fine, .42);
        rear = sx - 210;
      } else if (pid === 'qbz_stock_std') {
         
        tube(48);
        const x0 = sx - 48;
        B.P(`M${x0},${sy - 15} L${x0 - 12},${sy - 17} L${x0 - 138},${sy - 20} Q${x0 - 145},${sy - 20} ${x0 - 145},${sy - 13} L${x0 - 142},${sy + 66} Q${x0 - 141},${sy + 72} ${x0 - 134},${sy + 72} L${x0 - 118},${sy + 72} L${x0 - 22},${sy + 20} L${x0},${sy + 15} Z`, W1);
         
        B.L(x0 - 134, sy - 9, x0 - 18, sy - 7, C.fine, .48);
        B.P(`M${x0 - 122},${sy + 16} L${x0 - 118},${sy + 54} L${x0 - 108},${sy + 54} L${x0 - 44},${sy + 19} L${x0 - 56},${sy + 16} Z`, W2);
        B.R(x0 - 94, sy + 4, 30, 8, 2, W2, C.main); B.Ci(x0 - 60, sy + 8, 2.4, .45, C.fine);
        B.R(x0 - 135, sy + 16, 5.5, 22, 1.5, .45, C.fine);  
         
        B.P(`M${x0 - 156},${sy - 19} Q${x0 - 158},${sy - 22} ${x0 - 152},${sy - 22} L${x0 - 144},${sy - 20} L${x0 - 141},${sy + 73} L${x0 - 150},${sy + 73} Q${x0 - 154},${sy + 71} ${x0 - 154},${sy + 65} Z`, W1);
        for (let yy = sy - 14; yy <= sy + 64; yy += 6.5) B.L(x0 - 154, yy, x0 - 146, yy, C.fine, .42);
        B.H(x0 - 118, sy - 10, sx - 11, sy - 10); B.H(x0 - 118, sy + 10, sx - 11, sy + 10);
        rear = x0 - 157;
      } else {
        const tLen = k === 'buffer' ? 62 : 54;
        tube(tLen);
        const x0 = sx - tLen;
         
        B.P(`M${x0},${sy - 15} L${x0 - 10},${sy - 16} L${x0 - 142},${sy - 23} Q${x0 - 149},${sy - 23} ${x0 - 149},${sy - 15} L${x0 - 140},${sy + 68} Q${x0 - 139},${sy + 74} ${x0 - 132},${sy + 74} L${x0 - 116},${sy + 74} L${x0 - 18},${sy + 19} L${x0},${sy + 16} Z`);
         
        B.P(`M${x0 - 126},${sy + 9} L${x0 - 119},${sy + 58} L${x0 - 111},${sy + 58} L${x0 - 34},${sy + 15} L${x0 - 44},${sy + 9} Z`, W2);
        B.P(`M${x0 - 112},${sy + 21} L${x0 - 59},${sy + 11} L${x0 - 55},${sy + 18} L${x0 - 108},${sy + 29} Z`, W2);
        for (let i = 0; i < 4; i++) B.L(x0 - 108 + i * 3, sy + 22 - i * 0.7, x0 - 105 + i * 3, sy + 27 - i * 0.7, C.fine, .42);
        B.Ci(x0 - 52, sy + 14.5, 2.8, W2, C.main); B.Ci(x0 - 52, sy + 14.5, 1.1, .4);
         
        if (k === 'sopmod') {
          B.R(x0 - 136, sy - 20.5, 118, 17, 7, W2, C.main); B.Ci(x0 - 126, sy - 12, 4.4, .45);
        } else if (k === 'hydra') {
          B.P(`M${x0 - 132},${sy - 22} L${x0 - 26},${sy - 20} L${x0 - 26},${sy - 32} L${x0 - 132},${sy - 34} Z`, W2);
          B.R(x0 - 82, sy - 22, 6, 4, 1, .45, C.fine); B.R(x0 - 114, sy - 22, 6, 4, 1, .45, C.fine);
        } else {
          B.L(x0 - 138, sy - 6, x0 - 16, sy - 5, C.fine, .45);
          B.R(x0 - 108, sy - 9, 32, 3.2, 1.4, .45, C.fine);
          B.R(x0 - 137, sy - 13, 6, 11, 1.2, .45, C.fine);  
        }
         
        B.P(`M${x0 - 159},${sy - 24} Q${x0 - 161},${sy - 27} ${x0 - 156},${sy - 27} L${x0 - 147},${sy - 26} L${x0 - 138},${sy + 76} L${x0 - 148},${sy + 76} Q${x0 - 151},${sy + 75} ${x0 - 151},${sy + 70} Z`, W1);
        B.L(x0 - 153, sy - 20, x0 - 145, sy + 69, C.fine, .45);
        B.Ci(x0 - 145, sy - 14, 1.8, .4, C.fine);
        B.Ci(x0 - 136, sy + 64, 1.8, .4, C.fine);
         
        B.L(x0 - 120, sy + 66, x0 - 30, sy + 18, C.fine, .42);
        B.P(`M${x0 - 127},${sy + 38} L${x0 - 132},${sy + 14} L${x0 - 126},${sy + 14} L${x0 - 121},${sy + 38} Z`, W2);
        B.H(x0 - 124, sy - 10.5, sx - 11, sy - 10.5); B.H(x0 - 124, sy + 10.5, sx - 11, sy + 10.5);
        if (k === 'buffer') {
          B.P(`M${sx - 18},${sy - 20} L${sx + 2},${sy - 20} L${sx + 2},${sy + 22} L${sx - 18},${sy + 22} Z`, W1);
          B.Ci(sx - 8, sy + 1, 5.2, W2, C.main); B.screw(sx - 8, sy + 1, 2.4, 'pin');
        }
        rear = x0 - 160;
      }
    } else if (k === 'fixed' || k === 'wood') {
      if (pid === 'ks_stock_wood' || (sys === 'SHOT' && k === 'wood')) {
         
        const L = 236, extF = sys === 'SHOT' ? 54 : 0;
        B.P(`M${sx},${sy - 14} L${sx - 24},${sy - 10} L${sx - 56},${sy - 2} L${sx - L + 16},${sy + 6} Q${sx - L},${sy + 8} ${sx - L},${sy + 18} L${sx - L},${sy + 92} Q${sx - L},${sy + 100} ${sx - L + 12},${sy + 99} L${sx - 86},${sy + 66} Q${sx - 52},${sy + 56} ${sx - 34},${sy + 60} L${sx - 16},${sy + 64} Q${sx - 4},${sy + 64} ${sx + 4},${sy + 52} L${sx + extF},${sy + 24} L${sx},${sy + 22} Z`, W1);
         
        const ck = `M${sx - 28},${sy + 14} L${sx + Math.max(0, extF - 16)},${sy + 22} L${sx - 8},${sy + 52} L${sx - 38},${sy + 44} Z`;
        B.hatch(ck, 'k'); B.D(ck, C.fine, .48);
         
        B.P(`M${sx - L - 14},${sy + 6} Q${sx - L - 17},${sy + 52} ${sx - L - 14},${sy + 100} L${sx - L},${sy + 100} L${sx - L},${sy + 6} Z`, W1);
        B.L(sx - L - 6, sy + 7, sx - L - 6, sy + 99, C.fine, .48);
        for (let yy = sy + 14; yy <= sy + 92; yy += 6.5) B.L(sx - L - 14, yy, sx - L - 7, yy, C.fine, .4);
        B.R(sx - L + 34, sy + 68, 16, 6, 2, W2, C.main); B.Ci(sx - L + 42, sy + 77, 4.2, W2, C.main);
        for (let i = 0; i < 4; i++) B.D(`M${sx - 44},${sy + 8 + i * 7} Q${sx - 134},${sy + 16 + i * 10} ${sx - L + 12},${sy + 22 + i * 16}`, C.hid, .38);
        rear = sx - L - 15;
      } else if (artId === 'RPK-49' && k === 'wood') {
         
        const L = 216;
        B.P(`M${sx - 14},${sy - 15} L${sx + 2},${sy - 15} L${sx + 2},${sy + 20} L${sx - 14},${sy + 20} Z`, W1);
        B.Ci(sx - 6, sy + 2, 4, W2, C.main);
        B.P(`M${sx - 14},${sy - 13} L${sx - L + 12},${sy - 12} Q${sx - L},${sy - 12} ${sx - L},${sy - 2} L${sx - L},${sy + 68} Q${sx - L},${sy + 76} ${sx - L + 14},${sy + 74} Q${sx - L + 52},${sy + 50} ${sx - L + 86},${sy + 62} Q${sx - L + 104},${sy + 68} ${sx - 104},${sy + 50} Q${sx - 72},${sy + 30} ${sx - 30},${sy + 20} L${sx - 14},${sy + 18} Z`, W1);
        B.L(sx - L + 16, sy + 4, sx - 28, sy + 2, C.fine, .48);
        B.R(sx - L + 22, sy + 44, 18, 6.5, 2, W2, C.main);
        B.P(`M${sx - L - 9},${sy - 12} L${sx - L},${sy - 12} L${sx - L},${sy + 74} L${sx - L - 9},${sy + 74} Q${sx - L - 11},${sy + 72} ${sx - L - 11},${sy + 66} L${sx - L - 11},${sy - 6} Z`, W1);
        for (let y = sy - 6; y <= sy + 66; y += 6) B.L(sx - L - 10, y, sx - L - 3, y, C.fine, .42);
        rear = sx - L - 11;
      } else {
         
        const L = 216, wood = k === 'wood';
        B.P(`M${sx},${sy - 14} L${sx - 24},${sy - 13} L${sx - 36},${sy - 5} L${sx - L + 14},${sy - 2} Q${sx - L},${sy - 1} ${sx - L},${sy + 8} L${sx - L},${sy + 68} Q${sx - L},${sy + 75} ${sx - L + 10},${sy + 74} L${sx - 140},${sy + 50} Q${sx - 86},${sy + 34} ${sx - 34},${sy + 23} L${sx},${sy + 21} Z`, W1);
        B.P(`M${sx - L - 8},${sy - 2} Q${sx - L - 10},${sy + 36} ${sx - L - 8},${sy + 74} L${sx - L},${sy + 74} L${sx - L},${sy - 2} Z`, W1);
        B.screw(sx - L - 4, sy + 9, 1.8, 'slot'); B.screw(sx - L - 4, sy + 63, 1.8, 'slot');
        if (wood) {
          B.L(sx - 24, sy - 13, sx - 24, sy + 4, C.fine, .45);
          B.screw(sx - 13, sy - 4, 2, 'slot');
          B.R(sx - L + 30, sy + 46, 15, 6.5, 2, W2, C.main);
          B.Ci(sx - L + 37.5, sy + 55, 3.8, W2, C.main);
          for (let i = 0; i < 4; i++) B.D(`M${sx - 32},${sy + 2 + i * 5.5} Q${sx - L * .54},${sy + 9 + i * 8} ${sx - L + 10},${sy + 11 + i * 13}`, C.hid, .38);
        } else {
          B.D(`M${sx - L + 18},${sy + 11} L${sx - 30},${sy + 5}`, C.fine, .48);
          B.R(sx - L + 24, sy + 42, 20, 8, 4, .45, C.fine);
        }
        rear = sx - L - 9;
      }
    } else if (k === 'fold' || k === 'scar') {
      if (k === 'fold' && sys === 'VECTOR') {
         
        B.P(`M${sx - 14},${sy - 12} L${sx + 2},${sy - 12} L${sx + 2},${sy + 12} L${sx - 14},${sy + 12} Z`, W1);
        B.Ci(sx - 6, sy, 3.8, W2, C.main); B.R(sx - 10, sy - 16, 7, 4, 1, W2, C.main);
        B.P(`M${sx - 14},${sy - 11} L${sx - 158},${sy - 11} L${sx - 164},${sy - 13} L${sx - 164},${sy + 42} L${sx - 154},${sy + 42} L${sx - 140},${sy + 20} L${sx - 40},${sy + 8} L${sx - 14},${sy + 8} Z`, W1);
        B.P(`M${sx - 144},${sy} L${sx - 48},${sy} L${sx - 134},${sy + 14} Z`, W2);
        B.L(sx - 152, sy - 5, sx - 20, sy - 5, C.fine, .45);
        B.P(`M${sx - 174},${sy - 15} L${sx - 164},${sy - 13} L${sx - 164},${sy + 44} L${sx - 171},${sy + 46} Q${sx - 175},${sy + 44} ${sx - 174},${sy + 38} Z`, W1);
        for (let yy = sy - 8; yy <= sy + 38; yy += 6) B.L(sx - 173, yy, sx - 166, yy, C.fine, .42);
        rear = sx - 174;
      } else if (k === 'fold') {
        const smg = sys === 'SMG' || sys === 'MP7' || sys === 'VECTOR';
        if (smg) {
          B.P(`M${sx - 14},${sy - 13} L${sx + 2},${sy - 13} L${sx + 2},${sy + 13} L${sx - 14},${sy + 13} Z`, W1);
          B.Ci(sx - 6, sy, 3.8, W2, C.main); B.screw(sx - 6, sy, 1.8, 'pin');
          B.P(`M${sx - 14},${sy - 11} L${sx - 156},${sy - 11} L${sx - 156},${sy - 4} L${sx - 14},${sy - 4} Z`, W1);
          B.P(`M${sx - 14},${sy + 7} L${sx - 154},${sy + 36} L${sx - 156},${sy + 29} L${sx - 14},${sy + 1} Z`, W1);
          B.L(sx - 84, sy - 4, sx - 84, sy + 18, C.main, 2.2);
          B.P(`M${sx - 165},${sy - 14} L${sx - 155},${sy - 14} L${sx - 155},${sy + 44} L${sx - 165},${sy + 44} Q${sx - 167},${sy + 42} ${sx - 167},${sy + 38} L${sx - 167},${sy - 10} Z`, W1);
          for (let y = sy - 9; y <= sy + 39; y += 6) B.L(sx - 166, y, sx - 159, y, C.fine, .42);
          rear = sx - 167;
        } else {
           
          B.P(`M${sx - 18},${sy - 16} L${sx + 2},${sy - 16} L${sx + 2},${sy + 18} L${sx - 18},${sy + 18} Z`, W1);
          B.Ci(sx - 8, sy + 1, 4.5, W2, C.main); B.screw(sx - 8, sy + 1, 2, 'pin');
          B.R(sx - 78, sy - 13, 60, 26, 1, W1);
          B.L(sx - 78, sy + 8, sx - 18, sy + 8, C.fine, .42);
          B.P(`M${sx - 78},${sy - 14} L${sx - 208},${sy - 16} Q${sx - 216},${sy - 16} ${sx - 216},${sy - 8} L${sx - 216},${sy + 58} Q${sx - 216},${sy + 64} ${sx - 208},${sy + 64} L${sx - 190},${sy + 64} L${sx - 166},${sy + 26} L${sx - 110},${sy + 24} L${sx - 86},${sy + 14} L${sx - 78},${sy + 14} Z`, W1);
          B.D(`M${sx - 102},${sy - 14} L${sx - 108},${sy + 10} L${sx - 196},${sy + 10}`, C.fine, .5);
          B.R(sx - 144, sy + 12, 24, 6, 1.5, W2, C.main);
          B.P(`M${sx - 201},${sy + 20} L${sx - 189},${sy + 20} L${sx - 196},${sy + 50} L${sx - 206},${sy + 50} Z`, W2);
          B.P(`M${sx - 226},${sy - 18} L${sx - 215},${sy - 18} L${sx - 215},${sy + 66} L${sx - 226},${sy + 66} Q${sx - 229},${sy + 64} ${sx - 229},${sy + 60} L${sx - 229},${sy - 12} Z`, W1);
          for (let y = sy - 12; y <= sy + 60; y += 6) B.L(sx - 229, y, sx - 222, y, C.fine, .45);
          rear = sx - 229;
        }
      } else {
         
        const yU = sy - 18, yB = sy + 30;
        B.P(`M${sx - 20},${yU} L${sx + 2},${yU} L${sx + 2},${yB + 2} L${sx - 20},${yB + 2} Z`, W1);
        B.L(sx - 10, yU, sx - 10, yB + 2, C.fine, .5);
        B.Ci(sx - 22, sy + 2, 2.8, W2, C.main);
         
        B.P(`M${sx - 20},${yU + 4} L${sx - 174},${yU + 2} L${sx - 170},${sy + 86} L${sx - 154},${sy + 84} L${sx - 84},${yB} L${sx - 20},${yB} Z`, W1);
         
        for (let i = 0; i < 7; i++) {
          const t = 0.42 + (i / 6) * 0.49;
          const rx = sx - 84 - t * 70, ry = yB + t * 54;
          B.P(`M${rx.toFixed(1)},${ry.toFixed(1)} L${(rx + 4.2).toFixed(1)},${(ry + 3.2).toFixed(1)} Q${(rx + 5.0).toFixed(1)},${(ry + 5.4).toFixed(1)} ${(rx + 2.4).toFixed(1)},${(ry + 6.4).toFixed(1)} L${(rx - 2.2).toFixed(1)},${(ry + 3.0).toFixed(1)} Z`, W2);
        }
        B.L(sx - 168, sy + 6, sx - 20, sy + 6, C.fine, .48);
        B.P(`M${sx - 86},${yB - 14} L${sx - 56},${yB - 14} L${sx - 56},${yB - 4} L${sx - 86},${yB - 4} Z`, W2);
         
        B.P(`M${sx - 20},${yU + 1} L${sx - 86},${yU - 6} L${sx - 146},${yU + 2} Q${sx - 154},${yU + 4} ${sx - 154},${yU + 11} L${sx - 154},${sy + 6} L${sx - 20},${sy + 6} Z`, W1);
        B.P(`M${sx - 152},${yU + 4} Q${sx - 142},${yU + 2} ${sx - 139},${yU + 11} L${sx - 149},${yU + 14} Z`, W2);
        B.Ci(sx - 143, sy + 2, 3.6, W2, C.fine);
        B.Ci(sx - 152, sy + 14, 2.0, .45, C.fine);
         
        B.P(`M${sx - 188},${yU - 2} Q${sx - 180},${yU - 3} ${sx - 174},${yU + 2} L${sx - 170},${sy + 88} Q${sx - 176},${sy + 93} ${sx - 187},${sy + 93} Q${sx - 181},${sy + 42} ${sx - 188},${yU - 2} Z`, W1);
        B.Ci(sx - 165, sy + 36, 2.2, .45, C.fine);
        rear = sx - 188;
      }
    } else if (k === 'skel' || k === 'wire') {
      if (pid === 'pis_brace_fold') {
         
        const L = 148;
        B.R(sx - 12, sy - 7, 16, 15, 1.5, W1);  
        B.Ci(sx - 4, sy, 2.5, W2, C.main);
        B.R(sx - L, sy - 4.5, L + (sys === 'PISTOL' ? 56 : 0), 5.5, 1, W1, C.main, C.bg);
        B.R(sx - L, sy + 3.5, L - 10, 3.5, .8, W2, C.fine, C.bg);
        for (let x = sx - L + 22; x < sx - 16; x += 24) B.L(x, sy - 4.5, x, sy + 1, C.fine, .42);
         
        B.P(`M${sx - L - 12},${sy - 14} L${sx - L},${sy - 12} L${sx - L},${sy + 48} L${sx - L - 8},${sy + 50} Q${sx - L - 13},${sy + 48} ${sx - L - 12},${sy + 40} Z`, W1);
        B.R(sx - L - 9, sy + 6, 4.5, 26, 1.5, .45, C.fine);
        rear = sx - L - 13;
      } else if (k === 'wire') {
         
        const smg = sys === 'SMG' || sys === 'MP7' || sys === 'VECTOR';
        const L = smg ? 156 : 174, padBot = smg ? 42 : 52;
        B.P(`M${sx - 10},${sy - 12} L${sx + 2},${sy - 12} L${sx + 2},${sy + 14} L${sx - 10},${sy + 14} Z`, W1);
        B.screw(sx - 4, sy + 1, 2, 'pin');
        B.R(sx - L, sy - 6, L - 10, 7, 1.2, W1, C.main, C.bg);
        for (let x = sx - L + 18; x < sx - 22; x += 22) B.L(x, sy - 6, x, sy - 1.5, C.fine, .45);
        B.R(sx - L, sy + 5.5, L - 10, 4, 1, W2, C.fine, C.bg);
        B.P(`M${sx - L - 8},${sy - 12} Q${sx - L - 11},${sy - 15} ${sx - L - 5},${sy - 15} L${sx - L},${sy - 12} L${sx - L},${sy + padBot - 4} Q${sx - L - 2},${sy + padBot} ${sx - L - 7},${sy + padBot} L${sx - L - 11},${sy + padBot - 3} Z`, W1);
        for (let y = sy - 8; y <= sy + padBot - 6; y += 6.5) B.L(sx - L - 10, y, sx - L - 4, y, C.fine, .4);
        rear = sx - L - 11;
      } else {
         
        const L = 212;
        B.P(`M${sx - 12},${sy - 16} L${sx + 3},${sy - 16} L${sx + 3},${sy + 18} L${sx - 12},${sy + 18} Z`, W1);
        B.Ci(sx - 4, sy + 1, 4.2, W2, C.main);
        B.P(`M${sx - 12},${sy - 12} L${sx - L},${sy - 14} L${sx - L},${sy - 6} L${sx - 12},${sy - 4} Z`, W1);
        B.P(`M${sx - 12},${sy + 10} L${sx - L},${sy + 48} L${sx - L},${sy + 55} L${sx - 12},${sy + 17} Z`, W1);
        B.L(sx - L * .52, sy - 6, sx - L * .52, sy + 28, C.main, 2.2);
        B.P(`M${sx - L - 9},${sy - 20} L${sx - L + 1},${sy - 20} L${sx - L + 1},${sy + 62} L${sx - L - 9},${sy + 62} Z`, W1);
        for (let y = sy - 14; y <= sy + 56; y += 6) B.L(sx - L - 7, y, sx - L - 1, y, C.fine, .42);
        rear = sx - L - 9;
      }
    } else if (k === 'prec' || k === 'thumbhole') {
      if (k === 'prec') {
        const L = 276, isAx = artId === 'AXMC-49';
         
        B.P(`M${sx - 16},${sy - 17} L${sx + 2},${sy - 17} L${sx + 2},${sy + 26} L${sx - 16},${sy + 26} Z`, W1);
        B.Ci(sx - 7, sy - 6, 3.2, W2, C.main); B.Ci(sx - 7, sy + 14, 3.2, W2, C.main);
        if (isAx) {
           
          B.P(`M${sx - 16},${sy - 15} L${sx - L + 18},${sy - 15} L${sx - L + 18},${sy + 74} L${sx - L + 52},${sy + 74} L${sx - L + 68},${sy + 56} L${sx - 84},${sy + 56} L${sx - 44},${sy + 32} L${sx - 16},${sy + 26} Z`, W1);
           
          B.P(`M${sx - L + 48},${sy + 2} L${sx - 92},${sy + 2} Q${sx - 80},${sy + 2} ${sx - 84},${sy + 14} L${sx - 96},${sy + 38} Q${sx - 100},${sy + 44} ${sx - 110},${sy + 44} L${sx - L + 48},${sy + 44} Q${sx - L + 38},${sy + 44} ${sx - L + 38},${sy + 34} L${sx - L + 38},${sy + 12} Q${sx - L + 38},${sy + 2} ${sx - L + 48},${sy + 2} Z`, W1);
           
          [sx - L + 86, sx - 116].forEach(px => { B.R(px - 3.5, sy - 22, 7, 7, .8, W2, C.main); B.screw(px, sy - 10, 2.2, 'hex'); });
          B.P(`M${sx - L + 56},${sy - 22} L${sx - 86},${sy - 22} L${sx - 92},${sy - 34} L${sx - L + 64},${sy - 35} Z`, W1);
           
          B.R(sx - L + 10, sy - 18, 8, 94, 1, W2, C.main);
          B.P(`M${sx - L - 6},${sy - 20} Q${sx - L + 2},${sy - 21} ${sx - L + 10},${sy - 18} L${sx - L + 10},${sy + 76} Q${sx - L + 2},${sy + 79} ${sx - L - 6},${sy + 77} Z`, W1);
          for (let yy = sy - 14; yy <= sy + 70; yy += 6.5) B.L(sx - L - 5, yy, sx - L + 4, yy, C.fine, .4);
          rear = sx - L - 6;
        } else {
           
          B.P(`M${sx - 16},${sy - 15} L${sx - L + 16},${sy - 15} L${sx - L + 16},${sy + 74} L${sx - L + 44},${sy + 74} L${sx - L + 62},${sy + 54} L${sx - 112},${sy + 48} L${sx - 34},${sy + 24} L${sx - 16},${sy + 24} Z`, W1);
           
          B.P(`M${sx - L + 38},${sy + 1} L${sx - 56},${sy + 1} L${sx - 118},${sy + 34} L${sx - L + 38},${sy + 38} Z`, W1);
           
          B.P(`M${sx - L + 54},${sy - 15} L${sx - 74},${sy - 15} L${sx - 80},${sy - 32} L${sx - L + 62},${sy - 33} Z`, W1);
          [sx - L + 84, sx - 104].forEach(px => { B.Ci(px, sy - 8, 5, W2, C.main); B.knurl(px, sy - 8, 2.8, 4.6, 36); });
           
          B.R(sx - L + 8, sy - 19, 8, 95, 1, W2, C.main);
          B.P(`M${sx - L - 7},${sy - 22} L${sx - L + 8},${sy - 20} L${sx - L + 8},${sy + 77} L${sx - L - 7},${sy + 77} Q${sx - L - 10},${sy + 74} ${sx - L - 10},${sy + 68} L${sx - L - 10},${sy - 16} Z`, W1);
          for (let yy = sy - 15; yy <= sy + 70; yy += 6.5) B.L(sx - L - 9, yy, sx - L + 1, yy, C.fine, .42);
          rear = sx - L - 10;
        }
      } else {
         
        const L = 224, extF = sys === 'SVD' ? 76 : 0;
        const gR = sx + extF - 8, gL = gR - 26;
        B.P(`M${sx},${sy - 8} L${sx - 24},${sy - 6} L${sx - 134},${sy - 2} L${sx - L + 14},${sy + 2} Q${sx - L},${sy + 4} ${sx - L},${sy + 14} L${sx - L},${sy + 72} Q${sx - L},${sy + 80} ${sx - L + 10},${sy + 80} L${sx - L + 40},${sy + 74} Q${sx - 128},${sy + 40} ${sx - 72},${sy + 39} L${sx - 48},${sy + 70} Q${sx - 42},${sy + 76} ${sx - 28},${sy + 76} L${gR - 14},${sy + 78} Q${gR - 4},${sy + 78} ${gR - 2},${sy + 66} L${gR + 4},${sy + 22} L${sx + extF},${sy + 19} L${sx},${sy + 19} Z`, W1);
         
        B.P(`M${sx - L + 30},${sy + 16} L${sx - 110},${sy + 11} Q${sx - 98},${sy + 11} ${sx - 98},${sy + 22} L${sx - 110},${sy + 31} L${sx - L + 30},${sy + 58} Z`, W1);
        B.P(`M${sx - 72},${sy + 9} L${gL},${sy + 9} L${gL - 6},${sy + 58} L${sx - 50},${sy + 58} Q${sx - 72},${sy + 34} ${sx - 72},${sy + 9} Z`, W1);
         
        B.P(`M${sx - 146},${sy - 3} L${sx - 74},${sy - 5} L${sx - 78},${sy - 17} Q${sx - 110},${sy - 20} ${sx - 142},${sy - 15} Z`, W1);
        B.R(sx - 118, sy - 5, 14, 10, 1.4, W2, C.main); B.Ci(sx - 111, sy + 1, 2.0, .45, C.fine);
        B.hatch(`M${gL + 2},${sy + 22} L${gR - 2},${sy + 22} L${gR - 7},${sy + 68} L${gL - 3},${sy + 68} Z`, 'd');
        B.R(sx - L - 8, sy + 1, 9, 80, 2.2, W1);
        for (let y = sy + 9; y <= sy + 73; y += 6) B.L(sx - L - 6.5, y, sx - L - 1, y, C.fine, .42);
        for (let i = 0; i < 3; i++) B.D(`M${sx - 20},${sy + i * 4.5} Q${sx - 112},${sy + 4 + i * 4.5} ${sx - L + 24},${sy + 10 + i * 4.5}`, C.hid, .36);
        if (sys === 'SVD') B.anchor('grip', (gL + gR) / 2, sy + 46);
        rear = sx - L - 8;
      }
    } else if (k === 'pipe') {  
      B.R(sx - 14, sy - 10, 14, 20, 1, W1);
      B.P(`M${sx - 14},${sy - 6} L${sx - 230},${sy - 8} L${sx - 230},${sy + 4} L${sx - 14},${sy + 6} Z`, W1);
      B.P(`M${sx - 14},${sy + 4} L${sx - 222},${sy + 50} L${sx - 226},${sy + 42} L${sx - 20},${sy - 2} Z`, W1);
      B.P(`M${sx - 242},${sy - 18} L${sx - 226},${sy - 18} L${sx - 226},${sy + 58} L${sx - 242},${sy + 58} Z`);
      B.hatch(`M${sx - 242},${sy - 18} L${sx - 226},${sy - 18} L${sx - 226},${sy + 58} L${sx - 242},${sy + 58} Z`, 'h');
      [sx - 30, sx - 120, sx - 220].forEach(x => B.D(`M${x},${sy - 10} q3,4 0,8 q-3,4 0,8`, C.fine, .5));
      
      rear = sx - 242;
    } else if (k === 'none') { rear = sx; }
    B.anchor('stock', (sx + rear) / 2, sy + (k === 'cap' ? 14 : 40));
    return rear;
  }

   
  function drawSideDrum(B, x, y, w, n, kind, id) {
    const isTwin = kind === 'twin' || n >= 90 || /_(545_95|stanag_100|fal_50)$/.test(id || '');
    const isPpsh = /ppsh_71/.test(id || '');
    const cx = x + w / 2;
    if (isTwin) {
      const neckH = 14, bw = 54, bh = 88, x0 = cx - bw / 2, y0 = y + neckH;
      B.P(`M${x + 2},${y - 2} L${x + w - 2},${y - 2} L${x + w},${y0 + 3} L${x},${y0 + 3} Z`, W1);
      B.L(x + 4, y + 6, x + w - 4, y + 6, C.fine, .45);
      B.P(`M${x0 + 8},${y0} L${x0 + bw - 8},${y0} Q${x0 + bw},${y0} ${x0 + bw},${y0 + 14} L${x0 + bw},${y0 + bh - 14} Q${x0 + bw},${y0 + bh} ${x0 + bw - 8},${y0 + bh} L${x0 + 8},${y0 + bh} Q${x0},${y0 + bh} ${x0},${y0 + bh - 14} L${x0},${y0 + 14} Q${x0},${y0} ${x0 + 8},${y0} Z`, W1);
      B.L(cx, y0 + 2, cx, y0 + bh - 2, C.main, .6);
      B.L(cx - 2.2, y0 + 4, cx - 2.2, y0 + bh - 4, C.fine, .42);
      B.L(cx + 2.2, y0 + 4, cx + 2.2, y0 + bh - 4, C.fine, .42);
      for (let i = 1; i <= 4; i++) {
        const ry = y0 + (bh * i) / 5;
        B.L(x0 + 3, ry, x0 + bw - 3, ry, C.fine, .45);
      }
      B.P(`M${x0 + bw},${y0 + bh * .38} L${x0 + bw + 4.5},${y0 + bh * .41} L${x0 + bw + 4.5},${y0 + bh * .59} L${x0 + bw},${y0 + bh * .62} Z`, W1);
      B.R(x0 + 8, y0 + 22, 6, bh - 44, 2, .45, C.glass);
      B.anchor('mag', cx, y0 + bh * .58);
      return y0 + bh + 4;
    }
    const tilt = isPpsh ? 0 : 7;
    const neckH = 15, bw = Math.max(w + 4, n >= 70 ? 58 : 50), bh = n >= 70 ? 104 : 92;
    const x0 = cx - bw / 2 + 1, y0 = y + neckH;
    B.P(`M${x + 2},${y - 2} L${x + w - 2},${y - 2} L${x + w + 2},${y0 + 3} L${x - 2},${y0 + 3} Z`, W1);
    B.L(x + 4, y + 6, x + w - 4, y + 6, C.fine, .45);
    const d = (xx, yy) => `${(xx + tilt * ((yy - y0) / bh)).toFixed(1)},${yy.toFixed(1)}`;
    B.P(`M${d(x0, y0 + 5)} Q${d(x0, y0)} ${d(x0 + 7, y0)} L${d(x0 + bw - 7, y0)} Q${d(x0 + bw, y0)} ${d(x0 + bw, y0 + 5)} L${d(x0 + bw, y0 + bh - 5)} Q${d(x0 + bw, y0 + bh)} ${d(x0 + bw - 7, y0 + bh)} L${d(x0 + 7, y0 + bh)} Q${d(x0, y0 + bh)} ${d(x0, y0 + bh - 5)} Z`, W1);
    B.P(`M${d(x0 - 3.5, y0 + 3)} L${d(x0 + 1.5, y0 + 3)} L${d(x0 + 1.5, y0 + bh - 3)} L${d(x0 - 3.5, y0 + bh - 3)} Z`, W1);
    B.P(`M${d(x0 + bw - 1.5, y0 + 3)} L${d(x0 + bw + 3.5, y0 + 3)} L${d(x0 + bw + 3.5, y0 + bh - 3)} L${d(x0 + bw - 1.5, y0 + bh - 3)} Z`, W1);
    for (let i = 1; i <= 5; i++) {
      const yy = y0 + (bh * i) / 6;
      const wFine = i === 1 || i === 5 ? .42 : .52;
      B.L(x0 + 2 + tilt * (i / 6), yy, x0 + bw - 2 + tilt * (i / 6), yy, i === 3 ? C.main : C.fine, wFine);
    }
    const midY = y0 + bh * 0.5;
    B.P(`M${d(x0 - 5.5, midY - 7)} L${d(x0 + 4, midY - 7)} L${d(x0 + 4, midY + 7)} L${d(x0 - 5.5, midY + 7)} Z`, W2);
    B.P(`M${d(x0 + bw - 4, midY - 11)} L${d(x0 + bw + 5.5, midY - 9)} L${d(x0 + bw + 5.5, midY + 9)} L${d(x0 + bw - 4, midY + 11)} Z`, W1);
    B.Ci(x0 + bw + 1 + tilt * 0.5, midY, 2.2, .45, C.fine);
    B.screw(x0 + bw * .5 + tilt * .16, y0 + bh * .16, 1.8, 'pin');
    B.screw(x0 + bw * .5 + tilt * .84, y0 + bh * .84, 1.8, 'pin');
    B.anchor('mag', cx + tilt * .5, midY + 18);
    return y0 + bh + 4;
  }

  function drawMag(B, m, v, sys) {
    if (B.g22 && v && v._id && NS._mag22) {
      const M = NS._mag22, n = v.n || 30;
      if (v.k === 'drum' && /^mg_(fal_50|545_95|saiga_20|ppsh_71|ak_75)$/.test(v._id)) {
        if (B.onGun) return drawSideDrum(B, m.x, m.y, m.w, n, /545|fal/.test(v._id) ? 'twin' : 'round', v._id);
        M.drum(B, m.x, m.y, m.w, n, /545|fal/.test(v._id) ? 'twin' : 'round'); return m.y + 120;
      }
      if (v._id === 'mg_stanag_60') { M.quad(B, m.x, m.y, m.w, n); return m.y + 160; }
    }
    const k = (v && v.k) || 'stanag', n = (v && v.n) || 30;
    const { x, y, w } = m;
    if (k === 'stanag' || k === 'qbz' || k === 'dual' || k === 'box' || k === 'ak' || k === 'smg') {
      const curve = k === 'ak' ? 1.85 : k === 'qbz' ? 1.25 : k === 'box' || k === 'smg' ? 0.25 : 0.72;
      const baseLen = n <= 10 ? 44 : n <= 20 ? 70 : n <= 30 ? (k === 'ak' ? 132 : k === 'stanag' || k === 'dual' ? 98 : 112) : n <= 45 ? (k === 'ak' ? 174 : 148) : 190;
      const len = (k === 'box' ? 1.25 : k === 'smg' ? 1.25 : 1) * baseLen;
      const bx = 17 * curve * (len / 100), dx2 = bx * 1.04;
      const ww = (k === 'stanag' || k === 'dual') ? Math.max(w, 50) : w, x2 = x + ww;
      const draw = (ox) => {
        if (k === 'stanag' || k === 'dual') {
           
          const lxAt = t => x + ox + bx * (0.28 * t + 0.72 * t * t);
          const rxAt = t => x2 + ox + dx2 * (0.28 * t + 0.72 * t * t);
          const lyAt = t => y + len * t + 10 * t;
          const ryAt = t => y + len * t;
          B.P(`M${x + ox},${y} L${x2 + ox},${y} Q${rxAt(.5) + 1},${ryAt(.5)} ${rxAt(1)},${ryAt(1)} L${lxAt(1)},${lyAt(1)} Q${lxAt(.5) + 1},${lyAt(.5)} ${x + ox},${y} Z`);
           
          B.D(`M${lxAt(.11) + 2},${lyAt(.11)} L${rxAt(.11) - 2},${ryAt(.11)}`, C.fine, .45);
           
          const rows = n <= 10 ? 1 : n <= 20 ? 2 : n <= 30 ? 4 : 5;
          const t0 = 0.14, t1 = 0.85, dt = (t1 - t0) / rows;
          for (let r = 0; r < rows; r++) {
            const ta = t0 + r * dt + 0.016, tb = t0 + (r + 1) * dt - 0.022;
            for (let c = 0; c < 2; c++) {
              const u0 = c === 0 ? 0.08 : 0.53, u1 = c === 0 ? 0.47 : 0.92;
              const P2 = (u, t) => [lxAt(t) + (rxAt(t) - lxAt(t)) * u, lyAt(t) + (ryAt(t) - lyAt(t)) * u];
              const [ax, ay] = P2(u0, ta), [bxp, byp] = P2(u1, ta), [cxp, cyp] = P2(u1, tb), [dxp, dyp] = P2(u0, tb);
              const qx = (p, q, s) => `${(p[0] + (q[0] - p[0]) * s).toFixed(1)},${(p[1] + (q[1] - p[1]) * s).toFixed(1)}`;
              const A = [ax, ay], Bp = [bxp, byp], Cp = [cxp, cyp], Dp = [dxp, dyp];
              B.D(`M${qx(A, Bp, .18)} L${qx(A, Bp, .82)} Q${bxp.toFixed(1)},${byp.toFixed(1)} ${qx(Bp, Cp, .22)} L${qx(Bp, Cp, .78)} Q${cxp.toFixed(1)},${cyp.toFixed(1)} ${qx(Cp, Dp, .18)} L${qx(Cp, Dp, .82)} Q${dxp.toFixed(1)},${dyp.toFixed(1)} ${qx(Dp, A, .22)} L${qx(Dp, A, .78)} Q${ax.toFixed(1)},${ay.toFixed(1)} ${qx(A, Bp, .18)} Z`, C.fine, .58);
            }
          }
           
          const l1 = lxAt(0.92), r1 = rxAt(0.92), ly1 = lyAt(0.92), ry1 = ryAt(0.92);
          B.D(`M${l1 + 2},${ly1} L${r1 - 2},${ry1}`, C.fine, .45);
          B.P(`M${lxAt(1) - 1.5},${lyAt(1)} L${rxAt(1) + 2},${ryAt(1)} L${rxAt(1) + 4},${ryAt(1) + 8.5} Q${rxAt(1) + 2.5},${ryAt(1) + 10.5} ${rxAt(1) - 0.5},${ryAt(1) + 10.5} L${lxAt(1) - 0.5},${lyAt(1) + 9} Q${lxAt(1) - 3},${lyAt(1) + 7} ${lxAt(1) - 1.5},${lyAt(1)} Z`, W1);
          B.D(`M${lxAt(1) + 1},${lyAt(1) + 4.5} L${rxAt(1) + 1.5},${ryAt(1) + 4.5}`, C.fine, .45);
        } else if (m.rake) {
           
          const vLen = n <= 20 ? 64 : 112, dx = vLen * 0.34;
          B.P(`M${x + ox},${y - 4} L${x2 + ox},${y - 4} L${x2 + ox + dx},${y + vLen - 4} L${x + ox + dx},${y + vLen + 4} Z`, W1);
          B.L(x + ox + 5, y + 4, x + ox + dx + 5, y + vLen - 2, C.fine, .44);
          const nh = n <= 20 ? 4 : 6;
          for (let i = 1; i <= nh; i++) {
            const t = 0.14 + (i / (nh + 1)) * 0.74;
            B.Ci(x2 + ox - 7 + dx * t, y + vLen * t - 2, 1.4, .42, C.fine);
          }
          B.P(`M${x + ox + dx - 2},${y + vLen + 4} L${x2 + ox + dx + 2},${y + vLen - 4} L${x2 + ox + dx + 4.5},${y + vLen + 3} L${x + ox + dx + 0.5},${y + vLen + 11} Z`, W1);
        } else if (k === 'box' && n <= 25) {
          const pid = (v && v._id) || '';
          if (pid === 'mg_ash_20') {
             
            const aLen = 96, bxA = 11;
            B.P(`M${x + ox},${y - 4} L${x2 + ox},${y - 4} Q${x2 + ox + bxA * .45},${y + aLen * .5} ${x2 + ox + bxA},${y + aLen - 3} L${x + ox + bxA},${y + aLen + 2} Q${x + ox + bxA * .42},${y + aLen * .5} ${x + ox},${y - 4} Z`, W1);
            for (let i = 1; i <= 4; i++) {
              const t = i * 0.19, dx = bxA * (0.3 * t + 0.7 * t * t), yy = y + aLen * t;
              B.R(x + ox + dx + 5, yy - 2.5, ww - 10, 5.5, 1.5, .48, C.fine);
            }
            B.P(`M${x + ox + bxA - 2},${y + aLen + 1} L${x2 + ox + bxA + 2.5},${y + aLen - 4} L${x2 + ox + bxA + 4},${y + aLen + 3} L${x + ox + bxA - .5},${y + aLen + 8} Z`, W1);
          } else {
             
            const bLen = n <= 5 ? 36 : n <= 10 ? 50 : n <= 20 ? 66 : 84;
            const slant = (m.slant || /scar|svd|ar10/.test(pid)) ? 7.5 : 3.5;
            const tilt = /svd/.test(pid) ? 7 : 1.5;
            B.P(`M${x + ox},${y - 4} L${x2 + ox},${y - 4} L${x2 + ox + tilt},${y + bLen - slant} L${x + ox + tilt},${y + bLen} Z`, W1);
             
            const nRibs = ww >= 48 ? 3 : 2;
            const pad = 7, slotW = (ww - pad * 2 - (nRibs - 1) * 4.5) / nRibs;
            for (let i = 0; i < nRibs; i++) {
              const rx0 = x + ox + pad + i * (slotW + 4.5);
              const tMid = (i + 0.5) / nRibs;
              const botY = y + bLen - slant * tMid - 6;
              B.D(`M${rx0.toFixed(1)},${(y + 4).toFixed(1)} L${(rx0 + slotW).toFixed(1)},${(y + 4 - slant * .15).toFixed(1)} L${(rx0 + slotW + tilt * .85).toFixed(1)},${(botY - slant * .15).toFixed(1)} L${(rx0 + tilt * .85).toFixed(1)},${botY.toFixed(1)} Z`, C.fine, .48);
            }
             
            B.P(`M${x + ox + tilt - 1.8},${y + bLen - 1} L${x2 + ox + tilt + 1.8},${y + bLen - slant - 1} L${x2 + ox + tilt + 2},${y + bLen - slant + 4.5} L${x + ox + tilt - 1.5},${y + bLen + 4.5} Z`, W1);
          }
        } else {
           
          const maxAng = m.straight ? 0.08 : k === 'ak' ? 0.56 : k === 'qbz' ? 0.42 : k === 'smg' ? 0.28 : 0.1;
          const arcAng = maxAng * Math.min(1.35, len / 120);
          const N = 12;
          const rad = len / Math.max(0.08, arcAng);
          const cx = x + ox + ww + rad;
          const cy = y;
          const pt = (u, t) => {
            const a = arcAng * t;
            const rr = rad + ww * (1 - u);
            return [cx - Math.cos(a) * rr, cy + Math.sin(a) * rr];
          };
          const fp = n => n.toFixed(1);
          const leftPts = [], rightPts = [];
          for (let i = 0; i <= N; i++) {
            const t = i / N;
            leftPts.push(pt(0, t));
            rightPts.push(pt(1, t));
          }
          const outer = `M${fp(leftPts[0][0])},${fp(leftPts[0][1])} L${fp(rightPts[0][0])},${fp(rightPts[0][1])} `
            + rightPts.slice(1).map(p => `L${fp(p[0])},${fp(p[1])}`).join(' ')
            + ' ' + leftPts.slice(0, -1).reverse().map(p => `L${fp(p[0])},${fp(p[1])}`).join(' ') + ' Z';
          B.P(outer, W1);
          const spineLine = (u, t0, t1, col = C.fine, sw = .45) => {
            const segs = [];
            for (let i = 0; i <= 8; i++) { const p = pt(u, t0 + (t1 - t0) * i / 8); segs.push(`${i ? 'L' : 'M'}${fp(p[0])},${fp(p[1])}`); }
            B.D(segs.join(' '), col, sw);
          };
          if (k === 'ak') {
            spineLine(0.11, 0.04, 0.96, C.fine, .48);
            spineLine(0.76, 0.04, 0.96, C.fine, .45);
            spineLine(0.90, 0.04, 0.96, C.fine, .45);
            const nTicks = Math.max(5, Math.round(len / 13));
            for (let i = 1; i < nTicks; i++) {
              const t = i / nTicks;
              const p1 = pt(0.76, t), p2 = pt(0.90, t);
              B.L(p1[0], p1[1], p2[0], p2[1], C.fine, .45);
            }
            B.R(x + ox + 3, y - 3, 8, 5, 1, .45, C.fine);
            B.R(x2 + ox - 11, y - 3, 8, 5, 1, .45, C.fine);
          } else if (k === 'qbz') {
             
            spineLine(0.13, 0.05, 0.95, C.fine, .46);
            spineLine(0.87, 0.05, 0.95, C.fine, .46);
            spineLine(0.46, 0.12, 0.88, C.glass, .48);
            spineLine(0.56, 0.12, 0.88, C.glass, .48);
            for (let i = 1; i <= 6; i++) {
              const t = 0.08 + i * 0.13;
              const p1 = pt(0.15, t), p2 = pt(0.42, t - 0.03);
              const q1 = pt(0.60, t), q2 = pt(0.85, t - 0.03);
              B.L(p1[0], p1[1], p2[0], p2[1], C.fine, .44);
              B.L(q1[0], q1[1], q2[0], q2[1], C.fine, .44);
            }
          } else if (k === 'smg') {
            spineLine(0.18, 0.06, 0.94, C.fine, .44);
            spineLine(0.82, 0.06, 0.94, C.fine, .44);
            for (let i = 1; i <= 3; i++) {
              const pc = pt(0.5, i * 0.23 + 0.05);
              B.Ci(pc[0], pc[1], 1.5, .42, C.fine);
            }
            spineLine(0.5, 0.08, 0.24, C.hid, .4);
          } else {
            spineLine(0.16, 0.08, 0.9, C.fine, .48);
            spineLine(0.36, 0.08, 0.9, C.hid, .4);
            spineLine(0.82, 0.08, 0.9, C.fine, .48);
            const b1 = pt(0.08, 0.88), b2 = pt(0.92, 0.88);
            B.L(b1[0], b1[1], b2[0], b2[1], C.fine, .45);
          }
          const bl = pt(-0.04, 1), br = pt(1.04, 1);
          const tx = Math.sin(arcAng), ty = Math.cos(arcAng);
          const bpH = 8.5;
          B.P(`M${fp(bl[0])},${fp(bl[1])} L${fp(br[0])},${fp(br[1])} L${fp(br[0] + tx * bpH)},${fp(br[1] + ty * bpH)} L${fp(bl[0] + tx * bpH)},${fp(bl[1] + ty * bpH)} Z`, W1);
        }
      };
      if (k === 'dual') {
        if (!B.onGun) {
          draw(0); draw(ww + 8);
          [0.30, 0.64].forEach(t => {
            const cyC = y + len * t;
            B.R(x - 2, cyC, ww * 2 + 12, 8, 1.2, W1, C.main, C.bg);
            B.screw(x + ww + 4, cyC + 4, 1.8, 'hex');
          });
        } else {
          draw(11); draw(0);
          [0.32, 0.64].forEach(t => {
            const cyC = y + len * t + bx * t * 0.15;
            B.R(x - 2 + bx * t * 0.5, cyC, ww + 15, 7.5, 1.2, W1, C.main, C.bg);
            B.screw(x + ww * 0.55 + bx * t * 0.5, cyC + 3.8, 1.6, 'hex');
          });
        }
      }
      else draw(0);
      B.anchor('mag', x + ww / 2 + bx * .55, y + len * .7);
      return y + len + 18;
    }
    if (k === 'drum') {
      if (B.onGun) return drawSideDrum(B, x, y, w, n, n >= 90 ? 'twin' : 'round', v && v._id);
       
      const r = n >= 90 ? 44 : 40, rx = r * 0.82, d = 28, cx = x + w / 2 - 4, cy = y + r + 14;
      B.P(`M${x + 2},${y - 2} L${x + w - 2},${y - 2} L${x + w + 2},${y + 18} L${x - 2},${y + 18} Z`, W1);
      B.P(`M${cx},${cy - r} L${cx + d},${cy - r} C${(cx + d + rx * 1.33).toFixed(1)},${(cy - r * 0.55).toFixed(1)} ${(cx + d + rx * 1.33).toFixed(1)},${(cy + r * 0.55).toFixed(1)} ${cx + d},${cy + r} L${cx},${cy + r} Z`, W1);
      for (let i = -2; i <= 2; i++) {
        const yy = cy + i * (r * 0.34);
        B.L(cx + rx * 0.72, yy, cx + d + rx * Math.sqrt(Math.max(0.05, 1 - (i * 0.34) ** 2)), yy, C.fine, .42);
      }
      B.A(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r}" fill="${C.bg}" stroke="${C.main}" stroke-width="${W1}"/>`);
      B.A(`<ellipse cx="${cx}" cy="${cy}" rx="${rx - 4}" ry="${r - 4}" fill="none" stroke="${C.fine}" stroke-width=".48"/>`);
      B.A(`<ellipse cx="${cx}" cy="${cy}" rx="${rx * .58}" ry="${r * .58}" fill="none" stroke="${C.fine}" stroke-width=".48"/>`);
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 + 20) * Math.PI / 180;
        B.L(cx + Math.cos(a) * rx * .26, cy + Math.sin(a) * r * .26, cx + Math.cos(a) * (rx - 6), cy + Math.sin(a) * (r - 6), C.fine, .45);
      }
      B.A(`<ellipse cx="${cx}" cy="${cy}" rx="6.8" ry="8.2" fill="${C.bg}" stroke="${C.main}" stroke-width="${W1}"/>`);
      B.R(cx - rx - 3, y - 3, rx * 2 + d + 6, (cy + r) - y + 6, 0, 0, 'none', 'none');
      B.anchor('mag', cx + d * .4, cy + r * .48); return cy + r;
    }
    if (k === 'pistol') {
      const ext = n >= 30 ? 46 : n > 20 ? 18 : 0;
      const dx = -ext * 0.16;
      if (ext > 0) {
        B.P(`M${x + 2},${y} L${x + w - 2},${y} L${x + w - 2 + dx},${y + ext} L${x + 2 + dx},${y + ext} Z`, W1);
        for (let yy = y + 6; yy < y + ext - 2; yy += 6.5) {
          const d = -((yy - y) * 0.16);
          B.L(x + 4 + d, yy, x + w - 4 + d, yy, C.fine, .4);
        }
      }
      B.P(`M${x - 1 + dx},${y + ext} L${x + w + 2 + dx},${y + ext} L${x + w + 2 + dx},${y + ext + 6.5} Q${x + w + 1 + dx},${y + ext + 9} ${x + w - 3 + dx},${y + ext + 9} L${x + 2 + dx},${y + ext + 9} Q${x - 2 + dx},${y + ext + 9} ${x - 1 + dx},${y + ext + 6.5} Z`, W1);
      B.anchor('mag', x + w / 2 + dx, y + ext + 8); return y + ext + 10;
    }
    if (k === 'tube') { B.anchor('mag', x, y); return y; }
    if (k === 'belt') {
       
      const h = n >= 200 ? 88 : 70;
       
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const bx = x + w * .68 - i * 4.2, by = y - 4 - t * 24;
        B.R(bx, by, 14, 3.6, 1.2, .48, C.main);
        B.R(bx + 3, by - 0.5, 5.5, 4.6, .8, W2, C.fine);
      }
      B.R(x + 14, y - 5, w - 28, 6, 1, W2, C.main);  
      B.P(`M${x + 4},${y} L${x + w - 4},${y} Q${x + w},${y} ${x + w},${y + 6} L${x + w - 2},${y + h - 8} Q${x + w - 2},${y + h} ${x + w - 10},${y + h} L${x + 10},${y + h} Q${x + 2},${y + h} ${x + 2},${y + h - 8} L${x},${y + 6} Q${x},${y} ${x + 4},${y} Z`, W1);
      B.R(x + 8, y + 8, w - 16, h - 16, 4, .48, C.fine, 'none');
      B.L(x + 12, y + 12, x + w - 12, y + h - 12, C.hid, .4);
      B.L(x + w - 12, y + 12, x + 12, y + h - 12, C.hid, .4);
      B.R(x + w / 2 - 16, y + 14, 32, h - 28, 2, W2, C.main);
      B.R(x + w / 2 - 8, y + h - 11, 16, 4.5, 1.5, .45, C.fine);
      B.anchor('mag', x + w / 2, y + h * .65); return y + h;
    }
    if (k === 'grip') {  
      const ext = n >= 40 ? 48 : n > 20 ? 28 : 4;
      const dx = ext * 0.19;
      B.P(`M${x},${y} L${x + w},${y} Q${x + w + dx * .4},${y + ext * .55} ${x + w + dx},${y + ext} L${x + dx},${y + ext + 4} Q${x + dx * .4},${y + ext * .55} ${x},${y} Z`, W1);
      B.Ci(x + w * .5 + dx * .5, y + ext * .42, 1.8, .45, C.fine);
      B.L(x + w * .2 + dx * .12, y + 6, x + w * .2 + dx * .86, y + ext - 4, C.hid, .35);
      B.P(`M${x + dx - 1.5},${y + ext + 3} L${x + w + dx + 2},${y + ext - 1} L${x + w + dx + 3.5},${y + ext + 5.5} L${x + dx},${y + ext + 9.5} Z`, W1);
      B.anchor('mag', x + w / 2 + dx * .5, y + ext + 6); return y + ext + 10;
    }
    return y;
  }

   
  const REC = {
     
    AR(B, P) {
       
      B.P('M-4,-15 L2,-15 L2,12 L192,12 L192,19 Q190,27 180,28 L169,28 L171,61 L173,65 L171,69 L114,69 L112,65 L114,61 L114,31 L56,31 L46,36 L32,36 Q22,35 16,28 L2,28 Q-2,27 -2,21 Z');
       
      B.L(113, 62, 171, 62, C.fine, .45);
      B.L(113, 66, 172, 66, C.fine, .5);
      B.D('M114,31 L116,58 M168,28 L168,58', C.fine, .42);
       
      B.D('M2,12 L6,12 L18,22 L28,22 L32,12', C.fine, .45);
       
      B.trig(48, 36, 114, 54, { wall: 5.0, yr: 38, round: true, ears: true, tx: 76 });
       
      B.Ci(36, 21, 5.2, W2, C.main); B.Ci(36, 21, 2.2, .45, C.fine);
      B.D('M36,21 L47,16', C.main, 1.8);
      B.L(28, 17, 29.5, 19, C.fine, .45); B.L(36, 13.5, 36, 15.2, C.fine, .45);
       
      B.screw(12, 20, 3.2, 'pin');
      B.screw(184, 20, 3.2, 'pin');
      B.screw(64, 23, 2.3, 'pin');
      B.screw(84, 23, 2.3, 'pin');
       
      B.D('M103,15 L125,15 Q128,15 128,19 L128,26 Q128,29 124,29 L104,29', C.fine, .55);
      B.R(111, 17.5, 12, 8.5, 3.2, W2, C.main);
      for (let rx = 114; rx <= 120; rx += 3) B.L(rx, 19, rx, 24.5, C.fine, .4);
      B.screw(106, 22, 1.6, 'pin');
       
      B.P('M-2,-20 L190,-20 L190,12 L-2,12 Z');
       
      B.L(-2, 11.2, 190, 11.2, C.main, .55);
       
      B.P('M-13,-18 L12,-18 L12,-12 L-13,-12 Z', W2);
      B.D('M-13,-15 L-18,-15 L-18,-10 L-13,-10', C.main, W2);
       
      B.P('M54,-14 L74,-14 L76,-3 L60,3 Q53,4 52,-3 L52,-10 Z', W2);
      B.Ci(55, -5, 4.8, W1, C.main); B.Ci(55, -5, 2.6, .45, C.fine);
      B.screw(64, -9.5, 1.4, 'pin');
       
      B.P('M76,-15 L91,-15 L91,2 L80,2 L73,-4 L73,-10 Z', W1);
      B.D('M80,-15 L80,2 M73,-10 L80,-6', C.fine, .45);
       
      B.R(92, -14, 58, 13, 1.8, W1, C.main, C.bg);
      B.L(95, -10.5, 147, -10.5, C.fine, .45);
      B.L(95, -4, 147, -4, C.fine, .4);
       
      for (let tx = 98; tx <= 119; tx += 3.5) B.L(tx, -10, tx, -4.5, C.fine, .42);
      B.Ci(136, -7.2, 1.5, .45, C.fine); B.Ci(142, -7.2, 1.5, .45, C.fine);
       
      B.R(94, 0, 54, 9.6, 1.2, W1, C.main, C.bg);
      B.R(97, 2, 48, 5.6, 0.8, .45, C.fine, 'none');
      B.R(116, -0.8, 10, 5.4, 0.8, W2, C.main, C.bg);
      B.Ci(121, 1.9, 1, .35, C.fine);
      B.R(89, 9.2, 4, 2.8, 0.5, W2, C.main); B.R(149, 9.2, 4, 2.8, 0.5, W2, C.main);
      B.L(93, 10.6, 149, 10.6, C.main, 1.0);
      for (let sx = 114; sx <= 128; sx += 2.2) B.L(sx, 9.3, sx + 1, 11.9, C.fine, .4);
       
      B.P('M189,-20 L205,-21.5 L205,16.5 L189,13 Z', W1);
      for (let dx = 191.5; dx < 204; dx += 2.6) B.L(dx, -20.5, dx, 14.5, C.fine, .48);
      B.L(203, -21, 203, 16, C.main, .65);
       
      B.pica(0, 189, -20, true, true);
      B.DH('M118,31 L164,31 L164,65 L118,65');
      return { xF: 205, rail: [0, 190, -28], optX: 105, stock: [-4, 0], grip: [18, 30], mag: { x: 117, y: 63, w: 50 }, hg: [-20, 16], barrelR: 7.5, gasDefault: 'fsp', hgOverlap: 0 };
    },
     
    QBZ(B) {
       
      B.P('M-2,-15 L4,-15 L4,10 L198,10 L198,17 L182,29 L171,29 L173,63 L123,66 L120,33 L58,33 L48,38 L34,38 Q22,37 16,30 L4,30 Q-2,28 -2,21 Z');
      B.D('M4,10 L18,18 L44,18 L52,10', C.fine, .48);
       
      B.D('M123,33 L125,62 M169,30 L171,59 M123,61 L172,58', C.fine, .48);
      B.R(131, 41, 32, 11, 2, .45, C.fine);
      B.P('M113,33 L120,33 L121,49 L115,52 L112,47 Z', W2);
       
      B.trig(48, 38, 113, 56, { wall: 5.0, yr: 40, round: true, tx: 78 });
       
      B.Ci(36, 22, 4.8, W2, C.main); B.D('M36,22 L48,17', C.main, 1.7);
      [[29, 17], [36, 14], [43, 16]].forEach(([dx, dy]) => B.Ci(dx, dy, .9, .35, C.fine));
      [[14, 21, 2.8], [188, 17, 3.0], [68, 23, 2.0], [88, 23, 2.0]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
       
      B.P('M-2,-22 L212,-22 L212,12 L198,12 L194,10 L-2,10 Z');
      B.L(-2, 9.4, 212, 9.4, C.main, .55);
      B.L(6, -15, 206, -15, C.fine, .45);
       
      B.P('M84,-14 L96,-14 L96,2 L88,2 L82,-4 L82,-10 Z', W1);
      B.R(97, -13, 68, 12.5, 2.2, W1, C.main, C.bg);
      B.L(100, -7, 162, -7, C.fine, .45);
       
      B.P('M148,-11 L163,-11 Q167,-11 167,-6.5 Q167,-2 163,-2 L148,-2 Z', W1);
      B.Ci(161, -6.5, 3.2, W2, C.main);
       
      for (let x = 174; x <= 202; x += 7) B.R(x, -12, 3.8, 15, 1.5, .42, C.fine);
      B.screw(206, 3, 2.2, 'hex');
      B.pica(0, 212, -22, true, true);
      B.DH('M124,33 L170,33 L170,64');
      return { xF: 212, rail: [0, 212, -30], optX: 104, stock: [-4, -2], grip: [20, 31], mag: { x: 124, y: 63, w: 47 }, hg: [-22, 14], barrelR: 7.5, gasDefault: 'low' };
    },
     
    AK(B, P) {
      const L = P.recLen || 252;
      const isRpk = P && P.id === 'RPK-49';
      const magX = L - 96, magW = 54;
      const tgX2 = magX - 10, tgX1 = tgX2 - 56;
      const gripX = tgX1 - 30;
       
      B.P(`M0,-14 L${L},-14 L${L},25 L${magX + magW + 6},25 L${magX + magW + 3},31 L${magX - 2},31 L${magX - 6},27 L${tgX1 + 2},27 L${gripX + 32},29 L${gripX - 2},29 L${gripX - 10},25 L0,25 Z`);
      if (isRpk) B.P(`M${L - 54},-12 L${L - 4},-12 L${L - 4},18 L${L - 46},18 L${L - 54},8 Z`, W2);
       
      B.P(`M-2,-14 L2,-23 L14,-30 L${L - 44},-30 L${L - 42},-14 Z`, W1);
      B.R(-7, -20, 7, 7.5, 1.2, W2, C.main);
      B.L(14, -24, L - 46, -24, C.fine, .45);
      for (let rx = 42; rx < L - 64; rx += 34) {
        B.R(rx, -28.5, 5, 12, 2.2, .45, C.fine);
      }
       
      B.P(`M${L - 44},-14 L${L - 44},-26 L${L - 36},-31 L${L - 4},-31 L${L},-26 L${L},25 L${L - 44},25 Z`, W1);
      B.P(`M${L - 42},-31 L${L - 6},-36 L${L - 4},-32 L${L - 40},-29 Z`, W2);  
      B.R(L - 18, -38.5, 7, 5, 1, W2, C.main);
      B.L(L - 22, -26, L - 22, 24, C.fine, .45);
       
      B.P(`M${L - 118},-14 L${L - 46},-14 L${L - 46},-1 L${L - 118},-1 Z`, W2);
      B.L(L - 114, -7.5, L - 50, -7.5, C.fine, .45);
      B.P(`M${L - 62},-13 L${L - 48},-13 L${L - 44},-22 Q${L - 42},-27 ${L - 37},-25 L${L - 40},-13 L${L - 44},-3 L${L - 62},-3 Z`, W1);
       
      B.P(`M${gripX + 6},-2 L${L - 92},-6 L${L - 88},-1 L${L - 94},4 L${gripX + 6},7 Q${gripX},3 ${gripX + 6},-2 Z`, W1);
      B.Ci(gripX + 9, 2.5, 3.6, W2, C.main); B.screw(gripX + 9, 2.5, 1.4, 'pin');
       
      B.R(magX + 9, 8, 34, 8.5, 4.2, .52, C.fine);
      [[12, -4, 2.4], [12, 15, 2.4], [26, 8, 2.1], [tgX1 + 14, 14, 2.1], [tgX1 + 32, 14, 2.1], [L - 34, -4, 2.5], [L - 14, 0, 2.5], [L - 30, 15, 2.5]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
       
      B.trig(tgX1, 27, tgX2, 51, { wall: 4.8, tx: tgX1 + 25 });
      B.P(`M${tgX2 + 1},27 L${magX - 1},27 L${magX - 1},43 L${tgX2 - 1},41 Z`, W2);
      return { xF: L, rail: null, optX: L * .48, stock: [0, 4], grip: [gripX, 28], mag: { x: magX, y: 30, w: magW }, hg: [-29, 25], barrelR: isRpk ? 9.5 : 8.5, gasDefault: 'ak', side: [L * .52, -8], ownSights: true };
    },
    SMG(B) {  
      B.P('M-2,-15 L4,-15 L4,8 L174,8 L174,15 Q172,22 162,23 L153,23 L155,51 L157,55 L155,58 L106,58 L104,55 L106,51 L106,25 L54,25 L44,31 L30,31 Q22,30 16,23 L2,23 Q-2,22 -2,16 Z');
       
      B.L(105, 52, 156, 52, C.fine, .45); B.L(105, 55.5, 156, 55.5, C.fine, .5);
      B.D('M108,26 L109,50 M151,24 L152,50', C.fine, .42);
       
      B.trig(46, 31, 106, 48, { wall: 4.8, yr: 34, round: true, tx: 72 });
       
      B.Ci(34, 16, 4.4, W2, C.main); B.D('M34,16 L44,11.5', C.main, 1.6);
      B.R(105, 13, 12, 7.5, 2.5, W2, C.main);
      for (let rx = 108; rx <= 114; rx += 3) B.L(rx, 14.5, rx, 19, C.fine, .4);
      B.P('M94,10 L102,10 L102,22 L96,22 Z', W2);
      [[12, 15, 2.6], [166, 15, 2.6], [62, 18, 1.9], [80, 18, 1.9]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
       
      B.P('M-2,-18 L180,-18 L180,8 L-2,8 Z');
      B.L(-2, 7.2, 180, 7.2, C.main, .55);
      B.P('M-11,-16 L12,-16 L12,-11 L-11,-11 Z', W2); B.D('M-11,-13.5 L-16,-13.5 L-16,-9', C.main, W2);
      B.P('M68,-13 L82,-13 L82,2 L72,2 L66,-3 L66,-9 Z', W1);
      B.R(84, -12, 50, 12, 1.5, W1, C.main, C.bg);
      B.L(87, -8.5, 131, -8.5, C.fine, .42); B.L(87, -3, 131, -3, C.fine, .42);
      for (let tx = 90; tx <= 108; tx += 3.5) B.L(tx, -8, tx, -3.5, C.fine, .4);
      B.R(86, 0.5, 46, 6.2, 0.9, W2, C.main, C.bg);
      B.pica(0, 180, -18, true, false);
      B.DH('M108,24 L152,24 L152,55');
      return { xF: 180, rail: [0, 180, -26], optX: 92, stock: [-4, -2], grip: [16, 23], mag: { x: 109, y: 55, w: 42 }, hg: [-18, 12], barrelR: 6.5, gasDefault: null };
    },
    MP7(B) {  
       
      B.P('M0,-24 L200,-24 L214,-13 L218,8 L142,8 L134,15 L122,15 L112,24 L82,24 L74,14 L0,14 Z');
      B.R(-4, -22, 6, 36, 1, W1);
      B.pica(10, 192, -24, true, false);
       
      B.R(12, -33, 24, 9, 1.4, W2, C.main); B.screw(24, -28.5, 2.1, 'cross');
      B.R(164, -33, 24, 9, 1.4, W2, C.main); B.screw(176, -28.5, 2.1, 'cross');
       
      B.sideRail(146, 206, -12, 11); B.screw(152, -6.5, 2.1, 'hex'); B.screw(200, -6.5, 2.1, 'hex');
      B.D('M84,-18 L112,4 L208,4', C.fine, .5);
      B.R(106, -16, 40, 10, 1.2, W1);
       
      B.P('M62,-2 Q70,-6 80,-2 Q86,2 78,6 Q68,4 62,-2 Z', W2);
      B.R(84, -12, 12, 5, 1, .45, C.fine);
      B.L(40, 9, 70, 9, C.fine, .45);
      for (let x = 44; x <= 64; x += 6.5) B.Ci(x, 9, 1.4, .4, C.fine);
      [[10, -14, 2.4], [10, 8, 2.4], [34, -8, 1.9]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
       
      B.trig(78, 24, 122, 44, { wall: 4.8, tx: 96 });
       
      B.P('M44,14 L78,14 L77,38 Q75,68 82,92 Q83,98 78,100 L44,100 Q38,98 38,92 Q42,64 40,38 Z', W1);
      B.D('M45,28 L72,28 L71,86 L44,86 Z', C.fine, .42);
      B.L(40, 94, 80, 94, C.fine, .5);
       
      B.P('M178,8 L194,8 L198,18 L198,92 L182,88 L178,18 Z', W1);
      B.Ci(188, 17, 4.2, W2, C.main); B.Ci(188, 17, 1.8, .4, C.fine);
      B.R(183, 28, 3, 42, 1.2, .45, C.fine); B.R(188, 28, 3, 42, 1.2, .45, C.fine);
      B.R(193, 28, 3, 42, 1.2, .45, C.fine);
      for (let yy = 62; yy <= 82; yy += 4) B.L(178, yy, 184, yy, C.fine, .45);
      return { xF: 218, rail: [10, 192, -32], optX: 96, stock: [-4, -4], grip: null, mag: { x: 46, y: 100, w: 30, grip: true }, hg: [-16, 8], barrelR: 6, gasDefault: null, under: [188, 88], fixedFore: null };
    },
    VECTOR(B) {  
       
      B.P('M-4,4 L74,4 L82,16 L124,16 L132,4 L224,4 L228,12 L228,22 L214,22 L206,78 L162,84 L138,48 L70,48 L64,22 L-4,20 Z', W1);
       
      B.P('M82,20 L126,20 L134,40 L78,40 Z', W1);
      B.R(112, 21, 7, 14, 1.5, W2, C.main);
       
      B.R(142, 16, 24, 12, 2, .5, C.fine); B.R(172, 16, 28, 12, 2, .5, C.fine);
      B.P('M148,34 L170,34 L176,66 L156,66 Z', W2);
      B.P('M176,34 L198,34 L196,68 L180,68 Z', W2);
      B.Ci(152, 22, 4, W2, C.main);
      B.pica(194, 226, 22, false);  
       
      B.P('M-4,-20 L232,-20 L232,-2 L224,6 L-4,6 Z', W1);
      B.L(-4, 4.5, 224, 4.5, C.main, .6);
      B.pica(0, 230, -20, true, false);
      B.R(226, -15, 8, 10, 1.5, W2, C.main);  
       
      B.R(138, -12, 42, 11, 1.5, W1);
      B.P('M174,-14 L194,-14 L190,4 L182,4 Z', W1);
      B.Ci(36, -7, 4.6, W2, C.main); B.D('M36,-7 L47,-11', C.main, 1.6);
      B.Ci(96, -7, 4.2, W2, C.main); B.D('M96,-7 L106,-4', C.main, 1.5);
      [[10, -8, 2.4], [10, 12, 2.4], [132, 10, 2.6], [216, -8, 2.4], [194, 72, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 228, rail: [0, 230, -28], optX: 108, stock: [-4, -8], grip: [38, 18], mag: { x: 164, y: 80, w: 36, rake: true }, hg: [-16, 18], barrelR: 6.8, gasDefault: null };
    },
    SCAR(B, ctx) {  
      const ov = (ctx && ctx.V && ctx.V('optic')) || {};
      const ironsUp = !ov.k || ov.k === 'iron' || ov.k === 'none';
       
      B.P('M6,14 L188,14 Q196,14 196,21 Q196,27 188,28 L180,29 L181,64 L183,68 L116,74 L114,70 L114,42 L56,42 L48,38 L34,38 Q22,36 16,28 L6,28 Z', W1);
      B.L(115, 69, 182, 63, C.main, .65);
      B.D('M114,42 L116,66 M178,29 L179,62', C.fine, .45);
       
      B.trig(56, 42, 114, 63, { wall: 5.0, square: true, bLean: 0, fLean: 0, tx: 78 });
       
      B.Ci(48, 26, 5.8, W2, C.main); B.L(48, 22, 48, 33, C.main, 1.8);
      B.R(88, 20, 26, 17, 3, .5, C.fine, 'none');
      B.Ci(105, 28, 4.8, W2, C.main); B.Ci(105, 28, 2.1, .4, C.fine);
      B.R(91, 23, 9, 6, 1.5, W2, C.main); B.Ci(104, 17, 2.2, .45, C.fine);
      [[34, 19, 1.8], [62, 34, 1.7], [186, 21, 2.8]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));

       
      B.P('M0,-32 L332,-32 L332,14 L0,14 Z', W1);
      B.pica(26, 330, -32, true, true);
      B.pica(194, 328, 14, false);  
       
      if (ironsUp) {
        B.P('M8,-32 L30,-32 L30,-39 L24,-39 L23,-58 Q19,-63 14,-58 L12,-39 L8,-39 Z', W1);
        B.Ci(18.5, -51, 3.4, W2, C.main); B.Ci(18.5, -51, 1.2, .4, C.fine);
        B.R(24, -55, 3.2, 8, .8, W2, C.main); B.screw(14, -35.5, 1.6, 'pin');
      } else {
        B.P('M4,-32 L30,-32 L30,-39 L20,-39 L16,-43 L6,-43 L4,-39 Z', W1);
        B.Ci(12, -37.5, 2.0, .45, C.fine); B.screw(23, -35.5, 1.5, 'pin');
      }
       
      B.R(16, -24, 216, 4.4, 2.0, .48, C.fine);
      B.Ci(242, -21.8, 2.4, .48, C.fine);
      B.R(258, -24, 24, 4.4, 2.0, .5, C.fine);
      B.R(292, -24, 24, 4.4, 2.0, .5, C.fine);
       
      B.P('M240,-5 L248,-5 L248,8 L240,8 Z', W2);
      B.sideRail(248, 322, -5, 13);
      B.P('M322,-5 L329,-5 L329,8 L322,8 Z', W2);
      B.screw(244, 1.5, 1.8, 'hex'); B.screw(325, 1.5, 1.8, 'hex');
      B.screw(325, -22, 2.2, 'hex');
       
      B.P('M86,-11 L138,-11 L138,-13 L196,-13 L196,-3 L138,-3 L138,-5 L86,-5 Z', W2);
      B.P('M114,-13 Q96,-13 88,-8 Q96,-3 114,-3 Z', W1);
      B.Ci(110, -8, 3.0, W2, C.main); B.Ci(110, -8, 1.2, .4, C.fine);
      B.Ci(152, -8, 2.0, .45, C.fine); B.Ci(176, -8, 1.9, .45, C.fine);
      [[8, -8, 2.3], [16, -8, 2.3]].forEach(([x, y, r]) => B.screw(x, y, r, 'hex'));

       
      B.P('M332,-20 L362,-20 L362,11 L332,11 Z', W1);
      B.R(362, -18, 8, 8, 1, W2, C.main);
      B.L(332, -8, 362, -8, C.fine, .5);
      B.P('M335,11 L347,11 L345,19 L337,19 Z', W2);  
      B.P('M338,-20 L356,-20 L354,-31 L340,-31 Z', W1);
      B.Ci(347, -25.5, 2.6, .45, C.fine);
      B.P('M341,-31 L340,-62 L354,-62 L351,-31 Z', W1);
      B.L(347, -50, 347, -60, C.main, 1.6);
      return { xF: 362, rail: [26, 330, -40], optX: 122, stock: [0, -6], grip: [24, 35], mag: { x: 120, y: 69, w: 56, slant: true }, hg: null, hgRails: { top: true, bottom: true, side: true }, underX: 256, sideX: 286, barrelR: 8.4, gasDefault: null, ownIron: true };
    },
    BOLT(B, P) {  
      const isAx = P && P.id === 'AXMC-49';
       
      B.P('M0,-4 L224,-4 L224,16 L208,16 L204,36 L146,36 L140,18 L82,18 L72,24 L42,24 Q28,24 22,18 L0,18 Z', W1);
      if (isAx) {
        B.D('M148,16 L150,34 M200,16 L198,34', C.fine, .45);
        B.R(156, 20, 36, 9, 2, .45, C.fine);
      } else {
        for (let yy = 18; yy <= 33; yy += 3.8) B.L(204, yy, 208, yy, C.fine, .45);  
        B.P('M152,18 L196,18 L192,32 L156,32 Z', W2);
      }
       
      B.P('M137,18 L144,18 L143,39 L138,41 Z', W2);
      B.trig(84, 20, 137, 42, { wall: 4.8, flat: true, tx: 110 });
       
      B.P('M6,-26 L224,-26 L224,-4 L6,-4 Z', W1);
      B.P('M-10,-22 Q-14,-22 -14,-15 Q-14,-8 -10,-8 L6,-6 L6,-24 Z', W1);  
      B.R(-18, -17, 4, 4, .8, W2, C.main);  
      B.L(10, -20, 220, -20, C.fine, .45);
       
      B.R(112, -21, 78, 12, 1.8, W1, C.main, C.bg);
      for (let xx = 118; xx < 182; xx += 11) B.L(xx, -20, xx + 7, -10, C.fine, .45);
       
      B.P('M34,-14 L44,-14 L58,7 L50,11 Z', W1);
      B.Ci(58, 11, 6.8, W1, C.main); B.knurl(58, 11, 3.8, 6.3, 30);
      B.pica(14, 224, -26, true, true);
      [[18, 8, 2.2], [74, 10, 2.0], [212, 6, 2.3], [212, -14, 2.1]].forEach(([x, y, r]) => B.screw(x, y, r, 'hex'));
      return { xF: 224, rail: [14, 224, -34], optX: 122, stock: [0, 2], grip: [44, 22], mag: { x: 148, y: 36, w: 54 }, hg: [-26, 16], barrelR: 9.6, gasDefault: null, hgOverlap: 0 };
    },
    SVD(B) {  
      const L = 272;
       
      B.P(`M0,-12 L${L},-12 L${L},22 L238,22 L234,28 L174,28 L168,22 L130,22 L126,26 L78,26 L72,22 L0,22 Z`, W1);
       
      B.R(134, 4, 30, 12, 2.5, .5, C.fine);
      B.R(178, 5, 48, 11, 2.5, .5, C.fine);
       
      B.P(`M0,-12 L6,-23 L20,-29 L${L - 40},-29 L${L - 38},-12 Z`, W1);
      B.L(20, -23, L - 42, -23, C.fine, .45);
      for (let rx = 44; rx < L - 56; rx += 38) B.R(rx, -27.5, 16, 4.5, 2, .45, C.fine);
      B.Ci(16, -2, 3.6, W2, C.main); B.D('M16,-2 L26,6', C.main, 1.5);  
      B.P(`M${L - 40},-12 L${L - 40},-25 L${L - 32},-30 L${L - 4},-30 L${L},-24 L${L},22 L${L - 40},22 Z`, W1);
      B.P(`M${L - 38},-30 L${L - 6},-35 L${L - 4},-31 L${L - 36},-28 Z`, W2);
       
      B.P(`M142,-12 L222,-12 L222,1 L142,1 Z`, W2);
      B.P(`M198,-11 L214,-11 L218,-20 Q220,-24 225,-22 L221,-11 L218,-1 L198,-1 Z`, W1);
      B.P('M76,0 L162,-3 L164,3 L76,7 Z', W2); B.Ci(80, 3.5, 3.4, W2, C.main);
       
      B.sideRail(46, 134, -10, 9);
      B.trig(78, 26, 124, 50, { wall: 4.8, tx: 100 });
      B.P('M162,24 L170,24 L170,38 L164,40 Z', W2);
      return { xF: L, rail: [46, 134, -33], optX: 112, stock: [0, 3], grip: [38, 22], mag: { x: 176, y: 28, w: 54, slant: true }, hg: [-26, 22], barrelR: 8.4, gasDefault: 'ak', optSide: true, side: null, ownSights: true };
    },
    SHOT(B, P) {  
      if (P.pump) {
         
        B.P('M-8,-14 L6,-22 L204,-22 L204,18 L118,18 L110,24 L54,24 L46,18 L0,18 Z', W1);
        B.L(8, -17, 200, -17, C.fine, .45);
        B.P('M24,-22 L44,-22 L42,-27 L26,-27 Z', W2);  
         
        B.R(84, -14, 78, 17, 1.8, W1, C.main, C.bg);
        B.L(88, -8, 158, -8, C.fine, .45); B.R(136, -12, 18, 6, 1, .45, C.fine);
         
        B.R(116, 13, 58, 5, 1, W2, C.main);
        B.P('M108,22 L115,22 L113,31 L107,30 Z', W2);
        B.trig(54, 24, 106, 43, { wall: 4.8, tx: 78 });
        B.Ci(61, 22, 2.6, W2, C.main);
        [[18, 6, 2.2], [44, 8, 1.8], [190, 6, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
        return { xF: 204, rail: null, optX: 102, stock: [0, -4], grip: null, mag: { x: 204, y: 18, w: 0, tube: true }, hg: null, barrelR: 13.5, gasDefault: null, tubeY: 23, pump: true, ironTop: -22 };
      }
       
      B.P('M0,-12 L12,-22 L206,-22 L212,-15 L212,16 L122,16 L114,23 L58,23 L50,16 L0,16 Z', W1);
      B.L(12, -16, 208, -16, C.fine, .45);
       
      B.P('M10,-22 L38,-22 L36,-33 L28,-33 L26,-28 L18,-28 L16,-33 L12,-33 Z', W1);
      B.Ci(29, -27.5, 3.2, W2, C.main); B.screw(16, -25, 1.5, 'pin');
      B.pica(40, 188, -22, true, false);
       
      B.R(94, -13, 76, 17, 2, W1, C.main, C.bg);
      B.L(98, -6, 166, -6, C.fine, .45);
      B.Ci(146, -5, 5.2, W1, C.main); B.knurl(146, -5, 2.8, 4.8, 36);
      B.Ci(162, 10, 2.8, W2, C.main);
      B.R(106, 12, 60, 4, .8, W2, C.main);  
       
      B.trig(58, 23, 112, 42, { wall: 4.8, tx: 82 });
      B.Ci(65, 21, 2.6, W2, C.main); B.R(108, 19, 8, 4, 1, W2, C.main);
      [[20, 6, 2.2], [50, 8, 1.9], [198, 6, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 212, rail: [40, 188, -30], optX: 108, stock: [0, -2], grip: [18, 16], mag: { x: 212, y: 16, w: 0, tube: true }, hg: null, barrelR: 11.8, gasDefault: null, tubeY: 22 };
    },
    LMG(B) {  
       
      B.P('M-6,-16 L4,-16 L4,-20 L268,-20 L268,18 L214,18 L208,22 L114,22 L108,28 L52,28 L44,20 L-6,20 Z', W1);
      B.L(4, 2, 264, 2, C.fine, .48);
       
      B.P('M20,-20 L24,-31 L212,-31 L218,-23 L218,-20 Z', W1);
      B.L(26, -25, 212, -25, C.fine, .45);
      B.pica(26, 210, -31, true, true);
      B.R(30, -24, 14, 5, 1.2, W2, C.main);  
      B.Ci(213, -24, 3.4, W2, C.main); B.screw(213, -24, 1.5, 'pin');
       
      B.R(120, -18, 82, 11, 1.5, W1, C.main, C.bg);
      B.Ci(136, -12.5, 3.2, W2, C.fine); B.Ci(184, -12.5, 3.2, W2, C.fine);
      B.L(142, -12.5, 178, -12.5, C.fine, .45);
       
      B.R(146, -4, 96, 5.5, 2.2, .48, C.fine);
      B.P('M220,-7 L236,-7 L238,3 L222,3 Z', W1);
      for (let yy = -5; yy <= 1; yy += 2.2) B.L(224, yy, 234, yy, C.fine, .38);
      B.P('M236,-26 L268,-26 L268,-20 L236,-20 Z', W2);
       
      B.Ci(36, 15, 4.6, W2, C.main); B.D('M36,15 L47,10', C.main, 1.6);
      B.trig(54, 28, 104, 46, { wall: 4.8, tx: 75 });
      [[10, -6, 2.2], [12, 12, 2.4], [64, 18, 1.8], [84, 18, 1.8], [254, 10, 2.4]].forEach(([x, y, r]) => B.screw(x, y, r, 'hex'));
      return { xF: 268, rail: [26, 210, -39], optX: 112, stock: [-6, 0], grip: [18, 22], mag: { x: 118, y: 22, w: 88 }, hg: [-24, 16], barrelR: 8.8, gasDefault: 'adj' };
    },
    BULLPUP(B, P) {  
      if (!P.bolt) {
         
        const L = 398;
        B.P(`M0,-28 L142,-28 L152,-24 L${L},-24 L${L},26 L276,26 L266,30 L210,30 L202,26 L166,26 L156,38 L114,38 L112,46 L52,46 L46,58 L8,62 Q0,62 0,52 Z`, W1);
        B.P('M-11,-28 Q-13,-30 -8,-30 L0,-29 L0,62 L-8,62 Q-13,60 -12,52 Z', W1);
        for (let yy = -22; yy <= 54; yy += 6) B.L(-11, yy, -2, yy, C.fine, .42);
        B.P('M4,-28 L138,-28 L134,-33 L10,-33 Z', W2);
        B.L(2, 5, L - 4, 5, C.main, .55);
         
        B.R(40, -18, 68, 17, 1.8, W1, C.main, C.bg);
        B.L(44, -9.5, 104, -9.5, C.fine, .45);
        B.R(32, -16, 7, 13, 1.2, W2, C.main);
        B.Ci(130, 18, 4.6, W2, C.main); B.D('M130,18 L142,13', C.main, 1.7);
        B.P('M44,44 L52,44 L50,57 L43,55 Z', W2);
         
        for (let x = 282; x < L - 24; x += 34) {
          B.R(x, -16, 24, 7.5, 3.2, .5, C.main, '#1E242C');
          B.R(x, 11, 24, 6.5, 2.8, .48, C.fine, '#1E242C');
        }
        B.sideRail(314, 388, -3, 10);
        B.pica(280, 394, 26, false);
        B.R(198, -16, 72, 6, 2.5, .48, C.fine);
        B.P('M248,-19 L264,-19 L266,-9 L250,-9 Z', W1);
        B.Ci(230, 17, 3.2, W2, C.main);
         
        B.P('M144,-24 L156,-52 L372,-52 L382,-24 L360,-24 L352,-41 L176,-41 L168,-24 Z', W1);
        B.pica(156, 372, -52, true, true);
        B.R(160, -57, 16, 5, 1, W2, C.main); B.R(354, -57, 16, 5, 1, W2, C.main);
         
        B.trig(210, 30, 266, 52, { wall: 5.0, tx: 236 });
        [[18, -8, 2.3], [144, 14, 2.3], [274, 14, 2.3], [386, -12, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
        return { xF: L, rail: [156, 372, -60], optX: 258, stock: null, grip: [170, 24], mag: { x: 54, y: 46, w: 56 }, hg: null, hgRails: { top: true, bottom: true, side: true }, underX: 334, sideX: 350, barrelR: 10.6, gasDefault: null, bullpup: true, gripK: 'ak' };
      }
       
      const L = 436;
       
      B.P(`M0,-24 L248,-24 L256,-18 L${L},-18 L${L},12 L258,12 L248,18 L214,18 L202,32 L126,32 L124,38 L58,38 L52,58 L10,66 Q0,66 0,54 Z`, W1);
      B.L(6, 6, 246, 6, C.fine, .48);
       
      B.P('M-18,-26 L0,-24 L0,66 L-15,66 Q-19,64 -19,56 L-19,-20 Q-19,-26 -18,-26 Z', W1);
      B.L(-9, -25, -9, 66, C.fine, .48);
      for (let yy = -18; yy <= 58; yy += 6.5) B.L(-18, yy, -10, yy, C.fine, .4);
      B.P('M36,-24 L148,-24 L144,-32 L42,-32 Z', W1);
       
      B.R(60, -16, 88, 17, 1.8, W1, C.main, C.bg);
      B.L(64, -8, 144, -8, C.fine, .45);
      B.P('M138,-10 L148,-10 L166,8 L158,12 Z', W1);
      B.Ci(165, 11, 6.8, W1, C.main); B.knurl(165, 11, 3.8, 6.3, 30);
       
      B.P('M124,33 L132,33 L206,88 L198,92 Z', W2);
      B.P('M50,36 L58,36 L55,52 L48,50 Z', W2);  
       
      B.P('M320,12 L430,12 L426,29 L326,29 Z', W1);
      B.R(334, 16, 84, 4, 2, .45, C.fine); B.R(336, 22.5, 80, 3.5, 1.7, .45, C.fine);
      B.trig(264, 18, 315, 42, { wall: 4.8, tx: 286 });
       
      B.P('M184,-24 L198,-42 L362,-42 L352,-35 L212,-35 L202,-20 Z', W1);
      B.P('M316,-18 L328,-35 L344,-35 L334,-18 Z', W2);
      B.pica(198, 362, -42, true, true);
       
      B.P('M368,-18 L374,-34 L412,-34 L416,-27 L380,-27 L376,-18 Z', W1);
      B.P(`M${L},-23 L${L + 136},-23 L${L + 136},-15 L${L},-15 Z`, W1);
      B.Ci(L + 132, -19, 4.2, W2, C.main);
      B.P(`M${L + 128},-16 L${L + 18},-13 L${L + 18},-7 L${L + 128},-10 Z`, W1);  
      B.R(L + 10, -15, 10, 10, 1.5, W2, C.main);
      [[18, -10, 2.4], [18, 22, 2.4], [182, 8, 2.2], [244, -8, 2.4], [420, 0, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: L, rail: [198, 362, -50], optX: 278, stock: null, grip: [222, 18], mag: { x: 60, y: 38, w: 62 }, hg: null, hgRails: { top: false, bottom: false, side: false }, barrelR: 11.2, gasDefault: null, bullpup: true, gripK: 'ak' };
    },
    PISTOL(B, P) {  
      const L = P.slide || 186;
      if (P.brace || (P && P.id === 'P365-Flux49')) {
         
        B.P(`M10,-14 L${L - 4},-14 L${L},-10 L${L},11 L10,11 Z`, W1);
        for (let x = 24; x <= 44; x += 4.5) B.L(x, -11, x - 3, 8, C.fine, .45);
        for (let x = L - 34; x <= L - 14; x += 4.5) B.L(x, -11, x - 3, 8, C.fine, .45);
        B.R(78, -14, 38, 10, 1, W2, C.main);
        B.P(`M${L - 12},-19 L${L - 5},-19 L${L - 6},-14 L${L - 12},-14 Z`, W2);
         
        B.P(`M-10,-19 L34,-19 L44,-4 L44,11 L${L + 4},11 L${L + 4},24 L148,24 L158,68 L126,72 L112,26 L48,26 L38,32 L22,94 L-15,94 L-2,28 Q-12,22 -12,12 Z`, W1);
        B.P('M-4,-15 L26,-15 L32,-4 L-4,-4 Z', W2);
        B.pica(-6, 32, -19, true, false);
        B.pica(144, L + 2, 24, false);
        B.P('M120,33 L140,33 L147,63 L128,65 Z', W2);
        B.R(112, 29, 6.5, 12, 1.4, W2, C.main);
        B.P('M125,72 L160,68 L161,74 Q160,77 155,77 L129,80 Q125,80 125,76 Z', W1);
         
        B.trig(48, 26, 110, 47, { wall: 5.2, square: true, flat: true, fLean: 0, bLean: 2, tx: 78 });
        const gp = 'M1,36 L34,37 L20,87 L-11,87 Z';
        B.hatch(gp, 'd'); B.D(gp, C.fine, .45);
        B.P('M-19,92 L25,92 L26,98 L-21,98 Z', W1);
        [[18, 17, 2], [110, 17, 2.0], [146, 17, 1.9]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
        return { xF: L, rail: [-6, 32, -27], optX: 13, optY: -27, stock: [-12, 14], grip: null, mag: { x: -17, y: 98, w: 36, pistol: true }, hg: null, barrelR: 5.2, under: [L - 8, 26], barrelY: 0, pistol: true };
      }
      if (P && P.id === 'FN-57 Mk5') {
         
        B.P(`M0,-15 L${L - 8},-15 L${L},-8 L${L},12 L0,12 Z`, W1);
        B.L(4, -10.5, L - 6, -10.5, C.fine, .45);
        for (let x = 10; x <= 32; x += 7) B.R(x, -11, 4.2, 20, 1, .48, C.fine);
        for (let x = L - 44; x <= L - 18; x += 7) B.R(x, -8, 4.2, 17, 1, .48, C.fine);
        B.L(36, -15, 78, -15, C.main, .8); B.L(36, -12, 78, -12, C.fine, .45);
        B.R(L * .46, -15, 48, 12, 1, W1, C.main, C.bg);
        B.P('M6,-15 L20,-15 L19,-22 L8,-22 Z', W1);
        B.P(`M${L - 16},-15 L${L - 7},-15 L${L - 8},-22 L${L - 15},-22 Z`, W1);
         
        const a = L * .25, gh = 96;
        B.P(`M-8,12 L${L - 3},12 L${L - 3},24 L${L * .53},24 L${L * .50},26 L${a},26 L${a - 2},28 L${a - 18},91 Q${a - 19},96 ${a - 25},96 L-15,96 Q-21,95 -19,88 L-4,26 Q-12,21 -12,16 Q-12,12 -8,12 Z`, W1);
        for (let x = 128; x < L - 12; x += 14) B.R(x, 20.5, 7, 3.5, .5, .45, C.fine);
        B.R(84, 14, 14, 5, 1.5, W2, C.main); B.L(88, 14, 94, 11, C.main, 1.3);
        B.R(52, 13, 22, 4, 1, W2, C.main); B.R(112, 14.5, 9, 4.5, 1, W2, C.main);
         
        B.trig(a - 1, 26, L * .53, 49, { wall: 5.4, square: true, fLean: 1, bLean: 2, tx: L * .36 });
        const gp = `M1,33 L${a - 8},35 L${a - 22},88 L-12,88 Z`;
        B.hatch(gp, 'd'); B.D(gp, C.fine, .46);
        for (let yy = 37; yy <= 84; yy += 6.5) B.L(a - 6 - (yy - 32) * .26, yy, a - 1 - (yy - 32) * .26, yy, C.fine, .4);
        B.R(a - 11, 28, 7, 8, 1.2, W2, C.main);
        B.Ci(-14, gh - 5, 1.8, .45, C.fine);
        return { xF: L, rail: [36, 78, -15], optX: 57, optY: -15, stock: null, grip: null, mag: { x: -16, y: gh, w: 40, pistol: true }, hg: null, barrelR: 5, under: [152, 26], barrelY: 0, pistol: true };
      }
       
      B.P(`M0,-14 L${L - 7},-14 Q${L},-14 ${L},-7 L${L},7 Q${L},12 ${L - 5},12 L0,12 Z`, W1);
      B.L(2, -11, L - 6, -11, C.fine, .45);
      for (let x = 8; x <= 28; x += 3.8) B.L(x, -10, x, 9.5, C.fine, .48);
      for (let x = L - 28; x <= L - 13; x += 3.8) B.L(x, -10, x, 9.5, C.fine, .45);
      B.R(L * .42, -14, 38, 12, .8, W1, C.main, C.bg);
      B.R(L * .42 - 14, -5, 14, 3.4, .6, W2, C.fine);
      B.P('M6,-14 L20,-14 L19,-20 L7,-20 Z', W1);
      B.P(`M${L - 14},-14 L${L - 7},-14 L${L - 8},-20 L${L - 13},-20 Z`, W1);
      const a = L * .26, gh = 86;
      B.P(`M-6,12 L${L - 3},12 L${L - 3},23 L${L * .59},23 L${L * .56},25 L${a},25 L${a - 2},27 L${a - 16},81 Q${a - 17},86 ${a - 23},86 L-12,86 Q-18,85 -16,78 L-4,25 Q-10,20 -10,16 Q-10,12 -6,12 Z`, W1);
      B.R(44, 12.5, 17, 4, .8, W2, C.main); B.R(80, 15, 5, 6, .8, W2, C.main);
      B.screw(52, 18.5, 1.6, 'pin'); B.screw(70, 17.5, 1.6, 'pin');
      B.trig(a - 1, 25, L * .57, 47, { wall: 5.2, square: true, serr: true, blade: true, fLean: 1, bLean: 2, tx: L * .41 });
      const gp = `M0,33 L${a - 8},35 L${a - 21},78 L-10,78 Z`;
      B.hatch(gp, 'd'); B.D(gp, C.fine, .48);
      B.R(a - 10, 27, 7, 8, 1.2, W2, C.main);
      B.screw(-3, 25, 1.5, 'pin');
      return { xF: L, rail: [22, 62, -14], optX: 42, optY: -14, stock: null, grip: null, mag: { x: -13, y: gh, w: 34, pistol: true }, hg: null, barrelR: 5, under: [L - 20, 25], barrelY: 0, pistol: true };
    },
    REVOLVER(B) {  
      B.P('M-2,-20 L124,-20 L124,20 L90,20 L84,27 L48,27 L36,20 L-8,20 Q-14,4 -2,-20 Z', W1);
      B.D('M44,16 L44,20 L88,20 L96,16', C.main, .65);
      B.D('M4,18 Q8,-4 38,-12 L38,18', C.fine, .5);
      [[12, 13], [32, 15], [34, -6]].forEach(([sx, sy]) => B.screw(sx, sy, 1.7, 'slot'));
      B.P('M-3,-16 L-15,-30 Q-11,-35 -2,-29 L11,-20 Z', W1);
      for (let i = 0; i < 4; i++) B.L(-13 + i * 2.2, -31 + i * .8, -10 + i * 2.2, -27 + i * .8, C.fine, .4);
      B.P('M8,-20 L38,-20 L36,-26 L10,-26 Z', W1); B.screw(15, -23, 1.6, 'slot');
      B.P('M16,-9 L33,-9 Q36,-9 36,-4 Q36,0 32,0 L18,0 Z', W1);
      B.hatch('M18,-8 L30,-8 L30,-1 L18,-1 Z', 'k');
      B.R(41, -15, 3, 28, .6, W2, C.main);
      B.P('M44,-17.5 L116,-17.5 L116,15.5 L44,15.5 Z', W1);
      [-11.5, 0, 11.5].forEach(yy => {
        B.P(`M50,${yy - 2.6} L98,${yy - 2.6} Q106,${yy - 2.6} 106,${yy} Q106,${yy + 2.6} 98,${yy + 2.6} L50,${yy + 2.6} Z`, W2);
      });
      [-5.8, 5.8].forEach(yy => {
        B.R(52, yy - 1.6, 8, 3.2, 1.6, .48, C.main);
        B.L(48, yy, 114, yy, C.hid, .35);
      });
       
      B.trig(48, 27, 87, 50, { wall: 5.0, round: true, fLean: 1, bLean: 2, tx: 65 });
       
      B.P('M-6,20 L32,20 Q30,30 25,40 Q20,46 24,53 Q19,60 22,68 Q17,75 19,82 L14,98 Q11,104 0,104 L-19,100 Q-26,97 -23,85 L-11,40 Q-13,26 -6,20 Z', W1);
      const rgp = 'M-4,32 L19,34 L9,93 L-15,90 Z';
      B.D(rgp, C.fine, .48); B.hatch(rgp, 'd');
      B.Ci(3, 46, 4.2, W2, C.main); B.Ci(3, 46, 1.8, .42, C.fine);
      return { xF: 124, rail: null, optX: 196, stock: null, grip: null, mag: null, hg: null, barrelR: 9, revolver: true };
    },
     
    P90(B) {
      B.P('M0,-20 L256,-20 L270,-8 L270,16 L246,16 L236,64 L208,64 L198,28 L164,28 L156,56 L132,56 L124,28 L76,28 L66,64 L28,64 Q0,64 0,46 Z');
       
      B.P('M16,18 L66,18 L58,50 L22,50 Q12,50 12,38 Z', W2);
      B.P('M128,18 L156,18 L150,44 L132,44 Z', W2);
      B.P('M168,28 L194,28 L188,52 L172,52 Z', W2);
       
      B.P('M24,-34 L228,-34 L228,-20 L24,-20 Z', W1);
      for (let x = 44; x < 216; x += 14) B.L(x, -33, x, -21, C.fine, .4);
      B.R(202, -31, 20, 8, 2, W2, C.main);
       
      B.P('M178,-50 L250,-50 L258,-20 L170,-20 Z', W1);
      B.pica(180, 248, -50, true, false);
      B.sideRail(236, 266, -12, 10);
      B.R(-8, -22, 10, 86, 3, W1);
      B.D('M152,20 Q158,28 152,36', C.main, 1.4);
      [[18, 0, 2.2], [244, 0, 2.2], [116, 4, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 270, rail: [180, 248, -58], optX: 214, stock: null, grip: null, mag: { x: 24, y: -34, w: 204, p90Top: true }, hg: null, hgRails: { top: false, bottom: false, side: true }, sideX: 252, barrelR: 6.2, gasDefault: null, bullpup: true };
    },
     
    AUG(B) {
      B.P('M0,-22 L316,-22 L322,-10 L322,18 L244,18 L236,30 L178,30 L170,18 L140,18 L136,42 L10,58 Q0,58 0,44 Z');
       
      B.P('M186,18 L234,18 L228,58 L194,58 Q186,58 186,48 Z', W1);
      B.P('M272,18 L296,18 L292,82 Q290,90 282,90 L276,90 Q268,90 268,82 Z', W1);
       
      B.R(52, -12, 54, 14, 1.5, W2, C.main);
      B.R(-10, -26, 12, 86, 3, W1);
       
      B.P('M124,-34 L306,-34 L310,-22 L120,-22 Z', W1);
      B.pica(126, 304, -34, true, true);
      B.sideRail(260, 314, -10, 10);
       
      B.P('M322,-20 L346,-20 L346,12 L322,12 Z', W1);
      B.D('M210,18 Q216,28 210,36', C.main, 1.4);
      [[24, 0, 2.4], [148, -2, 2.4], [308, 2, 2.4]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 322, rail: [126, 304, -42], optX: 210, stock: null, grip: null, mag: { x: 82, y: 42, w: 46 }, hg: null, hgRails: { top: false, bottom: false, side: true }, sideX: 292, barrelR: 7.5, gasDefault: null, bullpup: true };
    },
     
    PPSH(B) {
      B.P('M0,-14 L188,-14 L188,20 L132,20 L126,28 L76,28 L66,20 L0,20 Z');
      B.R(66, -10, 62, 12, 1.5, W2, C.main);
      B.D('M76,28 L78,42 Q80,46 86,46 L122,46 L126,30', C.main, 2); B.D('M76,28 L78,42 Q80,46 86,46 L122,46 L126,30', C.bg, .8);
      B.D('M102,28 Q106,35 102,40', C.main, 1.3);
      [[14, 4, 2.2], [176, 4, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      B.P('M40,-18 L70,-18 L68,-26 L44,-26 Z', W2);
      return { xF: 188, rail: null, optX: 98, stock: [0, 4], grip: null, mag: { x: 136, y: 20, w: 42 }, hg: [-16, 16], barrelR: 6.8, gasDefault: null, side: [98, -4] };
    },
     
    SKS(B) {
      B.P('M0,-14 L232,-14 L232,18 L142,18 L138,24 L94,24 L86,18 L0,18 Z');
      B.P('M78,-14 L160,-14 L160,-2 L78,-2 Z', W2);
      B.L(82, -8, 156, -8, C.fine, .5);
      B.D('M152,-8 L164,-12 L166,-4 L152,-4', C.main, 1.4);
      B.D('M94,24 L96,36 Q98,40 104,40 L132,40 L138,26', C.main, 2); B.D('M94,24 L96,36 Q98,40 104,40 L132,40 L138,26', C.bg, .8);
      B.D('M114,24 Q118,31 114,36', C.main, 1.3);
      [[18, 2, 2.2], [218, 2, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 232, rail: null, optX: 118, stock: [0, 4], grip: null, mag: { x: 148, y: 18, w: 48 }, hg: [-14, 16], barrelR: 7.5, gasDefault: 'ak', side: [118, -4] };
    },
     
    VAL(B) {
      const r = REC.AK(B, { recLen: 224 });
       
      const x0 = r.xF, sl = 268, sr = 16;
      B.P(`M${x0},${-sr} L${x0 + sl - 4},${-sr} Q${x0 + sl},${-sr} ${x0 + sl},${-sr + 4} L${x0 + sl},${sr - 4} Q${x0 + sl},${sr} ${x0 + sl - 4},${sr} L${x0},${sr} Z`, W1);
      B.H(x0, 0, x0 + sl, 0);
      for (let xx = x0 + 185; xx < x0 + sl - 20; xx += 14) B.DH(`M${xx},${-sr + 4} L${xx + 8},0 L${xx},${sr - 4}`);
       
      B.P(`M${x0 + sl - 24},${-sr} L${x0 + sl - 12},${-sr} L${x0 + sl - 14},${-sr - 16} L${x0 + sl - 22},${-sr - 16} Z`, W2);
      B.L(x0 + sl - 18, -sr - 16, x0 + sl - 18, -sr - 20, C.main, 1.2);
      return Object.assign(r, { hg: [-18, 18], gasDefault: null, integralTubeEnd: x0 + sl });
    },
     
    FAL(B) {
      B.P('M0,-20 L236,-20 L236,16 L186,16 L176,56 L128,56 L124,20 L62,20 L52,28 L38,28 Q26,28 20,20 L0,20 Z');
      B.pica(0, 236, -20, true, true);
      B.R(106, -12, 62, 13, 1.2, W1);
      B.trig(52, 28, 124, 44, { wall: 4.8, tx: 82 });
      [[14, 2, 2.4], [224, 2, 2.4], [190, 6, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      B.DH('M130,20 L174,20 L174,56 L130,56');
      return { xF: 236, rail: [0, 236, -28], optX: 118, stock: [0, 0], grip: [22, 20], mag: { x: 128, y: 56, w: 48 }, hg: [-20, 16], barrelR: 8.6, gasDefault: 'low' };
    },
     
    SAIGA(B) {
      const r = REC.AK(B, { recLen: 252 });
      B.R(r.mag.x - 4, 26, r.mag.w + 8, 12, 1.5, W1);
      return Object.assign(r, { barrelR: 12.2, mag: { x: r.mag.x - 4, y: 38, w: r.mag.w + 8 } });
    },
     
    EBR(B) {
      B.P('M0,-10 L292,-10 L292,16 L204,16 L196,26 L136,26 L130,16 L76,16 L66,24 L50,24 Q38,24 32,16 L0,16 Z');
      B.P('M12,-26 L292,-26 L292,-10 L12,-10 Z', W1);
      B.pica(16, 290, -26, true, true);
      B.R(128, -20, 74, 14, 1.5, W2, C.main);
      B.trig(66, 24, 130, 40, { wall: 4.8, tx: 94 });
      [[20, 2, 2.4], [278, 2, 2.4], [218, 4, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'hex'));
      return { xF: 292, rail: [16, 290, -34], optX: 152, stock: [0, 0], grip: [34, 16], mag: { x: 138, y: 26, w: 54 }, hg: [-22, 16], barrelR: 9.2, gasDefault: null };
    }
  };

  

  const GUNS = {};
   
  const GH = {
    slot(B, x, y, w, h) { B.R(x, y, w, h, Math.min(w, h) / 2, .5, C.main); },
    slots(B, x1, x2, y, w, h, gap) { for (let x = x1; x + w <= x2 + .01; x += w + gap) GH.slot(B, x, y, w, h); },
    serr(B, x1, x2, y1, y2, step = 3.2, lean = 0) { for (let x = x1; x <= x2 + .01; x += step) B.L(+x.toFixed(2), y1, +(x + lean).toFixed(2), y2, C.fine, .45); },
    hserr(B, y1, y2, x1, x2, step = 3.2) { for (let y = y1; y <= y2 + .01; y += step) B.L(x1, +y.toFixed(2), x2, +y.toFixed(2), C.fine, .42); },
    pin(B, x, y, r = 1.8) { B.screw(x, y, r, 'pin'); },
    hex(B, x, y, r = 2.2) { B.screw(x, y, r, 'hex'); },
    edge(B, d, w = .5) { B.D(d, C.fine, w); },
    shade(B, d) { B.hatch(d, 'h'); },
    stip(B, d) { B.hatch(d, 'd'); B.D(d, C.fine, .4); },
    knurl(B, d) { B.hatch(d, 'k'); B.D(d, C.fine, .4); },
    qd(B, x, y, r = 4.2) { B.Ci(x, y, r, W2, C.main); B.Ci(x, y, r * .5, .4); },
    back(B, geo, ctx, fns) {
      for (const sl of ['stock', 'grip', 'mag']) {
        const v = ctx.V(sl);
        const ok = ctx.isDefault(sl) || (sl === 'mag' && fns.mag && (fns.magOk ? fns.magOk(v) : (v.k !== 'drum' && v.k !== 'dual')));
        if (fns[sl] && ok) fns[sl]();
        else ctx['gen' + sl[0].toUpperCase() + sl.slice(1)]();
      }
    },
    front(B, geo, ctx, fn) {
      if (!ctx.isDefault('barrel') || !ctx.isDefault('handguard') || !ctx.isDefault('gas')) return ctx.genFront();
      const muz = (x, own) => (own && ctx.isDefault('muzzle')) ? own(x) : ctx.gen.drawMuzzle(B, x, ctx.V('muzzle'), ctx.calKind);
      return fn(muz);
    },
     
    barrel(B, x0, x1, r, step) {
      const s = step || 0;
      B.P(`M${x0},${-r - s} L${x0 + 14},${-r - s} L${x0 + 18},${-r} L${x1},${-r} L${x1},${r} L${x0 + 18},${r} L${x0 + 14},${r + s} L${x0},${r + s} Z`);
      B.L(x1 - 3, -r, x1 - 3, r, C.fine, .45);
      B.anchor('barrel', x0 + (x1 - x0) * .7, r);
    },
     
    pmag(B, x, y, w, n, curve) {
      const len = n <= 10 ? 52 : n <= 20 ? 84 : 124, c = curve == null ? 1 : curve;
      const bx = 22 * c, x2 = x + w;
      B.P(`M${x},${y} L${x2},${y} L${x2 + 1},${y + len * .3} Q${x2 + 4},${y + len * .78} ${x2 + bx},${y + len} L${x + bx + 4},${y + len + 8} Q${x + 3},${y + len * .74} ${x},${y + len * .28} Z`);
       
      [.36, .66].forEach(t => { for (let i = 0; i < 4; i++) { const tt = t + i * .028; B.D(`M${(x + 3 + bx * tt * tt * .9).toFixed(1)},${(y + len * tt + 4 * tt).toFixed(1)} L${(x2 - 12 + bx * tt * tt * .92).toFixed(1)},${(y + len * tt).toFixed(1)}`, C.fine, .45); } });
       
      B.R(x2 - 10, y + 10, 5, len * .5, 2.5, .45, C.fine);
      for (let i = 1; i < 5; i++) B.L(x2 - 10, y + 10 + i * len * .1, x2 - 5, y + 10 + i * len * .1, C.fine, .3);
       
      B.P(`M${x + bx + 1},${y + len + 4} L${x2 + bx + 3},${y + len - 6} L${x2 + bx + 5},${y + len + 2} L${x + bx + 4},${y + len + 13} Z`, W1);
      B.L(x + 4, y + 6, x2 - 14, y + 6, C.fine, .4);
      B.anchor('mag', x + w / 2 + bx * .5, y + len * .7);
    }
  };

   
  GUNS['MCX Spear-LT'] = {
    rec(B) {
       
      B.P('M0,-22 L202,-22 L202,12 L4,12 Q0,12 0,8 Z', W1);
      B.L(0, 11.2, 202, 11.2, C.main, .55);
      B.P('M52,-14 L72,-14 L74,-3 L58,3 Q51,4 50,-3 L50,-10 Z', W2);
      B.Ci(53, -5, 4.4, W1, C.main); B.Ci(53, -5, 2.2, .42, C.fine);
      B.P('M76,-15 L90,-15 L90,2 L80,2 L73,-4 L73,-10 Z', W1);
      B.D('M80,-15 L80,2 M73,-10 L80,-6', C.fine, .45);
      B.R(92, -14, 58, 13, 1.6, W1, C.main, C.bg);
      B.L(95, -10, 147, -10, C.fine, .42); B.L(95, -4, 147, -4, C.fine, .4);
      for (let tx = 98; tx <= 119; tx += 3.5) B.L(tx, -9.5, tx, -4.5, C.fine, .42);
      B.R(94, 0, 54, 9.2, 1.2, W1, C.main, C.bg);
      B.R(97, 2, 48, 5.2, 0.8, .45, C.fine, 'none');
      B.R(116, -0.8, 10, 5.0, 0.8, W2, C.main, C.bg);
      B.L(93, 10.4, 149, 10.4, C.main, .95);
       
      B.R(158, -17, 36, 4, 2, .45, C.fine);
      B.P('M186,-22 L202,-22 L202,-12 L190,-12 Z', W2);
      GH.pin(B, 14, -4, 2); GH.pin(B, 194, 6, 2);
       
      B.P('M6,12 L176,12 L176,22 L170,24 L170,62 Q170,66 166,66 L116,66 Q112,66 112,62 L112,30 L58,30 L48,36 L36,36 Q26,36 20,30 L10,30 Q6,28 6,22 Z', W1);
      B.P('M108,59 L174,59 L176,69 L106,69 Z', W2);
      GH.edge(B, 'M115,32 L115,58 M167,25 L167,58');
      B.trig(48, 36, 113, 53, { wall: 4.8, yr: 38, round: true, tx: 76 });
      B.Ci(36, 20, 4.6, W2, C.main); B.D('M36,20 L48,14', C.main, 1.7);
      B.D('M103,14 L125,14 Q128,14 128,18 L128,25 Q128,28 124,28 L104,28', C.fine, .52);
      B.R(111, 16.5, 11, 8, 2.8, W2, C.main);
      for (let rx = 114; rx <= 119; rx += 2.5) B.L(rx, 18, rx, 23, C.fine, .38);
      B.P('M148,30 L160,30 L160,46 L154,50 L148,46 Z', W2); GH.serr(B, 150, 158, 33, 44, 2.6);
      GH.pin(B, 16, 18, 2.4); GH.pin(B, 64, 22, 1.7); GH.pin(B, 86, 22, 1.7);
       
      B.P('M-14,-16 L2,-16 L2,22 L-14,22 Z', W1); B.Ci(-6, 13, 4, W2, C.main); GH.pin(B, -6, 13, 1.6);
      GH.serr(B, -12, 0, -13, -5, 3);
      B.pica(0, 202, -22, true, true);
      return { xF: 202, rail: [0, 442, -30], optX: 108, stock: [-14, 2], grip: [20, 30], mag: { x: 116, y: 66, w: 50 }, hg: [-22, 18], barrelR: 7.2, gasDefault: 'low', hgOverlap: 0 };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -14;
          B.R(x - 16, -13, 16, 26, 2, W1);
          B.P(`M${x - 16},-12 L${x - 178},-15 L${x - 178},-5 L${x - 16},-2 Z`, W1);
          B.P(`M${x - 16},8 L${x - 178},50 L${x - 178},40 L${x - 16},-1 Z`, W1);
          B.P(`M${x - 102},-6 L${x - 90},-6 L${x - 90},26 L${x - 102},26 Z`, W2);
          GH.qd(B, x - 96, 10, 3.4);
          B.P(`M${x - 188},-17 L${x - 177},-17 L${x - 177},54 L${x - 188},54 Q${x - 190},52 ${x - 190},46 L${x - 190},-11 Z`, W1);
          GH.hserr(B, -12, 48, x - 188, x - 181, 5.5);
          B.anchor('stock', x - 110, 18);
        },
        grip() { drawGrip(B, 20, 30, { k: 'moe', _id: 'gp_k2' }); },
        mag() { drawMag(B, { x: 116, y: 66, w: 50 }, { k: 'stanag', n: ctx.V('mag').n || 30 }); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 202, x1 = 442, mx = 480;
        GH.barrel(B, x0, mx, 7.2, 1.2);
         
        B.P(`M${x0},-22 L${x1 - 4},-22 L${x1},-16 L${x1},12 L${x1 - 6},18 L${x0},18 Z`, W1);
        B.pica(x0, x1 - 4, -22, true);
        GH.edge(B, `M${x0},-14 L${x1 - 2},-14`); GH.edge(B, `M${x0 + 18},13 L${x1 - 8},13`);
        GH.slots(B, x0 + 26, x1 - 36, -9, 22, 5, 8); GH.slots(B, x0 + 26, x1 - 36, 2, 22, 5, 8);
        B.R(x1, -16, 10, 7, 1, W2, C.main);  
        B.P(`M${x1 - 6},18 L${x1 - 18},18 L${x1 - 16},23 L${x1 - 6},21 Z`, W2);
        GH.hex(B, x0 + 9, -4, 2.2); GH.hex(B, x0 + 9, 7, 2.2); GH.qd(B, x1 - 14, 0, 3.6);
        B.H(x0, -7.2, x1, -7.2); B.H(x0, 7.2, x1, 7.2);
        B.anchor('handguard', x0 + 120, 18); B.anchor('gas', x1 + 4, -14);
        const endX = muz(mx, x => {  
          B.P(`M${x},-10.5 L${x + 15},-10.5 L${x + 15},10.5 L${x},10.5 Z`, W1);
          GH.knurl(B, `M${x + 2},-9 L${x + 13},-9 L${x + 13},9 L${x + 2},9 Z`);
          B.P(`M${x + 15},-9 L${x + 48},-9 L${x + 48},-5 L${x + 19},-5 L${x + 19},5 L${x + 48},5 L${x + 48},9 L${x + 15},9 Z`, W1);
          B.P(`M${x + 19},-2 L${x + 48},-2 L${x + 48},2 L${x + 19},2 Z`, W2);
          B.anchor('muzzle', x + 26, -10.5); return x + 48;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 18, top: -22 } };
      });
    }
  };

   
  const AKX = {
     
    body(B, o) {
      const L = o.L, magX = o.magX, magW = o.magW, mx2 = magX + magW;
      const tgX2 = magX - 8, tgX1 = tgX2 - 56, gripX = tgX1 - 30;
      B.P(`M0,-14 L${L},-14 L${L},24 L${mx2 + 6},24 L${mx2 + 3},30 L${magX - 3},30 L${magX - 5},24 L${gripX + 36},24 L${gripX + 32},29 L${gripX - 2},29 L${gripX - 8},24 L0,24 Z`);
      GH.edge(B, `M2,20 L${L - 2},20`);
       
      [[L - 14, -6], [L - 14, 8], [L - 24, 1], [10, 2], [18, 10]].forEach(([x, y]) => GH.pin(B, x, y, 1.6));
       
      B.P(`M${magX + 4},4 L${mx2 - 8},4 L${mx2 - 12},14 L${magX + 8},14 Z`, .5); GH.shade(B, `M${magX + 6},6 L${mx2 - 10},6 L${mx2 - 13},12 L${magX + 9},12 Z`);
       
      GH.pin(B, tgX1 + 10, 12, 1.9); GH.pin(B, tgX1 + 30, 12, 1.9); B.D(`M${tgX1 + 8},6 L${tgX1 + 34},6`, C.fine, .6);
       
      B.trig(tgX1, 24, tgX2, 44, { wall: 4.6, tx: tgX1 + 24 });
      B.D(`M${tgX2 - 1},34 L${tgX2 + 6},34 L${tgX2 + 6},24`, C.main, 1.6);
       
      B.P(`M${magX - 8},24 L${magX - 2},24 L${magX - 2},36 L${magX - 8},38 Z`, W2);
      return { tgX1, tgX2, gripX };
    },
     
    selector(B, L, kind) {
      const sx = 22, ex = L * .62;
      B.P(`M${sx},-10 L${ex},-10 L${ex + 6},-6 L${ex},-2 L${sx + 30},-2 L${sx + 26},6 L${sx},6 Z`, W1);
      if (kind === 'tab') B.P(`M${sx + 22},6 L${sx + 34},6 L${sx + 30},16 L${sx + 22},16 Z`, W2);
      GH.edge(B, `M${sx + 4},-6 L${ex - 2},-6`); B.Ci(sx + 6, 0, 3.4, W2, C.main); GH.pin(B, sx + 6, 0, 1.3);
       
      B.R(ex + 4, -13, L - ex - 30, 9, 1, W2, C.main);
      B.P(`M${L - 34},-12 L${L - 26},-12 L${L - 24},-22 Q${L - 22},-27 ${L - 16},-26 L${L - 14},-24 L${L - 18},-12 L${L - 20},-6 L${L - 34},-6 Z`, W1);
      GH.serr(B, L - 23, L - 16, -25, -21, 2.2);
    },
     
    cover74(B, L) {
      B.P(`M-6,-14 L-6,-20 L4,-22 L10,-31 L${L - 4},-31 L${L - 2},-14 Z`, W1);
      for (let x = 30; x < L - 20; x += 34) B.D(`M${x},-30 L${x + 18},-30`, C.fine, .5);
      GH.edge(B, `M10,-24 L${L - 6},-24`); B.R(-10, -20, 8, 8, 1.6, W2, C.main);
    },
     
    rearSight(B, x) {
      B.P(`M${x},-14 L${x + 36},-14 L${x + 36},14 L${x},14 Z`, W1);
      B.L(x + 12, -14, x + 12, 14, C.fine, .45); GH.pin(B, x + 18, 2, 1.6);
      B.P(`M${x},-14 L${x + 36},-14 L${x + 36},-24 L${x + 28},-30 L${x + 4},-30 L${x},-24 Z`, W1);
      B.P(`M${x + 2},-30 L${x + 32},-36 L${x + 34},-32 L${x + 6},-28 Z`, W2); B.R(x + 28, -40, 6, 6, 1, W2, C.main);
      GH.serr(B, x + 8, x + 26, -34.5, -32, 3, 0);
      B.P(`M${x + 28},-30 L${x + 36},-30 L${x + 36},-26 L${x + 28},-26 Z`, .5);
    },
     
    gasFront(B, gx, r) {
      B.P(`M${gx},-24 L${gx + 26},-24 L${gx + 30},-18 L${gx + 30},${r + 2} L${gx},${r + 2} Z`, W1);
      GH.pin(B, gx + 8, -18, 1.4); B.R(gx + 3, -22, 6, 8, 1, .45, C.fine);
      B.P(`M${gx + 6},${r + 2} L${gx + 22},${r + 2} L${gx + 20},${r + 9} L${gx + 8},${r + 9} Z`, W2);
    },
    frontSight(B, fx, r) {
      B.P(`M${fx},${-r - 1} L${fx + 26},${-r - 1} L${fx + 26},${r + 2} L${fx},${r + 2} Z`, W1);
      B.P(`M${fx + 6},${-r - 1} L${fx + 8},${-r - 24} Q${fx + 13},${-r - 28} ${fx + 18},${-r - 24} L${fx + 20},${-r - 1} Z`, W1);
      B.L(fx + 13, -r - 3, fx + 13, -r - 21, C.main, 1.2);
      B.P(`M${fx + 4},${r + 2} L${fx + 14},${r + 2} L${fx + 12},${r + 14} L${fx + 6},${r + 14} Z`, W2); B.Ci(fx + 9, r + 10, 2, .4);
    },
     
    brake74(B, x) {
      B.P(`M${x},-9 L${x + 12},-9 L${x + 14},-10.5 L${x + 58},-10.5 L${x + 60},-8 L${x + 60},8 L${x + 58},10.5 L${x + 14},10.5 L${x + 12},9 L${x},9 Z`);
      B.R(x + 20, -7, 12, 7, 3.5, .5, C.main); B.R(x + 38, -7, 12, 7, 3.5, .5, C.main);
      B.P(`M${x + 54},-10.5 L${x + 60},-10.5 L${x + 60},-3 L${x + 54},-3 Z`, .5); GH.edge(B, `M${x + 14},-10.5 L${x + 14},10.5`);
      B.anchor('muzzle', x + 30, -10.5); return x + 60;
    },
     
    brake12(B, x) {
      B.P(`M${x},-10 L${x + 8},-10 L${x + 10},-12 L${x + 56},-12 L${x + 62},-8 L${x + 62},8 L${x + 56},12 L${x + 10},12 L${x + 8},10 L${x},10 Z`);
      for (let i = 0; i < 3; i++) B.P(`M${x + 16 + i * 13},-9 L${x + 24 + i * 13},-9 L${x + 22 + i * 13},5 L${x + 14 + i * 13},5 Z`, .5);
      GH.knurl(B, `M${x + 1},-9 L${x + 8},-9 L${x + 8},9 L${x + 1},9 Z`);
      B.anchor('muzzle', x + 30, -12); return x + 62;
    },
     
    grip(B, gx, gy, kind) {
      drawGrip(B, gx, gy, { k: kind === 'plum' ? 'wood' : 'ak' });
    },
     
    mag545(B, x, y, w, n) {
      drawMag(B, { x, y, w }, { k: 'ak', n: n || 30 });
    }
  };

   
  GUNS['AK-12M2'] = {
    rec(B) {
      const L = 246;
      const t = AKX.body(B, { L, magX: L - 96, magW: 54 });
       
      B.P(`M-4,-14 L-4,-22 L8,-31 L${L - 22},-31 L${L - 22},-14 Z`, W1);
      GH.edge(B, `M14,-25 L${L - 26},-25`); B.R(-8, -22, 10, 10, 2, W2, C.main);
       
      B.P(`M${L - 22},-32 L${L},-32 L${L},24 L${L - 22},24 Z`, W1); GH.edge(B, `M${L - 11},-31 L${L - 11},22`);
      B.Ci(L - 16, -24, 2.4, W2, C.main);
      AKX.selector(B, L, 'tab');
       
      B.P(`M${L - 104},20 L${L - 96},20 L${L - 94},30 L${L - 102},30 Z`, W2);
       
      B.P('M18,-31 L46,-31 L44,-38 L20,-38 Z', W1); B.R(28, -44, 8, 6, 1.4, W2, C.main); B.Ci(32, -41, 1.4, .4);
       
      B.P('M-14,-16 L2,-16 L2,22 L-14,22 Z', W1); B.Ci(-6, 14, 4, W2, C.main); GH.pin(B, -6, 14, 1.5); GH.serr(B, -12, 0, -13, -4, 3);
      return { xF: L, rail: null, optX: L * .5, stock: [-14, 2], grip: [t.gripX, 29], mag: { x: L - 96, y: 30, w: 54 }, hg: [-29, 26], barrelR: 8.5, gasDefault: 'ak', side: [L * .52, -8] };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -14;
          B.R(x - 62, -10, 62, 18, 3, W1); for (let i = 0; i < 4; i++) B.Ci(x - 52 + i * 12, -1, 1.8, .45);
          B.P(`M${x - 50},-15 L${x - 174},-17 Q${x - 182},-17 ${x - 182},-9 L${x - 182},46 Q${x - 182},54 ${x - 174},54 L${x - 160},54 L${x - 94},20 Q${x - 86},16 ${x - 74},16 L${x - 50},14 Z`);
          B.P(`M${x - 166},-17 L${x - 68},-16 L${x - 68},-25 L${x - 160},-28 Q${x - 166},-28 ${x - 166},-22 Z`, W2);
          GH.serr(B, x - 156, x - 78, -25.5, -18.5, 8);
          B.P(`M${x - 162},7 L${x - 122},7 Q${x - 114},7 ${x - 120},14 L${x - 152},33 Q${x - 162},38 ${x - 162},29 Z`, W2);
          GH.qd(B, x - 86, 5, 3.8); B.R(x - 192, -18, 10, 74, 3, W1); GH.hserr(B, -12, 50, x - 190, x - 184, 5);
          B.anchor('stock', x - 122, 24);
        },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'ak12'); },
        mag() { AKX.mag545(B, geo.mag.x, geo.mag.y, geo.mag.w, ctx.V('mag').n || 30); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 8.5, mx = x0 + 330, gx = x0 + 214;
        GH.barrel(B, x0, mx, r, 1);
         
        B.P(`M${x0},-32 L${x0 + 206},-32 L${x0 + 210},-26 L${x0 + 210},18 Q${x0 + 206},26 ${x0 + 196},26 L${x0 + 10},26 L${x0},24 Z`);
        B.pica(x0 + 4, x0 + 204, -32, true);
        GH.edge(B, `M${x0 + 4},-22 L${x0 + 206},-22`); GH.edge(B, `M${x0 + 8},18 L${x0 + 200},18`);
        GH.slots(B, x0 + 22, x0 + 190, -16, 24, 5, 10); GH.slots(B, x0 + 22, x0 + 190, 6, 24, 5, 10);
        GH.serr(B, x0 + 18, x0 + 196, -8, 2, 6, -3);
        GH.shade(B, `M${x0 + 10},18 L${x0 + 200},18 Q${x0 + 200},24 ${x0 + 192},24 L${x0 + 10},24 Z`);
        GH.hex(B, x0 + 8, -28, 1.8);
        B.H(x0, -r, x0 + 210, -r); B.H(x0, r, x0 + 210, r); B.H(x0 + 10, -16, gx, -16);
         
        B.P(`M${x0 + 210},-22 L${gx},-22 L${gx},-11 L${x0 + 210},-11 Z`, W1);
        B.P(`M${gx},-24 L${gx + 24},-24 L${gx + 32},-12 L${gx + 32},${r + 3} L${gx},${r + 3} Z`, W1); GH.pin(B, gx + 7, -17, 1.5);
        B.P(`M${gx + 6},-24 L${gx + 8},-42 Q${gx + 14},-46 ${gx + 20},-42 L${gx + 22},-24 Z`, W1); B.L(gx + 14, -25, gx + 14, -39, C.main, 1.3);
        B.P(`M${gx + 6},${r + 3} L${gx + 22},${r + 3} L${gx + 20},${r + 10} L${gx + 8},${r + 10} Z`, W2);
        const bx = gx + 62; B.P(`M${bx},${-r - 1.5} L${bx + 12},${-r - 1.5} L${bx + 12},${r + 2} L${bx},${r + 2} Z`, W1); B.P(`M${bx + 2},${r + 2} L${bx + 10},${r + 2} L${bx + 9},${r + 10} L${bx + 3},${r + 10} Z`, W2);
        B.anchor('handguard', x0 + 110, 26); B.anchor('gas', gx + 14, -36);
        const endX = muz(mx, x => AKX.brake12(B, x));
        return { muzzleX: mx, endX, hgInfo: { x1: x0 + 210, rails: { top: true, bottom: true, side: true }, bot: 26, top: -32 } };
      });
    }
  };

   
  GUNS['AK-29M'] = {
    rec(B) {
      const L = 244;
      const t = AKX.body(B, { L, magX: L - 94, magW: 52 });
       
      B.P(`M-4,-14 L-4,-22 L6,-31 L${L - 4},-31 L${L - 2},-14 Z`, W1);
      GH.edge(B, `M10,-25 L${L - 8},-25`); B.R(-8, -22, 10, 10, 2, W2, C.main);
      B.R(L * .36, -6, 76, 6, 1, .48, C.fine);  
      AKX.selector(B, L, 'tab');
      B.P('M-14,-16 L2,-16 L2,22 L-14,22 Z', W1); B.Ci(-6, 14, 4, W2, C.main); GH.pin(B, -6, 14, 1.5); GH.serr(B, -12, 0, -13, -4, 3);
      return { xF: L, rail: null, optX: L * .5, stock: [-14, 2], grip: [t.gripX, 29], mag: { x: L - 94, y: 30, w: 52 }, hg: [-29, 25], barrelR: 8.6, gasDefault: 'ak', side: [L * .52, -8], ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -14;
          B.R(x - 58, -11, 58, 22, 2, W1);
          B.L(x - 56, 6, x - 2, 6, C.fine, .45);
          for (let i = 0; i < 4; i++) B.Ci(x - 48 + i * 11, -1, 1.7, .42, C.fine);
          B.P(`M${x - 48},-15 L${x - 196},-19 Q${x - 204},-19 ${x - 204},-11 L${x - 204},56 Q${x - 204},64 ${x - 196},64 L${x - 180},64 L${x - 104},22 Q${x - 92},16 ${x - 76},16 L${x - 48},14 Z`, W1);
          B.P(`M${x - 184},8 L${x - 122},8 L${x - 172},44 L${x - 184},42 Z`, W2);
          B.D(`M${x - 188},-11 L${x - 62},-9`, C.fine, .48);
          GH.qd(B, x - 88, 4, 3.8); B.R(x - 146, -12, 32, 5.5, 2, .45, C.fine);
          B.P(`M${x - 214},-21 L${x - 203},-21 L${x - 203},66 L${x - 214},66 Z`, W1);
          GH.hserr(B, -16, 60, x - 212, x - 206, 5);
          B.anchor('stock', x - 128, 26);
        },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'ak12'); },
        mag() { AKX.mag545(B, geo.mag.x, geo.mag.y, geo.mag.w, ctx.V('mag').n || 30); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 8.6, mx = x0 + 306, h2 = x0 + 186;
        AKX.rearSight(B, x0);
        GH.barrel(B, x0, mx, r, 1);
         
        B.P(`M${x0},-12 L${h2},-12 L${h2 + 4},-6 L${h2 + 4},18 Q${h2},25 ${h2 - 8},25 L${x0 + 4},25 Q${x0},25 ${x0},18 Z`, W1);
        B.R(x0, -12, 6, 37, .5, W1); B.R(h2 - 4, -12, 7, 37, .6, W1);
        for (let i = 0; i < 3; i++) B.R(x0 + 18, -5 + i * 8.5, h2 - x0 - 36, 4.2, 2, .48, C.fine);
        B.pica(x0 + 78, h2 - 8, 25, false);
         
        B.P(`M${x0 + 36},-30 L${h2 - 4},-30 L${h2},-25 L${h2},-12 L${x0 + 36},-12 Z`, W1);
        for (let x = x0 + 48; x < h2 - 14; x += 22) B.R(x, -24.5, 13, 6.5, 2.8, .48, C.fine);
        const gx = x0 + 228;
        B.P(`M${h2},-26 L${gx},-26 L${gx},-14 L${h2},-14 Z`, W1); GH.edge(B, `M${h2 + 2},-20 L${gx - 2},-20`);
        AKX.gasFront(B, gx, r);
        AKX.frontSight(B, mx - 32, r);
        B.R(h2, r + 1.5, mx - 24 - h2, 2.2, .5, .42, C.main);  
        B.H(x0, -r, h2, -r); B.H(x0, r, h2, r);
        B.anchor('handguard', x0 + 106, 25); B.anchor('gas', gx + 14, -24);
        const endX = muz(mx, x => AKX.brake12(B, x));
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: false, bottom: true, side: true }, bot: 25, top: -30 } };
      });
    }
  };

   
  GUNS['AK-74M3'] = {
    rec(B) {
      const L = 240;
      const t = AKX.body(B, { L, magX: L - 92, magW: 50 });
      AKX.cover74(B, L);
      AKX.selector(B, L, 'plain');
      B.R(L * .38, -8, 70, 5, 1, .45, C.fine);
      B.P('M-12,-16 L2,-16 L2,22 L-12,22 Z', W1); B.Ci(-5, -6, 3.6, W2, C.main); GH.pin(B, -5, 12, 1.8);
      return { xF: L, rail: null, optX: L * .5, stock: [-12, 2], grip: [t.gripX, 29], mag: { x: L - 92, y: 30, w: 50 }, hg: [-29, 26], barrelR: 8, gasDefault: 'ak', side: [L * .52, -8], ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -12;
          B.P(`M${x},-12 L${x - 194},-10 Q${x - 202},-10 ${x - 202},-2 L${x - 202},54 Q${x - 202},62 ${x - 194},62 L${x - 182},62 L${x - 38},24 L${x},20 Z`, W1);
          GH.edge(B, `M${x - 6},-6 L${x - 192},-4`);
          B.P(`M${x - 170},10 L${x - 68},7 Q${x - 58},7 ${x - 62},13 L${x - 160},42 Q${x - 170},44 ${x - 170},36 Z`, .55);
          B.R(x - 212, -12, 10, 76, 3, W1); GH.hserr(B, -6, 58, x - 210, x - 204, 5);
          GH.pin(B, x - 28, 4, 1.8); B.R(x - 122, -5, 22, 4.5, 2, .45, C.fine);
          B.anchor('stock', x - 114, 24);
        },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'plum'); },
        mag() { AKX.mag545(B, geo.mag.x, geo.mag.y, geo.mag.w, ctx.V('mag').n || 30, true); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 7.5, mx = x0 + 320, h2 = x0 + 180;
        AKX.rearSight(B, x0);
        GH.barrel(B, x0, mx, r, 0);
         
        B.P(`M${x0},-12 L${h2},-12 L${h2 + 4},-6 L${h2 + 4},18 Q${h2},24 ${h2 - 8},24 L${x0 + 4},24 Q${x0},24 ${x0},16 Z`, W1);
        for (let i = 0; i < 3; i++) B.R(x0 + 18, -4 + i * 8, h2 - x0 - 34, 4, 2, .45, C.fine);
        B.R(x0, -12, 7, 36, .6, W2, C.main); B.R(h2 - 4, -12, 8, 36, 1, W2, C.main);
         
        B.P(`M${x0 + 36},-30 L${h2 - 4},-30 L${h2},-26 L${h2},-12 L${x0 + 36},-12 Z`, W1);
        for (let x = x0 + 48; x < h2 - 14; x += 22) B.R(x, -25, 12, 6, 3, .45, C.fine);
        const gx = x0 + 232;
        B.P(`M${h2},-26 L${gx},-26 L${gx},-14 L${h2},-14 Z`, W1); GH.edge(B, `M${h2 + 2},-20 L${gx - 2},-20`);
        AKX.gasFront(B, gx, r);
        AKX.frontSight(B, mx - 34, r);
        B.R(h2, r + 1.5, mx - 28 - h2, 2.0, .5, .42, C.main);  
        B.H(x0, -r, h2, -r); B.H(x0, r, h2, r);
        B.anchor('handguard', x0 + 104, 24); B.anchor('gas', gx + 14, -24);
        const endX = muz(mx, x => AKX.brake74(B, x));
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: false, bottom: false, side: false }, bot: 24, top: -30 } };
      });
    }
  };

   
  GUNS['FN P90 TR'] = {
    rec(B) {
       
      B.P('M2,-26 L104,-26 L104,-6 L232,-6 L232,10 L344,10 L344,44 L328,44 L328,28 Q317,19 306,28 L302,60 Q299,64 292,64 L256,64 Q236,64 226,42 Q166,66 104,48 L96,52 L2,52 Q0,52 0,46 L0,-20 Q0,-26 2,-26 Z', W1);
       
      B.D('M108,42 Q166,59 224,36 M234,38 Q242,57 258,57 L294,57 M328,12 L328,24', C.fine, .52);
       
      for (let i = 0; i < 12; i++) {
        const xx = 10 + i * 7.2;
        B.L(xx, -25, xx + 4.5, -18, C.fine, .48);
      }
      for (let i = 0; i < 11; i++) {
        const xx = 14 + i * 7.2;
        B.L(xx, 45, xx + 4.5, 51.5, C.fine, .48);
      }
      B.L(2, 12, 104, 12, C.main, .6);  
      B.L(104, -6, 104, 48, C.main, .55);  
      B.R(12, 43, 18, 4, 1.5, .45, C.fine);  
      B.P('M-6,-24 Q-7,-26 -2,-26 L2,-26 L2,52 L-3,52 Q-7,50 -7,44 L-7,-18 Z', W1);
      for (let y = -18; y <= 46; y += 6) B.L(-6, y, 0, y, C.fine, .42);
       
      B.P('M134,7 Q136,4 166,4 Q216,4 218,22 Q216,42 186,44 Q146,45 134,26 Q130,15 134,7 Z', W2);
      B.P('M140,11 Q143,9 166,9 Q210,9 212,23 Q210,38 184,39 Q150,40 140,26 Q136,18 140,11 Z', W1);
       
      B.P('M240,12 Q240,-1 262,-1 L282,-1 Q298,-1 298,17 Q298,38 278,38 L258,38 Q240,38 240,12 Z', W1);
      B.P('M241,11 L256,11 L258,24 L242,26 Z', W1);  
      B.L(246, 12, 246, 25, C.fine, .45);
      B.R(246, 39, 18, 5.5, 2.2, W2, C.main);  
      [[24, -8], [84, -10], [156, 52], [200, 54], [258, 52]].forEach(([x, y]) => B.screw(x, y, 1.8, 'hex'));
       
      B.P('M104,-26 L242,-26 L246,-17 L246,-6 L104,-6 Z', W1);
      B.R(128, -23.5, 96, 14, 1.5, .45, C.glass);
      for (let x = 132; x < 220; x += 5.5) B.L(x, -22.5, x, -10.5, C.fine, .38);
      B.Ci(234, -16.5, 5.2, W2, C.glass); B.Ci(234, -16.5, 2.0, .4, C.fine);
      B.R(104, -26, 22, 20, 1, W2, C.main); GH.serr(B, 108, 122, -23, -10, 3.2);
       
      B.P('M232,-6 L232,-12 L248,-48 L330,-48 L344,-26 L344,10 L232,10 Z', W1);
      B.L(232, -6, 232, 10, C.main, .6);
      B.pica(250, 330, -48, true);
      B.sideRail(262, 326, -38, 7.5);
      B.R(252, -45, 10, 7, 1.2, W2, C.main);  
      B.R(322, -24, 16, 11, 1.5, W2, C.main);  
       
      B.R(248, -10, 82, 6, 3, .48, C.fine);
      B.P('M296,-13 L312,-13 L316,-7 L312,-1 L296,-1 Z', W1);
      B.anchor('mag', 175, -26);
      return { xF: 344, rail: [250, 330, -56], optX: 290, stock: null, grip: null, mag: { x: 104, y: -26, w: 142, p90Top: true }, hg: null, hgRails: { top: false, bottom: false, side: true }, sideX: 312, barrelR: 6, gasDefault: null, bullpup: true };
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, mx = x0 + 8;
        B.P(`M${x0},-6.5 L${mx},-6.5 L${mx},6.5 L${x0},6.5 Z`, W1);
        const endX = muz(mx, x => {
           
          B.P(`M${x},-8 L${x + 28},-8 L${x + 23},8 L${x},8 Z`, W1);
          B.L(x + 6, -8, x + 6, 8, C.fine, .48);
          B.R(x + 11, -3, 11, 6, 1.6, .45, C.fine);
          B.anchor('muzzle', x + 15, -8); return x + 28;
        });
        B.anchor('handguard', x0 - 28, 44); B.anchor('barrel', x0 + 4, 6.5);
        return { muzzleX: mx, endX, hgInfo: { x1: x0, rails: geo.hgRails, bot: 44, top: -48 } };
      });
    }
  };

   
  GUNS['AUG A4'] = {
    rec(B) {
      B.P('M8,-16 L236,-16 L246,-22 L426,-22 L434,-12 L434,12 Q430,20 416,21 L336,23 L316,96 Q313,104 303,104 L248,104 Q238,104 236,94 L224,42 L152,42 L144,54 L44,72 L10,72 Q0,72 0,62 L0,-6 Q0,-16 8,-16 Z', W1);
       
      B.P('M12,-16 L186,-16 L180,-20 L18,-20 Z', W2);
      B.R(52, -8, 66, 16, 2, W1); B.R(57, -4.5, 56, 9, 1, .45, C.fine);
      B.P('M43,-8 L52,-8 L52,8 L45,8 L40,2 Z', W2);  
      B.R(118, -3, 14, 6, 1, W2, C.main);  
      B.P('M16,45 L36,45 Q41,45 41,51 Q41,57 36,57 L16,57 Q11,57 11,51 Q11,45 16,45 Z', W2);  
      B.L(214, -16, 214, 42, C.fine, .48);
      B.R(218, -10, 7, 26, 1.5, W2, C.main);
       
      for (let rx = 248; rx <= 296; rx += 16) B.L(rx, -14, rx, 10, C.fine, .42);
      B.P('M264,26 L320,26 L304,90 Q302,94 295,94 L258,94 Q252,94 253,87 L261,32 Z', W1);
      B.P('M263,28 L275,28 L275,41 Q269,46 263,41 Z', W2);
      for (let yy = 38; yy <= 84; yy += 5) B.L(235 + (yy - 38) * .16, yy, 252 + (yy - 38) * .12, yy, C.fine, .42);
      B.R(252, 9, 11, 8, 1.2, W2, C.main); B.Ci(257.5, 13, 1.8, .4, C.fine);
      B.P('M143,42 L154,42 L152,53 L141,51 Z', W2);
      B.D('M10,-7 L232,-7 M14,62 L140,44', C.fine, .45);
      B.P('M-7,-15 L2,-15 L2,71 L-7,71 Q-10,69 -10,62 L-10,-8 Z', W1);
      for (let y = -8; y <= 64; y += 6) B.L(-9, y, 0, y, C.fine, .42);
      B.Ci(26, 51, 4.0, W2, C.main); B.Ci(26, 51, 1.6, .4, C.fine);
      B.P('M216,-22 L228,-38 L452,-38 L456,-32 L456,-22 Z', W1);
      B.pica(230, 450, -38, true, true);
      B.sideRail(382, 438, -30, 7);
      B.R(316, -15, 126, 6.5, 3, .48, C.fine);
      B.P('M324,-19 L342,-19 L346,-11 L340,-5 L324,-5 Z', W1);
      [[238, -28, 1.9], [442, -28, 1.9], [176, 14, 2], [408, 8, 2.2]].forEach(([x, y, r]) => B.screw(x, y, r, 'pin'));
      return { xF: 456, rail: [230, 450, -46], optX: 336, stock: null, grip: null, mag: { x: 158, y: 42, w: 52 }, hg: null, hgRails: { top: false, bottom: false, side: true }, sideX: 416, barrelR: 7.6, gasDefault: null, bullpup: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {}, grip() {},
        mag() {  
          const x = 160, y = 42, w = 50, n = ctx.V('mag').n || 30, len = n > 30 ? 126 : 94;
          const arcAng = 0.27 * (len / 94), rad = len / arcAng, cx = x + w + rad, cy = y;
          const pt = (u, t) => { const a = arcAng * t, rr = rad + w * (1 - u); return [cx - Math.cos(a) * rr, cy + Math.sin(a) * rr]; };
          const fp = v => v.toFixed(1);
          const L = [], R = [];
          for (let i = 0; i <= 10; i++) { L.push(pt(0, i / 10)); R.push(pt(1, i / 10)); }
          B.P(`M${fp(L[0][0])},${fp(L[0][1])} L${fp(R[0][0])},${fp(R[0][1])} ` + R.slice(1).map(p => `L${fp(p[0])},${fp(p[1])}`).join(' ') + ' ' + L.slice(0, -1).reverse().map(p => `L${fp(p[0])},${fp(p[1])}`).join(' ') + ' Z', W1);
          const rows = n > 30 ? 6 : 5;
          for (let r = 0; r < rows; r++) {
            const ta = 0.10 + r * (0.78 / rows), tb = ta + (0.56 / rows);
            for (let c = 0; c < 3; c++) {
              const ua = 0.11 + c * 0.28, ub = ua + 0.20;
              const p1 = pt(ua, ta), p2 = pt(ub, ta), p3 = pt(ub, tb), p4 = pt(ua, tb);
              B.D(`M${fp(p1[0])},${fp(p1[1])} L${fp(p2[0])},${fp(p2[1])} L${fp(p3[0])},${fp(p3[1])} L${fp(p4[0])},${fp(p4[1])} Z`, C.fine, .44);
            }
          }
          const bl = pt(-0.04, 1), br = pt(1.04, 1), tx = Math.sin(arcAng), ty = Math.cos(arcAng);
          B.P(`M${fp(bl[0])},${fp(bl[1])} L${fp(br[0])},${fp(br[1])} L${fp(br[0] + tx * 7.5)},${fp(br[1] + ty * 7.5)} L${fp(bl[0] + tx * 7.5)},${fp(bl[1] + ty * 7.5)} Z`, W1);
          B.anchor('mag', x + w / 2, y + len * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, mx = x0 + 96, r = 7.6;
        GH.barrel(B, x0 - 4, mx, r, 2);
        B.P(`M${x0 + 2},-18 L${x0 + 40},-18 L${x0 + 44},-8 L${x0 + 2},-8 Z`, W1);
        B.R(x0 + 40, -16, 7, 6, 1, W2, C.main); B.Ci(x0 + 30, -13, 2.4, .45, C.fine);
        B.P(`M${x0 + 4},${r} L${x0 + 34},${r} L${x0 + 32},${r + 12} L${x0 + 6},${r + 12} Z`, W1);
        B.screw(x0 + 19, r + 6, 2.0, 'pin');
        B.P(`M${x0 + 7},${r + 12} L${x0 + 31},${r + 12} L${x0 + 33},${r + 70} Q${x0 + 33},${r + 77} ${x0 + 25},${r + 77} L${x0 + 13},${r + 77} Q${x0 + 5},${r + 77} ${x0 + 6},${r + 70} Z`, W1);
        for (let yy = r + 22; yy <= r + 66; yy += 5.5) B.L(x0 + 9, yy, x0 + 30, yy, C.fine, .45);
        B.anchor('handguard', x0 + 19, r + 48); B.anchor('gas', x0 + 22, -18);
        const endX = muz(mx, x => {
          B.P(`M${x},-8.5 L${x + 10},-8.5 L${x + 12},-9.5 L${x + 48},-9.5 L${x + 50},-7.5 L${x + 50},7.5 L${x + 48},9.5 L${x + 12},9.5 L${x + 10},8.5 L${x},8.5 Z`, W1);
          B.L(x + 12, -9.5, x + 12, 9.5, C.fine, .5);
          B.R(x + 18, -3, 26, 6, 2, .5, C.main);
          B.R(x + 18, -8.2, 24, 2.4, 1, .42, C.fine); B.R(x + 18, 5.8, 24, 2.4, 1, .42, C.fine);
          B.anchor('muzzle', x + 28, -9.5); return x + 50;
        });
        return { muzzleX: mx, endX, hgInfo: { x1: x0, rails: geo.hgRails, bot: 26, top: -40 } };
      });
    }
  };

   
  GUNS['MP5SD6'] = {
    rec(B, ctx) {
       
      B.P('M0,-20 L216,-20 L216,14 L0,14 Z', W1);
      GH.edge(B, 'M4,-7 L212,-7'); GH.edge(B, 'M4,-3 L212,-3');
      B.R(128, -14, 48, 11, 1.5, W1, C.main, C.bg);  
      B.L(132, -8.5, 172, -8.5, C.fine, .42);
      B.P('M-12,-18 L0,-18 L0,12 L-12,12 Z', W1); GH.pin(B, -6, -3, 2);
       
      B.P('M18,-20 L48,-20 L44,-28 L22,-28 Z', W1); B.Ci(33, -34, 6.5, W1, C.main); B.Ci(33, -34, 2.2, .45); B.knurl(33, -34, 3.8, 6.1, 30);
       
      B.P('M44,14 L154,14 L154,24 L146,27 L94,27 L86,34 L68,86 Q65,93 57,92 L38,87 Q32,85 35,78 L50,33 Q46,25 44,19 Z', W1);
      B.trig(90, 27, 146, 47, { wall: 4.8, tx: 115 });
      GH.stip(B, 'M54,37 L78,39 L63,80 L42,76 Z');
      B.Ci(80, 20, 4.6, W2, C.main); B.D('M80,20 L92,15', C.main, 1.7);
      [[72, 15], [80, 12], [88, 13]].forEach(([dx, dy]) => B.Ci(dx, dy, .9, .4, C.fine));
      GH.pin(B, 52, 20, 2.0); GH.pin(B, 148, 20, 2.0);
       
      B.P('M158,14 L204,14 L204,31 L158,31 Z', W1); B.P('M150,29 L158,29 L158,39 L152,41 Z', W2);
      B.R(164, 17, 34, 5, 1.5, .45, C.fine);
      const ironOnly = ctx.isDefault('optic') && ctx.isDefault('mount');
      if (!ironOnly) { B.P('M58,-20 L62,-32 L152,-32 L156,-20 Z', W1); B.pica(64, 150, -32, true); }
      return { xF: 216, rail: ironOnly ? null : [64, 150, -40], optX: 107, stock: [-12, -3], grip: null, mag: { x: 162, y: 31, w: 40 }, hg: [-18, 18], barrelR: 6.5, gasDefault: null, ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -12;
          B.R(x - 108, -12, 108, 5, 2.2, W1); B.R(x - 108, 4, 108, 5, 2.2, W1);
          B.P(`M${x - 108},-16 L${x - 99},-16 Q${x - 93},-16 ${x - 93},-10 L${x - 95},36 Q${x - 97},44 ${x - 106},44 L${x - 112},44 Q${x - 118},42 ${x - 116},36 L${x - 114},-10 Q${x - 114},-16 ${x - 108},-16 Z`, W1);
          GH.hserr(B, -10, 38, x - 113, x - 103, 5.5); B.Ci(x - 7, -1, 2.8, W2, C.main);
          B.anchor('stock', x - 58, 0);
        },
        grip() {},
        mag() { drawMag(B, { x: 162, y: 31, w: 40 }, { k: 'smg', n: ctx.V('mag').n || 30 }); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, () => {
        const x0 = geo.xF, sx = x0 + 236, sr = 15.5, hgEnd = x0 + 150;
         
        B.P(`M${x0},-${sr} L${sx},-${sr} Q${sx + 3},-${sr} ${sx + 3},-${sr - 3} L${sx + 3},${sr - 3} Q${sx + 3},${sr} ${sx},${sr} L${x0},${sr} Z`, W1);
        GH.edge(B, `M${sx - 12},-${sr} L${sx - 12},${sr}`); B.R(sx, -5, 3, 10, 1, .45, C.fine);
        B.DH(`M${x0 + 6},-6 L${x0 + 100},-6 M${x0 + 6},6 L${x0 + 100},6`);
        for (let i = 0; i < 4; i++) B.DH(`M${hgEnd + 10 + i * 16},-${sr - 3} L${hgEnd + 20 + i * 16},0 L${hgEnd + 10 + i * 16},${sr - 3}`);
         
        B.P(`M${x0 - 2},-18.5 L${hgEnd - 4},-18.5 Q${hgEnd},-18.5 ${hgEnd},-14 L${hgEnd},14 Q${hgEnd},18.5 ${hgEnd - 4},18.5 L${x0 - 2},18.5 Z`, W1);
        B.L(x0 + 8, -18.5, x0 + 8, 18.5, C.fine, .48);
        B.L(hgEnd - 10, -18.5, hgEnd - 10, 18.5, C.fine, .48);
        for (let xx = x0 + 16; xx <= hgEnd - 18; xx += 9.5) B.L(xx, -17.5, xx, 17.5, C.fine, .46);
        B.R(x0 + 12, -18.5, hgEnd - x0 - 26, 4.5, 1, W2, C.main);
         
        B.P(`M${x0},-26 L${hgEnd - 10},-26 L${hgEnd - 10},-18.5 L${x0},-18.5 Z`, W1);
        B.P(`M${x0 + 20},-26 L${x0 + 17},-37 Q${x0 + 17},-42 ${x0 + 23},-42 L${x0 + 28},-42 L${x0 + 30},-26 Z`, W2);
        const fx = hgEnd - 12;
        B.P(`M${fx},-26 L${fx + 22},-26 L${fx + 22},-15.5 L${fx},-15.5 Z`, W1);
        B.P(`M${fx + 3},-26 Q${fx + 3},-44 ${fx + 11},-44 Q${fx + 19},-44 ${fx + 19},-26`, W1); B.L(fx + 11, -27, fx + 11, -39, C.main, 1.2);
        B.anchor('handguard', x0 + 74, 18.5); B.anchor('barrel', x0 + 120, 6); B.anchor('muzzle', sx - 26, -sr);
        return { muzzleX: sx, endX: sx + 3, hgInfo: { x1: hgEnd, rails: { top: false, bottom: false, side: false }, bot: 18.5, top: -26 } };
      });
    }
  };

   
  const PX = {
    geo(L, railX1) { return { xF: L, rail: [L * .18, L * .5, -15], optX: L * .32, optY: -15, stock: null, grip: null, mag: { x: -16, y: 94, w: 36, pistol: true }, hg: null, barrelR: 5.2, under: [Math.round((railX1 + L - 6) / 2), 26], barrelY: 0, pistol: true }; },
    frame(B, L, o) {
      const fy = 12, tk = o.tang || 11, gh = o.gh || 82;  
      const a = L * .25, b = L * .53;
      const gW = o.gripW || 41;  
      const gDx = o.lean || 18;  
      const xF0 = a, xB0 = xF0 - gW;
      const xF1 = xF0 - gDx, xB1 = xB0 - gDx;
       
      const frontEdge = o.fingers
        ? `L${(xF0 - 2).toFixed(1)},${fy + 22} Q${(xF0 - 8).toFixed(1)},${fy + 30} ${(xF0 - 6).toFixed(1)},${fy + 38} Q${(xF0 - 13).toFixed(1)},${fy + 46} ${(xF0 - 11).toFixed(1)},${fy + 54} Q${(xF0 - 17).toFixed(1)},${fy + 63} ${(xF0 - 15).toFixed(1)},${fy + 71} L${xF1.toFixed(1)},${fy + gh - 5}`
        : `L${(xF0 - 2).toFixed(1)},${fy + 22} L${xF1.toFixed(1)},${fy + gh - 5}`;
      B.P(`M2,${fy} L${L - 3},${fy} L${L - 3},${fy + 12} L${b},${fy + 12} L${b - 3},${fy + 14} L${xF0},${fy + 14} ${frontEdge} Q${(xF1 - 1).toFixed(1)},${fy + gh} ${(xF1 - 7).toFixed(1)},${fy + gh} L${(xB1 + 5).toFixed(1)},${fy + gh} Q${(xB1 - 1).toFixed(1)},${fy + gh - 1} ${(xB1 + 1).toFixed(1)},${fy + gh - 7} Q${(xB0 - gDx * .5).toFixed(1)},${fy + gh * .52} ${xB0 - 2},${fy + 16} Q${-tk * .75},${fy + 10} ${-tk},${fy + 6} Q${-tk * .5},${fy - 1} 2,${fy} Z`, W1);
       
      for (let x = o.railX1 + 4; x < L - 12; x += 12) B.R(x, fy + 8.5, 6, 3.5, .4, .45, C.fine);
       
      B.trig(xF0 - 1, fy + 14, b, fy + 37, {
        wall: 5.4,
        square: o.tg === 'square',
        undercut: o.tg === 'undercut',
        hook: o.tg === 'hook',
        serr: o.tg === 'square',
        blade: o.tg === 'square',
        fLean: o.tg === 'square' ? 1 : 2,
        bLean: 2,
        yr: fy + 12,
        tx: L * .37
      });
      return { a, b, fy, g: gDx, gh, xF0, xB0, xF1, xB1 };
    },
    mag(B, L, f, n, cap) {
      const gh = f.gh || 82, ext = n >= 30 ? 48 : n > 17 ? 18 : 0, y = f.fy + gh;
      const x1 = f.xB1 + 1, x2 = f.xF1 - 2;
      if (ext) {
        B.P(`M${x1 + 1},${y} L${x2},${y} L${x2 - ext * .22},${y + ext} L${x1 + 1 - ext * .22},${y + ext} Z`, W1);
        for (let yy = y + 7; yy < y + ext - 3; yy += 7) B.L(x1 + 3 - (yy - y) * .22, yy, x2 - 2 - (yy - y) * .22, yy, C.fine, .4);
      }
      const dx = -ext * .22;
      if (cap === 'hk') {
        B.P(`M${x1 - 2 + dx},${y + ext} L${x2 + 2 + dx},${y + ext} L${x2 + 6 + dx},${y + ext + 5.5} Q${x2 + 5 + dx},${y + ext + 8.5} ${x2 - 1 + dx},${y + ext + 8.5} L${x1 + 1 + dx},${y + ext + 8} Q${x1 - 3 + dx},${y + ext + 7} ${x1 - 2 + dx},${y + ext + 4} Z`, W1);
        B.L(x1 + 1 + dx, y + ext + 4, x2 + 3 + dx, y + ext + 4, C.fine, .45);
      } else {
        B.P(`M${x1 - 1 + dx},${y + ext} L${x2 + 2 + dx},${y + ext} L${x2 + 2 + dx},${y + ext + 4.5} Q${x2 + 1 + dx},${y + ext + 6.5} ${x2 - 3 + dx},${y + ext + 6.5} L${x1 + 2 + dx},${y + ext + 6.5} Q${x1 - 2 + dx},${y + ext + 6.5} ${x1 - 1 + dx},${y + ext + 4.5} Z`, W1);
        if (cap) B.L(x2 - 4 + dx, y + ext + 2, x2 + 3 + dx, y + ext + 4.5, C.fine, .48);
      }
      B.anchor('mag', (x1 + x2) / 2 + dx, y + ext + 5);
    },
    threaded(B, x, len) {
      B.P(`M${x},-5.5 L${x + len},-5.5 L${x + len},5.5 L${x},5.5 Z`, W1);
      B.R(x + 3, -6.2, len - 4, 12.4, .8, W2, C.main);
      B.hatch(`M${x + 4.5},-5.5 L${x + len - 2.5},-5.5 L${x + len - 2.5},5.5 L${x + 4.5},5.5 Z`, 'k');
    }
  };

   
  GUNS['HK45CT'] = {
    rec(B, ctx) {
      const L = ctx.art.slide || 184;
      const f = PX.frame(B, L, { railX1: L * .59, tg: 'hook', lean: 17, tang: 12, gh: 82, gripW: 41, fingers: true });
      B.D(`M${f.xB0 - 1},${f.fy + 22} Q${f.xB0 - f.g * .45},${f.fy + 50} ${f.xB1 + 3},${f.fy + f.gh - 3}`, C.fine, .45);
      GH.stip(B, `M${f.xB0 + 6},${f.fy + 26} L${f.xF0 - 10},${f.fy + 29} L${f.xF1 - 5},${f.fy + f.gh - 8} L${f.xB1 + 7},${f.fy + f.gh - 8} Z`);
       
      B.P('M-9,-12 Q-12,-7 -7,-2 L2,1 L2,-9 Z', W1);
       
      B.P(`M0,-15 L${L - 8},-15 L${L},-8 L${L},12 L0,12 Z`, W1);
      GH.edge(B, `M3,-9.5 L${L - 6},-9.5 M2,5.5 L${L - 2},5.5`);
      for (let x = 12; x <= 42; x += 5.5) B.L(x, -9, x - 5, 10, C.fine, .52);
      for (let x = L - 36; x <= L - 14; x += 5.5) B.L(x, -9, x - 5, 10, C.fine, .48);
      B.R(L * .43, -15, L * .25, 13, 1, W1, C.main, C.bg);
      B.L(L * .45, -7.5, L * .66, -7.5, C.fine, .45);
       
      B.P('M8,-15 L27,-15 L26,-23 L12,-23 L8,-19 Z', W1); B.Ci(20, -19, 1.2, .4);
      B.P(`M${L - 20},-15 L${L - 8},-15 L${L - 10},-23 L${L - 18},-23 Z`, W1); B.Ci(L - 14, -19, 1.2, .4);
       
      B.P(`M${L * .27},10 L${L * .53},10 L${L * .54},14.5 L${L * .27},14.5 Z`, W2);
      B.P('M8,13 L26,13 L28,20 L14,22 L6,18 Z', W1); B.Ci(14, 17, 2.2, .45, C.fine);
      B.P(`M${f.xF0 - 2},${f.fy + 13} L${f.xF0 + 11},${f.fy + 16} L${f.xF0 + 8},${f.fy + 21} L${f.xF0 - 3},${f.fy + 18} Z`, W2);
      GH.pin(B, L * .56, 18.5, 1.9); GH.pin(B, 8, 22, 1.5);
      ctx._pisFrame = f;
      return PX.geo(L, L * .59);
    },
    back(B, geo, ctx) {
      const L = geo.xF, f = ctx._pisFrame || { fy: 12, xB1: -12, xF1: 29, gh: 82 };
      GH.back(B, geo, ctx, { stock() {}, grip() {}, mag() { PX.mag(B, L, f, ctx.V('mag').n || 10, 'hk'); } });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const L = geo.xF, mx = L + 16;
        PX.threaded(B, L, 16); B.anchor('barrel', L - 18, 4);
        const endX = muz(mx, null);
        return { muzzleX: mx, endX, hgInfo: null };
      });
    }
  };

   
  GUNS['G18C Gen6'] = {
    rec(B, ctx) {
      const L = ctx.art.slide || 186;
      const f = PX.frame(B, L, { railX1: L * .63, tg: 'square', lean: 18, tang: 10, gh: 82, gripW: 40 });
      GH.stip(B, `M${f.xB0 + 6},${f.fy + 25} L${f.xF0 - 9},${f.fy + 27} L${f.xF1 - 5},${f.fy + f.gh - 8} L${f.xB1 + 7},${f.fy + f.gh - 8} Z`);
      B.R(f.xF0 - 11, f.fy + 14, 7.5, 8.5, 1.2, W2, C.main);
       
      B.P(`M0,-15 L${L - 5},-15 Q${L},-15 ${L},-8 L${L},7 Q${L},12 ${L - 4},12 L0,12 Z`, W1);
      B.L(2, -11.5, L - 5, -11.5, C.fine, .45);
      GH.serr(B, 28, 44, -10.5, 9.5, 3.6); GH.serr(B, L - 42, L - 22, -10.5, 9.5, 3.6);
      B.R(L - 36, -15, 18, 4.6, 1, W2, C.main);
      B.R(L * .45, -15, L * .23, 12, .8, W1, C.main, C.bg);
      B.R(L * .45 - 14, -6, 14, 3.2, .6, W2, C.fine);
       
      B.Ci(15, -1.5, 5.6, W1, C.main);
      B.P('M15,-3.8 L25,-1.5 L24,2.2 L14,1.6 Z', W1);
      B.Ci(25, -6.5, .9, .4, C.fine); B.Ci(25, 4.5, .9, .4, C.fine);
      B.P('M6,-15 L21,-15 L20,-21 L8,-21 Z', W1);
      B.P(`M${L - 13},-15 L${L - 6},-15 L${L - 7},-21 L${L - 12},-21 Z`, W1);
      B.P(`M${L * .3},10.5 L${L * .44},10.5 L${L * .44},14.5 L${L * .3},14.5 Z`, W2);
      B.R(L * .5, 15, 5, 6, .8, W2, C.main);
      GH.pin(B, L * .3, 17.5, 1.6); GH.pin(B, L * .41, 16.5, 1.5); GH.pin(B, 4, 24, 1.5);
      ctx._pisFrame = f;
      return PX.geo(L, L * .63);
    },
    back(B, geo, ctx) {
      const L = geo.xF, f = ctx._pisFrame || { fy: 12, xB1: -12, xF1: 28, gh: 82 };
      GH.back(B, geo, ctx, { stock() {}, grip() {}, mag() { PX.mag(B, L, f, ctx.V('mag').n || 17, false); } });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => { const L = geo.xF; B.anchor('barrel', L - 18, 4); return { muzzleX: L, endX: muz(L, null), hgInfo: null }; });
    }
  };

   
  GUNS['MPL-1'] = {
    rec(B, ctx) {
      const L = ctx.art.slide || 186;
      const f = PX.frame(B, L, { railX1: L * .57, tg: 'undercut', lean: 19, tang: 14, gh: 82, gripW: 41 });
      const panel = `M${f.xB0 + 6},${f.fy + 25} Q${f.xB0 + 18},${f.fy + 22} ${f.xF0 - 9},${f.fy + 28} L${f.xF1 - 5},${f.fy + f.gh - 8} L${f.xB1 + 7},${f.fy + f.gh - 8} Z`;
      GH.knurl(B, panel);
      B.R(f.xF0 - 11, f.fy + 14, 7, 7, 1.4, W2, C.main);
       
      B.P(`M0,-14 L${L - 8},-14 L${L},-7 L${L},5 L${L - 9},12 L0,12 Z`, W1);
      GH.edge(B, `M3,-9 L${L - 7},-9`);
      for (let x = 12; x <= 40; x += 4.6) B.L(x, -8, x + 5.5, 10, C.fine, .48);
      for (let x = L - 44; x <= L - 20; x += 4.6) B.L(x, -8, x + 5.5, 10, C.fine, .48);
      B.R(L * .44, -14, L * .22, 11.5, .8, W1, C.main, C.bg);
      B.R(L * .44 - 18, -5, 18, 3, .6, W2, C.fine);
      B.P('M7,-14 L23,-14 L21,-20 L11,-20 Z', W1);
      B.P(`M${L - 17},-14 L${L - 9},-14 L${L - 10},-19.5 L${L - 16},-19.5 Z`, W1);
      B.P('M10,13.5 L26,13.5 L28,18 L12,18 Z', W2); B.Ci(15, 15.8, 2, .45, C.fine);
      B.P(`M${L * .29},10.5 L${L * .47},10.5 L${L * .48},14.5 L${L * .29},14.5 Z`, W2);
      B.Ci(L * .53, 18, 3.4, W2, C.main); B.Ci(L * .53, 18, 1.4, .4, C.fine);
      ctx._pisFrame = f;
      return PX.geo(L, L * .57);
    },
    back(B, geo, ctx) {
      const L = geo.xF, f = ctx._pisFrame || { fy: 12, xB1: -14, xF1: 27, gh: 82 };
      GH.back(B, geo, ctx, { stock() {}, grip() {}, mag() { PX.mag(B, L, f, ctx.V('mag').n || 16, true); } });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => { const L = geo.xF; B.anchor('barrel', L - 18, 4); return { muzzleX: L, endX: muz(L, null), hgInfo: null }; });
    }
  };

   
  AKX.stock74 = (B, x, L) => {  
    L = L || 236;
    B.P(`M${x},-14 L${x - L},-10 Q${x - L - 8},-10 ${x - L - 8},-2 L${x - L - 8},64 Q${x - L - 8},72 ${x - L},72 L${x - L + 12},72 L${x - 40},26 L${x},22 Z`);
    GH.edge(B, `M${x - 6},-8 L${x - L + 4},-4`);
    B.P(`M${x - L + 26},12 L${x - 70},8 Q${x - 60},8 ${x - 64},14 L${x - L + 36},50 Q${x - L + 26},52 ${x - L + 26},44 Z`, .55);
    GH.shade(B, `M${x - L + 30},16 L${x - 74},12 L${x - L + 36},46 L${x - L + 30},44 Z`);
    B.R(x - L - 18, -14, 11, 90, 3, W1); GH.hserr(B, -8, 70, x - L - 16, x - L - 9, 5);
    GH.pin(B, x - 30, 4, 1.8); B.anchor('stock', x - L / 2, 30);
  };
  AKX.tubeFold = (B, x, L) => {  
    L = L || 230;
    B.P(`M${x},-12 L${x - L},-12 L${x - L},-2 L${x},-2 Z`, W1);
    B.P(`M${x},10 L${x - L + 16},56 L${x - L + 22},48 L${x + 2},2 Z`, W1);
    B.P(`M${x - L - 6},-22 L${x - L + 14},-22 Q${x - L + 22},-22 ${x - L + 22},-14 L${x - L + 22},64 Q${x - L + 22},72 ${x - L + 14},72 L${x - L - 6},72 Z`);
    GH.hserr(B, -16, 66, x - L - 4, x - L + 2, 5);
    B.R(x - 10, -18, 12, 34, 2, W1); B.Ci(x - 4, 10, 3.6, W2, C.main);
    B.anchor('stock', x - L / 2, 20);
  };
   
  AKX.mag939 = (B, x, y, w, n) => {
    const len = n <= 10 ? 64 : n <= 20 ? 118 : 156, bx = len * .16;
    B.P(`M${x},${y} L${x + w},${y} L${x + w + bx},${y + len} L${x + w + bx - 2},${y + len + 8} L${x + bx + 4},${y + len + 10} L${x + bx},${y + len + 2} Z`);
    for (let i = 0; i < (n <= 10 ? 2 : 5); i++) { const t = (i + .7) / (n <= 10 ? 3 : 6); const xx = x + bx * t; B.P(`M${(xx + 6).toFixed(1)},${(y + len * t).toFixed(1)} L${(xx + w - 16).toFixed(1)},${(y + len * t).toFixed(1)} L${(xx + w - 12).toFixed(1)},${(y + len * t + 9).toFixed(1)} L${(xx + 10).toFixed(1)},${(y + len * t + 9).toFixed(1)} Z`, .45); }
    B.anchor('mag', x + w / 2 + bx / 2, y + len * .6);
  };
  const VALX = {
    rec(B, ctx, L) {
      const magX = L - 64, t = AKX.body(B, { L, magX, magW: 52 });
      B.P(`M-6,-14 L-6,-22 L6,-28 L${L},-28 L${L},-14 Z`, W1); GH.edge(B, `M8,-22 L${L - 4},-22`); B.R(-10, -22, 8, 10, 2, W2, C.main);
      AKX.selector(B, L, 'plain');
       
      const sx = L + 266;
      B.P(`M${L},-19 L${sx},-19 Q${sx + 4},-19 ${sx + 4},-15 L${sx + 4},8 Q${sx + 4},12 ${sx},12 L${L},12 Z`, W1);
      GH.edge(B, `M${L + 190},-19 L${L + 190},12`); B.Ci(sx + 4, -3.5, 2.8, .45);
      for (let xx = L + 142; xx < sx - 20; xx += 18) B.DH(`M${xx},-15 L${xx + 10},-3.5 L${xx},8`);
       
      B.P(`M${sx - 28},-19 L${sx - 10},-19 L${sx - 12},-24 L${sx - 26},-24 Z`, W1); B.P(`M${sx - 24},-24 L${sx - 22},-33 L${sx - 16},-33 L${sx - 14},-24`, W2);
      B.P(`M${L + 10},-19 L${L + 46},-19 L${L + 46},-25 L${L + 14},-27 Z`, W1); B.P(`M${L + 14},-27 L${L + 42},-31 L${L + 44},-27`, W2);
      return { xF: L, rail: null, optX: L * .5, stock: [-6, 0], grip: [t.gripX, 29], mag: { x: magX, y: 30, w: 52 }, hg: [-18, 22], barrelR: 9, gasDefault: null, side: [L * .52, -8], integralTubeEnd: sx, ownSights: true };
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, () => {
        const x0 = geo.xF, x1 = x0 + 124;
         
        B.P(`M${x0},-7 L${x1 - 4},-7 L${x1},-2 L${x1},18 Q${x1 - 4},23 ${x1 - 10},23 L${x0 + 4},23 L${x0},21 Z`, W1);
        for (let x = x0 + 14; x < x1 - 14; x += 15) B.R(x, -1, 7.5, 17, 3.2, .46, C.fine);
        B.L(x0 + 2, 18, x1 - 8, 18, C.fine, .45);
        B.P(`M${x1 - 18},23 L${x1 - 9},23 L${x1 - 11},31 L${x1 - 16},31 Z`, W2); B.Ci(x1 - 13.5, 28.5, 1.8, .4);
        B.anchor('handguard', x0 + 60, 23); B.anchor('barrel', x0 + 210, 12); B.anchor('muzzle', geo.integralTubeEnd - 24, -19);
        return { muzzleX: geo.integralTubeEnd, endX: geo.integralTubeEnd + 4, hgInfo: { x1, rails: { top: false, bottom: false, side: false }, bot: 23, top: -19 } };
      });
    }
  };

  GUNS['ASM Val'] = {
    rec(B, ctx) { return VALX.rec(B, ctx, 224); },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -6;
          B.R(x - 10, -14, 12, 28, 2, W1); B.Ci(x - 4, 6, 3.2, W2, C.main);
          B.P(`M${x - 10},-12 L${x - 184},-14 L${x - 184},-6 L${x - 10},-4 Z`, W1);
          B.P(`M${x - 10},8 L${x - 184},48 L${x - 184},40 L${x - 12},0 Z`, W1);
          B.P(`M${x - 196},-16 L${x - 184},-16 L${x - 184},52 L${x - 196},52 Z`, W1); GH.hserr(B, -10, 46, x - 194, x - 186, 6);
          GH.pin(B, x - 130, -10, 1.6);
          B.anchor('stock', x - 104, 12);
        },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'plum'); },
        mag() { AKX.mag939(B, geo.mag.x, geo.mag.y, geo.mag.w, ctx.V('mag').n || 20); }
      });
    },
    front(B, geo, ctx) { return VALX.front(B, geo, ctx); }
  };

  GUNS['VSSM Vintorez'] = {
    rec(B, ctx) { return VALX.rec(B, ctx, 224); },
    back(B, geo, ctx) {
      const thumb = ctx.isDefault('stock');
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -6;
          B.P(`M${x},-10 L${x - 208},-8 Q${x - 216},-8 ${x - 216},2 L${x - 216},58 Q${x - 216},64 ${x - 208},64 L${x - 182},60 Q${x - 134},34 ${x - 94},34 L${x - 68},66 Q${x - 62},72 ${x - 52},70 L${x - 10},70 Q${x - 2},70 ${x - 4},58 L${x - 12},24 L${x},22 Z`, W1);
           
          B.P(`M${x - 194},6 L${x - 118},5 Q${x - 108},5 ${x - 110},16 L${x - 122},25 L${x - 194},48 Z`, W1);
          B.P(`M${x - 92},6 L${x - 36},6 L${x - 30},56 L${x - 54},56 Q${x - 86},34 ${x - 92},6 Z`, W1);
          B.hatch(`M${x - 30},24 L${x - 12},24 L${x - 8},60 L${x - 26},60 Z`, 'd');
          for (let i = 0; i < 3; i++) B.D(`M${x - 16},${-3 + i * 4} Q${x - 112},${-2 + i * 4} ${x - 204},${0 + i * 4}`, C.hid, .35);
          B.R(x - 226, -12, 10, 76, 2.5, W1);
          for (let y = -6; y <= 58; y += 6) B.L(x - 224, y, x - 218, y, C.fine, .42);
          GH.hex(B, x - 14, 10, 1.8);
          B.anchor('stock', x - 138, 28);
        },
        grip() { if (!thumb || !ctx.isDefault('grip')) { if (ctx.isDefault('grip')) AKX.grip(B, geo.grip[0], geo.grip[1], 'plum'); else ctx.genGrip(); } },
        mag() { AKX.mag939(B, geo.mag.x, geo.mag.y, geo.mag.w, ctx.V('mag').n || 10); }
      });
    },
    front(B, geo, ctx) { return VALX.front(B, geo, ctx); }
  };

   
  GUNS['PP-19-01M'] = {
    rec(B) {
      const L = 230, magX = L - 84;
      const t = AKX.body(B, { L, magX, magW: 38 });
      B.P(`M-6,-14 L-6,-20 L4,-22 L10,-31 L${L - 4},-31 L${L - 2},-14 Z`, W1); B.R(-10, -20, 8, 8, 1.6, W2, C.main);
      B.pica(18, L - 10, -31, true);
      AKX.selector(B, L, 'tab');
      B.P('M-12,-16 L2,-16 L2,22 L-12,22 Z', W1); B.Ci(-5, -6, 3.6, W2, C.main); GH.pin(B, -5, 12, 1.8);
      return { xF: L, rail: [18, L - 10, -39], optX: L * .5, stock: [-12, 2], grip: [t.gripX, 29], mag: { x: magX, y: 30, w: 38 }, hg: [-28, 24], barrelR: 6.5, gasDefault: null, ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -12;
          B.P(`M${x - 14},-14 L${x + 2},-14 L${x + 2},18 L${x - 14},18 Z`, W1);
          B.Ci(x - 6, 2, 3.8, W2, C.main);
          B.P(`M${x - 14},-12 L${x - 164},-10 L${x - 164},-2 L${x - 14},-4 Z`, W1);
          B.P(`M${x - 14},12 L${x - 164},44 L${x - 164},36 L${x - 14},4 Z`, W1);
          B.L(x - 92, -3, x - 92, 22, C.main, 2.2);
          B.P(`M${x - 174},-14 L${x - 164},-14 L${x - 164},48 L${x - 174},48 Z`, W1);
          GH.hserr(B, -9, 43, x - 172, x - 166, 5);
          B.anchor('stock', x - 92, 12);
        },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'plum'); },
        mag() {  
          drawMag(B, { x: geo.mag.x, y: geo.mag.y, w: 38 }, { k: 'smg', n: ctx.V('mag').n || 30 });
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 6.5, mx = x0 + 210, h2 = x0 + 158;
        AKX.rearSight(B, x0);
        GH.barrel(B, x0, mx, r, 0);
         
        B.P(`M${x0},-14 L${h2},-14 L${h2 + 4},-8 L${h2 + 4},18 Q${h2},24 ${h2 - 8},24 L${x0 + 4},24 Q${x0},24 ${x0},16 Z`, W1);
        B.R(x0, -14, 7, 38, .6, W2, C.main);
        GH.slots(B, x0 + 18, h2 - 8, -6, 20, 5, 8); GH.slots(B, x0 + 18, h2 - 8, 8, 20, 5, 8);
        B.P(`M${x0 + 36},-30 L${h2 - 6},-30 L${h2},-24 L${h2},-14 L${x0 + 36},-14 Z`, W1); GH.serr(B, x0 + 48, h2 - 10, -28, -17, 6);
         
        const fx = mx - 28;
        B.P(`M${fx},${-r - 2} L${fx + 26},${-r - 2} L${fx + 26},${r + 2} L${fx},${r + 2} Z`, W1);
        B.P(`M${fx + 4},${-r - 2} L${fx + 6},${-r - 24} L${fx + 10},${-r - 24} L${fx + 10},${-r - 10} L${fx + 16},${-r - 10} L${fx + 16},${-r - 24} L${fx + 20},${-r - 24} L${fx + 22},${-r - 2} Z`, W1);
        B.L(fx + 13, -r - 3, fx + 13, -r - 16, C.main, 1.1);
        B.Ci(fx + 13, r + 10, 6, W2, C.main);
        B.anchor('handguard', x0 + 100, 24);
        const endX = muz(mx, x => {
          B.P(`M${x},-9 L${x + 40},-9 L${x + 42},-7 L${x + 42},7 L${x + 40},9 L${x},9 Z`);
          for (let i = 0; i < 3; i++) B.R(x + 12 + i * 9, -6, 5, 7, 2.5, .45, C.fine); B.anchor('muzzle', x + 20, -9); return x + 42;
        });
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: false, bottom: true, side: true }, bot: 24, top: -30 } };
      });
    }
  };

   
  GUNS['Saiga-12K-030'] = {
    rec(B) {
      const L = 272, magX = L - 100;
      const t = AKX.body(B, { L, magX, magW: 70 });
      AKX.cover74(B, L); AKX.selector(B, L, 'tab');
      B.P('M-10,-16 L2,-16 L2,22 L-10,22 Z', W1);
      return { xF: L, rail: null, optX: L * .5, stock: [-10, 2], grip: [t.gripX, 29], mag: { x: magX, y: 30, w: 70 }, hg: [-30, 26], barrelR: 11, gasDefault: null, side: [L * .52, -8], ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() { AKX.tubeFold(B, -10, 236); },
        grip() { AKX.grip(B, geo.grip[0], geo.grip[1], 'plum'); },
        mag() {  
          const x = geo.mag.x, y = geo.mag.y, w = 70, n = ctx.V('mag').n || 8, len = n <= 5 ? 84 : n <= 8 ? 122 : 170, bx = len * .26;
          B.P(`M${x},${y} L${x + w},${y} L${x + w + bx},${y + len} L${x + bx + 4},${y + len + 12} Z`);
          for (let i = 1; i <= 6; i++) { const tt = i / 7; B.L(x + bx * tt + 6, y + len * tt + 10 * tt, x + w + bx * tt - 6, y + len * tt, C.fine, .5); }
          B.P(`M${x + bx + 2},${y + len + 6} L${x + w + bx - 2},${y + len - 6} L${x + w + bx + 2},${y + len + 2} L${x + bx + 6},${y + len + 16} Z`, W1);
          B.anchor('mag', x + w / 2 + bx / 2, y + len * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 11, mx = x0 + 296, h2 = x0 + 184;
        AKX.rearSight(B, x0);
        GH.barrel(B, x0, mx, r, 0);
         
        B.P(`M${x0},-14 L${h2},-14 L${h2 + 4},-8 L${h2 + 4},20 Q${h2},26 ${h2 - 8},26 L${x0 + 4},26 Q${x0},26 ${x0},18 Z`, W1);
        B.R(x0, -14, 7, 40, .6, W2, C.main);
        for (let x = x0 + 18; x < h2 - 8; x += 12) B.L(x, -10, x, 22, C.fine, .45);
        B.P(`M${x0 + 36},-32 L${h2 - 4},-32 L${h2},-28 L${h2},-14 L${x0 + 36},-14 Z`, W1); for (let x = x0 + 50; x < h2 - 12; x += 26) B.R(x, -27, 14, 7, 3.5, .45, C.fine);
        const gx = x0 + 212;
        B.P(`M${h2},-28 L${gx},-28 L${gx},-16 L${h2},-16 Z`, W1);
        B.P(`M${gx},-30 L${gx + 34},-30 L${gx + 38},-22 L${gx + 38},${r + 2} L${gx},${r + 2} Z`, W1);
        B.Ci(gx + 22, -21, 5, W2, C.main); B.L(gx + 18, -21, gx + 26, -21, C.fine, .6);
        B.P(`M${gx + 8},-30 L${gx + 10},-46 Q${gx + 15},-50 ${gx + 20},-46 L${gx + 22},-30 Z`, W1); B.L(gx + 15, -31, gx + 15, -44, C.main, 1.2);
        B.H(x0, -r, h2, -r); B.H(x0, r, h2, r);
        B.anchor('handguard', x0 + 110, 26); B.anchor('gas', gx + 18, -30);
        const endX = muz(mx, x => { B.P(`M${x},-12 L${x + 16},-12 L${x + 16},12 L${x},12 Z`, W1); GH.knurl(B, `M${x + 2},-11 L${x + 14},-11 L${x + 14},11 L${x + 2},11 Z`); B.anchor('muzzle', x + 8, -12); return x + 16; });
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: false, bottom: false, side: false }, bot: 26, top: -32 } };
      });
    }
  };

   
  GUNS['VPO-135M'] = {
    rec(B) {
       
      B.P('M0,-12 Q0,-20 10,-20 L172,-20 L172,12 L0,12 Z');
      GH.edge(B, 'M4,-12 L168,-12');
      B.R(36, -9, 86, 6, 3, .5, C.main); B.P('M110,-12 L120,-12 L124,-6 L120,0 L110,0 Z', W2);
      B.P('M126,-20 L150,-20 L148,-30 L130,-30 Z', W1); B.R(134, -34, 10, 4, 1, W2, C.main);
      B.Ci(166, 8, 4, W2, C.main); GH.pin(B, 166, 8, 1.6);
      B.P('M6,-20 L22,-20 L20,-26 L8,-26 Z', W2);
      return { xF: 172, rail: null, optX: 98, stock: [0, 4], grip: null, mag: { x: 124, y: 34, w: 30 }, hg: [-16, 16], barrelR: 6.8, gasDefault: null, side: [98, -4], ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          B.P('M166,12 L166,28 L108,28 L102,34 L42,34 L34,28 L-8,28 Q-24,28 -44,18 Q-60,10 -78,10 L-188,2 Q-196,2 -196,10 L-196,60 Q-196,68 -188,68 L-80,46 Q-58,42 -42,32 Q-26,22 -8,22 L-8,12 Z', W1);
          for (let i = 0; i < 3; i++) B.D(`M${-16 - i * 4},${14 + i * 3} Q-104,${14 + i * 6} -186,${12 + i * 16}`, C.hid, .35);
          B.R(-204, 0, 9, 70, 2.2, W1); GH.pin(B, -199.5, 8, 1.4); GH.pin(B, -199.5, 62, 1.4);
          B.P('M108,28 L156,28 L156,38 L108,38 Z', W1); GH.edge(B, 'M112,33 L152,33'); GH.pin(B, 148, 22, 1.6);
          B.trig(42, 34, 94, 52, { wall: 4.6, round: true, tx: 66 });
          B.Ci(-120, 42, 3.6, W2, C.main); GH.hex(B, -18, 14, 1.8);
          B.anchor('stock', -116, 30);
        },
        grip() {},
        mag() {  
          drawMag(B, { x: 116, y: 38, w: 32 }, { k: 'smg', n: ctx.V('mag').n || 35 });
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, x1 = x0 + 262;
         
        B.P(`M${x0},-16 L${x1},-16 L${x1 + 22},-16 L${x1 + 10},16 L${x0},16 Z`);
        for (let row = 0; row < 3; row++) for (let x = x0 + 14 + (row % 2) * 12; x < x1 - 20; x += 24) B.R(x, -11 + row * 8, 14, 5, 2.5, .5, C.main);
        GH.edge(B, `M${x1},-16 L${x1},16`); B.R(x1 + 2, -6, 8, 6, 3, .45, C.fine);
        B.DH(`M${x0},-6 L${x1},-6 M${x0},6 L${x1},6`);
        B.P(`M${x1 - 14},-16 L${x1 + 2},-16 L${x1},-24 L${x1 - 12},-24 Z`, W1); B.P(`M${x1 - 12},-24 Q${x1 - 12},-34 ${x1 - 6},-34 Q${x1},-34 ${x1},-24`, W2); B.L(x1 - 6, -24, x1 - 6, -31, C.main, 1.1);
        B.anchor('handguard', x0 + 120, 16); B.anchor('barrel', x0 + 180, 6); B.anchor('muzzle', x1 + 6, -16);
        const endX = ctx.isDefault('muzzle') ? x1 + 22 : ctx.gen.drawMuzzle(B, x1 + 22, ctx.V('muzzle'), 'smg');
        return { muzzleX: x1 + 22, endX, hgInfo: { x1, rails: { top: false, bottom: false, side: false }, bot: 16, top: -16 } };
      });
    }
  };

   
  GUNS['OP-SKS'] = {
    rec(B) {
      B.P('M0,-18 L232,-18 L232,12 L0,12 Z');
      B.P('M-2,-18 L-2,-26 L12,-28 L196,-28 L204,-18 Z', W1); GH.edge(B, 'M14,-23 L194,-23');
      B.P('M-10,-24 L4,-24 L4,-10 L-6,-10 Z', W2);  
      B.R(120, -16, 92, 10, 1.5, W2, C.main); B.P('M196,-16 L210,-16 L214,-6 Q214,2 206,2 L200,-6 Z', W1); B.Ci(208, -2, 4, W2, C.main);
      GH.edge(B, 'M4,4 L228,4'); GH.pin(B, 20, 0, 1.8); GH.pin(B, 226, 6, 1.6);
      return { xF: 232, rail: null, optX: 120, stock: [0, 0], grip: null, mag: { x: 100, y: 22, w: 72 }, hg: [-28, 22], barrelR: 7, gasDefault: null, side: [140, -4], ownSights: true };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          B.P('M232,12 L232,22 L176,22 L172,26 L100,26 L96,22 L40,26 L-28,34 L-210,64 Q-218,66 -218,58 L-218,12 Q-218,4 -210,4 L-50,-4 L0,-8 L0,12 Z', W1);
          for (let i = 0; i < 3; i++) B.D(`M${190 - i * 10},${14 + i * 2} Q-40,${10 + i * 6} -208,${12 + i * 12}`, C.hid, .35);
          B.R(-227, 2, 10, 68, 2.2, W1); GH.pin(B, -222, 10, 1.5); GH.pin(B, -222, 62, 1.5);
          B.trig(44, 26, 90, 48, { wall: 4.8, tx: 65 });
          B.Ci(-54, 16, 3.6, W2, C.main); B.R(-132, 42, 24, 5.5, 2.5, .45, C.fine);
          B.anchor('stock', -126, 30);
        },
        grip() {},
        magOk: v => v.k === 'box',
        mag() {  
          const x = 100, y = 22, w = 72, n = ctx.V('mag').n || 10, h = n > 10 ? 70 : 32;
          B.P(`M${x},${y} L${x + w},${y} L${x + w - 4},${y + h} Q${x + w - 6},${y + h + 6} ${x + w - 14},${y + h + 6} L${x + 10},${y + h + 6} Q${x + 2},${y + h + 6} ${x},${y + h} Z`);
          GH.edge(B, `M${x + 6},${y + h - 4} L${x + w - 8},${y + h - 4}`); GH.pin(B, x + w - 10, y + 8, 1.6);
          B.anchor('mag', x + w / 2, y + h * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, r = 7, mx = x0 + 312, h2 = x0 + 154;
        GH.barrel(B, x0, mx, r, 1.5);
         
        B.P(`M${x0},-18 L${x0 + 40},-18 L${x0 + 40},12 L${x0},12 Z`, W1);
        B.P(`M${x0},-18 L${x0 + 40},-18 L${x0 + 40},-25 L${x0 + 32},-29 L${x0 + 4},-29 L${x0},-25 Z`, W1);
        B.P(`M${x0 + 4},-29 L${x0 + 36},-34 L${x0 + 38},-30 L${x0 + 8},-27 Z`, W2); GH.serr(B, x0 + 10, x0 + 30, -32.5, -29.5, 3.5);
         
        B.P(`M${x0},22 L${h2 - 14},20 Q${h2 + 6},18 ${h2 + 6},6 L${h2 + 6},-6 L${x0 + 40},-8 L${x0},-8 Z`, W1);
        B.R(x0 + 18, 4, h2 - x0 - 42, 6, 3, .46, C.fine);
        B.R(h2 - 14, -9, 9, 24, 1, W2, C.main);
        B.P(`M${x0 + 40},-26 L${h2 - 8},-26 Q${h2},-26 ${h2},-20 L${h2},-10 L${x0 + 40},-10 Z`, W1);
        for (let i = 0; i < 2; i++) B.D(`M${x0 + 46},${-21 + i * 5} L${h2 - 6},${-21 + i * 5}`, C.hid, .35);
        const gx = x0 + 194;
        B.P(`M${h2},-24 L${gx},-24 L${gx},-12 L${h2},-12 Z`, W1);
        B.P(`M${gx},-26 L${gx + 26},-26 L${gx + 26},${r + 2} L${gx},${r + 2} Z`, W1); B.Ci(gx + 13, -18, 3.2, W2, C.main);
        B.P(`M${gx + 44},${r} L${gx + 62},${r} L${gx + 60},${r + 10} L${gx + 46},${r + 10} Z`, W2);  
        const fx = mx - 30;
        B.P(`M${fx},${-r - 1} L${fx + 24},${-r - 1} L${fx + 24},${r + 2} L${fx},${r + 2} Z`, W1);
        B.P(`M${fx + 4},${-r - 1} Q${fx + 4},${-r - 22} ${fx + 12},${-r - 22} Q${fx + 20},${-r - 22} ${fx + 20},${-r - 1}`, W1); B.L(fx + 12, -r - 3, fx + 12, -r - 16, C.main, 1.2);
        B.anchor('handguard', x0 + 82, 14); B.anchor('gas', gx + 13, -26);
        const endX = muz(mx, null);
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: false, bottom: false, side: false }, bot: 20, top: -26 } };
      });
    }
  };

   
  const ARX = {
    ctr(B, x, y) { drawStock(B, x, y, { k: 'ctr' }); },
    moe(B, gx, gy) { drawGrip(B, gx, gy, { k: 'a2' }); },
    upper(B, L, o) {
      B.P(`M0,-20 L${L},-20 L${L},12 L4,12 Q0,12 0,8 Z`);
      B.L(0, 11.2, L, 11.2, C.main, .55);
      B.P('M-13,-18 L12,-18 L12,-12 L-13,-12 Z', W2);
      B.D('M-13,-15 L-18,-15 L-18,-10 L-13,-10', C.main, W2);
      if (o.fa) {
        B.P('M54,-14 L74,-14 L76,-3 L60,3 Q53,4 52,-3 L52,-10 Z', W2);
        B.Ci(55, -5, 4.8, W1, C.main); B.Ci(55, -5, 2.6, .45, C.fine);
        B.screw(64, -9.5, 1.4, 'pin');
      }
      B.P('M76,-15 L91,-15 L91,2 L80,2 L73,-4 L73,-10 Z', W1);
      B.D('M80,-15 L80,2 M73,-10 L80,-6', C.fine, .45);
      B.R(92, -14, 58, 13, 1.8, W1, C.main, C.bg);
      B.L(95, -10.5, 147, -10.5, C.fine, .45); B.L(95, -4, 147, -4, C.fine, .4);
      for (let tx = 98; tx <= 119; tx += 3.5) B.L(tx, -10, tx, -4.5, C.fine, .42);
      B.Ci(136, -7.2, 1.5, .45, C.fine); B.Ci(142, -7.2, 1.5, .45, C.fine);
      B.R(94, 0, 54, 9.6, 1.2, W1, C.main, C.bg);
      B.R(97, 2, 48, 5.6, 0.8, .45, C.fine, 'none');
      B.R(116, -0.8, 10, 5.4, 0.8, W2, C.main, C.bg);
      B.L(93, 10.6, 149, 10.6, C.main, 1.0);
      B.P(`M${L - 16},-20 L${L},-21.5 L${L},16.5 L${L - 16},13 Z`, W1);
      for (let dx = L - 13.5; dx < L - 1; dx += 2.6) B.L(dx, -20.5, dx, 14.5, C.fine, .48);
      B.pica(0, L - 16, -20, true, true);
    }
  };
  GH.screw = (B, x, y, r) => B.screw(x, y, r, 'cross');

   
  GUNS['Mk47 Resolute'] = {
    rec(B) {
      ARX.upper(B, 206, { fa: true });
       
      B.P('M6,12 L180,12 L180,26 L176,30 L174,54 L118,54 L114,30 L58,30 L48,36 L36,36 Q26,36 20,30 L10,30 Q6,28 6,22 Z', W1);
      B.P('M114,47 L178,47 L180,56 L112,56 Z', W2);
      B.trig(48, 36, 113, 52, { wall: 4.8, yr: 38, round: true, tx: 76 });
      B.P('M102,30 L114,30 L114,46 L108,55 L102,51 Z', W2); GH.serr(B, 104, 112, 34, 47, 2.5);
      B.Ci(36, 20, 4.2, W2, C.main); B.D('M36,20 L48,15', C.main, 1.6);
      GH.pin(B, 16, 18, 2.4); GH.pin(B, 174, 18, 2.4); GH.pin(B, 64, 22, 1.7); GH.pin(B, 86, 22, 1.7);
      GH.edge(B, 'M118,30 L174,30'); B.L(122, 34, 122, 46, C.fine, .45); B.L(168, 34, 168, 46, C.fine, .45);
      return { xF: 206, rail: [0, 446, -28], optX: 108, stock: [-6, 0], grip: [20, 30], mag: { x: 120, y: 54, w: 54 }, hg: [-20, 18], barrelR: 7.5, gasDefault: 'low', hgOverlap: 0 };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() { ARX.ctr(B, -6, 0); },
        grip() { drawGrip(B, 20, 30, { k: 'moe', _id: 'gp_k2' }); },
        mag() { AKX.mag545(B, 120, 54, 54, ctx.V('mag').n || 30); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 206, x1 = 446, mx = 486, r = 7.5;
        GH.barrel(B, x0, mx, r, 1.2);
         
        B.P(`M${x0},-20 L${x1 - 4},-20 L${x1},-15 L${x1},13 L${x1 - 6},18 L${x0},18 Z`, W1);
        B.pica(x0, x1 - 4, -20, true);
        GH.edge(B, `M${x0},-12 L${x1 - 2},-12`); GH.edge(B, `M${x0 + 18},13 L${x1 - 6},13`);
        GH.slots(B, x0 + 22, x1 - 18, -7, 20, 5, 8); GH.slots(B, x0 + 22, x1 - 18, 3, 20, 5, 8);
        GH.hex(B, x0 + 9, -2, 2); GH.hex(B, x0 + 9, 8, 2); GH.qd(B, x1 - 12, 0, 3.4);
        B.H(x0, -r, x1, -r); B.H(x0, r, x1, r); B.DH(`M${x1 - 54},-12 L${x1 - 30},-12 L${x1 - 30},10 L${x1 - 54},10 Z`);
        B.anchor('handguard', x0 + 120, 18); B.anchor('gas', x1 - 42, -12);
        const endX = muz(mx, x => {  
          B.P(`M${x},-10.5 L${x + 48},-10.5 L${x + 51},-8 L${x + 51},8 L${x + 48},10.5 L${x},10.5 Z`, W1);
          [8, 23, 38].forEach(d => B.R(x + d, -7.5, 9, 15, 2, .5, C.main));
          B.anchor('muzzle', x + 25, -10.5); return x + 51;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 18, top: -20 } };
      });
    }
  };

   
  GUNS['QCQ-241'] = {
    rec(B) {
       
      B.P('M0,-23 L192,-23 L192,10 L0,10 Z', W1);
      B.pica(0, 192, -23, true, true); GH.edge(B, 'M4,-14 L188,-14');
      B.P('M74,-12 L86,-12 L86,2 L76,2 L71,-4 Z', W2);  
      B.R(88, -11, 52, 12, 1.5, W1); B.DH('M92,-8 L136,-8 L136,-1 L92,-1 Z');
       
      B.P('M4,10 L166,10 L166,22 L160,40 L114,40 L110,26 L56,26 L46,32 L36,32 Q26,32 20,26 L10,26 Q4,24 4,18 Z', W1);
      B.P('M112,35 L162,35 L163,41 L111,41 Z', W2);
      B.trig(46, 32, 111, 47, { wall: 4.5, round: true, tx: 74 });
      B.Ci(36, 17, 3.8, W2, C.main); B.D('M36,17 L46,12', C.main, 1.6);
      GH.pin(B, 14, 16, 2.2); GH.pin(B, 162, 16, 2.2);
      B.R(98, 14, 8, 8, 1.6, W2, C.main);
      B.P('M-10,-18 L2,-18 L2,18 L-10,18 Z', W1); GH.pin(B, -4, 10, 1.8);
      return { xF: 192, rail: [0, 302, -31], optX: 96, stock: [-10, 0], grip: [20, 26], mag: { x: 118, y: 40, w: 36 }, hg: [-23, 14], barrelR: 6.4, gasDefault: null };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -10;
          B.R(x - 148, -10, 148, 6.5, 2, W1);
          B.R(x - 148, 10, 148, 5.5, 2, W1);
          for (let px = x - 34; px >= x - 130; px -= 24) B.Ci(px, -6.8, 1.5, .42, C.fine);
          B.P(`M${x - 158},-16 L${x - 146},-16 L${x - 146},40 L${x - 158},40 Q${x - 160},38 ${x - 160},33 L${x - 160},-11 Z`, W1);
          GH.hserr(B, -10, 34, x - 158, x - 150, 5);
          B.anchor('stock', x - 88, 10);
        },
        grip() { drawGrip(B, 20, 26, { k: 'moe', _id: 'gp_k2' }); },
        mag() { drawMag(B, { x: 118, y: 40, w: 36 }, { k: 'smg', n: ctx.V('mag').n || 30 }); }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 192, x1 = 302, mx = 326, r = 6.4;
        GH.barrel(B, x0, mx, r, 1);
         
        B.P(`M${x0},-23 L${x1},-23 L${x1},8 L${x1 - 8},14 L${x0},14 Z`, W1);
        B.pica(x0, x1, -23, true);
        B.R(x0 + 6, -12, 50, 5.5, 2.5, .5, C.main);  
        B.P(`M${x0 + 14},-15 L${x0 + 28},-15 L${x0 + 31},-9 L${x0 + 28},-4 L${x0 + 14},-4 Z`, W1);
        GH.slots(B, x0 + 12, x1 - 12, 2, 20, 5, 8);
        B.P(`M${x1 - 8},14 L${x1 - 22},14 L${x1 - 20},24 L${x1 - 8},19 Z`, W2); GH.hex(B, x0 + 6, -1, 1.8);
        B.anchor('handguard', x0 + 56, 14);
        const endX = muz(mx, x => {
          B.P(`M${x},-8.5 L${x + 34},-8.5 L${x + 36},-6.5 L${x + 36},6.5 L${x + 34},8.5 L${x},8.5 Z`, W1);
          for (let i = 0; i < 3; i++) B.R(x + 9 + i * 8, -5.5, 4.5, 6, 2, .45, C.fine);
          B.anchor('muzzle', x + 17, -8.5); return x + 36;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 14, top: -23 } };
      });
    }
  };

   
  GUNS['SA58 OSW'] = {
    rec(B) {
       
      B.P('M0,-12 L12,-24 L248,-24 L248,13 L0,13 Z', W1);
      B.P('M12,-24 L242,-24 L242,-29 L12,-29 Z', W1); B.pica(12, 242, -29, true, true);
      GH.edge(B, 'M14,-16 L246,-16'); GH.edge(B, 'M4,5 L246,5');
      B.R(110, -14, 62, 14, 1.5, W1); B.DH('M114,-10 L168,-10 L168,-2 L114,-2 Z');
       
      B.P('M204,-11 L228,-11 L228,-3 L204,-3 Z', W1); B.P('M216,-11 L222,-20 L228,-20 L224,-11', W2);
      B.P('M4,-4 L11,-4 L11,11 L4,11 Z', W2);  
      GH.pin(B, 236, 7, 2); GH.pin(B, 14, -4, 1.6);
       
      B.P('M6,13 L216,13 L216,26 L210,30 L208,56 L154,56 L150,30 L108,30 L98,36 L48,36 Q38,36 32,30 L12,30 Q6,28 6,22 Z', W1);
      B.trig(98, 36, 150, 52, { wall: 4.8, yr: 38, round: true, tx: 120 });
      B.Ci(74, 21, 4.6, W2, C.main); B.D('M74,21 L88,14', C.main, 1.8);
      B.Ci(152, 18, 4.2, W2, C.main); GH.pin(B, 152, 18, 1.7);  
      B.P('M140,30 L148,30 L148,44 L142,46 Z', W2);
      GH.edge(B, 'M154,34 L208,34');
      B.P('M-14,-14 L4,-14 L4,26 L-14,26 Z', W1); B.Ci(-5, 18, 4.4, W2, C.main); GH.pin(B, -5, 18, 1.6);
      return { xF: 248, rail: [12, 242, -37], optX: 128, stock: [-14, 2], grip: [32, 30], mag: { x: 154, y: 56, w: 54 }, hg: [-22, 18], barrelR: 8.6, gasDefault: 'low', hgOverlap: 0 };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -14;
          B.P(`M${x},-12 L${x - 178},-13 L${x - 178},-4 L${x},-3 Z`, W1);
          B.P(`M${x},11 L${x - 110},13 Q${x - 122},13 ${x - 130},21 L${x - 178},48 L${x - 178},38 L${x - 132},14 Q${x - 122},4 ${x - 108},4 L${x},2 Z`, W1);
          B.P(`M${x - 108},-12 L${x - 94},-12 L${x - 94},11 L${x - 108},11 Z`, W2);
          B.P(`M${x - 190},-17 L${x - 177},-17 L${x - 177},50 L${x - 190},50 Q${x - 192},48 ${x - 192},43 L${x - 192},-12 Z`, W1);
          GH.hserr(B, -11, 44, x - 189, x - 180, 5);
          B.anchor('stock', x - 100, 14);
        },
        grip() {  
          const gx = 32, gy = 30;
          B.P(`M${gx + 4},${gy} L${gx + 34},${gy} L${gx + 26},${gy + 16} L${gx + 15},${gy + 70} Q${gx + 13},${gy + 76} ${gx + 7},${gy + 76} L${gx - 11},${gy + 74} Q${gx - 17},${gy + 72} ${gx - 15},${gy + 66} L${gx + 2},${gy + 12} Z`, W1);
          for (let i = 0; i < 6; i++) { const y = gy + 22 + i * 7.5, t = (y - gy) / 76; B.L(gx + 1 - t * 14 + 3, y, gx + 25 - t * 11 - 3, y - 2, C.fine, .45); }
          B.anchor('grip', gx + 6, gy + 42);
        },
        mag() {  
          const x = geo.mag.x, y = geo.mag.y, w = 54, n = ctx.V('mag').n || 20, len = n <= 10 ? 60 : n <= 20 ? 104 : 150, bx = len * .1;
          B.P(`M${x},${y} L${x + w},${y} L${x + w + bx},${y + len} L${x + bx},${y + len} Z`, W1);
          for (let i = 0; i < 2; i++) { const t0 = .18 + i * .4; B.R(x + 9 + bx * (t0 + .1), y + len * t0, w - 20, len * .3, 3, .45, C.fine); }
          B.P(`M${x + bx - 3},${y + len} L${x + w + bx + 3},${y + len} L${x + w + bx + 3},${y + len + 7} L${x + bx - 3},${y + len + 7} Z`, W1);
          B.anchor('mag', x + w / 2 + bx / 2, y + len * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = geo.xF, x1 = 396, gx = 398, mx = 446, r = 8.6;
         
        GH.barrel(B, x0, mx, r, 1);
        B.P(`M${x0},-22 L${x1},-22 L${x1},13 Q${x1 - 2},18 ${x1 - 8},18 L${x0},18 Z`, W1);
        B.pica(x0, x1, -22, true); GH.edge(B, `M${x0},-2 L${x1},-2`);
        GH.slots(B, x0 + 12, x1 - 10, -14, 20, 5, 8); GH.slots(B, x0 + 12, x1 - 10, 5, 20, 5, 8);
        B.R(x0 + 2, 18, x1 - x0 - 10, 4, 1, .45, C.fine);
        B.H(x0, -r, x1, -r); B.H(x0, r, x1, r);
         
        B.P(`M${gx},-22 L${gx + 32},-22 L${gx + 32},${r + 3} L${gx},${r + 3} Z`, W1);
        B.Ci(gx + 16, -12, 4.6, W2, C.main); B.knurl(gx + 16, -12, 2.2, 4.2, 30);
        B.anchor('handguard', x0 + 74, 18); B.anchor('gas', gx + 16, -22);
        const endX = muz(mx, x => {
          B.P(`M${x},-11.5 L${x + 46},-11.5 L${x + 49},-8.5 L${x + 49},8.5 L${x + 46},11.5 L${x},11.5 Z`, W1);
          for (let i = 0; i < 3; i++) B.R(x + 10 + i * 12, -8.5, 7, 17, 2, .5, C.main);
          B.anchor('muzzle', x + 24, -11.5); return x + 49;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 18, top: -22 } };
      });
    }
  };

   
  GUNS['Mk14 Mod 1 EBR'] = {
    rec(B) {
       
      B.P('M0,-24 L204,-24 L204,26 L194,28 L190,52 L126,52 L122,40 L26,40 L20,28 L0,28 Z', W1);
      B.pica(52, 204, -24, true, true);
       
      B.P('M10,-24 L42,-24 L40,-36 L14,-36 Z', W1); B.L(27, -25, 27, -34, C.main, 1.3);
      B.P('M14,-18 L118,-18 L122,-12 L192,-12 L192,2 L14,2 Z', W2);
      B.R(118, -11, 84, 7.5, 1.5, .5, C.main);
      B.P('M140,-12 L156,-12 L160,-2 L150,6 L140,0 Z', W1);
      GH.slots(B, 22, 184, 11, 32, 6, 10);  
      GH.edge(B, 'M4,6 L200,6'); GH.hex(B, 6, -8, 2); GH.hex(B, 198, -8, 2); GH.hex(B, 6, 20, 2); GH.hex(B, 198, 20, 2);
      B.trig(66, 40, 120, 56, { wall: 4.8, tx: 90 });
      return { xF: 204, rail: [52, 434, -32], optX: 140, stock: [-4, 0], grip: [34, 40], mag: { x: 128, y: 52, w: 58 }, hg: [-24, 26], barrelR: 8.6, gasDefault: null };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          B.R(-194, -12, 190, 6.5, 3, W1); B.R(-194, 12, 190, 6.5, 3, W1); B.R(-18, -18, 18, 42, 2, W1);
          for (let x = -38; x > -186; x -= 22) B.L(x, -10.5, x, -7, C.fine, .5);
          B.P('M-184,-18 L-84,-18 L-88,-30 L-180,-30 Q-188,-30 -188,-24 Z', W1);
          B.R(-152, -18, 7, 7, 1, .45, C.fine); B.R(-108, -18, 7, 7, 1, .45, C.fine);
          B.P('M-198,-20 L-184,-20 L-184,56 Q-184,60 -189,60 L-198,60 Z', W1);
          B.R(-208, -20, 10, 80, 2.5, W1); GH.hserr(B, -14, 54, -206, -200, 5.5);
          B.anchor('stock', -112, 10);
        },
        grip() { drawGrip(B, 34, 40, { k: 'rubber' }); },
        mag() {  
          const x = 128, y = 52, w = 58, n = ctx.V('mag').n || 20, len = n <= 10 ? 50 : 84;
          B.P(`M${x},${y} L${x + w},${y} L${x + w + 4},${y + len} L${x + 4},${y + len} Z`, W1);
          B.R(x + 8, y + 10, w - 16, len - 24, 3, .45, C.fine); GH.edge(B, `M${x + 10},${y + 8} L${x + w - 6},${y + 8}`);
          B.P(`M${x + 1},${y + len} L${x + w + 7},${y + len} L${x + w + 7},${y + len + 7} L${x + 1},${y + len + 7} Z`, W1);
          B.anchor('mag', x + w / 2, y + len * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 204, x1 = 436, mx = 516, r = 8.6;
        GH.barrel(B, x0, mx, r, 1);
         
        B.P(`M${x1},${r + 2} L${x1 + 66},${r + 2} L${x1 + 66},${r + 14} L${x1},${r + 14} Z`, W1);
        B.P(`M${x1 + 52},${-r - 2} L${x1 + 74},${-r - 2} L${x1 + 74},${r + 14} L${x1 + 52},${r + 14} Z`, W1);
        B.P(`M${x1 + 56},${-r - 2} L${x1 + 58},${-r - 22} L${x1 + 68},${-r - 22} L${x1 + 70},${-r - 2}`, W1); B.L(x1 + 63, -r - 4, x1 + 63, -r - 18, C.main, 1.1);
         
        B.P(`M${x0},-24 L${x1},-24 L${x1},24 L${x0},24 Z`, W1);
        B.pica(x0, x1 - 2, -24, true); B.pica(x0 + 6, x1 - 6, 24, false);
        B.sideRail(x0 + 8, x1 - 8, -5, 11);
        GH.slots(B, x0 + 14, x1 - 14, -17, 22, 5.5, 9); GH.slots(B, x0 + 14, x1 - 14, 10, 22, 5.5, 9);
        GH.hex(B, x0 + 6, -18, 1.8); GH.hex(B, x1 - 6, -18, 1.8); GH.hex(B, x0 + 6, 18, 1.8); GH.hex(B, x1 - 6, 18, 1.8);
        B.anchor('handguard', x0 + 114, 32); B.anchor('gas', x1 + 32, r + 8);
        const endX = muz(mx, x => {  
          B.P(`M${x},-10 L${x + 14},-10 L${x + 14},10 L${x},10 Z`, W1);
          B.P(`M${x + 14},-9.5 L${x + 54},-9.5 L${x + 54},-5 L${x + 18},-5 L${x + 18},5 L${x + 54},5 L${x + 54},9.5 L${x + 14},9.5 Z`, W1);
          B.P(`M${x + 18},-2 L${x + 54},-2 L${x + 54},2 L${x + 18},2 Z`, W2);
          B.anchor('muzzle', x + 28, -10); return x + 54;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 32, top: -24 } };
      });
    }
  };

   
  GUNS['Mk46 Mod 2'] = {
    rec(B, ctx) {
       
      B.P('M0,-20 L274,-20 L274,28 L236,28 L232,36 L44,36 L40,28 L0,28 Z', W1);
      GH.edge(B, 'M4,-10 L270,-10'); GH.edge(B, 'M4,20 L270,20');
      B.R(20, -6, 98, 5.5, 2.5, .48, C.fine); B.R(20, 7, 98, 5.5, 2.5, .48, C.fine);
      B.R(146, -14, 62, 12, 1.5, W2, C.main);
       
      B.P('M14,-20 L18,-33 L234,-33 L242,-26 L242,-20 Z', W1); B.pica(34, 218, -33, true);
      GH.edge(B, 'M22,-27 L232,-27'); B.Ci(236, -24, 3.6, W2, C.main); GH.pin(B, 236, -24, 1.4);
      B.R(128, 3, 134, 7.5, 3.5, .5, C.main); B.P('M244,1 L260,1 L265,6.5 L260,12 L244,12 Z', W1);
      B.R(144, 18, 88, 10, 1.2, W2, C.main);
      [[8, 0], [8, 15], [266, 0], [266, 15], [124, -6], [124, 14]].forEach(([x, y]) => GH.pin(B, x, y, 1.8));
      B.trig(72, 36, 124, 54, { wall: 4.8, tx: 96 }); B.Ci(56, 30, 3.8, W2, C.main);
      B.P('M-14,-16 L0,-16 L0,26 L-14,26 Z', W1); GH.pin(B, -7, 18, 2);
       
      if (!ctx || ctx.isDefault('mag') || ctx.V('mag').k === 'belt') {
        for (let i = 0; i < 6; i++) {
          const cx = 156 + i * 11.5;
          const cy = 22 + Math.sin((i / 5) * Math.PI) * 3;
          B.P(`M${cx - 3.6},${cy + 17} L${cx - 3.6},${cy + 4} Q${cx},${cy - 2} ${cx + 3.6},${cy + 4} L${cx + 3.6},${cy + 17} Z`, W1);
          B.R(cx - 4.5, cy + 7.5, 9, 3.8, .6, W2, C.main);
          B.L(cx - 3.4, cy + 14, cx + 3.4, cy + 14, C.fine, .42);
        }
      }
      return { xF: 274, rail: [34, 218, -41], optX: 126, stock: [-14, 0], grip: [40, 36], mag: { x: 144, y: 36, w: 88 }, hg: [-20, 22], barrelR: 8.6, gasDefault: null };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -14;
          B.R(x - 56, -11, 56, 22, 2, W1);
          B.P(`M${x - 36},-14 L${x - 164},-16 Q${x - 172},-16 ${x - 172},-8 L${x - 172},50 Q${x - 172},56 ${x - 164},56 L${x - 146},56 L${x - 56},20 L${x - 36},14 Z`, W1);
          B.P(`M${x - 160},-16 L${x - 58},-14 L${x - 58},-24 L${x - 156},-26 Q${x - 160},-26 ${x - 160},-21 Z`, W2);
          B.P(`M${x - 146},18 L${x - 82},18 L${x - 140},44 L${x - 146},44 Z`, .5); GH.shade(B, `M${x - 144},21 L${x - 88},21 L${x - 140},41 L${x - 144},41 Z`);
          B.R(x - 182, -18, 10, 74, 2.5, W1); GH.hserr(B, -12, 50, x - 180, x - 174, 5.5); GH.qd(B, x - 46, 0, 3.4);
          B.anchor('stock', x - 104, 20);
        },
        grip() { drawGrip(B, 40, 36, { k: 'a2' }); },
        mag() {  
          const x = 144, y = 36, w = 88, n = ctx.V('mag').n || 200, h = n >= 200 ? 76 : 62;
          B.P(`M${x},${y} L${x + w},${y} L${x + w + 3},${y + h - 8} Q${x + w + 3},${y + h} ${x + w - 7},${y + h} L${x + 6},${y + h} Q${x - 3},${y + h} ${x - 3},${y + h - 8} Z`, W1);
          B.D(`M${x + 4},${y + 6} L${x + w - 4},${y + 6} L${x + w},${y + h - 6} L${x},${y + h - 6} Z`, C.hid, .45);
          B.R(x + w / 2 - 10, y + 8, 20, h - 20, 2, .5, C.main);
          GH.stip(B, `M${x + 8},${y + 12} L${x + w / 2 - 14},${y + 12} L${x + w / 2 - 14},${y + h - 12} L${x + 6},${y + h - 12} Z`);
          B.anchor('mag', x + w / 2, y + h * .58);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 274, x1 = 434, mx = 524, r = 8.6;
         
        GH.barrel(B, x0, mx, r, 1.5);
        for (let fx = x1 + 12; fx < mx - 18; fx += 24) B.R(fx, -3, 14, 6, 2.5, .42, C.fine);
        B.P(`M${x0 + 18},${-r - 4} L${x0 + 26},${-r - 20} L${x0 + 96},${-r - 20} L${x0 + 102},${-r - 12} L${x0 + 26},${-r - 12} L${x0 + 22},${-r - 4} Z`, W2);
        B.P(`M${x0},12 L${x1 + 62},12 L${x1 + 62},24 L${x0},24 Z`, W1);
        const gx = x1 + 54;
        B.P(`M${gx},${-r - 2} L${gx + 30},${-r - 2} L${gx + 30},26 L${gx},26 Z`, W1); B.Ci(gx + 15, 18, 3.8, W2, C.main);
        B.P(`M${gx + 7},${-r - 2} L${gx + 9},${-r - 24} L${gx + 21},${-r - 24} L${gx + 23},${-r - 2}`, W1); B.L(gx + 15, -r - 4, gx + 15, -r - 20, C.main, 1.1);
         
        B.P(`M${x0},-20 L${x1},-20 L${x1},-10 L${x0},-10 Z`, W1); GH.slots(B, x0 + 12, x1 - 12, -17, 14, 4.5, 8);
        B.P(`M${x0},-8 L${x1},-8 L${x1},30 L${x0},30 Z`, W1); B.pica(x0 + 6, x1 - 6, 30, false); B.sideRail(x0 + 8, x1 - 8, 2, 11);
        GH.slots(B, x0 + 12, x1 - 12, 17, 20, 5, 8); GH.hex(B, x0 + 6, 0, 1.8); GH.hex(B, x1 - 6, 0, 1.8);
        B.anchor('handguard', x0 + 82, 38); B.anchor('gas', gx + 15, 26);
        const endX = muz(mx, x => {
          B.P(`M${x},-10.5 L${x + 44},-10.5 L${x + 46},-8.5 L${x + 46},8.5 L${x + 44},10.5 L${x},10.5 Z`, W1);
          for (let i = 0; i < 4; i++) B.R(x + 12 + i * 8, -7.5, 4.5, 15, 2, .45, C.fine);
          B.anchor('muzzle', x + 23, -10.5); return x + 46;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: false, bottom: true, side: true }, bot: 38, top: -20 } };
      });
    }
  };

   
  GUNS['M700 PCR'] = {
    rec(B) {
       
      B.P('M20,-18 L250,-18 L250,14 L20,14 Z', W1);
      B.P('M24,-18 L250,-18 L250,-24 L24,-24 Z', W1); B.pica(24, 250, -24, true, true);
      GH.edge(B, 'M22,-4 L248,-4');
      B.R(100, -14, 78, 14, 2, W1, C.main, C.bg);
      for (let xx = 106; xx < 172; xx += 11) B.L(xx, -13, xx + 7, -1, C.fine, .45);
      B.P('M2,-12 L20,-14 L20,10 L4,8 Q0,0 2,-12 Z', W1);
      B.R(26, -8, 80, 10, 4, W2, C.main);
      B.P('M84,-4 L92,0 L72,18 L66,14 Z', W1); B.Ci(64, 20, 7.5, W1, C.main); B.Ci(64, 20, 3.6, .45);
       
      B.P('M-6,14 L250,14 L250,32 L198,32 L194,50 L148,50 L144,32 L118,32 L108,50 L86,50 L78,32 L-6,32 Z', W1);
      GH.edge(B, 'M-2,21 L246,21'); for (let x = 14; x < 70; x += 16) B.R(x, 23, 10, 5.5, 2.5, .45, C.fine);
      B.trig(86, 50, 138, 66, { wall: 4.6, flat: true, tx: 110 });
      B.P('M140,44 L148,44 L148,56 L142,56 Z', W2);
      GH.hex(B, 4, 26, 2); GH.hex(B, 238, 26, 2);
      return { xF: 250, rail: [24, 482, -32], optX: 140, stock: [-6, 18], grip: [44, 32], mag: { x: 150, y: 50, w: 44 }, hg: [-24, 26], barrelR: 9, gasDefault: null };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          const x = -6, y = 18;
          B.P(`M${x},${y - 12} L${x - 196},${y - 12} L${x - 196},${y + 58} L${x - 178},${y + 58} L${x - 134},${y + 20} L${x - 56},${y + 18} L${x},${y + 14} Z`, W1);
          B.P(`M${x - 188},${y - 12} L${x - 66},${y - 12} L${x - 66},${y - 26} L${x - 182},${y - 26} Q${x - 188},${y - 26} ${x - 188},${y - 20} Z`, W1);
          [x - 160, x - 96].forEach(px => GH.knurl(B, `M${px - 5},${y - 10} L${px + 5},${y - 10} L${px + 5},${y - 3} L${px - 5},${y - 3} Z`));
          GH.slots(B, x - 164, x - 64, y, 22, 5.5, 9);
          B.R(x - 174, y + 36, 36, 14, 2, .45, C.fine);  
          B.R(x - 206, y - 16, 10, 76, 2.5, W1); GH.hserr(B, y - 10, y + 54, x - 204, x - 198, 5);
          B.anchor('stock', x - 120, y + 20);
        },
        grip() { drawGrip(B, 44, 32, { k: 'moe' }); },
        mag() {  
          const x = 150, y = 50, w = 44, n = ctx.V('mag').n || 10, len = n <= 5 ? 40 : 66;
          B.P(`M${x},${y} L${x + w},${y} L${x + w + 2},${y + len} L${x + 2},${y + len} Z`, W1);
          GH.edge(B, `M${x + 6},${y + 8} L${x + w - 4},${y + 8}`); B.R(x + 8, y + 14, w - 16, len - 26, 2, .45, C.fine);
          B.P(`M${x - 2},${y + len} L${x + w + 4},${y + len} L${x + w + 4},${y + len + 7} L${x - 2},${y + len + 7} Z`, W1);
          B.anchor('mag', x + w / 2, y + len * .6);
        }
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 250, x1 = 484, mx = 592, r = 9;
         
        B.P(`M${x0},${-r - 2} L${x0 + 20},${-r - 2} L${x0 + 26},${-r} L${mx},${-r * .86} L${mx},${r * .86} L${x0 + 26},${r} L${x0 + 20},${r + 2} L${x0},${r + 2} Z`, W1);
        for (let x = x1 + 12; x < mx - 24; x += 34) B.R(x, -3.2, 24, 6.4, 3, .42, C.fine);
        B.anchor('barrel', x1 + 54, r);
         
        B.P(`M${x0},-24 L${x1},-24 L${x1},22 Q${x1 - 2},26 ${x1 - 8},26 L${x0},26 Z`, W1);
        B.pica(x0, x1 - 2, -24, true);
        GH.edge(B, `M${x0},-15 L${x1 - 2},-15`); GH.edge(B, `M${x0},19 L${x1 - 2},19`);
        GH.slots(B, x0 + 16, x1 - 14, -9, 24, 5.5, 9); GH.slots(B, x0 + 16, x1 - 14, 4, 24, 5.5, 9);
        GH.qd(B, x1 - 14, 14, 3.4); GH.hex(B, x0 + 8, 0, 2);
        B.H(x0, -r, x1, -r); B.H(x0, r, x1, r);
        B.anchor('handguard', x0 + 120, 26);
        const endX = muz(mx, x => {
          B.P(`M${x},-12.5 L${x + 56},-12.5 L${x + 59},-9.5 L${x + 59},9.5 L${x + 56},12.5 L${x},12.5 Z`, W1);
          [9, 25, 41].forEach(d => B.R(x + d, -9.5, 10, 19, 2, .5, C.main)); GH.knurl(B, `M${x + 1},-11.5 L${x + 6},-11.5 L${x + 6},11.5 L${x + 1},11.5 Z`);
          B.anchor('muzzle', x + 28, -12.5); return x + 59;
        });
        return { muzzleX: mx, endX, hgInfo: { x1, rails: { top: true, bottom: true, side: true }, bot: 26, top: -24 } };
      });
    }
  };

   
  GUNS['MP-155 Ultima'] = {
    rec(B) {
       
      B.P('M0,-26 L218,-26 L218,20 L0,20 Z', W1);
      B.pica(16, 218, -26, true, true);
      GH.edge(B, 'M6,-17 L214,-17'); GH.edge(B, 'M4,12 L214,12');
      B.R(14, -12, 52, 21, 2.5, W1, C.glass); B.R(19, -7.5, 42, 12, 1.5, .4, C.fine); B.L(23, -2, 42, -2, C.fine, .5); B.L(23, 2, 34, 2, C.fine, .5);
      B.R(90, -10, 88, 16, 1.5, W1); B.DH('M94,-7 L174,-7 L174,3 L94,3 Z');
      B.P('M182,-7 L196,-7 L200,-1 L196,5 L182,5 Z', W2);
      B.R(142, 10, 30, 7.5, 2.5, W2, C.main); GH.pin(B, 76, 4, 2); GH.pin(B, 206, 4, 2);
      B.P('M26,20 L166,20 L166,30 L26,30 Z', W1);
      B.trig(66, 30, 122, 48, { wall: 4.6, round: true, tx: 90 }); B.Ci(126, 25, 2.8, W2, C.main);
      return { xF: 218, rail: [16, 420, -34], optX: 80, stock: [0, 0], grip: null, mag: { x: 218, y: 28, w: 0, tube: true }, hg: null, barrelR: 11, gasDefault: null, tubeY: 28 };
    },
    back(B, geo, ctx) {
      GH.back(B, geo, ctx, {
        stock() {  
          B.P('M0,-22 L-202,-12 Q-212,-12 -212,-2 L-212,56 Q-212,64 -202,64 L-188,64 L-96,30 Q-76,24 -56,30 L-36,78 Q-32,84 -24,84 L-12,84 Q-4,84 -6,74 L-20,30 Q-22,22 0,20 Z', W1);
           
          B.P('M-52,-18 L-182,-12 L-178,-3 L-56,-9 Z', W2);
          B.P('M-182,12 L-100,8 Q-90,8 -92,16 L-100,24 L-178,48 Q-184,50 -184,42 Z', W1);
          B.P('M-172,18 L-106,15 L-110,22 L-170,40 Z', W2);
          GH.stip(B, 'M-38,38 L-18,38 L-10,76 L-29,76 Z');
          B.R(-222, -14, 10, 78, 2.5, W1); GH.hserr(B, -8, 58, -220, -214, 5.5); GH.qd(B, -162, 46, 3.2);
          B.anchor('stock', -126, 22);
        },
        grip() {}, mag() {}
      });
    },
    front(B, geo, ctx) {
      return GH.front(B, geo, ctx, muz => {
        const x0 = 218, h2 = 424, mx = 536, r = 9.5, ty = 28, tl = 228;
         
        GH.barrel(B, x0, mx, r, 1);
        B.P(`M${x0},${-r - 4.5} L${mx - 4},${-r - 4.5} L${mx - 4},${-r - 1.5} L${x0},${-r - 1.5} Z`, W2);
        for (let x = x0 + 8; x < mx - 12; x += 16) B.R(x, -r - 1.5, 2, 2, 0, .4, C.fine);
        B.Ci(mx - 8, -r - 8, 2.5, W2, C.main);
         
        B.P(`M${x0},${ty - 9} L${x0 + tl},${ty - 9} L${x0 + tl},${ty + 9} L${x0},${ty + 9} Z`, W1);
        B.P(`M${x0 + tl},${ty - 11} L${x0 + tl + 14},${ty - 11} Q${x0 + tl + 18},${ty - 11} ${x0 + tl + 18},${ty - 5} L${x0 + tl + 18},${ty + 5} Q${x0 + tl + 18},${ty + 11} ${x0 + tl + 14},${ty + 11} L${x0 + tl},${ty + 11} Z`, W1);
        B.anchor('mag', x0 + tl, ty + 10);
        B.P(`M${x0},-26 L${h2 - 12},-26 L${h2},-14 L${h2},${ty + 8} Q${h2},${ty + 16} ${h2 - 10},${ty + 16} L${x0},${ty + 16} Z`, W1);
        B.pica(x0, h2 - 4, -26, true);
        GH.edge(B, `M${x0},-16 L${h2 - 6},-16`);
        GH.slots(B, x0 + 18, h2 - 20, -6, 22, 5.5, 9); GH.slots(B, x0 + 18, h2 - 20, 14, 22, 5.5, 9);
        B.sideRail(x0 + 26, x0 + 120, 3, 9); B.R(x0 + tl - 26, -r - 2, 10, ty + r + 11, 1, W2, C.main);
        B.anchor('handguard', x0 + 104, ty + 16);
        const endX = muz(mx, x => { B.anchor('muzzle', x, 0); return x; });
        return { muzzleX: mx, endX, hgInfo: { x1: h2, rails: { top: true, bottom: false, side: true }, bot: ty + 16, top: -26 } };
      });
    }
  };

   
  const NEW22 = new Set(["mz_556_hux", "mz_65_hux", "mz_762N_hux", "mz_58_hux", "mz_545_hux", "mz_762R_hux", "mz_76254_hux", "mz_12g_supp", "mz_9mm_ti9", "mz_45_ti9", "mz_57_ti9", "mz_46_ti9", "mz_556_heavy", "mz_65_heavy", "mz_762N_heavy", "mz_58_heavy", "mz_545_heavy", "mz_762R_heavy", "mz_76254_heavy", "mz_556_ti_brake", "mz_65_ti_brake", "mz_762N_ti_brake", "mz_58_ti_brake", "mz_545_ti_brake", "mz_762R_ti_brake", "mz_76254_ti_brake", "ebr_barrel_18", "ak_barrel_145", "ar_gas_ti", "ar_hg_cf15", "ak_hg_cf", "qbz_hg_cf", "ebr_hg_cf", "ak_hg_b30", "ebr_hg_std", "ub_sk1", "ub_rk2", "st_prs4", "st_mcx_skel", "mg_fal_50", "mg_545_95", "mg_saiga_20", "mg_stanag_60", "mg_545_60", "mg_val_30", "mg_ppsh_71", "mz_556_supp", "mz_65_supp", "mz_762N_supp", "qbz_muzzle_supp", "mz_545_supp", "mz_762R_supp", "mz_76254_supp", "mz_9mm_supp", "mz_45_supp", "mz_57_supp", "mz_46_supp", "mz_556_spark", "mz_65_spark", "mz_762N_spark", "mz_58_spark", "mz_545_spark", "mz_762R_spark", "mz_76254_spark", "mz_556_brake", "mz_65_brake", "mz_762N_brake", "mz_58_brake", "mz_545_brake", "mz_762R_brake", "mz_76254_brake", "mz_556_comp", "mz_65_comp", "mz_762N_comp", "mz_58_comp", "mz_545_comp", "mz_762R_comp", "mz_76254_comp", "mz_12g_duck", "mz_9mm_comp", "mz_45_comp", "mz_57_comp", "mz_46_comp", "fal_barrel_21", "fal_barrel_11", "aug_barrel_20", "p90_barrel_16", "saiga_barrel_430", "p90_barrel_10", "aug_barrel_16", "fal_barrel_16", "saiga_barrel_340", "ebr_barrel_22", "fal_hg_mlok", "sks_hg_chassis", "val_hg_b3", "fal_hg_std", "ub_se5", "mg_ebr_30", "mg_saiga_10", "mg_fal_30", "mg_aug_42", "mg_val_20", "mg_545_45", "mg_p45_15", "mg_saiga_8", "mg_aug_30", "mg_fal_20", "mg_ebr_20", "mg_val_10", "mg_p90_50", "mz_556_trident", "mz_65_trident", "mz_762N_trident", "mz_58_trident", "mz_545_trident", "mz_762R_trident", "mz_76254_trident", "mz_545_flash", "mz_762R_flash", "mz_76254_flash", "mz_9mm_none", "mz_45_none", "mz_57_none", "mz_46_none", "sks_barrel_16", "sks_barrel_20", "val_hg_std", "sks_hg_wood", "mg_sks_20", "mg_ebr_10", "mg_545_30", "mg_sks_10", "mg_ppsh_35", "mg_saiga_5", "mg_p45_10"]);
  const MAG22 = {
    aug(B, x, y, n) {
      const w = 72, len = 126 + (n > 30 ? 40 : 0);
      B.P(`M${x},${y} L${x + w},${y} L${x + w + 8},${y + len} Q${x + w + 8},${y + len + 8} ${x + w},${y + len + 8} L${x + 18},${y + len + 12} Q${x + 10},${y + len + 12} ${x + 10},${y + len + 4} Z`);
      const rows = n > 30 ? 8 : 6;
      for (let i = 0; i < 3; i++) for (let j = 0; j < rows; j++) B.R(x + 9 + i * 18 + j * 1.3, y + 12 + j * 18, 12, 12, 2.5, .4, C.fine);
      B.anchor('mag', x + w / 2, y + len * .6);
    },
    fal(B, x, y, n) {
      const w = 54, len = n <= 10 ? 60 : n <= 20 ? 104 : 150, bx = len * .12;
      B.P(`M${x},${y} L${x + w},${y} L${x + w + bx},${y + len} L${x + bx},${y + len} Z`);
      for (let i = 0; i < 3; i++) B.R(x + 8 + bx * (.2 + i * .3), y + 12 + i * len * .28, w - 18, len * .16, 3, .45, C.fine);
      B.P(`M${x + bx - 3},${y + len} L${x + w + bx + 3},${y + len} L${x + w + bx + 3},${y + len + 7} L${x + bx - 3},${y + len + 7} Z`, W1);
      B.R(x + 4, y - 6, 10, 6, 1, .45, C.fine);
      B.anchor('mag', x + w / 2, y + len * .6);
    },
    ebr(B, x, y, n) {
      const w = 58, len = n <= 10 ? 50 : n <= 20 ? 84 : 124;
      B.P(`M${x},${y} L${x + w},${y} L${x + w + 6},${y + len} L${x + 6},${y + len} Z`);
      B.R(x + 8, y + 10, w - 16, len - 24, 3, .45, C.fine); GH.edge(B, `M${x + 10},${y + 8} L${x + w - 6},${y + 8}`);
      B.P(`M${x + 2},${y + len} L${x + w + 10},${y + len} L${x + w + 10},${y + len + 8} L${x + 2},${y + len + 8} Z`, W1);
      B.anchor('mag', x + w / 2, y + len * .6);
    },
    saiga(B, x, y, n) {
      const w = 70, len = n <= 5 ? 84 : n <= 8 ? 122 : 170, bx = len * .26;
      B.P(`M${x},${y} L${x + w},${y} L${x + w + bx},${y + len} L${x + bx + 4},${y + len + 12} Z`);
      for (let i = 1; i <= 6; i++) { const t = i / 7; B.L(x + bx * t + 6, y + len * t + 10 * t, x + w + bx * t - 6, y + len * t, C.fine, .5); }
      B.P(`M${x + bx + 2},${y + len + 6} L${x + w + bx - 2},${y + len - 6} L${x + w + bx + 2},${y + len + 2} L${x + bx + 6},${y + len + 16} Z`, W1);
      B.anchor('mag', x + w / 2 + bx / 2, y + len * .6);
    },
    sks(B, x, y, n) {
      const w = 72, h = n > 10 ? 70 : 32;
      B.P(`M${x},${y} L${x + w},${y} L${x + w - 4},${y + h} Q${x + w - 6},${y + h + 6} ${x + w - 14},${y + h + 6} L${x + 10},${y + h + 6} Q${x + 2},${y + h + 6} ${x},${y + h} Z`);
      GH.edge(B, `M${x + 6},${y + h - 4} L${x + w - 8},${y + h - 4}`); GH.pin(B, x + w - 10, y + 8, 1.6);
      B.anchor('mag', x + w / 2, y + h * .6);
    },
    ppsh(B, x, y, n) {
      const w = 32, len = n <= 20 ? 92 : 150, bx = len * .18;
      B.P(`M${x},${y} L${x + w},${y} Q${x + w + 4},${y + len * .7} ${x + w + bx},${y + len} L${x + bx + 2},${y + len + 6} Q${x + 2},${y + len * .7} ${x},${y} Z`);
      for (let i = 1; i < 5; i++) { const t = i / 5; B.L(x + bx * t * t + 3, y + len * t + 3, x + w + bx * t * t - 2, y + len * t, C.fine, .4); }
      B.anchor('mag', x + w / 2 + bx / 2, y + len * .6);
    },
    p90(B, x, y) {
      B.P(`M${x},${y} L${x + 236},${y} Q${x + 244},${y} ${x + 244},${y + 8} L${x + 244},${y + 22} Q${x + 244},${y + 26} ${x + 240},${y + 26} L${x},${y + 26} Z`, W1);
      B.R(x + 8, y + 5, 220, 14, 2, .5, C.glass); for (let xx = x + 14; xx < x + 224; xx += 9.5) B.L(xx, y + 6, xx, y + 18, C.fine, .4);
      B.P(`M${x - 4},${y - 2} L${x + 8},${y - 2} L${x + 8},${y + 28} L${x - 4},${y + 28} Z`, W2); GH.serr(B, x - 2, x + 6, y, y + 26, 2.6);
      B.anchor('mag', x + 120, y);
    },
    quad(B, x, y, w, n) {  
      const len = 150, bx = 16;
      B.P(`M${x},${y} L${x + w},${y} L${x + w + 2},${y + 30} L${x + w + 14},${y + 46} L${x + w + bx + 12},${y + len} L${x + bx - 10},${y + len + 6} L${x - 8},${y + 46} L${x},${y + 30} Z`);
      GH.edge(B, `M${x - 6},${y + 46} L${x + w + 12},${y + 46}`);
      for (let i = 0; i < 5; i++) B.L(x - 4 + i * 2.4, y + 60 + i * 16, x + w + 12 + i * 2.6, y + 60 + i * 16, C.fine, .45);
      B.R(x + w - 6, y + 8, 4, 30, 2, .4, C.fine);
      B.P(`M${x + bx - 14},${y + len + 2} L${x + w + bx + 16},${y + len - 4} L${x + w + bx + 16},${y + len + 4} L${x + bx - 12},${y + len + 12} Z`, W1);
      B.anchor('mag', x + w / 2 + 8, y + len * .6);
    },
    drum(B, x, y, w, n, kind, id) {  
      if (B.onGun) return drawSideDrum(B, x, y, w, n, kind, id);
      const cx = x + w / 2;
      if (kind === 'twin') {
        const r = n >= 90 ? 31 : 27, cy = y + 26 + r;
         
        B.P(`M${x + 4},${y} L${x + w - 4},${y} L${x + w},${y + 22} L${x + w + r * .62},${cy - r * .55} Q${cx + r * 1.48},${cy} ${x + w + r * .62},${cy + r * .72} L${x - r * .62},${cy + r * .72} Q${cx - r * 1.48},${cy} ${x - r * .62},${cy - r * .55} L${x},${y + 22} Z`, W1);
        B.P(`M${x + 4},${y} L${x + w - 4},${y} L${x + w - 2},${y + 20} L${x + 2},${y + 20} Z`, W1); GH.serr(B, x + 7, x + w - 7, y + 4, y + 16, 4.5);
        [cx - r * .62, cx + r * .62].forEach(lx => {
          B.Ci(lx, cy + 2, r * .82, W1, C.main); B.Ci(lx, cy + 2, r * .48, .48, C.fine);
          B.Ci(lx, cy + 2, 5.5, W1, C.main); B.knurl(lx, cy + 2, 2.4, 5, 45);
        });
        B.R(cx - 10, cy - r * .65, 20, r * 1.45, 2, W2, C.main);
        B.anchor('mag', cx, cy); return;
      }
      const r = n >= 70 ? 50 : 42, cy = y + r + 22;
      B.P(`M${x + 2},${y} L${x + w - 2},${y} L${x + w + 2},${y + 24} L${x - 2},${y + 24} Z`, W1);
      B.Ci(cx + 6, cy + 2, r, W1, C.main);  
      B.Ci(cx, cy, r, W1, C.main); B.Ci(cx, cy, r - 6, .48); B.Ci(cx, cy, r * .55, .48);
      for (let a = 0; a < 360; a += 30) { const t = a * Math.PI / 180; B.L(cx + Math.cos(t) * r * .58, cy + Math.sin(t) * r * .58, cx + Math.cos(t) * (r - 8), cy + Math.sin(t) * (r - 8), C.fine, .35); }
      B.Ci(cx, cy, 8.5, W1, C.main); B.knurl(cx, cy, 4, 7.8, 30);
      B.R(cx + r - 12, cy - 6, 10, 12, 2, .45, C.fine);
      B.anchor('mag', cx, cy);
    }
  };

   
  function MZ22(id) {
    if (!id || !NEW22.has(id)) return null;
    const pistolCal = /^mz_(9mm|45|57|46)_/.test(id), big = /12g/.test(id);
    const R = big ? 1.15 : pistolCal ? .72 : 1;
    const supp = (len, r, style) => (B, x) => {
      len = len * (pistolCal && style !== 'ti9' ? .82 : 1);
      r = Math.min(r, big ? 19 : pistolCal ? 13 : 18);
      const c = 13 * Math.min(R, 1.05);
      B.P(`M${x},${-c * .68} L${x + c},${-c * .68} L${x + c + 4},${-r} L${x + len - 5},${-r} Q${x + len},${-r} ${x + len},${-r + 5} L${x + len},${r - 5} Q${x + len},${r} ${x + len - 5},${r} L${x + c + 4},${r} L${x + c},${c * .68} L${x},${c * .68} Z`, W1);
      GH.knurl(B, `M${x + 2},${-c * .68 + 1} L${x + c - 1},${-c * .68 + 1} L${x + c - 1},${c * .68 - 1} L${x + 2},${c * .68 - 1} Z`);
      if (style === 'hux') {  
        for (let i = 0; i < Math.floor((len - c - 20) / 12); i++) for (let j = -1; j <= 1; j++) { const cx = x + c + 14 + i * 12 + (j & 1) * 6, cy = j * r * .46; B.P(`M${cx},${cy - 3.6} L${cx + 3.6},${cy} L${cx},${cy + 3.6} L${cx - 3.6},${cy} Z`, .42); }
      } else if (style === 'heavy') {  
        for (let xx = x + c + 18; xx < x + len - 14; xx += 24) { B.L(xx, -r, xx, r, C.main, .9); B.L(xx + 3, -r, xx + 3, r, C.fine, .4); }
        GH.shade(B, `M${x + c + 6},${r - 6} L${x + len - 8},${r - 6} L${x + len - 8},${r - 2} L${x + c + 6},${r - 2} Z`);
      } else if (style === 'ti9') {  
        [.35, .7].forEach(t => GH.edge(B, `M${x + c + (len - c) * t},${-r} L${x + c + (len - c) * t},${r}`, .7));
        B.R(x + c + 10, -r + 3.5, len - c - 22, 4.5, 2, .45, C.fine);
      } else {  
        for (let i = 0; i < Math.floor((len - c - 26) / 18); i++) B.DH(`M${x + c + 14 + i * 18},${-r + 3} L${x + c + 24 + i * 18},0 L${x + c + 14 + i * 18},${r - 3}`);
        GH.edge(B, `M${x + len - 14},${-r} L${x + len - 14},${r}`);
        if (big) B.R(x + c + 18, -r - 4, 28, 4, 1.5, W2, C.main);
      }
      B.Ci(x + len, 0, 2.8 * Math.min(R, 1.05), .45);
      B.anchor('muzzle', x + len * .55, -r); return x + len;
    };
    let m;
    if ((m = /_hux$/.test(id))) return supp(154, 17, 'hux');
    if (/12g_supp/.test(id)) return supp(180, 19, 'std');
    if (/_ti9$/.test(id)) return supp(116, 13, 'ti9');
    if (/_heavy$/.test(id)) return supp(/762N|76254/.test(id) ? 198 : 182, 18, 'heavy');
    if (/_supp$/.test(id)) return supp(pistolCal ? 142 : /762N|76254/.test(id) ? 182 : 166, pistolCal ? 13 : 17, 'std');
    if (/_ti_brake$/.test(id)) return (B, x) => {  
      const l = 60 * R, r = 11 * R;
      B.P(`M${x},${-r + 2} L${x + 8},${-r + 2} L${x + 8},${-r} L${x + l - 4},${-r} L${x + l},${-r + 4} L${x + l},${r - 4} L${x + l - 4},${r} L${x + 8},${r} L${x + 8},${r - 2} L${x},${r - 2} Z`);
      for (let i = 0; i < 3; i++) { const cx = x + 14 + i * 15 * R; B.P(`M${cx},${-r + 2} L${cx + 9 * R},${-r + 2} L${cx + 9 * R},${r - 2} L${cx},${r - 2} Z`, .55); B.L(cx + 4.5 * R, -r + 4, cx + 4.5 * R, r - 4, C.fine, .35); }
      B.anchor('muzzle', x + l / 2, -r); return x + l;
    };
    if (/_brake$/.test(id)) return (B, x) => {  
      const l = 54 * R, r = 12 * R;
      B.P(`M${x},${-r} L${x + l - 4},${-r} L${x + l},${-r + 4} L${x + l},${r - 4} L${x + l - 4},${r} L${x},${r} Z`);
      [14, 32].forEach(d => { B.R(x + d * R, -r + 3, 12 * R, 2 * r - 6, 2, .55, C.main); for (let k = 1; k < 3; k++) B.L(x + d * R + k * 4 * R, -r + 5, x + d * R + k * 4 * R, r - 5, C.fine, .35); });
      GH.knurl(B, `M${x + 1},${-r + 1} L${x + 9 * R},${-r + 1} L${x + 9 * R},${r - 1} L${x + 1},${r - 1} Z`);
      B.anchor('muzzle', x + l / 2, -r); return x + l;
    };
    if (/_spark$/.test(id)) return (B, x) => {  
      const l = 50 * R, r = 10 * R;
      B.P(`M${x},${-r} L${x + l},${-r * .8} L${x + l},${r * .8} L${x},${r} Z`);
      for (let i = 0; i < 5; i++) B.P(`M${x + 12 + i * 7 * R},${-r * .7} L${x + 16 + i * 7 * R},${-r * .7} L${x + 22 + i * 7 * R},${r * .7} L${x + 18 + i * 7 * R},${r * .7} Z`, .45);
      B.anchor('muzzle', x + l / 2, -r); return x + l;
    };
    if (/12g_duck/.test(id)) return (B, x) => {  
      const r = 15;
      B.P(`M${x},${-r} L${x + 30},${-r} L${x + 62},${-r * .55} L${x + 62},${r * .55} L${x + 30},${r} L${x},${r} Z`);
      B.L(x + 30, -r, x + 30, r, C.fine, .5); B.L(x + 34, 0, x + 62, 0, C.fine, .5); GH.knurl(B, `M${x + 2},${-r + 2} L${x + 12},${-r + 2} L${x + 12},${r - 2} L${x + 2},${r - 2} Z`);
      B.anchor('muzzle', x + 40, -r); return x + 62;
    };
    if (/_comp$/.test(id)) return (B, x) => {  
      const l = (pistolCal ? 36 : 48) * R, r = 11 * R;
      B.P(`M${x},${-r} L${x + l - 3},${-r} L${x + l},${-r + 3} L${x + l},${r - 3} L${x + l - 3},${r} L${x},${r} Z`);
      for (let i = 0; i < 3; i++) B.P(`M${x + 12 * R + i * 9 * R},${-r} L${x + 17 * R + i * 9 * R},${-r} L${x + 16 * R + i * 9 * R},${-r * .2} L${x + 13 * R + i * 9 * R},${-r * .2} Z`, .5);
      GH.edge(B, `M${x + 7 * R},${-r} L${x + 7 * R},${r}`);
      B.anchor('muzzle', x + l / 2, -r); return x + l;
    };
    if (/_trident$/.test(id)) return (B, x) => {  
      const l = 52 * R, r = 10 * R;
      B.P(`M${x},${-r} L${x + 16},${-r} L${x + 16},${r} L${x},${r} Z`);
      B.P(`M${x + 16},${-r} L${x + l},${-r} L${x + l},${-r + 4.5} L${x + 20},${-r + 4.5} L${x + 20},${r - 4.5} L${x + l},${r - 4.5} L${x + l},${r} L${x + 16},${r} Z`, W1);
      B.P(`M${x + 20},-2.2 L${x + l},-2.2 L${x + l},2.2 L${x + 20},2.2 Z`, W2);
      B.anchor('muzzle', x + 30, -r); return x + l;
    };
    if (/_flash$/.test(id)) return (B, x) => AKX.brake74(B, x);  
    if (/_none$/.test(id)) return (B, x) => {  
      const r = 7 * R; B.P(`M${x},${-r} L${x + 12},${-r} L${x + 14},${-r + 2} L${x + 14},${r - 2} L${x + 12},${r} L${x},${r} Z`); GH.knurl(B, `M${x + 2},${-r + 1} L${x + 11},${-r + 1} L${x + 11},${r - 1} L${x + 2},${r - 1} Z`);
      B.anchor('muzzle', x + 7, -r); return x + 14;
    };
    return null;
  }
  NS._mz22 = MZ22; NS._mag22 = MAG22;

   
  function ICON22(B, p) {
    if (!p || !NEW22.has(p.id)) return false;
    const id = p.id, v = p.vis || {};
    const n = v.n || 30;
    if (p.slot === 'mag') {
      if (v.k === 'drum') { MAG22.drum(B, 0, 0, /545|fal/.test(id) ? 54 : 46, n, /545|fal/.test(id) ? 'twin' : 'round', id); return true; }
      if (/^mg_545_/.test(id)) { AKX.mag545(B, 0, 0, 54, n); return true; }
      if (/^mg_val_/.test(id)) { AKX.mag939(B, 0, 0, 52, n); return true; }
      if (/^mg_saiga_/.test(id)) { MAG22.saiga(B, 0, 0, n); return true; }
      if (/^mg_aug_/.test(id)) { MAG22.aug(B, 0, 0, n); return true; }
      if (/^mg_fal_/.test(id)) { MAG22.fal(B, 0, 0, n); return true; }
      if (/^mg_ebr_/.test(id)) { MAG22.ebr(B, 0, 0, n); return true; }
      if (id === 'mg_sks_10') { MAG22.sks(B, 0, 0, n); return true; }
      if (id === 'mg_sks_20') { AKX.mag545(B, 0, 0, 52, 20); return true; }
      if (/^mg_ppsh_/.test(id)) { MAG22.ppsh(B, 0, 0, n); return true; }
      if (/^mg_p90_/.test(id)) { MAG22.p90(B, 0, 0); return true; }
      if (id === 'mg_stanag_60') { MAG22.quad(B, 0, 0, 50, n); return true; }
      return false;
    }
    if (p.slot === 'handguard') {
      const L = v.len || 240, k = v.k;
      const top = -22, bot = 18;
      B.P(`M0,${top} L${L},${top} L${L},${bot - 5} Q${L},${bot} ${L - 7},${bot} L7,${bot} Q0,${bot} 0,${bot - 5} Z`, W1);
      if (k === 'wood' || k === 'poly') {
        if (k === 'wood') for (let i = 0; i < 4; i++) B.D(`M8,${top + 6 + i * 8} Q${L / 2},${top + 2 + i * 9} ${L - 8},${top + 8 + i * 8}`, C.hid, .35);
        else { for (let x = 16; x < L - 16; x += 12) B.L(x, top + 7, x, bot - 5, C.fine, .45); B.R(10, top + 3, L - 20, 4, 2, .4, C.fine); }
        B.R(-2, top - 2, 8, bot - top + 4, 1.5, W2, C.main); B.R(L - 6, top - 2, 8, bot - top + 4, 1.5, W2, C.main);
      } else if (k === 'carbon') {
         
        B.pica(0, L, top, true);
        GH.edge(B, `M2,${top + 8} L${L - 2},${top + 8}`); GH.edge(B, `M2,${bot - 6} L${L - 2},${bot - 6}`);
        GH.knurl(B, `M2,${top + 9} L18,${top + 9} L18,${bot - 7} L2,${bot - 7} Z`);
        GH.knurl(B, `M${L - 18},${top + 9} L${L - 2},${top + 9} L${L - 2},${bot - 7} L${L - 18},${bot - 7} Z`);
        GH.slots(B, 26, L - 26, -7, 22, 5, 9); GH.slots(B, 26, L - 26, 3, 22, 5, 9);
        GH.hex(B, 9, -2, 1.8); GH.hex(B, L - 9, -2, 1.8);
      } else {
        const railTop = k === 'zenit' || k === 'quad' || id === 'sks_hg_chassis';
        if (railTop) B.pica(0, L, top, true);
        if (k === 'quad') { B.pica(6, L - 6, bot, false); B.sideRail(6, L - 6, -5, 11); }
        else { GH.slots(B, 14, L - 12, -9, 22, 5, 9); GH.slots(B, 14, L - 12, 3, 22, 5, 9); }
        GH.edge(B, `M2,${top + 8} L${L - 2},${top + 8}`); GH.hex(B, 6, -2, 1.8); GH.hex(B, L - 8, -2, 1.8);
        if (id === 'sks_hg_chassis') { B.P(`M-54,${bot} L0,${bot} L0,${bot + 24} L-54,${bot + 24} Z`, W1); GH.slots(B, -48, -8, bot + 8, 16, 5, 6); }
      }
      B.anchor('handguard', L / 2, bot); return true;
    }
    if (p.slot === 'underbarrel') {
      B.pica(-36, 36, 0, false);
      if (id === 'ub_sk1') {
         
        B.P('M-21,8 L21,8 L19,16 L-19,16 Z', W1);
        B.screw(-11, 12, 1.8, 'hex'); B.screw(11, 12, 1.8, 'hex');
        B.P('M-15,16 L15,16 L13,44 Q12,50 6,50 L-6,50 Q-12,50 -13,44 Z', W1);
        GH.hserr(B, 21, 43, -11, 11, 4.2);
        B.L(-11, 46, 11, 46, C.fine, .48);
      } else if (id === 'ub_rk2') {
         
        B.P('M-20,8 L20,8 L18,17 L-18,17 Z', W1);
        B.screw(-10, 12.5, 1.9, 'hex'); B.screw(10, 12.5, 1.9, 'hex');
        B.P('M-13.5,17 L13.5,17 L12.5,84 L-12.5,84 Z', W1);
        GH.knurl(B, 'M-10.5,24 L10.5,24 L10,50 L-10,50 Z');
        GH.knurl(B, 'M-10,55 L10,55 L9.5,79 L-9.5,79 Z');
        B.P('M-13.5,84 L13.5,84 L11.5,95 Q0,98 -11.5,95 Z', W1);
        for (let xx = -8; xx <= 8; xx += 3.2) B.L(xx, 85, xx, 94, C.fine, .38);
      } else {
         
        B.P('M-32,8 L32,8 L30,16 L-30,16 Z', W1);
        B.screw(-18, 12, 1.9, 'hex'); B.screw(18, 12, 1.9, 'hex');
        B.P('M-28,16 L28,16 L26,25 Q22,25 18,32 L10,44 Q4,50 -6,48 L-22,42 Q-29,39 -28,30 Z', W1);
        GH.stip(B, 'M-22,21 L18,21 L7,41 L-21,37 Z');
      }
      B.anchor('underbarrel', 0, 28); return true;
    }
    if (p.slot === 'stock') {
      if (id === 'st_mcx_skel') { GUNS['MCX Spear-LT'].back(B, { grip: [20, 30], mag: {} }, { isDefault: sl => sl === 'stock', V: sl => (sl === 'mag' ? { k: 'drum' } : {}), genGrip() {}, genMag() {} }); return true; }
      if (id === 'st_prs4') {  
        B.R(-64, -14, 64, 28, 2, W1);
        B.P('M-64,-16 L-250,-16 L-250,80 L-226,80 L-160,30 L-90,24 L-64,16 Z');
        B.P('M-236,-16 L-86,-16 L-86,-36 L-228,-36 Q-236,-36 -236,-28 Z', W1);
        [-200, -120].forEach(px => { GH.knurl(B, `M${px - 7},-14 L${px + 7},-14 L${px + 7},-4 L${px - 7},-4 Z`); });
        B.Ci(-150, 8, 8, W1, C.main); B.knurl(-150, 8, 4, 7.6, 30);
        B.R(-262, -28, 12, 112, 3, W1); B.R(-270, -28, 8, 112, 3, W1); GH.hserr(B, -22, 78, -260, -252, 5);
        GH.slots(B, -230, -170, 34, 18, 6, 8); B.anchor('stock', -150, 30); return true;
      }
      return false;
    }
    return false;
  }
  NS._icon22 = ICON22;

   
   
  const PLATFORM_ART = {
     
    'MPL-1':          { sys: 'PISTOL', fam: '制式半自动手枪', cal: '9×19mm', slide: 184 },
    'G26-X':          { sys: 'PISTOL', fam: '紧凑型手枪', cal: '9×19mm', slide: 160 },
    'G18C Gen6':      { sys: 'PISTOL', fam: '全自动冲锋手枪', cal: '9×19mm', slide: 188 },
    'P365-Flux49':    { sys: 'PISTOL', fam: '手枪与稳定托', cal: '9×19mm', slide: 170, brace: true },
    'M49-Magnum':     { sys: 'REVOLVER', fam: '马格南转轮手枪', cal: '.44 Magnum' },
    'VPO-135M':       { sys: 'PPSH', fam: '圆鼓民改冲锋枪', cal: '9×19mm' },
    'PP-19-01M':      { sys: 'SMG', fam: '华约冲锋枪', cal: '9×19mm' },
    'OP-SKS':         { sys: 'SKS', fam: '半自动卡宾步枪', cal: '7.62×39mm' },
    'AK-29M':         { sys: 'AK', fam: '华约系突击步枪', cal: '7.62×39mm' },
    'AK-74M3':        { sys: 'AK', fam: '华约系突击步枪', cal: '5.45×39mm' },
    'M700 PCR':       { sys: 'BOLT', fam: '底盘栓动狙击枪', cal: '7.62×51mm' },
    'MP-155 Ultima':  { sys: 'SHOT', fam: '智能半自动霰弹枪', cal: '12号' },
    'M4-Super90':     { sys: 'SHOT', fam: '半自动霰弹枪', cal: '12号' },
    'KS-23M4':        { sys: 'SHOT', fam: '泵动霰弹枪', cal: '23×75mm', pump: true },

     
    'FN-57 Mk5':      { sys: 'PISTOL', fam: '个人防卫手枪', cal: '5.7×28mm', slide: 208 },
    'HK45CT':         { sys: 'PISTOL', fam: '重口径战术手枪', cal: '.45 ACP', slide: 196 },
    'MP7A5':          { sys: 'MP7', fam: '个人防卫武器', cal: '4.6×30mm' },
    'QCQ-241':        { sys: 'SMG', fam: '国产战术冲锋枪', cal: '9×19mm' },
    'MPX-SD':         { sys: 'SMG', fam: '一体消声冲锋枪', cal: '9×19mm' },
    'MP5SD6':         { sys: 'SMG', fam: '经典微声冲锋枪', cal: '9×19mm' },
    'FN P90 TR':      { sys: 'P90', fam: '无托个人防卫武器', cal: '5.7×28mm' },
    'AK-12M2':        { sys: 'AK', fam: '现代华约突击步枪', cal: '5.45×39mm' },
    'M4A4-49':        { sys: 'AR', fam: '北约系突击步枪', cal: '5.56×45mm' },
    'MK18-49':        { sys: 'AR', fam: '北约系近战卡宾枪', cal: '5.56×45mm' },
    'K16A3':          { sys: 'AR', fam: '北约系突击步枪', cal: '5.56×45mm' },
    'AUG A4':         { sys: 'AUG', fam: '无托突击步枪', cal: '5.56×45mm' },
    'QBZ-241':        { sys: 'QBZ', fam: '国产有托步枪', cal: '5.8×42mm' },
    'QBZ-242C':       { sys: 'QBZ', fam: '国产短管卡宾枪', cal: '5.8×42mm' },
    'SA58 OSW':       { sys: 'FAL', fam: '全威力战斗步枪', cal: '7.62×51mm' },
    'Saiga-12K-030':  { sys: 'SAIGA', fam: '弹匣式战斗霰弹枪', cal: '12号' },
    'RPK-49':         { sys: 'AK', fam: '华约系轻机枪', cal: '7.62×39mm' },
    'VSSM Vintorez':  { sys: 'VAL', fam: '一体微声狙击步枪', cal: '9×39mm' },
    'QBU-241':        { sys: 'QBZ', fam: '国产精确射手步枪', cal: '5.8×42mm', k: 1.05 },

     
    'Vector-49':      { sys: 'VECTOR', fam: '延迟后坐冲锋枪', cal: '9×19mm' },
    'HK-437':         { sys: 'AR', fam: '北约系突击步枪', cal: '5.56×45mm' },
    'MCX Spear-LT':   { sys: 'AR', fam: '模块化短活塞步枪', cal: '5.56×45mm' },
    'Mk47 Resolute':  { sys: 'AR', fam: '混合口径突击步枪', cal: '7.62×39mm' },
    'SIG-49 Spear-C': { sys: 'AR', fam: '北约系高膛压步枪', cal: '6.5×48mm', k: 1.06 },
    'ASM Val':        { sys: 'VAL', fam: '一体微声突击步枪', cal: '9×39mm' },
    'SCAR-H Mk22':    { sys: 'SCAR', fam: '战斗步枪', cal: '7.62×51mm' },
    'ASH-12.7M':      { sys: 'BULLPUP', fam: '重型无托步枪', cal: '12.7×55mm', recLen: 420, big: true },
    'Mk14 Mod 1 EBR': { sys: 'EBR', fam: '铝合金底盘战斗步枪', cal: '7.62×51mm' },
    'SR-25M4':        { sys: 'AR', fam: '北约系精确射手步枪', cal: '7.62×51mm', k: 1.1 },
    'SVCh-49':        { sys: 'SVD', fam: '华约系精确射手步枪', cal: '7.62×54mmR' },
    'Mk46 Mod 2':     { sys: 'LMG', fam: '班用轻机枪', cal: '5.56×45mm' },
    'XM250-L':        { sys: 'LMG', fam: '班用轻机枪', cal: '6.5×48mm' },
    'ORSIS-T5000M':   { sys: 'BOLT', fam: '栓动狙击步枪', cal: '.338 Lapua Magnum' },
    'AXMC-49':        { sys: 'BOLT', fam: '栓动狙击步枪', cal: '.338 Lapua Magnum' },
    'KSVK-49':        { sys: 'BULLPUP', fam: '反器材步枪', cal: '12.7×108mm', recLen: 560, big: true, bolt: true }
  };
  const ARCH_FALLBACK = { ar: 'HK-437', qbz: 'QBZ-242C', ak: 'AK-29M', smg: 'MPX-SD', pistol: 'FN-57 Mk5', dmr: 'SR-25M4', sniper: 'AXMC-49', shotgun: 'M4-Super90', lmg: 'XM250-L' };
  function artOf(w) {
    const id = typeof w === 'string' ? w : (w && w.platformId);
    if (PLATFORM_ART[id]) return Object.assign({ id }, PLATFORM_ART[id]);
    const fb = ARCH_FALLBACK[(w && w.archetype) || ''] || 'HK-437';
    return Object.assign({ id: fb }, PLATFORM_ART[fb]);
  }

  function partVis(id) {
    const g = NS.gunsmith && NS.gunsmith.getPart && NS.gunsmith.getPart(id);
    return (g && g.vis) || null;
  }

   
  function draw(w, cfgIn, opts) {
    opts = opts || {};
    const art = artOf(w);
    const cfg = cfgIn || (w && w.attachments) || (NS.gunsmith && NS.gunsmith.defaultBuild ? NS.gunsmith.defaultBuild(art.id) : {}) || {};
    const hasOverlay = typeof opts.overlay === 'function';
    const isThumb = !!opts._thumb;
    const slug = String(art.id || 'wpn').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const realId = opts.idPrefix
      ? String(opts.idPrefix)
      : (isThumb ? ('wt_' + slug + '_' + (++SEQ).toString(36)) : ('wa' + (++SEQ).toString(36)));
    const cacheable = !hasOverlay && !opts.idPrefix;
    const cacheKey = cacheable ? (art.id + '|' + cfgKey(cfg) + '|' + optsKey(opts)) : '';
    if (cacheKey && _drawCache.has(cacheKey)) {
      const hit = _drawCache.get(cacheKey);
      return { svg: hit.svgTpl.split(ID_TOK).join(realId), vb: hit.vb, anchors: hit.anchors, art: hit.art, box: hit.box };
    }
    const V = sl => { const v = partVis(cfg[sl]); return v && Object.keys(v).length ? Object.assign({ _id: cfg[sl] }, v) : (v || {}); };
    const id = cacheable ? ID_TOK : realId;
    const B = Builder(id, isThumb);
    B.onGun = true;
    const k = art.k || 1;

     
    let geo;
    const GUN = GUNS[art.id] || null;
    B.g22 = !!GUN;
    const DEF = (NS.gunsmith && NS.gunsmith.defaultBuild ? NS.gunsmith.defaultBuild(art.id) : null) || {};
    const ctx = {
      art, cfg, DEF, V,
      isDefault: sl => !cfg[sl] || cfg[sl] === DEF[sl],
      gen: { drawBarrel, drawMuzzle, drawHandguard, drawOptic, drawUnder, drawSide, drawGrip, drawStock, drawMag },
      C, W1, W2, W3
    };
    const recFn = GUN ? (Bb => GUN.rec(Bb, ctx)) : (REC[art.sys] || REC.AR);
    const recStart = B.o.length;
    if (k !== 1) B.A(`<g transform="scale(${k})">`);
    geo = recFn(B, art.sys === 'SCAR' ? ctx : art);
    if (k !== 1) {
      B.A('</g>');
      const s = v => (Array.isArray(v) ? v.map(x => (typeof x === 'number' ? x * k : x)) : typeof v === 'number' ? v * k : v);
      geo = Object.assign({}, geo, { xF: geo.xF * k, rail: geo.rail && s(geo.rail), optX: geo.optX * k, stock: geo.stock && s(geo.stock), grip: geo.grip && s(geo.grip), mag: geo.mag && { x: geo.mag.x * k, y: geo.mag.y * k, w: geo.mag.w * k }, hg: geo.hg && s(geo.hg), barrelR: geo.barrelR * k });
      B.box = [Math.min(B.box[0], -20 * k), Math.min(B.box[1], -30 * k), Math.max(B.box[2], geo.xF), Math.max(B.box[3], 72 * k)];
    }
    const recBody = B.o.splice(recStart);

    const by = geo.barrelY || 0;
     
    const back = [];
    const pre = B.o.length;
    const genStock = () => {
    if (geo.stock && !geo.bullpup) drawStock(B, geo.stock[0], geo.stock[1], Object.keys(V('stock')).length ? V('stock') : { k: art.sys === 'PISTOL' ? 'wire' : art.sys === 'AK' ? 'wood' : art.sys === 'SVD' ? 'thumbhole' : art.sys === 'BOLT' ? 'prec' : art.sys === 'SCAR' ? 'scar' : art.sys === 'SHOT' && art.pump ? 'wood' : 'ctr' }, art.sys, art.id);
    };
    const genGrip = () => {
    const sk = (V('stock') && V('stock').k) || (art.sys === 'SVD' ? 'thumbhole' : '');
    if (geo.grip && !(art.sys === 'SVD' && sk === 'thumbhole')) drawGrip(B, geo.grip[0], geo.grip[1], Object.keys(V('grip')).length ? V('grip') : { k: geo.gripK || (art.sys === 'AK' || art.sys === 'SVD' ? 'ak' : 'a2') });
    };
    const genMag = () => {
    if (geo.mag && !geo.mag.tube && !geo.mag.p90Top) {
      const mv = V('mag');
      drawMag(B, geo.mag, geo.mag.grip ? Object.assign({ k: 'grip', n: 40 }, mv, { k: 'grip' }) : geo.mag.pistol ? Object.assign({ k: 'pistol', n: 20 }, mv, { k: 'pistol' }) : Object.keys(mv).length ? mv : { k: (art.sys === 'AK' || art.sys === 'VAL' || art.sys === 'SAIGA') ? 'ak' : art.sys === 'QBZ' ? 'qbz' : art.sys === 'LMG' ? 'belt' : art.sys === 'BOLT' || art.sys === 'SVD' || art.sys === 'BULLPUP' || art.sys === 'SKS' || art.sys === 'FAL' || art.sys === 'EBR' ? 'box' : art.sys === 'SMG' || art.sys === 'VECTOR' || art.sys === 'PPSH' ? 'smg' : 'stanag', n: art.sys === 'BOLT' ? 10 : art.sys === 'SVD' ? 10 : art.sys === 'LMG' ? 200 : 30 }, art.sys);
    }
    };
    ctx.genStock = genStock; ctx.genGrip = genGrip; ctx.genMag = genMag;
    if (GUN && GUN.back) GUN.back(B, geo, ctx);
    else { genStock(); genGrip(); genMag(); }
    back.push(...B.o.splice(pre));
    B.o.push(...back, ...recBody);

     
    const bv = V('barrel');
    const BARREL_LEN_BY_ID = {
      ar_barrel_185: 440, ar10_barrel_22: 520, qbz_barrel_190: 455,
      ak_barrel_20: 470, bolt_barrel_20: 410, bolt_barrel_26: 410, bolt_barrel_30: 445,
      scar_barrel_13: 20, scar_barrel_16: 56, scar_barrel_20: 104,
      vec_barrel_55: 38, vec_barrel_65: 64,
      sg_barrel_14: 290, sg_barrel_185: 370, ks_barrel_short: 270, ks_barrel_std: 380, lmg_barrel_20: 430
    };
    const rawBarrelLen = (art.id === 'ASH-12.7M' && (!bv.len || bv.len <= 140)) ? 18
      : (art.id === 'KSVK-49' && !bv.len) ? 270
      : BARREL_LEN_BY_ID[cfg.barrel] != null ? BARREL_LEN_BY_ID[cfg.barrel]
      : bv.len || ({ PISTOL: 14, REVOLVER: 200, MP7: 60, SMG: 150, PPSH: 230, P90: 50, AUG: 170, SKS: 400, VAL: 268, FAL: 300, SAIGA: 270, EBR: 380, VECTOR: 38, SCAR: 56, BOLT: 410, SVD: 350, SHOT: 360, LMG: 380, BULLPUP: art.id === 'ASH-12.7M' ? 18 : 270, AK: 380, QBZ: 330 }[art.sys] || 330);
     
    const barrelLen = art.sys === 'AK' && rawBarrelLen > 240
      ? Math.round(235 + (rawBarrelLen - 230) * (rawBarrelLen >= 440 ? 0.72 : 0.64))
      : rawBarrelLen;
    const xF = geo.xF;
    let muzzleX;
    let endX;
    const hv = V('handguard');
    let hgInfo = null;
    const genFront = () => {
    if (art.sys === 'PISTOL') {
      muzzleX = xF + (bv.len || 0);
      if (bv.len) B.P(`M${xF},${by - 5} L${muzzleX},${by - 5} L${muzzleX},${by + 5} L${xF},${by + 5} Z`, W1);
      B.anchor('barrel', xF - 20, by + 6);
    } else if (art.sys === 'REVOLVER') {
       
      muzzleX = xF + barrelLen;
      B.R(xF - 2, -10, 8, 20, .8, W2, C.main);  
      B.P(`M${xF},-17.5 L${muzzleX},-15.5 L${muzzleX},10.5 L${muzzleX - 18},12.5 L${xF},13.5 Z`, W1);
       
      B.L(xF, -12.5, muzzleX, -11, C.main, .6);
      const nVents = Math.max(3, Math.floor((barrelLen - 34) / 36));
      const vSpan = barrelLen - 34, vW = (vSpan - (nVents - 1) * 9) / nVents;
      for (let i = 0; i < nVents; i++) {
        const vx = xF + 12 + i * (vW + 9);
        B.R(vx, -16, vW, 3.2, .8, .5, C.main, '#1D232B');
      }
       
      B.L(xF + 6, 1.5, muzzleX - 4, 1.5, C.fine, .48);
      B.R(xF + 12, 3.5, barrelLen - 38, 5, 2.2, .48, C.fine);
      B.Ci(muzzleX - 20, 6, 2, .45, C.main);
      B.L(muzzleX - 3.5, -15.5, muzzleX - 3.5, 10.5, C.fine, .48);
      B.H(xF, 0, muzzleX, 0);
       
      B.P(`M${muzzleX - 26},-15.8 L${muzzleX - 5},-15.5 L${muzzleX - 5},-24.5 L${muzzleX - 12},-24.5 Z`, W1);
      B.screw(muzzleX - 14, -14, 1.3, 'pin');
      B.anchor('barrel', xF + barrelLen * .6, 11);
    } else {
      const r = (bv.r || geo.barrelR) + (bv.heavy && !bv.r ? 1 : 0);
      if (geo.tubeY) {  
        const tl = geo.pump
          ? Math.min(barrelLen - 96, Math.max(216, ((V('mag').n || 3) - 3) * 38 + 226))
          : Math.min(barrelLen - 18, Math.max(250, ((V('mag').n || 7) - 3) * 38 + 196));
        B.P(`M${xF - 6},${geo.tubeY - 8.5} L${xF + tl},${geo.tubeY - 8.5} L${xF + tl},${geo.tubeY + 8.5} L${xF - 6},${geo.tubeY + 8.5} Z`, W1);
         
        B.P(`M${xF + tl},${geo.tubeY - 10} L${xF + tl + 15},${geo.tubeY - 10} Q${xF + tl + 18},${geo.tubeY - 10} ${xF + tl + 18},${geo.tubeY - 6} L${xF + tl + 18},${geo.tubeY + 6} Q${xF + tl + 18},${geo.tubeY + 10} ${xF + tl + 15},${geo.tubeY + 10} L${xF + tl},${geo.tubeY + 10} Z`, W1);
        B.hatch(`M${xF + tl + 2},${geo.tubeY - 9} L${xF + tl + 14},${geo.tubeY - 9} L${xF + tl + 14},${geo.tubeY + 9} L${xF + tl + 2},${geo.tubeY + 9} Z`, 'k');
        B.anchor('mag', xF + tl, geo.tubeY + 10);
        muzzleX = drawBarrel(B, xF, barrelLen, Object.assign({ r }, bv));
        if (geo.pump) {
           
          const px1 = xF + 38, px2 = Math.min(xF + tl - 16, xF + 190);
          B.R(xF, geo.tubeY - 11.5, px1 - xF, 4, .5, W2, C.main);  
          B.P(`M${px1},${geo.tubeY - 14} L${px2},${geo.tubeY - 14} Q${px2 + 5},${geo.tubeY - 14} ${px2 + 5},${geo.tubeY - 8} L${px2 + 5},${geo.tubeY + 10} Q${px2 + 4},${geo.tubeY + 16} ${px2 - 4},${geo.tubeY + 16} L${px1 + 4},${geo.tubeY + 16} Q${px1 - 4},${geo.tubeY + 16} ${px1 - 4},${geo.tubeY + 10} L${px1 - 4},${geo.tubeY - 8} Q${px1 - 4},${geo.tubeY - 14} ${px1},${geo.tubeY - 14} Z`, W1);
          for (let x = px1 + 7; x < px2 - 4; x += 12) {
            B.R(x, geo.tubeY - 12.5, 6.5, 27, 2.5, .48, C.fine, '#1E242C');
          }
           
          const cxB = xF + tl - 13;
          B.R(cxB, -r - 2, 11, geo.tubeY + r + 12, 1.5, W1);
          B.screw(cxB + 5.5, 4, 2, 'hex'); B.Ci(cxB + 5.5, geo.tubeY + 14, 3.8, W2, C.main);
          B.P(`M${muzzleX - 24},${-r - 1} L${muzzleX - 6},${-r - 1} L${muzzleX - 6},${r + 1} L${muzzleX - 14},${r + 1} L${muzzleX - 14},${-r - 1} Z`, W2);
          B.P(`M${muzzleX - 24},${-r} L${muzzleX - 6},${-r} L${muzzleX - 8},${-r - 12} L${muzzleX - 15},${-r - 12} Z`, W1);
        } else {
           
          const fx2 = Math.min(xF + tl - 48, xF + 192);
           
          B.R(fx2, 5, 34, 9.5, 1.5, W1);
          B.R(fx2 + 34, 6.5, 7, 6.5, 1, W2, C.main);  
          B.L(fx2 + 4, 9.8, fx2 + 32, 9.8, C.fine, .45);
           
          B.P(`M${xF},${-5} L${fx2 - 14},${-5} L${fx2},${5} L${fx2},${geo.tubeY + 12} Q${fx2 - 6},${geo.tubeY + 16} ${fx2 - 18},${geo.tubeY + 16} L${xF + 12},${geo.tubeY + 16} Q${xF},${geo.tubeY + 15} ${xF},${geo.tubeY + 6} Z`, W1);
          B.L(xF + 4, 11, fx2 - 2, 11, C.main, .55);  
          for (let x = xF + 16; x < fx2 - 18; x += 16) {
            B.R(x, -1, 8, 10, 2, .45, C.fine);
            B.R(x + 2, 14, 8, 17, 2, .45, C.fine);
          }
           
          B.R(xF + tl - 16, -r - 1.5, 10, geo.tubeY + r + 11, 1.2, W1);
          B.Ci(xF + tl + 21, geo.tubeY, 3.6, W2, C.main);
          B.P(`M${muzzleX - 30},${-r - 1} L${muzzleX - 10},${-r - 1} L${muzzleX - 13},${-r - 20} L${muzzleX - 25},${-r - 20} Z`, W1);
          B.L(muzzleX - 19, -r - 14, muzzleX - 19, -r - 22, C.main, 1.5);
          hgInfo = { x1: fx2, rails: { top: false, bottom: false, side: true }, bot: geo.tubeY + 16, top: -r };
        }
      } else if (art.sys === 'VAL') {
        muzzleX = geo.integralTubeEnd || (xF + 268);
      } else {
        muzzleX = drawBarrel(B, xF, barrelLen, Object.assign({ r }, bv));
      }
      if (art.sys === 'VECTOR') {
         
        const shLen = Math.min(barrelLen - 12, 54);
        if (shLen > 12) B.P(`M${xF},${-r - 3.5} L${xF + shLen},${-r - 3.5} L${xF + shLen},${r + 3.5} L${xF},${r + 3.5} Z`, W1);
      }
      if (geo.hg && art.sys !== 'SCAR' && hv.k) {
        let effHgLen = hv.len || 260;
        if (art.sys === 'SMG' && hv.k === 'sd') effHgLen = 196;
        else if (art.sys === 'AK' || art.sys === 'SVD' || art.sys === 'SAIGA') {
          if (hv.k === 'poly' || hv.k === 'wood') effHgLen = Math.min(barrelLen - 44, Math.round(effHgLen * 1.24));
          else if (hv.k === 'zenit') effHgLen = Math.min(barrelLen - 32, Math.round(effHgLen * 1.04));
        }
        B.H(xF, -r, xF + effHgLen, -r); B.H(xF, r, xF + effHgLen, r);
        hgInfo = drawHandguard(B, xF - (geo.hgOverlap || 0), Object.assign({}, hv, { len: effHgLen + (geo.hgOverlap || 0) }), geo.hg[0], geo.hg[1], { topRail: !['AK', 'SVD', 'SAIGA', 'VAL', 'SKS', 'PPSH'].includes(art.sys) || hv.k === 'zenit', artId: art.id, sys: art.sys });
        const hp = NS.gunsmith && NS.gunsmith.getPart && NS.gunsmith.getPart(cfg.handguard);
        if (hp && hp.rails) hgInfo.rails = Object.assign({}, hp.rails);
      } else if (art.sys === 'SCAR' || art.sys === 'P90' || art.sys === 'AUG' || art.sys === 'BULLPUP') {
        hgInfo = { x1: xF, rails: geo.hgRails || { top: false, bottom: false, side: false }, bot: 18, top: -32 };
        B.anchor('handguard', xF - 80, 18);
      } else if (art.sys === 'MP7' || art.sys === 'VECTOR') {
        hgInfo = { x1: xF, rails: { top: true, bottom: true, side: true }, bot: geo.hg[1], top: geo.hg[0] };
        B.pica(xF - 60, xF - 4, geo.hg[1], false);
      }
       
      const gv = V('gas'), gk = gv.k || geo.gasDefault;
      if (gk && art.sys !== 'SCAR') {
        const hgEnd = hgInfo ? hgInfo.x1 : xF;
        if (gk === 'fsp') {
           
          const gx = hgInfo ? hgInfo.x1 : Math.max(xF + barrelLen * .55, xF + 140);
           
          B.R(gx - 2, -21.5, 4, 38.5, 0.5, W1);
           
          B.P(`M${gx + 2},-9.5 L${gx + 34},-9.5 L${gx + 34},9.5 L${gx + 2},9.5 Z`, W1);
          B.screw(gx + 9, 5.5, 2, 'pin'); B.screw(gx + 26, 5.5, 2, 'pin');
           
          B.P(`M${gx + 2},-9.5 L${gx + 6},-28 L${gx + 21},-52 Q${gx + 25},-56 ${gx + 29},-52 L${gx + 32},-9.5 Z`, W1);
          B.P(`M${gx + 10},-16 L${gx + 22},-42 L${gx + 25},-16 Z`, W2);
           
          B.L(gx + 24.5, -45, gx + 24.5, -54.5, C.main, 2.1);
          B.D(`M${gx + 18.5},-51 L${gx + 18.5},-56.5 M${gx + 30.5},-51 L${gx + 30.5},-56.5`, C.main, W2);
           
          B.P(`M${gx + 14},9.5 L${gx + 33},9.5 L${gx + 31},18.5 L${gx + 16},18.5 Z`, W2);
          B.L(gx + 19, 14, gx + 29, 14, C.fine, .45);
          B.P(`M${gx - 2},11 L${gx + 7},11 Q${gx + 9},22 ${gx + 2.5},29 Q${gx - 4},22 ${gx - 2},11 Z`, W2);
          B.Ci(gx + 2.5, 21, 3.3, .45, C.fine, C.bg);
          B.anchor('gas', gx + 24, -52);
        } else if (gk === 'ak') {
           
          const avail = Math.max(32, muzzleX - hgEnd);
          const gbW = 30;
          const tubeOut = hv.k === 'zenit' ? Math.min(8, Math.max(3, avail - gbW - 14)) : Math.min(50, Math.max(6, Math.round(avail * 0.36)));
          const gx = Math.min(muzzleX - gbW - 10, hgEnd + tubeOut);
           
          if (gx > hgEnd + 3) {
            B.P(`M${hgEnd},${-22} L${gx},${-22} L${gx},${-11} L${hgEnd},${-11} Z`, W1);
            B.L(hgEnd + 3, -16.5, gx - 3, -16.5, C.fine, .55);
          }
           
          B.H(xF + 10, -16.5, hgEnd, -16.5);
           
          B.P(`M${gx},-24 L${gx + 22},-24 L${gx + gbW},-10 L${gx + gbW},${r + 3} L${gx},${r + 3} Z`, W1);
          B.R(gx + 2, -23, 5, 13, 0.8, W2, C.fine);  
          B.P(`M${gx + 4},${r + 3} L${gx + 20},${r + 3} L${gx + 18},${r + 10} L${gx + 6},${r + 10} Z`, W2);  
          const remAfterGb = muzzleX - (gx + gbW);
          if (remAfterGb < 85) {
             
            B.P(`M${gx + 6},-24 L${gx + 8},-42 Q${gx + 14},-46 ${gx + 20},-42 L${gx + 22},-24 Z`, W1);
            B.L(gx + 14, -25, gx + 14, -39, C.main, 1.3);
            B.Ci(gx + 14, -29, 2.2, .45, C.fine);
             
            if (remAfterGb >= 34) {
              const bx = gx + gbW + Math.round(remAfterGb * 0.42);
              B.P(`M${bx},${-r - 1.5} L${bx + 12},${-r - 1.5} L${bx + 12},${r + 2} L${bx},${r + 2} Z`, W1);
              B.P(`M${bx + 2},${r + 2} L${bx + 10},${r + 2} L${bx + 9},${r + 10} L${bx + 3},${r + 10} Z`, W2);
            }
          } else {
             
            const fx = muzzleX - 34;
            B.P(`M${fx},${-r - 1.5} L${fx + 26},${-r - 1.5} L${fx + 26},${r + 2} L${fx},${r + 2} Z`, W1);
            B.P(`M${fx + 6},${-r - 1.5} L${fx + 8},${-r - 22} Q${fx + 13},${-r - 26} ${fx + 18},${-r - 22} L${fx + 20},${-r - 1.5} Z`, W1);
            B.L(fx + 13, -r - 3, fx + 13, -r - 20, C.main, 1.2);
          }
          B.anchor('gas', gx + 14, -36);
        } else {
          const gx = xF + barrelLen * .62;
          if (hgInfo && gx < hgInfo.x1) B.DH(`M${gx},-9 L${gx + 22},-9 L${gx + 22},9 L${gx},9 Z`);
          else { B.P(`M${gx},-9 L${gx + 22},-9 L${gx + 22},9 L${gx},9 Z`, W1); B.screw(gx + 11, 0, 2.2, 'hex'); }
          if (gk === 'adj') B.Ci(gx + 11, -12, 3.4, W2, C.main);
          B.anchor('gas', gx + 11, hgInfo ? hgInfo.top : -9);
        }
      }
    }
     
    const mv = V('muzzle');
    const calKind = art.sys === 'PISTOL' || art.sys === 'REVOLVER' ? 'pistol' : ['SMG', 'VECTOR', 'MP7', 'PPSH', 'P90'].includes(art.sys) ? 'smg' : art.sys === 'BULLPUP' || art.sys === 'BOLT' && /338/.test(art.cal) ? 'big' : 'rifle';
    if (mv.k === 'integral' && art.sys === 'SMG') {
      const sx0 = (hv.k === 'sd' && hgInfo) ? hgInfo.x1 : muzzleX;
      const sr = 14.5, sl = 36;
      B.P(`M${sx0 - 10},${-sr} L${sx0 + sl},${-sr} L${sx0 + sl},${sr} L${sx0 - 10},${sr} Z`, W1);
      B.R(sx0 + sl - 3, -5.5, 3, 11, .8, .45, C.fine);
      B.anchor('muzzle', sx0 + sl * .5, -sr);
      endX = sx0 + sl;
    } else if (art.sys === 'VAL') {
      B.anchor('muzzle', muzzleX - 30, -16);
      endX = muzzleX;
    } else {
      endX = drawMuzzle(B, muzzleX, Object.assign({ k: art.sys === 'BOLT' || art.sys === 'BULLPUP' ? 'brake' : ['AK', 'SAIGA'].includes(art.sys) ? 'slant' : ['AR', 'QBZ', 'SVD', 'SCAR', 'LMG', 'FAL', 'EBR', 'AUG'].includes(art.sys) ? 'flash' : 'none' }, mv.k ? mv : {}), calKind);
    }

          return { muzzleX, endX, hgInfo };
    };
    ctx.genFront = genFront; ctx.barrelLen = barrelLen; ctx.calKind = (art.sys === 'PISTOL' || art.sys === 'REVOLVER' ? 'pistol' : ['SMG', 'VECTOR', 'MP7', 'PPSH', 'P90'].includes(art.sys) ? 'smg' : 'rifle');
    if (GUN && GUN.front) {
      const fr = GUN.front(B, geo, ctx) || {};
      muzzleX = fr.muzzleX; endX = fr.endX != null ? fr.endX : fr.muzzleX; hgInfo = fr.hgInfo || null;
    } else genFront();

     
    const ov = V('optic'), av = V('optic_aux'), mtv = V('mount');
    let railY = geo.rail ? geo.rail[2] : null, optX = geo.optX;
    if (geo.skipOptic) {
      railY = null;
    } else if (['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'].includes(art.sys) && geo.railFromGeo && mtv.k !== 'dovetail') {
      railY = geo.rail ? geo.rail[2] : null;
    } else if (['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'].includes(art.sys)) {
      if (mtv.k === 'dovetail') {
         
        B.P(`M${geo.optX - 54},-4 L${geo.optX + 18},-4 L${geo.optX + 18},8 L${geo.optX - 54},8 Z`, W1);
        B.screw(geo.optX - 42, 2, 3, 'slot');
        B.P(`M${geo.optX - 44},-4 L${geo.optX - 32},-36 L${geo.optX + 26},-36 L${geo.optX + 14},-4 Z`, W2);
        B.P(`M${geo.optX - 66},-36 L${geo.optX + 54},-36 L${geo.optX + 54},-41 L${geo.optX - 66},-41 Z`, W1);
        B.pica(geo.optX - 66, geo.optX + 54, -41, true);
        railY = -49;
      } else if (mtv.k === 'dustrail') {
         
        B.P(`M18,-31 L${geo.xF - 6},-31 L${geo.xF - 6},-35 L18,-35 Z`, W1);
        B.pica(20, geo.xF - 8, -35, true);
        railY = -43;
      } else if (geo.ownSights) {
        railY = null;
      } else {
         
        B.P(`M28,-31 L74,-31 L70,-39 L34,-39 Z`, W1);
        B.R(44, -42, 16, 4, 1, W2, C.main); B.Ci(66, -35, 2.2, .45, C.fine);
        railY = null;
      }
    } else if (mtv.k === 'riser' && railY != null) { B.P(`M${optX - 34},${railY} L${optX + 34},${railY} L${optX + 34},${railY - 12} L${optX - 34},${railY - 12} Z`, W1); B.screw(optX - 22, railY - 6, 2.4, 'hex'); B.screw(optX + 22, railY - 6, 2.4, 'hex'); railY -= 12; }
    if (geo.skipOptic) {   }
    else if (geo.ownIron && ov.k === 'iron') B.anchor('optic', 20, -62);
    else if (art.sys === 'SVD' && (ov.k === 'pso' || !ov.k)) drawOptic(B, geo.optX + 22, geo.rail[2] + 8, { k: 'pso' }, null);
    else if (railY != null && ov.k) drawOptic(B, optX + (ov.k === 'iron' ? 70 : 0), railY, ov, av);
    else if (art.sys === 'PISTOL' && ov.k && ov.k !== 'none') drawOptic(B, geo.optX, geo.optY != null ? geo.optY : -11, ov, null);
    else if (['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'].includes(art.sys) && !railY) B.anchor('optic', 52, -40);
    if (ov.k === 'iron' && !geo.ownIron && railY != null && hgInfo && !['AK', 'VAL', 'SKS', 'SAIGA', 'PPSH'].includes(art.sys)) {  
      const fx = hgInfo.x1 - 20, fy = hgInfo.top;
      B.P(`M${fx - 9},${fy} L${fx + 9},${fy} L${fx + 9},${fy - 8} L${fx + 4},${fy - 22} L${fx - 4},${fy - 22} L${fx - 9},${fy - 8} Z`, W2); B.L(fx, fy - 22, fx, fy - 28, C.main, 1.2);
    }
    if (mtv.k === 'canted' && railY != null) drawOptic(B, optX + 50, railY, { k: 'none' }, { k: 'canted' });

     
    const uv = V('underbarrel'), sv = V('side');
    if (geo.fixedFore) drawUnder(B, geo.fixedFore[0], geo.fixedFore[1], uv.k ? uv : { k: 'stub' });
    else if (art.sys === 'VECTOR') drawUnder(B, xF - 34, geo.hg[1] + 8, uv);
    else if (hgInfo && hgInfo.rails && hgInfo.rails.bottom) {
      const ux = geo.underX || (xF + ((hgInfo.x1 - xF) * (uv.k === 'bipod' ? .55 : .62)));
      drawUnder(B, art.sys === 'SCAR' ? geo.underX : ux, hgInfo.bot, uv);
    } else if (geo.under) drawUnder(B, geo.under[0], geo.under[1], { k: 'none' });
    if (art.sys === 'PISTOL' && sv.k) drawSide(B, geo.under[0], geo.under[1] + 10, sv, false);
    else if (hgInfo && hgInfo.rails && (hgInfo.rails.top || hgInfo.rails.side)) {
      const onTop = hgInfo.rails.top && (sv.k === 'peq' || sv.k === 'laser' || sv.k === 'ir');
      const sx = geo.sideX || ((hgInfo.x1) - 46);
      drawSide(B, sx, onTop ? hgInfo.top : 0, sv, onTop);
    }

     
    const AN = B.anchors, rTop = railY != null ? railY : geo.rail ? geo.rail[2] : -24;
    if (!AN.mount) AN.mount = [optX + 40, geo.rail ? geo.rail[2] + 4 : -14];
    if (!AN.optic) AN.optic = [geo.optX, rTop - 6];
    if (!AN.optic_aux) AN.optic_aux = [AN.optic[0] + 36, AN.optic[1] + 4];
    if (!AN.side) AN.side = [hgInfo ? hgInfo.x1 - 40 : xF - 40, 0];
    if (!AN.underbarrel) AN.underbarrel = [hgInfo ? hgInfo.x1 - 60 : xF - 40, hgInfo ? hgInfo.bot : 18];
    if (!AN.handguard) AN.handguard = [xF + 60, 12];
    if (!AN.gas) AN.gas = [xF + 80, -10];
    if (!AN.grip && geo.grip) AN.grip = [geo.grip[0] + 6, geo.grip[1] + 50];
    if (!AN.mag && geo.mag) AN.mag = [geo.mag.x + geo.mag.w / 2, geo.mag.y + 30];
    if (!AN.stock) AN.stock = [geo.stock ? geo.stock[0] - 80 : -20, 20];
     
    const bx = B.box;
    const gw = Math.max(1, bx[2] - bx[0]), gh = Math.max(1, bx[3] - bx[1]);
    if (isThumb) {
      const tw = Number(opts.width) > 0 ? Number(opts.width) : 76;
      const th = Number(opts.height) > 0 ? Number(opts.height) : 32;
      const padX = tw * 0.08, padY = th * 0.14;
      const sc = Math.min((tw - padX * 2) / gw, (th - padY * 2) / gh);
      const tx = tw / 2 - ((bx[0] + bx[2]) / 2) * sc;
      const ty = th / 2 - ((bx[1] + bx[3]) / 2) * sc;
      const boreY = Math.max(4, Math.min(th - 4, ty));
      const tDefs = `<defs><linearGradient id="${id}_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#171B21"/><stop offset="100%" stop-color="#0B0D10"/></linearGradient></defs>`;
      const tBg = opts.bg === false ? '' : `<rect x="0.25" y="0.25" width="${(tw - 0.5).toFixed(2)}" height="${(th - 0.5).toFixed(2)}" rx="1.5" fill="url(#${id}_bg)" stroke="#262C34" stroke-width="0.5"/>`;
      const tDatum = `<line x1="3" y1="${boreY.toFixed(1)}" x2="${(tw - 3).toFixed(1)}" y2="${boreY.toFixed(1)}" stroke="${T.accent}" stroke-opacity="0.24" stroke-width="0.5" stroke-dasharray="2 2"/>`;
      const tTicks = `<path d="M2,5.5 L2,2 L5.5,2 M${(tw - 5.5).toFixed(1)},${(th - 2).toFixed(1)} L${(tw - 2).toFixed(1)},${(th - 2).toFixed(1)} L${(tw - 2).toFixed(1)},${(th - 5.5).toFixed(1)}" fill="none" stroke="${T.accent}" stroke-opacity="0.65" stroke-width="0.7"/>`;
      const tSvg = `<svg class="${esc(opts.cls || 'wa-thumb')}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tw} ${th}" width="100%" height="100%" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${tDefs}${tBg}${tDatum}${tTicks}<g class="wa-thumb-gun" transform="translate(${tx.toFixed(2)},${ty.toFixed(2)}) scale(${sc.toFixed(4)})">${B.o.join('')}</g></svg>`;
      return { svg: tSvg, vb: [0, 0, tw, th], anchors: B.anchors, art, box: bx };
    }
    const pad = opts.pad != null ? opts.pad : 60;
    const aspect = opts.aspect || 2.5;
    let vw = gw + pad * 2, vh = Math.max(gh + pad * 2, vw / aspect);
    if (opts.maxGunHeightRatio && opts.maxGunHeightRatio > 0 && opts.maxGunHeightRatio < 1) {
      vh = Math.max(vh, gh / opts.maxGunHeightRatio);
    }
    if (vh * aspect > vw) vw = vh * aspect;
    const cx = (bx[0] + bx[2]) / 2, cy = (bx[1] + bx[3]) / 2;
    const vb = [cx - vw / 2, cy - vh / 2 - (opts.title ? vh * 0.04 : 0), vw, vh];
    const defs = `<defs>
<pattern id="${id}h" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="${C.fine}" stroke-width=".4"/></pattern>
<pattern id="${id}d" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r=".42" fill="${C.fine}"/></pattern>
<pattern id="${id}k" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.4" stroke="${C.fine}" stroke-width=".35"/><line x1="0" y1="0" x2="2.4" y2="0" stroke="${C.fine}" stroke-width=".35"/></pattern>
<pattern id="${id}gm" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10,0 L0,0 0,10" fill="none" stroke="rgba(255,255,255,.05)" stroke-width=".4"/></pattern>
<pattern id="${id}gM" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#${id}gm)"/><path d="M50,0 L0,0 0,50" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".5"/></pattern>
</defs>`;
    const fs = vw / 55;
    const bg = opts.bg === false ? '' : `<rect x="${vb[0]}" y="${vb[1]}" width="${vw}" height="${vh}" fill="${C.bg}"/>`;
    const grid = opts.grid ? `<rect x="${vb[0]}" y="${vb[1]}" width="${vw}" height="${vh}" fill="url(#${id}gM)"/>` : '';
    const title = opts.title ? `<g font-family="monospace"><text x="${vb[0] + fs * 1.3}" y="${vb[1] + fs * 2.2}" font-size="${fs * 1.1}" font-weight="700" fill="#FFFFFF" letter-spacing="${fs * .1}">${esc(opts.titleText || art.id)}</text><text x="${vb[0] + fs * 1.3}" y="${vb[1] + fs * 3.1}" font-size="${fs * .42}" fill="#9CA3AF" letter-spacing="${fs * .08}">${esc(art.fam)}  ${esc(art.cal)}</text></g>` : '';
    const svg = `<svg class="${opts.cls || 'wa-svg'}" xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(n => +n.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMid meet">${defs}${bg}${grid}${title}<g class="wa-gun">${B.o.join('')}</g>${opts.overlay ? opts.overlay(B.anchors, vb) : ''}</svg>`;
    if (cacheKey) {
      cachePut(_drawCache, cacheKey, { svgTpl: svg, vb, anchors: B.anchors, art, box: bx });
      return { svg: svg.split(ID_TOK).join(realId), vb, anchors: B.anchors, art, box: bx };
    }
    return { svg, vb, anchors: B.anchors, art, box: bx };
  }
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function thumb(platformId, opts) {
    const o = opts || {};
    const cfg = o.cfg || (platformId && typeof platformId === 'object' ? platformId.attachments : null);
    if (o.idPrefix) {
      return draw(platformId, cfg, Object.assign({ width: 76, height: 32 }, o, { _thumb: true })).svg;
    }
    const art = artOf(platformId);
    const pid = typeof platformId === 'string' ? platformId : (platformId && (platformId.platformId || platformId.id)) || art.id || '';
    const tk = pid + '|' + cfgKey(cfg) + '|' + optsKey(o);
    let tpl = _thumbCache.get(tk);
    if (!tpl) {
      tpl = draw(platformId, cfg, Object.assign({ width: 76, height: 32 }, o, { _thumb: true, idPrefix: ID_TOK })).svg;
      cachePut(_thumbCache, tk, tpl);
    }
    const slug = String(art.id || 'wpn').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    return tpl.split(ID_TOK).join('wt_' + slug + '_' + (++SEQ).toString(36));
  }

   
  function drawPartBarrelIcon(B, id, v) {
     
    if (/^pis_barrel_/.test(id)) {
      const isThread = /thread/.test(id), isComp = /comp/.test(id);
      const bLen = isComp ? 102 : isThread ? 96 : 84;
       
      B.P('M0,-12 L34,-12 L34,-9 L38,-8.5 L38,8.5 L30,8.5 L26,18 L14,18 L10,10 L0,10 Z', W1);
      B.P('M15,10 L23,10 L21,15 L15,15 Z', W2);  
      B.L(4, -8.5, 32, -8.5, C.fine, .45);
       
      const tubeEnd = isComp ? bLen - 22 : isThread ? bLen - 12 : bLen;
      B.P(`M38,-7.5 L${tubeEnd},-7.5 L${tubeEnd},7.5 L38,7.5 Z`, W1);
      B.H(4, 0, bLen, 0);
      if (isThread) {
        B.P(`M${tubeEnd},-8.2 L${bLen},-8.2 L${bLen},8.2 L${tubeEnd},8.2 Z`, W1);
        B.hatch(`M${tubeEnd + 1.5},-7.5 L${bLen - 1.5},-7.5 L${bLen - 1.5},7.5 L${tubeEnd + 1.5},7.5 Z`, 'k');
      } else if (isComp) {
        B.P(`M${tubeEnd},-11.5 L${bLen - 2},-11.5 L${bLen},-9.5 L${bLen},9.5 L${bLen - 2},11.5 L${tubeEnd},11.5 Z`, W1);
        B.R(tubeEnd + 5, -11.5, 5, 6, 1, W2, C.main); B.R(tubeEnd + 13, -11.5, 5, 6, 1, W2, C.main);
        B.screw(tubeEnd + 4, 7, 1.8, 'hex');
      }
      return;
    }
     
    if (/^rev_barrel_/.test(id)) {
      const L = (v.len || 160) * 0.95;
      B.R(0, -7, 16, 14, 1, W1);
      for (let xx = 2; xx < 15; xx += 2.5) B.L(xx, -7, xx + 1, 7, C.fine, .38);
      B.P(`M16,-14 L${16 + L},-12.5 L${16 + L},9.5 L${16 + L * .78},11.5 L16,12.5 Z`, W1);
      B.L(16, -8, 16 + L, -7, C.fine, .48); B.L(16, 2, 16 + L * .78, 2, C.fine, .45);
      for (let xx = 26; xx < 16 + L - 26; xx += 20) B.R(xx, -13, 12, 3.2, 1, .4, C.fine);
      B.R(26, 4, L * .65, 4, 2, .42, C.fine);
      B.P(`M${16 + L - 20},-13 L${16 + L - 4},-12.5 L${16 + L - 4},-20 L${16 + L - 10},-20 Z`, W1);
      return;
    }
     
    const rawL = v.len || ({
      ar_barrel_16fl: 360, ar_barrel_185: 410, ar10_barrel_22: 440, qbz_barrel_190: 410,
      ak_barrel_20: 420, aug_barrel_20: 360, fal_barrel_21: 430, saiga_barrel_340: 280, saiga_barrel_430: 340,
      ebr_barrel_18: 370, bolt_barrel_20: 390, bolt_barrel_26: 440, bolt_barrel_30: 470,
      sg_barrel_14: 290, sg_barrel_185: 360, ks_barrel_short: 260, ks_barrel_std: 350, lmg_barrel_20: 400
    }[id]) || 320;
    const len = Math.max(150, Math.min(rawL + 46, 430));
    const r = v.r || (v.heavy ? 9.5 : 7.8);
    const isSaw = /^cr_barrel_/.test(id);
     
    B.P(`M0,${-r - 3.5} L22,${-r - 3.5} L22,${-r - 6} L28,${-r - 6} L28,${-r - 2} L${len * .42},${-r - .5} L${len * .46},${-r * .84} L${len - 16},${-r * .82} L${len - 16},${isSaw ? -r * .82 : -r * .68} L${len},${isSaw ? -r * .82 - 1 : -r * .68} L${len - (isSaw ? 4 : 0)},${isSaw ? r * .82 + 1 : r * .68} L${len - 16},${isSaw ? r * .82 : r * .68} L${len - 16},${r * .82} L${len * .46},${r * .84} L${len * .42},${r + .5} L28,${r + 2} L28,${r + 6} L22,${r + 6} L22,${r + 3.5} L0,${r + 3.5} Z`, W1);
    for (let xx = 3; xx <= 18; xx += 4) B.R(xx, -r - 2, 2.2, 3.2, .5, .4, C.fine);
    B.L(22, -r - 3.5, 22, r + 3.5, C.fine, .5); B.L(28, -r - 2, 28, r + 2, C.fine, .5);
     
    const gj = len * .58;
    B.R(gj, -r * .96, 22, r * 1.92, .6, W2, C.main);
    B.Ci(gj + 11, -r * .5, 1.5, .4, C.fine);
    if (v.fluted) {
      for (let xx = 38; xx < gj - 14; xx += 32) B.R(xx, -r * .38, 24, r * .76, r * .38, .45, C.fine);
      for (let xx = gj + 28; xx < len - 28; xx += 28) B.R(xx, -r * .32, 20, r * .64, r * .32, .42, C.fine);
    }
    if (v.heavy) B.L(34, r * .46, len - 20, r * .44, C.fine, .45);
    if (!isSaw) {
      for (let xx = len - 14.5; xx < len - 1; xx += 2.4) B.L(xx, -r * .68, xx + 1, r * .68, C.fine, .38);
    }
    if (/^lmg_barrel_/.test(id)) {
       
      B.P(`M${gj - 26},${-r - 1} L${gj - 18},${-r - 18} L${gj + 18},${-r - 18} L${gj + 22},${-r - 10} L${gj - 14},${-r - 10} L${gj - 18},${-r - 1} Z`, W1);
      for (let xx = gj - 12; xx <= gj + 14; xx += 4) B.L(xx, -r - 18, xx, -r - 10, C.fine, .4);
    }
    B.H(0, 0, len, 0);
  }

  function drawPartMountIcon(B, id, v) {
    const k = (v && v.k) || 'flat';
    if (k === 'dovetail') {
       
      B.P('M-44,24 L32,24 L32,38 L-44,38 Z', W1);
      B.R(-34, 28, 30, 5.5, 2, W2, C.main); B.Ci(-34, 30.8, 3.8, W1, C.main);  
      B.screw(18, 31, 2.4, 'hex');
      B.P('M-36,24 L-20,-14 L42,-14 L24,24 L10,24 L24,-8 L-10,-8 L-22,24 Z', W1);
      B.P('M-48,-14 L52,-14 L52,-20 L-48,-20 Z', W1);
      B.pica(-48, 52, -20, true);
      return;
    }
    if (k === 'dustrail') {
       
      B.P('M-76,12 L-72,-4 L-58,-12 L72,-12 L72,12 Z', W1);
      B.L(-56, -4, 66, -4, C.fine, .45);
      B.R(-36, 1, 36, 5.5, 2.5, .45, C.fine); B.R(12, 1, 36, 5.5, 2.5, .45, C.fine);
      B.P('M72,-10 L86,-10 Q92,-10 92,-4 L92,4 Q92,10 86,10 L72,10 Z', W1);  
      B.Ci(83, 0, 3.4, W2, C.main);
      B.R(-82, 0, 6, 9, 1, W2, C.main);  
      B.pica(-56, 70, -12, true);
      return;
    }
    if (k === 'canted') {
       
      B.pica(-46, 46, 14, true);
      B.P('M-26,6 L14,6 L14,-6 L-26,-6 Z', W1);
      B.screw(-16, 0, 2.3, 'hex'); B.screw(4, 0, 2.3, 'hex');
      B.P('M4,-6 L26,-26 L44,-18 L20,4 Z', W1);
      B.P('M18,-22 L38,-36 L44,-30 L24,-16 Z', W2);
      for (let i = 0; i < 3; i++) B.L(22 + i * 6, -25 - i * 4, 26 + i * 6, -21 - i * 4, C.main, .8);
      return;
    }
    if (k === 'riser') {
       
      B.pica(-50, 50, 8, true);
      B.P('M-40,0 L40,0 L36,-24 L-36,-24 Z', W1);
      B.P('M-28,-5 L-5,-5 L-7,-18 L-26,-18 Z', W2);
      B.P('M5,-5 L28,-5 L26,-18 L7,-18 Z', W2);
      B.screw(-33, -5, 2.2, 'hex'); B.screw(33, -5, 2.2, 'hex');
      B.pica(-38, 38, -24, true);
      return;
    }
     
    B.pica(-52, 52, 8, true);
    B.P('M-42,0 L42,0 L40,-9 L-40,-9 Z', W1);
    B.screw(-26, -4.5, 2.1, 'hex'); B.screw(0, -4.5, 2.1, 'slot'); B.screw(26, -4.5, 2.1, 'hex');
    B.pica(-40, 40, -9, true);
  }

  function drawPartGasIcon(B, id, v) {
    const k = (v && v.k) || 'low';
    if (k === 'fsp') {
       
      B.R(-20, -24, 22, 4, .8, W2, C.fine);  
      B.P('M0,-9.5 L32,-9.5 L32,9.5 L0,9.5 Z', W1);
      B.Ci(16, 0, 5.5, .45, C.hid);
      B.screw(7, 5.5, 2, 'pin'); B.screw(24, 5.5, 2, 'pin');
      B.P('M0,-9.5 L4,-28 L19,-52 Q23,-56 27,-52 L30,-9.5 Z', W1);
      B.P('M8,-16 L20,-42 L23,-16 Z', W2);
      B.L(23, -45, 23, -54.5, C.main, 2);
      B.D('M17,-51 L17,-56.5 M29,-51 L29,-56.5', C.main, W2);
      B.P('M12,9.5 L30,9.5 L28,18 L14,18 Z', W2);
      B.P('M-3,11 L5,11 Q7,21 1,28 Q-5,21 -3,11 Z', W2);
      return;
    }
     
    B.R(-26, -15.5, 16, 3.6, .8, W2, C.fine);  
    B.P('M-12,-19 L14,-19 L16,-12 L16,13 Q16,17 12,17 L-10,17 Q-14,17 -14,13 L-14,-12 Z', W1);
    B.Ci(1, 1, 7.2, W1, C.main); B.Ci(1, 1, 4.8, .45, C.fine);
    B.screw(-6, 12.5, 2, 'hex'); B.screw(8, 12.5, 2, 'hex');
    B.screw(-5, -15, 1.5, 'pin');
    if (k === 'adj' || id === 'ar_gas_ti') {
       
      if (id === 'ar_gas_ti') B.R(-9, -15, 11, 5, 1.5, .48, C.fine);
      B.R(16, -17.5, 7, 6, 1, W1);
      for (let yy = -16.5; yy <= -12.5; yy += 1.6) B.L(17, yy, 22, yy, C.fine, .38);
      B.Ci(6, -14, 2.2, W2, C.main);
    }
  }

  function drawPartMagIcon(B, id, v) {
    const k = (v && v.k) || 'stanag', n = (v && v.n) || 30;
    if (k === 'tube') {
       
      const L = 96 + Math.min(90, (n || 6) * 10);
      B.R(0, -8.5, 12, 17, .8, W2, C.main);  
      for (let xx = 2; xx < 11; xx += 2.4) B.L(xx, -8.5, xx + 1, 8.5, C.fine, .38);
      B.P(`M12,-10 L${L},-10 L${L},10 L12,10 Z`, W1);
       
      B.R(22, -7.5, 10, 15, 1.5, .45, C.fine);
      let sp = 'M34,0';
      for (let xx = 38; xx < L - 10; xx += 7) sp += ` L${xx},${(xx % 14 < 7) ? -6 : 6}`;
      B.DH(sp);
       
      const cx = Math.round(L * 0.68);
      B.R(cx - 8, -24, 16, 36, 2.5, W1);
      B.Ci(cx, -17, 4.2, W2, C.fine); B.screw(cx, -4, 2.3, 'hex');
       
      B.P(`M${L},-11.5 L${L + 16},-11.5 Q${L + 19},-11.5 ${L + 19},-8 L${L + 19},8 Q${L + 19},11.5 ${L + 16},11.5 L${L},11.5 Z`, W1);
      B.hatch(`M${L + 2},-10.5 L${L + 15},-10.5 L${L + 15},10.5 L${L + 2},10.5 Z`, 'k');
      B.R(L + 19, -3.5, 5, 7, 1.5, W2, C.main);
      return true;
    }
    if (k === 'pistol' || k === 'grip') {
       
      const isMp7 = k === 'grip';
      const h = n >= 30 ? 136 : n > 18 ? 108 : 88;
      const w = isMp7 ? 30 : 28;
      const tilt = isMp7 ? -h * 0.08 : h * 0.22;
      B.P(`M3,0 L${w - 4},0 L${w},6 L${w - tilt},${h} L${-tilt},${h} L0,7 Z`, W1);
       
      B.P(`M4,0 L8,-6 L${w - 9},-6 L${w - 4},-1 Z`, W2);
      B.L(3 - tilt * .08, 9, w - 2 - tilt * .08, 9, C.fine, .45);
       
      B.L(7, 12, 7 - tilt * .9, h - 8, C.fine, .42);
      const holes = Math.min(7, Math.max(4, Math.round(n / 4)));
      for (let i = 1; i <= holes; i++) {
        const t = 0.14 + (i / (holes + 1)) * 0.74;
        B.Ci(w - 7 - tilt * t, h * t, 1.6, .45, C.fine);
      }
       
      const padH = n >= 30 ? 11 : 8;
      B.P(`M${-tilt - 3},${h} L${w - tilt + 3},${h} L${w - tilt + 3},${h + padH} Q${w - tilt + 2},${h + padH + 2} ${w - tilt - 2},${h + padH + 2} L${-tilt + 2},${h + padH + 2} Q${-tilt - 3},${h + padH + 1} ${-tilt - 3},${h + padH - 1} Z`, W1);
      B.L(-tilt, h + 4, w - tilt, h + 4, C.fine, .45);
      return true;
    }
    if (k === 'belt') {
       
      const h = n >= 200 ? 94 : 78, w = 82;
      B.R(18, -6, 46, 7, 1, W2, C.main);  
      for (let i = 0; i < 6; i++) {
        const bx = 56 - i * 7.5, by = -11 - Math.sin(i * 0.7) * 4;
        B.R(bx, by, 5.2, 10, 2, .5, C.main);  
      }
      B.P(`M4,0 L${w - 4},0 Q${w},0 ${w},6 L${w - 2},${h - 8} Q${w - 2},${h} ${w - 10},${h} L10,${h} Q2,${h} 2,${h - 8} L0,6 Q0,0 4,0 Z`, W1);
      B.R(8, 9, w - 16, h - 18, 4, .5, C.fine, 'none');
      B.L(12, 13, w - 12, h - 13, C.hid, .4); B.L(w - 12, 13, 12, h - 13, C.hid, .4);
      B.R(w / 2 - 14, 18, 28, h - 34, 2, W2, C.main);
       
      B.L(-14, h / 2, -13.9, h / 2, 'none', 0); B.L(w + 14, h / 2, w + 14.1, h / 2, 'none', 0);
      return true;
    }
    if (k === 'box' && n <= 25) {
       
      if (/^mg_ash_/.test(id)) {
        const w = 54, h = n <= 10 ? 64 : 94, bxA = n <= 10 ? 5 : 10;
        B.P(`M4,0 L${w - 6},-4 L${w - 2},0 Z`, W2);
        B.P(`M0,0 L${w},0 Q${w + bxA * .45},${h * .5} ${w + bxA},${h - 3} L${bxA},${h + 1} Q${bxA * .42},${h * .5} 0,0 Z`, W1);
        const bands = n <= 10 ? 2 : 4;
        for (let i = 1; i <= bands; i++) {
          const t = i / (bands + 1), dx = bxA * (0.3 * t + 0.7 * t * t);
          B.R(dx + 5, h * t - 2.5, w - 10, 5.5, 1.5, .48, C.fine);
        }
        B.P(`M${bxA - 2},${h} L${w + bxA + 2},${h - 4} L${w + bxA + 3.5},${h + 2.5} L${bxA - .5},${h + 6.5} Z`, W1);
        B.R(-20, 0, 0.1, 0.1, 0, 0, 'none', 'none'); B.R(w + 26, h, 0.1, 0.1, 0, 0, 'none', 'none');
        return true;
      }
      const isBig = /338|127|ksvk/.test(id), isSvd = /svd/.test(id);
      const w = isBig ? 58 : n >= 20 ? 52 : 48;
      const h = n <= 5 ? (isBig ? 58 : 50) : n <= 10 ? (isBig ? 74 : 66) : n <= 20 ? 84 : 98;
      const sl = (isSvd || /scar|ar10/.test(id)) ? 7 : 4;
      B.P(`M4,0 L${w - 6},-4 L${w - 2},0 Z`, W2);  
      B.P(`M0,0 L${w},0 L${w + (isSvd ? 6 : 1.5)},${h - sl} L${isSvd ? 5 : 0.5},${h} Z`, W1);
      B.L(3, 8, w - 3, 8, C.fine, .45);
      const ribs = w >= 52 ? 3 : 2;
      const pad = 7, slotW = (w - pad * 2 - (ribs - 1) * 4.5) / ribs;
      for (let i = 0; i < ribs; i++) {
        const rx = pad + i * (slotW + 4.5);
        B.R(rx, 13, slotW, h - sl * ((i + .5) / ribs) - 19, 1.8, .48, C.fine);
      }
      B.P(`M${(isSvd ? 5 : 0.5) - 2},${h} L${w + (isSvd ? 6 : 1.5) + 2},${h - sl} L${w + (isSvd ? 6 : 1.5) + 2},${h - sl + 6} L${(isSvd ? 5 : 0.5) - 2},${h + 6} Z`, W1);
      B.R(-22, 0, 0.1, 0.1, 0, 0, 'none', 'none'); B.R(w + 22, h, 0.1, 0.1, 0, 0, 'none', 'none');
      return true;
    }
    return false;
  }

  function partIcon(partId, opts) {
    opts = opts || {};
    const pk = String(partId || '') + '|' + (opts.compact ? 'c' : 'f') + '|' + optsKey(opts);
    if (_partIconCache.has(pk)) {
      const tpl = _partIconCache.get(pk);
      return opts.compact ? tpl : tpl.split(ID_TOK).join('wp' + (++SEQ).toString(36));
    }
    const p = NS.gunsmith && NS.gunsmith.getPart && NS.gunsmith.getPart(partId);
    const v = (p && p.vis) || { k: 'rds' };
    const id = opts.compact ? 'wpc' : ID_TOK;
    const B = Builder(id, !!opts.compact);
    const slot = p ? p.slot : 'optic';
    const vv = p ? Object.assign({ _id: p.id }, v) : v;
    const pid = (p && p.id) || '';
    if (slot === 'barrel') drawPartBarrelIcon(B, pid, vv);
    else if (slot === 'mount') drawPartMountIcon(B, pid, vv);
    else if (slot === 'gas') {
      drawPartGasIcon(B, pid, vv);
    }
    else if (slot === 'mag' && drawPartMagIcon(B, pid, vv)) {   }
    else if (p && NS._icon22 && NS._icon22(B, p)) {   }
    else if (slot === 'muzzle') { B.g22 = true; drawMuzzle(B, 0, vv, /338|127/.test(pid) ? 'big' : /^(mz_(9mm|45|57|46)_)/.test(pid) ? 'pistol' : 'rifle'); }
    else if (slot === 'optic') {
      if (vv.k === 'iron') {
        B.pica(-56, 56, 0, true);
        drawOptic(B, 22, -8, vv, null);  
         
        B.P('M26,-8 L48,-8 L48,-15 L26,-15 Z', W1); B.screw(37, -11.5, 2, 'slot');
        B.P('M29,-15 L45,-15 L43,-29 L39,-29 L39,-21 L35,-21 L35,-29 L31,-29 Z', W1);
        B.L(37, -21, 37, -28, C.main, 1.5);
      } else {
        const railHalf = vv.k === 'rmr' ? 28 : vv.k === 'rds' ? 36 : 60;
        B.pica(-railHalf, railHalf, 0, true);
        drawOptic(B, 0, -8, vv, null);
      }
    }
    else if (slot === 'optic_aux') {
      if (vv.k === 'mag') {
         
        B.pica(-44, 44, 0, true);
        B.P('M-22,-8 L22,-8 L20,-18 L-18,-18 Z', W1);
        B.Ci(-10, -13, 3.2, W2, C.main); B.R(2, -15, 14, 4.5, 1.2, W2, C.main);  
        B.P('M-26,-18 L28,-18 L34,-21 L34,-43 L28,-46 L-26,-44 Z', W1);
        B.P('M-38,-45 L-26,-43 L-26,-19 L-38,-17 Z', W1);  
        for (let xx = -35; xx <= -28; xx += 2.6) B.L(xx, -43, xx, -19, C.fine, .4);
        B.R(-6, -48.5, 14, 3, .8, W2, C.main); B.Ci(4, -32, 6, W2, C.main); B.L(1, -32, 7, -32, C.fine, .5);
        B.A(`<ellipse cx="34.5" cy="-32" rx="1.6" ry="10.5" fill="${C.glass}" fill-opacity=".15" stroke="${C.glass}" stroke-width=".6"/>`);
      } else if (vv.k === 'canted') {
         
        drawPartMountIcon(B, 'mt_canted', { k: 'canted' });
        B.P('M24,-28 L42,-40 L49,-31 L42,-23 L31,-19 Z', W1);
        B.A(`<line x1="41" y1="-38" x2="47" y2="-30" stroke="${C.glass}" stroke-width=".9"/>`);
      } else {
         
        B.P('M-24,8 Q-24,-8 0,-8 Q24,-8 24,8 L18,8 Q18,-2 0,-2 Q-18,-2 -18,8 Z', W1);
        B.R(-27, 4, 9, 5, 1, W2, C.main); B.R(18, 4, 9, 5, 1, W2, C.main);
        B.screw(-22.5, 6.5, 1.5, 'hex'); B.screw(22.5, 6.5, 1.5, 'hex');
        drawOptic(B, 0, -8, { k: 'rmr', _id: 'op_rmr' }, null);
      }
    }
    else if (slot === 'underbarrel') { B.pica(-44, 44, 0, false); drawUnder(B, 0, 8, vv); }
    else if (slot === 'side') drawSide(B, 0, 0, vv, true);
    else if (slot === 'grip') drawGrip(B, 0, 0, vv);
    else if (slot === 'stock') drawStock(B, 0, 0, vv);
    else if (slot === 'mag') drawMag(B, { x: 0, y: 0, w: 46 }, vv);
    else if (slot === 'handguard') drawHandguard(B, 0, vv, -20, 16, {});
    else B.R(-20, -10, 40, 20, 2);
    const bx = B.box;
    if (!Number.isFinite(bx[0]) || !Number.isFinite(bx[1])) {
      B.R(-20, -10, 40, 20, 2);
    }
    const pad = 8;
    const vb = [bx[0] - pad, bx[1] - pad, Math.max(12, bx[2] - bx[0] + pad * 2), Math.max(12, bx[3] - bx[1] + pad * 2)];
    const posAttr = (opts.x != null ? ` x="${Number(opts.x).toFixed(1)}"` : '')
      + (opts.y != null ? ` y="${Number(opts.y).toFixed(1)}"` : '')
      + (opts.width != null ? ` width="${Number(opts.width).toFixed(1)}"` : '')
      + (opts.height != null ? ` height="${Number(opts.height).toFixed(1)}"` : '');
    const defs = opts.compact ? '' : `<defs><pattern id="${id}h" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="${C.fine}" stroke-width=".5"/></pattern><pattern id="${id}d" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r=".5" fill="${C.fine}"/></pattern><pattern id="${id}k" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.4" stroke="${C.fine}" stroke-width=".4"/><line x1="0" y1="0" x2="2.4" y2="0" stroke="${C.fine}" stroke-width=".4"/></pattern></defs>`;
    const svgOut = `<svg class="wa-part" xmlns="http://www.w3.org/2000/svg"${posAttr} viewBox="${vb.map(n => +n.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMid meet">${defs}<g>${B.o.join('')}</g></svg>`;
    cachePut(_partIconCache, pk, svgOut);
    return opts.compact ? svgOut : svgOut.split(ID_TOK).join('wp' + (++SEQ).toString(36));
  }

  const renderSvg = (w, opts) => draw(w, null, Object.assign({ aspect: 2.6, pad: 46 }, opts || {})).svg;

  NS.weaponArt = {
    draw,
    svg: renderSvg,
    render: renderSvg,
    thumb,
    partIcon,
    artOf,
    PLATFORM_ART,
    colors: C,
    _cacheStats: () => ({ draw: _drawCache.size, thumb: _thumbCache.size, partIcon: _partIconCache.size })
  };
})();

}
}
export const bundle="fe2049_armory.js";export const bundleVer="229721ec61";