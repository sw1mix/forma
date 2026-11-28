/**
 * FORMA Google Sheets DB
 * Развернуть как веб-приложение (доступ: все). URL → FORMA → Ещё.
 *
 * Листы: protocols, protocol_exercises, log_<профиль>, <профиль>
 * GET ?action=init — создать базу с Сашей/Артёмом/Прыжком
 * GET ?action=ping — проверка связи
 * GET ?action=board — лидеры зала (нужен token)
 * GET ?action=avatar — фото профиля, data-url кусками (нужен token)
 */

var BUILTIN_PROGRAMS = [{"id":"jump-90-100","name":"Прыжок 90 → 100+","shortName":"Прыжок","tagline":"7 недель · 3 дня · сила → мощность","description":"Сначала сила, потом мощность и скорость. Прыжки — всегда до тяжёлых приседов. Цель: вертикаль 100+ см.","tone":"jump","rules":["RPE 7–8, до отказа не идём","Боль в колене/пояснице >2/10 — без прыжков: вело + медбол","Присед/тяга: +2.5–5 кг в неделю только с чистой техникой","Сон 8+, белок 180–200 г, вода 2.5–3 л","Замер 1× в неделю на свежих ногах: с места и с разбега"],"progression":["Нед. 1–2 сила: присед 4×5 (75%), прыжки 80–85%, фронт 3×3 (65%)","Нед. 3–4 сила+мощность: присед 4×4 (80–82%), прыжки 85–90%, фронт 70%","Нед. 5–6 мощность: присед 3×3 (85%), прыжки max / меньше объём","Нед. 7 разгрузка: объём −40%, средняя интенсивность"],"days":[{"id":"jump-d1","title":"День 1 — Сила","accent":"Сила","duration":"60–75 мин","note":"Разминка 10–15 мин: лёгкий бег, суставы, махи, ягодичный мост. Заминка: растяжка 5–10 мин.","exercises":[{"exerciseId":"squat","sets":4,"reps":5,"cue":"75–80% 1ПМ · RPE 7–8 · отдых 3 мин"},{"exerciseId":"rdl","sets":4,"reps":6,"cue":"70–75% · RPE 7 · отдых 2–3 мин"},{"exerciseId":"bulgarian-split","sets":3,"reps":8,"cue":"RPE 7 · отдых 2 мин","perSide":true},{"exerciseId":"leg-press","sets":3,"reps":10,"cue":"средний вес · отдых 2 мин","repsMax":12},{"exerciseId":"calf-raise","sets":4,"reps":12,"cue":"взрыв вверх · отдых 1–2 мин","repsMax":15},{"exerciseId":"plank","sets":3,"reps":45,"cue":"45–60 сек","seconds":true,"repsMax":60}]},{"id":"jump-d2","title":"День 2 — Мощность / скорость","accent":"Мощность","duration":"50–60 мин","note":"Разминка 10–15 мин. Альтернатива вело: high knees. Альтернатива толчку: hang high pull.","exercises":[{"exerciseId":"standing-vj","sets":4,"reps":3,"cue":"80–90% от макс · в поле кг пиши см · отдых 2–3 мин"},{"exerciseId":"approach-jump","sets":5,"reps":3,"cue":"волейбольный разбег · 80–90% · отдых 2–3 мин"},{"exerciseId":"squat-jump","sets":3,"reps":5,"cue":"свой вес · взрывно · отдых 2 мин"},{"exerciseId":"bike-sprint","sets":5,"reps":10,"cue":"10 сек max cadence · отдых 60–90 сек","seconds":true},{"exerciseId":"push-press","sets":3,"reps":3,"cue":"50–60% от жима · скорость · отдых 2 мин","repsMax":5},{"exerciseId":"medball-toss","sets":3,"reps":5,"cue":"или взрывные отжимания · взрывно"}]},{"id":"jump-d3","title":"День 3 — Скорость / техника","accent":"Скорость","duration":"60–70 мин","note":"Прыжки первыми. Заминка: растяжка 5–10 мин.","exercises":[{"exerciseId":"approach-jump","sets":4,"reps":3,"cue":"85–90% от макс · отдых 2–3 мин"},{"exerciseId":"box-jump","sets":4,"reps":3,"cue":"тумба 60–75 см · в поле кг можно писать высоту тумбы"},{"exerciseId":"front-squat","sets":3,"reps":3,"cue":"65–70% · НА СКОРОСТЬ · RPE 6–7 · отдых 2–3 мин"},{"exerciseId":"leg-curl","sets":3,"reps":12,"cue":"средний вес · отдых 1–2 мин"},{"exerciseId":"lat-pulldown","sets":3,"reps":8,"cue":"RPE 7 · отдых 2 мин","repsMax":10},{"exerciseId":"hanging-leg-raise","sets":3,"reps":10,"cue":"отдых 1 мин"}]}]},{"id":"sasha-cookie","name":"Саша · Cookie Protocol","shortName":"Саша","tagline":"Full body × 3 · вместе с Артёмом","description":"Та же пекарня, другая начинка: румынская вместо сгибаний ног, в день ног — присед со штангой вместо жима ногами.","tone":"cookie","rules":["3 дня full body: грудь / спина / ноги","Отличия от Артёма: RDL вместо leg curl; Д3 — присед вместо жима ногами","Веса подбирай сам и прогрессируй от недели к неделе"],"days":[{"id":"sasha-d1","title":"День 1 — Full body","accent":"Грудь","duration":"~75 мин","exercises":[{"exerciseId":"bench","sets":4,"reps":8,"repsMax":10},{"exerciseId":"chest-press-machine","sets":4,"reps":10,"repsMax":12},{"exerciseId":"lat-pulldown-neutral","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"bicep-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"sasha-d2","title":"День 2 — Full body","accent":"Спина","duration":"~75 мин","exercises":[{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":10,"repsMax":12},{"exerciseId":"db-row","sets":2,"reps":10,"cue":"с опорой","repsMax":12,"perSide":true},{"exerciseId":"chest-press-machine","sets":3,"reps":10,"repsMax":12},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lateral-raise-seated","sets":2,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"hammer-curl","sets":2,"reps":12,"repsMax":15},{"exerciseId":"dead-bug","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"sasha-d3","title":"День 3 — Full body","accent":"Ноги","duration":"~80 мин","exercises":[{"exerciseId":"squat","sets":5,"reps":6,"cue":"вместо жима ногами у Артёма","repsMax":8},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"bench","sets":3,"reps":8,"repsMax":10},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"cable-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]}]},{"id":"artyom-cyber","name":"Артём · Cyber Full Body","shortName":"Артём","tagline":"3× full body · 20/20/20 по крупным","description":"Баланс объёма: грудь / спина / ноги по ~20 подходов в неделю. Классический full body с сгибаниями ног и жимом ногами в день ног.","tone":"cyber","rules":["Недельный объём крупных: грудь 20 · спина 20 · ноги 20","Бицепс ~8, трицепс ~6, кор ~6 подходов / неделя","Д1 акцент грудь, Д2 спина, Д3 ноги"],"days":[{"id":"artyom-d1","title":"День 1 — Full body","accent":"Грудь","duration":"~75 мин","exercises":[{"exerciseId":"bench","sets":4,"reps":8,"repsMax":10},{"exerciseId":"chest-press-machine","sets":4,"reps":10,"repsMax":12},{"exerciseId":"lat-pulldown-neutral","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"bicep-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"reverse-curl","sets":3,"reps":12,"cue":"50 кг · обратным хватом","repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"artyom-d2","title":"День 2 — Full body","accent":"Спина","duration":"~75 мин","exercises":[{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":10,"repsMax":12},{"exerciseId":"db-row","sets":2,"reps":10,"repsMax":12,"perSide":true},{"exerciseId":"chest-press-machine","sets":3,"reps":10,"repsMax":12},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lateral-raise-seated","sets":2,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"hammer-curl","sets":2,"reps":12,"repsMax":15},{"exerciseId":"reverse-curl","sets":2,"reps":12,"cue":"50 кг · обратным хватом","repsMax":15},{"exerciseId":"dead-bug","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"artyom-d3","title":"День 3 — Full body","accent":"Ноги","duration":"~75 мин","exercises":[{"exerciseId":"leg-press","sets":5,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"bench","sets":3,"reps":8,"repsMax":10},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"cable-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"reverse-curl","sets":3,"reps":12,"cue":"50 кг · обратным хватом","repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]}]}];

function doGet(e) {
  e = e || { parameter: {} };
  var action = String((e.parameter && e.parameter.action) || 'ping').toLowerCase();
  var profile = sanitize_((e.parameter && e.parameter.profile) || '');

  if (action === 'ping' || action === '') {
    try {
      ensureUsersSheet_();
      bootstrapDefaultUsers_();
    } catch (err) {}
    return json_({ ok: true, pong: true, time: new Date().toISOString() });
  }
  if (action === 'auth') {
    ensureUsersSheet_();
    bootstrapDefaultUsers_();
    var codeA = normalizeCode_(e.parameter && e.parameter.code);
    var wantName = sanitize_((e.parameter && e.parameter.name) || '');
    var userA = isMasterCode_(codeA) ? ensureIlyaOwner_() : findUserByCode_(codeA);
    if (!userA) return json_({ ok: false, error: 'Неверный код' });
    if (!isMasterCode_(codeA)) {
      if (!userA.name && !wantName) {
        return json_({ ok: false, error: 'Напиши, как тебя зовут' });
      }
      if (wantName) {
        var clashN = readUsers_().some(function (u) {
          return u.row !== userA.row && u.name && u.name.toLowerCase() === wantName.toLowerCase();
        });
        if (clashN) return json_({ ok: false, error: 'Такое имя уже занято' });
        writeUserName_(userA.row, wantName);
        userA.name = wantName;
        if (!userA.sheet || String(userA.sheet).indexOf('u_') === 0) {
          writeUserSheet_(userA.row, wantName);
          userA.sheet = wantName;
        }
      }
    }
    var tokenA = randomToken_();
    writeUserToken_(userA.row, tokenA);
    userA.token = tokenA;
    seedForUser_(userA);
    return json_({
      ok: true,
      token: tokenA,
      name: userA.name,
      sheet: userA.sheet,
      role: userA.role || 'member',
      avatar: userA.avatar || '',
    });
  }
  if (action === 'whoami') {
    var meW = userFromRequest_(e);
    if (!meW) return json_({ ok: false, error: 'Войди по коду' });
    return json_({ ok: true, name: meW.name, sheet: meW.sheet, role: meW.role });
  }
  if (action === 'invite') {
    var meI = userFromRequest_(e);
    if (!meI) return json_({ ok: false, error: 'Войди по коду' });
    if (meI.role !== 'owner') return json_({ ok: false, error: 'Коды выдаёт создатель (Илья)' });
    var inviteName = sanitize_((e.parameter && e.parameter.name) || '');
    var usersI = readUsers_();
    if (inviteName) {
      var clash = usersI.some(function (u) {
        return u.name && u.name.toLowerCase() === inviteName.toLowerCase();
      });
      if (clash) return json_({ ok: false, error: 'Такое имя уже занято' });
    }
    var codeI = randomCode_();
    var sheetI = inviteName || ('u_' + codeI);
    appendUser_({
      code: codeI,
      name: inviteName,
      sheet: sheetI,
      token: '',
      role: 'member',
      created: new Date().toISOString(),
    });
    return json_({ ok: true, name: inviteName || '', code: codeI, sheet: sheetI });
  }
  if (action === 'init') {
    var all = mergePrograms_(BUILTIN_PROGRAMS, readSharedPrograms_());
    writeSharedPrograms_(all);
    writeReadableProtocols_(all);
    ensureUsersSheet_();
    bootstrapDefaultUsers_();
    var seeded = seedKnownProfiles_();
    return json_({
      ok: true,
      initialized: true,
      protocols: all.length,
      names: all.map(function(p){return p.shortName}),
      seeded: seeded,
    });
  }
  if (action === 'push') {
    // запись через GET (POST у Google часто режется)
    var userP = userFromRequest_(e);
    if (!userP) return json_({ ok: false, error: 'Войди по коду' });
    var profileG = userP.sheet;
    var b64 = (e.parameter && e.parameter.b64) || '';
    if (!b64) return json_({ ok: false, error: 'b64 required' });
    try {
      var raw = Utilities.newBlob(Utilities.base64Decode(b64)).getDataAsString('UTF-8');
      var body = JSON.parse(raw);
      var catalogOnly = body.catalogOnly === true;
      var appendWorkouts = body.appendWorkouts === true;

      // Каталог: МЕРЖИМ с тем, что уже в таблице (не затираем чужие shared)
      if (!appendWorkouts) {
        var incoming = body.catalog;
        if (!incoming || !incoming.length) {
          incoming = (body.data && body.data.customPrograms) || [];
        }
        incoming = (incoming || []).filter(function (p) {
          if (!p || !p.id) return false;
          if (!p.custom) return true;
          return p.shared === true;
        });
        var catalog = mergePrograms_(BUILTIN_PROGRAMS, readSharedPrograms_());
        catalog = mergePrograms_(catalog, incoming);
        catalog = catalog.filter(function (p) {
          if (!p || !p.id) return false;
          if (!p.custom) return true;
          return p.shared === true;
        });
        catalog = mergePrograms_(BUILTIN_PROGRAMS, catalog);
        writeSharedPrograms_(catalog);
        writeReadableProtocols_(catalog);
      }

      if (catalogOnly) {
        return json_({
          ok: true,
          protocols: readSharedPrograms_().length,
          profile: profileG,
          protocolNames: readSharedPrograms_().map(function (p) { return p.shortName; }),
          via: 'get-catalog',
        });
      }

      if (appendWorkouts && body.data) {
        var cur = readProfileData_(profileG);
        var byId = {};
        (cur.workouts || []).forEach(function (w) { if (w && w.id) byId[w.id] = w; });
        ((body.data && body.data.workouts) || []).forEach(function (w) { if (w && w.id) byId[w.id] = w; });
        cur.workouts = Object.keys(byId).map(function (k) { return byId[k]; });
        writeProfile_(profileG, cur);
        writeWorkoutLog_(profileG, cur);
        return json_({
          ok: true,
          protocols: readSharedPrograms_().length,
          profile: profileG,
          protocolNames: readSharedPrograms_().map(function (p) { return p.shortName; }),
          via: 'get-append',
          workouts: cur.workouts.length,
        });
      }

      if (body.data) {
        writeProfile_(profileG, body.data);
        writeWorkoutLog_(profileG, body.data);
      }
      return json_({
        ok: true,
        protocols: readSharedPrograms_().length,
        profile: profileG,
        protocolNames: readSharedPrograms_().map(function (p) { return p.shortName; }),
        via: 'get',
      });
    } catch (err) {
      return json_({ ok: false, error: String(err) });
    }
  }
  if (action === 'catalog') {
    ensureBuiltins_();
    return json_({ ok: true, programs: readSharedPrograms_() });
  }
  if (action === 'pull') {
    var userR = userFromRequest_(e);
    if (!userR) return json_({ ok: false, error: 'Войди по коду' });
    ensureBuiltins_();
    seedForUser_(userR);
    return json_({ ok: true, data: buildPull_(userR.sheet), avatar: userR.avatar || '' });
  }
  if (action === 'avatar') {
    var userAv = userFromRequest_(e);
    if (!userAv) return json_({ ok: false, error: 'Войди по коду' });
    if (String(e.parameter.clear || '') === '1') {
      writeUserAvatar_(userAv.row, '');
      return json_({ ok: true, stored: true });
    }
    var part = Number(e.parameter.part || 0);
    var parts = Number(e.parameter.parts || 1);
    var chunk = String(e.parameter.b64 || '');
    if (!(parts >= 1 && parts <= 12) || part < 0 || part >= parts || !chunk || chunk.length > 8000) {
      return json_({ ok: false, error: 'Кривой кусок фото' });
    }
    if (parts === 1) {
      var one = cleanAvatar_(chunk);
      if (!one) return json_({ ok: false, error: 'Нужна картинка jpeg или png' });
      writeUserAvatar_(userAv.row, one);
      return json_({ ok: true, stored: true });
    }
    var cache = CacheService.getScriptCache();
    cache.put('av' + userAv.row + '_' + part, chunk, 600);
    if (part + 1 < parts) return json_({ ok: true, part: part });
    var full = '';
    for (var pi = 0; pi < parts; pi++) {
      var piece = cache.get('av' + userAv.row + '_' + pi);
      if (!piece) return json_({ ok: false, error: 'Кусок фото потерялся, выбери его ещё раз' });
      full += piece;
    }
    var photo = cleanAvatar_(full);
    if (!photo) return json_({ ok: false, error: 'Нужна картинка jpeg или png' });
    writeUserAvatar_(userAv.row, photo);
    return json_({ ok: true, stored: true });
  }
  if (action === 'board') {
    var userB = userFromRequest_(e);
    if (!userB) return json_({ ok: false, error: 'Войди по коду' });
    return json_(buildBoard_(userB));
  }
  return json_({ ok: true, message: 'FORMA DB', actions: ['ping','auth','invite','init','catalog','pull','board','avatar'] });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var profile = sanitize_(body.profile || '');
    var action = String(body.action || 'push').toLowerCase();

    if (action === 'ping') {
      return json_({ ok: true, pong: true });
    }

    // каталог: мержим с уже сохранёнными (не затираем чужие shared)
    var incomingPost = body.catalog;
    if (!incomingPost || !incomingPost.length) {
      incomingPost = (body.data && body.data.customPrograms) || [];
    }
    incomingPost = (incomingPost || []).filter(function (p) {
      if (!p || !p.id) return false;
      if (!p.custom) return true;
      return p.shared === true;
    });
    var catalog = mergePrograms_(BUILTIN_PROGRAMS, readSharedPrograms_());
    catalog = mergePrograms_(catalog, incomingPost);
    catalog = catalog.filter(function (p) {
      if (!p || !p.id) return false;
      if (!p.custom) return true;
      return p.shared === true;
    });
    catalog = mergePrograms_(BUILTIN_PROGRAMS, catalog);

    writeSharedPrograms_(catalog);
    writeReadableProtocols_(catalog);

    if (body.catalogOnly) {
      // только каталог
    } else if (profile && body.data) {
      writeProfile_(profile, body.data);
      writeWorkoutLog_(profile, body.data);
    } else if (profile && (action === 'seed' || action === 'init')) {
      // только каталог
    } else if (!profile && action !== 'seed') {
      return json_({ ok: false, error: 'profile required' });
    }

    return json_({
      ok: true,
      protocols: readSharedPrograms_().length,
      profile: profile || null,
      protocolNames: readSharedPrograms_().map(function (p) { return p.shortName; }),
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function ensureBuiltins_() {
  var cur = readSharedPrograms_();
  if (!cur.length) {
    writeSharedPrograms_(BUILTIN_PROGRAMS);
    writeReadableProtocols_(BUILTIN_PROGRAMS);
  } else {
    var merged = mergePrograms_(BUILTIN_PROGRAMS, cur);
    if (merged.length !== cur.length) {
      writeSharedPrograms_(merged);
      writeReadableProtocols_(merged);
    }
  }
}

function mergePrograms_(base, extra) {
  var map = {};
  (base || []).forEach(function (p) { if (p && p.id) map[p.id] = p; });
  (extra || []).forEach(function (p) { if (p && p.id) map[p.id] = p; });
  return Object.keys(map).map(function (k) { return map[k]; });
}

function sanitize_(name) {
  return String(name).trim().slice(0, 80).replace(/[\\\/\?\*\[\]]/g, '_');
}

var USER_HEADERS = ['code', 'name', 'sheet', 'token', 'role', 'created', 'avatar'];

function normalizeCode_(raw) {
  return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
}

function randomCode_() {
  var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var s = '';
  for (var i = 0; i < 6; i++) s += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  var clash = readUsers_().some(function (u) { return u.code === s; });
  return clash ? randomCode_() : s;
}

function randomToken_() {
  return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
}

function ensureUsersSheet_() {
  var sh = ensureSheet_('_FORMA_USERS');
  var head = String(sh.getRange('A1').getValue() || '');
  if (head !== 'code') {
    sh.getRange(1, 1, 1, USER_HEADERS.length).setValues([USER_HEADERS]);
  } else if (String(sh.getRange(1, 7).getValue() || '') !== 'avatar') {
    sh.getRange(1, 7).setValue('avatar');
  }
  return sh;
}

function readUsers_() {
  var sh = ensureUsersSheet_();
  var last = sh.getLastRow();
  if (last < 2) return [];
  var values = sh.getRange(2, 1, last - 1, USER_HEADERS.length).getValues();
  var out = [];
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var code = normalizeCode_(row[0]);
    var name = String(row[1] || '').trim();
    if (!code && !name) continue;
    out.push({
      row: i + 2,
      code: code,
      name: name,
      sheet: sanitize_(row[2] || name),
      token: String(row[3] || '').trim(),
      role: String(row[4] || 'member'),
      created: String(row[5] || ''),
      avatar: cleanAvatar_(row[6]),
    });
  }
  return out;
}

function appendUser_(u) {
  var sh = ensureUsersSheet_();
  sh.appendRow([u.code, u.name, u.sheet, u.token || '', u.role || 'member', u.created || '']);
}

function writeUserToken_(row, token) {
  ensureUsersSheet_().getRange(row, 4).setValue(token);
}

function writeUserName_(row, name) {
  ensureUsersSheet_().getRange(row, 2).setValue(name);
}

function writeUserSheet_(row, sheet) {
  ensureUsersSheet_().getRange(row, 3).setValue(sheet);
}

function writeUserAvatar_(row, value) {
  ensureUsersSheet_().getRange(row, 7).setValue(value || '');
}

function cleanAvatar_(raw) {
  var s = String(raw || '');
  if (s.indexOf('data:image/jpeg;base64,') !== 0 && s.indexOf('data:image/png;base64,') !== 0) return '';
  if (s.length > 50000) return '';
  return s;
}

function seedForUser_(user) {
  if (!user || !user.sheet) return;
  var key = '';
  if (user.code === 'PE4EN1K0') key = 'Саша';
  else if (user.code === 'HOGRIDER') key = 'Артём';
  else if (user.name && PROFILE_SEEDS[user.name]) key = user.name;
  if (!key || !PROFILE_SEEDS[key]) return;
  seedProfileIfEmpty_(user.sheet, PROFILE_SEEDS[key]);
}

var FRIEND_ACCOUNTS = [
  { name: 'Илья', code: '', role: 'owner' },
  { name: 'Саша', code: 'PE4EN1K0', role: 'member' },
  { name: 'Артём', code: 'HOG-RIDER', role: 'member' },
  { name: 'Дима', code: 'GORILLA', role: 'member' },
  { name: 'Паша', code: 'PUFIK', role: 'member' },
  { name: 'Алёна', code: 'WERMUTCH', role: 'member' },
];

function bootstrapDefaultUsers_() {
  var sh = ensureUsersSheet_();
  var byName = {};
  readUsers_().forEach(function (u) { if (u.name) byName[u.name] = u; });
  FRIEND_ACCOUNTS.forEach(function (d) {
    var code = d.code ? normalizeCode_(d.code) : '';
    var cur = byName[d.name];
    if (cur) {
      if (code && cur.code !== code) sh.getRange(cur.row, 1).setValue(d.code);
      if (d.role && cur.role !== d.role && d.name === 'Илья') {
        sh.getRange(cur.row, 5).setValue(d.role);
      }
      return;
    }
    appendUser_({
      code: d.code || randomCode_(),
      name: d.name,
      sheet: d.name,
      token: '',
      role: d.role,
      created: new Date().toISOString(),
    });
  });
}

/** Мастер-ключ создателя (Илья). Можно сменить в Apps Script: свойства скрипта FORMA_MASTER */
function masterCode_() {
  try {
    var custom = PropertiesService.getScriptProperties().getProperty('FORMA_MASTER');
    if (custom) return normalizeCode_(custom);
  } catch (err) {}
  return 'ILYAHOST';
}

function isMasterCode_(code) {
  return !!code && code === masterCode_();
}

function findUserByName_(name) {
  var n = String(name || '').trim().toLowerCase();
  if (!n) return null;
  var list = readUsers_();
  for (var i = 0; i < list.length; i++) {
    if (list[i].name.toLowerCase() === n) return list[i];
  }
  return null;
}

function ensureIlyaOwner_() {
  var sh = ensureUsersSheet_();
  var list = readUsers_();
  var ilya = null;
  list.forEach(function (u) {
    if (u.name === 'Илья') {
      ilya = u;
      if (u.role !== 'owner') {
        sh.getRange(u.row, 5).setValue('owner');
        u.role = 'owner';
      }
    } else if (String(u.role) === 'owner') {
      sh.getRange(u.row, 5).setValue('member');
    }
  });
  if (ilya) return ilya;
  appendUser_({
    code: randomCode_(),
    name: 'Илья',
    sheet: 'Илья',
    token: '',
    role: 'owner',
    created: new Date().toISOString(),
  });
  return findUserByName_('Илья');
}

function findUserByCode_(code) {
  if (!code) return null;
  var list = readUsers_();
  for (var i = 0; i < list.length; i++) if (list[i].code === code) return list[i];
  return null;
}

function findUserByToken_(token) {
  if (!token) return null;
  var list = readUsers_();
  for (var i = 0; i < list.length; i++) if (list[i].token && list[i].token === token) return list[i];
  return null;
}

function userFromRequest_(e) {
  var token = String((e && e.parameter && e.parameter.token) || '').trim();
  return findUserByToken_(token);
}

function ensureSheet_(name) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  return sh;
}

function writeSharedPrograms_(programs) {
  var sh = ensureSheet_('_FORMA_PROTOCOLS');
  sh.getRange('A1').setValue(JSON.stringify(programs || []));
  sh.getRange('B1').setValue(new Date().toISOString());
}

function readSharedPrograms_() {
  var sh = ensureSheet_('_FORMA_PROTOCOLS');
  var raw = String(sh.getRange('A1').getValue() || '[]');
  try {
    var arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function writeReadableProtocols_(programs) {
  var proto = ensureSheet_('protocols');
  proto.clear();
  proto.appendRow(['id','name','shortName','tagline','tone','custom','shared','days','description','updated']);
  var ex = ensureSheet_('protocol_exercises');
  ex.clear();
  ex.appendRow(['programId','programName','dayId','dayTitle','order','exerciseId','sets','reps','repsMax','cue']);
  var now = new Date().toISOString();
  (programs || []).forEach(function (p) {
    if (!p || !p.id) return;
    proto.appendRow([
      p.id, p.name || '', p.shortName || '', p.tagline || '', p.tone || '',
      p.custom ? 'yes' : 'no', p.shared ? 'yes' : (p.custom ? 'no' : 'yes'),
      (p.days && p.days.length) || 0, p.description || '', now
    ]);
    (p.days || []).forEach(function (d) {
      (d.exercises || []).forEach(function (t, i) {
        ex.appendRow([
          p.id, p.name || '', d.id || '', d.title || '', i + 1,
          t.exerciseId || '', t.sets || '', t.reps || '', t.repsMax || '', t.cue || ''
        ]);
      });
    });
  });
}

function readProfileData_(profile) {
  var sh = ensureSheet_(profile);
  var raw = String(sh.getRange('A1').getValue() || '{}');
  try {
    var data = JSON.parse(raw);
    if (!data || typeof data !== 'object') {
      return { version: 1, exercises: [], workouts: [], bodyWeight: [], jumpLogs: [], customPrograms: [] };
    }
    if (!Array.isArray(data.workouts)) data.workouts = [];
    return data;
  } catch (e) {
    return { version: 1, exercises: [], workouts: [], bodyWeight: [], jumpLogs: [], customPrograms: [] };
  }
}

function writeProfile_(profile, data) {
  var sh = ensureSheet_(profile);
  sh.getRange('A1').setValue(JSON.stringify(data));
  sh.getRange('B1').setValue(new Date().toISOString());
}

function writeWorkoutLog_(profile, data) {
  var sh = ensureSheet_('log_' + profile);
  sh.clear();
  sh.appendRow(['date','workoutId','title','programId','exerciseId','set','weight','reps','completed']);
  ((data && data.workouts) || []).forEach(function (w) {
    (w.exercises || []).forEach(function (ex) {
      (ex.sets || []).forEach(function (s, i) {
        sh.appendRow([
          w.date || '', w.id || '', w.title || '', w.programId || '',
          ex.exerciseId || '', i + 1, s.weight || 0, s.reps || 0, s.completed ? 'yes' : 'no'
        ]);
      });
    });
  });
}

function buildPull_(profile) {
  var sh = ensureSheet_(profile);
  var raw = String(sh.getRange('A1').getValue() || '{}');
  var data;
  try { data = JSON.parse(raw); } catch (e) {
    data = { version: 1, exercises: [], workouts: [], bodyWeight: [], jumpLogs: [], customPrograms: [] };
  }
  var shared = readSharedPrograms_().filter(function (p) {
    return p && (p.shared === true || !p.custom);
  });
  var byId = {};
  (data.customPrograms || []).forEach(function (p) { if (p && p.id) byId[p.id] = p; });
  shared.forEach(function (p) {
    if (p && p.id && p.custom && p.shared) byId[p.id] = p;
  });
  data.customPrograms = Object.keys(byId).map(function (k) { return byId[k]; });
  return data;
}

function seedKnownProfiles_() {
  var names = Object.keys(PROFILE_SEEDS || {});
  var written = [];
  names.forEach(function (name) {
    if (seedProfileIfEmpty_(name, PROFILE_SEEDS[name])) written.push(name);
  });
  return written;
}

function seedProfileIfEmpty_(profile, seed) {
  if (!seed || !seed.workouts || !seed.workouts.length) return false;
  var cur = readProfileData_(profile);
  if (cur.workouts && cur.workouts.length) {
    var have = {};
    cur.workouts.forEach(function (w) { if (w && w.id) have[w.id] = true; });
    var missing = seed.workouts.filter(function (w) { return w && w.id && !have[w.id]; });
    if (!missing.length) return false;
    cur.workouts = missing.concat(cur.workouts);
    if (!cur.activeProgramId && seed.activeProgramId) cur.activeProgramId = seed.activeProgramId;
    writeProfile_(profile, cur);
    writeWorkoutLog_(profile, cur);
    return true;
  }
  writeProfile_(profile, {
    version: 1,
    activeProgramId: seed.activeProgramId || '',
    workouts: seed.workouts,
    bodyWeight: [],
    jumpLogs: [],
    customPrograms: [],
    exercises: [],
  });
  writeWorkoutLog_(profile, { workouts: seed.workouts });
  return true;
}

var SKIP_1RM_ = {
  'standing-vj': 1,
  'approach-jump': 1,
  'squat-jump': 1,
  'box-jump': 1,
  'bike-sprint': 1,
  'high-knees': 1,
  'plank': 1,
};

function epley_(w, r) {
  if (w <= 0 || r <= 0) return 0;
  if (r === 1) return w;
  return w * (1 + r / 30);
}

function brzycki_(w, r) {
  if (w <= 0 || r <= 0) return 0;
  if (r === 1) return w;
  if (r >= 37) return epley_(w, r);
  return w * (36 / (37 - r));
}

function e1rm_(w, r) {
  if (r > 12) return epley_(w, r);
  return (epley_(w, r) + brzycki_(w, r)) / 2;
}

function readProfileIfExists_(profile) {
  if (!profile) return { workouts: [] };
  var sh = SpreadsheetApp.getActive().getSheetByName(profile);
  if (!sh) return { workouts: [] };
  var raw = String(sh.getRange('A1').getValue() || '{}');
  try {
    var data = JSON.parse(raw);
    if (!data || !Array.isArray(data.workouts)) return { workouts: [] };
    return data;
  } catch (e) {
    return { workouts: [] };
  }
}

function profileBoardStats_(data) {
  var workouts = (data && data.workouts) || [];
  var last = '';
  var best = null;
  var byEx = {};
  workouts.forEach(function (w) {
    if (w && w.date && String(w.date) > last) last = String(w.date);
    (w.exercises || []).forEach(function (ex) {
      if (!ex || !ex.exerciseId || SKIP_1RM_[ex.exerciseId]) return;
      (ex.sets || []).forEach(function (s) {
        if (!s || !s.completed || !(Number(s.reps) > 0) || !(Number(s.weight) > 0)) return;
        var e = e1rm_(Number(s.weight), Number(s.reps));
        if (!e) return;
        var row = {
          exerciseId: ex.exerciseId,
          e1rm: Math.round(e),
          weight: Number(s.weight),
          reps: Number(s.reps),
        };
        var cur = byEx[ex.exerciseId];
        if (!cur || row.e1rm > cur.e1rm) byEx[ex.exerciseId] = row;
        if (!best || row.e1rm > best.e1rm) best = row;
      });
    });
  });
  return { count: workouts.length, last: last, best: best, byEx: byEx };
}

function buildBoard_(me) {
  var people = [];
  var liftMap = {};
  readUsers_().forEach(function (u) {
    if (!u.sheet) return;
    var stats = profileBoardStats_(readProfileIfExists_(u.sheet));
    var label = u.name || 'Без имени';
    var mine = !!(me && u.row === me.row);
    people.push({
      name: label,
      me: mine,
      avatar: u.avatar || '',
      workouts: stats.count,
      lastDate: stats.last,
      bestExerciseId: stats.best ? stats.best.exerciseId : '',
      bestE1rm: stats.best ? stats.best.e1rm : 0,
      bestWeight: stats.best ? stats.best.weight : 0,
      bestReps: stats.best ? stats.best.reps : 0,
    });
    Object.keys(stats.byEx).forEach(function (id) {
      if (SKIP_1RM_[id]) return;
      if (!liftMap[id]) liftMap[id] = [];
      var row = stats.byEx[id];
      liftMap[id].push({
        name: label,
        me: mine,
        e1rm: row.e1rm,
        weight: row.weight,
        reps: row.reps,
      });
    });
  });
  people.sort(function (a, b) {
    if (b.workouts !== a.workouts) return b.workouts - a.workouts;
    return (b.bestE1rm || 0) - (a.bestE1rm || 0);
  });
  var featured = { bench: 0, squat: 1, 'leg-press': 2, 'seated-row': 3 };
  var lifts = Object.keys(liftMap).map(function (id) {
    return {
      exerciseId: id,
      rows: liftMap[id].sort(function (a, b) { return b.e1rm - a.e1rm; }),
    };
  });
  lifts.sort(function (a, b) {
    var ia = featured.hasOwnProperty(a.exerciseId) ? featured[a.exerciseId] : 100;
    var ib = featured.hasOwnProperty(b.exerciseId) ? featured[b.exerciseId] : 100;
    if (ia !== ib) return ia - ib;
    return a.exerciseId < b.exerciseId ? -1 : a.exerciseId > b.exerciseId ? 1 : 0;
  });
  return { ok: true, people: people, lifts: lifts };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// <PROFILE_SEEDS>
var PROFILE_SEEDS = {"Саша":{"activeProgramId":"sasha-cookie","workouts":[{"id":"w_5d46b421","date":"2026-11-26","title":"Саша: День 2 — Full body (спина)","programId":"sasha-cookie","programDayId":"sasha-d2","exercises":[{"id":"we_458aaa8f","exerciseId":"lat-pulldown","sets":[{"id":"s_4646f4c5","reps":12,"weight":50,"completed":true},{"id":"s_d608a176","reps":12,"weight":50,"completed":true},{"id":"s_40a4f755","reps":12,"weight":50,"completed":true}]},{"id":"we_e808614f","exerciseId":"seated-row","sets":[{"id":"s_d2efd12b","reps":12,"weight":55,"completed":true},{"id":"s_f0294ca5","reps":12,"weight":55,"completed":true},{"id":"s_c0b28b8f","reps":12,"weight":55,"completed":true}]},{"id":"we_31f299de","exerciseId":"db-row","sets":[{"id":"s_ef8a31b3","reps":14,"weight":20,"completed":true},{"id":"s_b0fda920","reps":14,"weight":20,"completed":true}]},{"id":"we_3b498a35","exerciseId":"chest-press-machine","sets":[{"id":"s_c93eff1e","reps":12,"weight":55,"completed":true},{"id":"s_75322453","reps":12,"weight":55,"completed":true},{"id":"s_b0fad7e5","reps":12,"weight":55,"completed":true}]},{"id":"we_5f15d559","exerciseId":"pec-deck","sets":[{"id":"s_5a5d6ac3","reps":12,"weight":25,"completed":true},{"id":"s_966d4f6a","reps":12,"weight":25,"completed":true},{"id":"s_b4c165a1","reps":12,"weight":25,"completed":true}]},{"id":"we_1cb7c061","exerciseId":"lateral-raise-seated","sets":[{"id":"s_cc06876d","reps":12,"weight":10,"completed":true},{"id":"s_e6975cf0","reps":12,"weight":10,"completed":true},{"id":"s_f4705918","reps":12,"weight":10,"completed":true}]},{"id":"we_603bf29d","exerciseId":"leg-press","sets":[{"id":"s_55f15244","reps":12,"weight":120,"completed":true},{"id":"s_a9dfd15d","reps":12,"weight":120,"completed":true},{"id":"s_7535a8b4","reps":12,"weight":120,"completed":true}]},{"id":"we_04393967","exerciseId":"rdl","sets":[{"id":"s_8c795f1b","reps":12,"weight":60,"completed":true},{"id":"s_2480f77d","reps":12,"weight":60,"completed":true},{"id":"s_b9e643cd","reps":12,"weight":60,"completed":true}]},{"id":"we_58a02a73","exerciseId":"hammer-curl","sets":[{"id":"s_1ffe1622","reps":12,"weight":12,"completed":true},{"id":"s_e05d97d3","reps":12,"weight":12,"completed":true}]}]},{"id":"w_2b7c054b","date":"2026-11-24","title":"Саша: День 1 — Full body (грудь)","programId":"sasha-cookie","programDayId":"sasha-d1","exercises":[{"id":"we_06b48fb4","exerciseId":"bench","sets":[{"id":"s_368c262d","reps":8,"weight":70,"completed":true},{"id":"s_e52d7a4a","reps":8,"weight":70,"completed":true},{"id":"s_86986ed5","reps":8,"weight":70,"completed":true}]},{"id":"we_4c19518a","exerciseId":"chest-press-machine","sets":[{"id":"s_f354cacf","reps":12,"weight":55,"completed":true},{"id":"s_1cf5e0a7","reps":12,"weight":55,"completed":true},{"id":"s_3d58a37b","reps":12,"weight":55,"completed":true}]},{"id":"we_3ba9101e","exerciseId":"lat-pulldown-neutral","sets":[{"id":"s_088846d6","reps":12,"weight":50,"completed":true},{"id":"s_b6d13cbf","reps":12,"weight":50,"completed":true},{"id":"s_f22a7e7b","reps":12,"weight":50,"completed":true}]},{"id":"we_f59bd68e","exerciseId":"seated-row","sets":[{"id":"s_83d1be16","reps":12,"weight":55,"completed":true},{"id":"s_bb86ec21","reps":12,"weight":55,"completed":true},{"id":"s_45f7be92","reps":12,"weight":55,"completed":true}]},{"id":"we_c6555cb2","exerciseId":"leg-press","sets":[{"id":"s_75fd94e9","reps":12,"weight":120,"completed":true},{"id":"s_c8ca6166","reps":12,"weight":120,"completed":true},{"id":"s_d7ac88c4","reps":12,"weight":120,"completed":true}]},{"id":"we_3d652a69","exerciseId":"rdl","sets":[{"id":"s_55a6f5ee","reps":12,"weight":22.5,"completed":true},{"id":"s_81c8ddb1","reps":12,"weight":22.5,"completed":true},{"id":"s_9da48879","reps":12,"weight":22.5,"completed":true}]},{"id":"we_fb4e9670","exerciseId":"bicep-curl","sets":[{"id":"s_d0b2ba74","reps":12,"weight":12.5,"completed":true},{"id":"s_5c6fd7c1","reps":12,"weight":12.5,"completed":true},{"id":"s_660fe88d","reps":12,"weight":12.5,"completed":true}]},{"id":"we_25542be4","exerciseId":"triceps-pushdown","sets":[{"id":"s_5f746275","reps":12,"weight":25,"completed":true},{"id":"s_6e393772","reps":12,"weight":25,"completed":true},{"id":"s_20bc17b5","reps":12,"weight":25,"completed":true}]}]},{"id":"w_7c1c0aa8","date":"2026-11-21","title":"Саша: День 3 — Full body (ноги)","programId":"sasha-cookie","programDayId":"sasha-d3","exercises":[{"id":"we_b45e6599","exerciseId":"squat","sets":[{"id":"s_95a63e9b","reps":8,"weight":70,"completed":true},{"id":"s_576372f7","reps":8,"weight":70,"completed":true},{"id":"s_5efd91e7","reps":8,"weight":70,"completed":true},{"id":"s_74511995","reps":8,"weight":70,"completed":true},{"id":"s_27a4d82f","reps":8,"weight":70,"completed":true}]},{"id":"we_90bed96a","exerciseId":"rdl","sets":[{"id":"s_78a05cb9","reps":10,"weight":80,"completed":true},{"id":"s_1969ab02","reps":10,"weight":80,"completed":true},{"id":"s_17e7c2d1","reps":10,"weight":80,"completed":true}]},{"id":"we_4c10e914","exerciseId":"bench","sets":[{"id":"s_195d7e18","reps":10,"weight":60,"completed":true},{"id":"s_eee7048e","reps":10,"weight":60,"completed":true},{"id":"s_4dc4eb55","reps":10,"weight":60,"completed":true}]},{"id":"we_746aeb36","exerciseId":"pec-deck","sets":[{"id":"s_5ecc7b3b","reps":12,"weight":20,"completed":true},{"id":"s_fb2d2929","reps":12,"weight":20,"completed":true},{"id":"s_bcb0375c","reps":12,"weight":20,"completed":true}]},{"id":"we_66f7162a","exerciseId":"seated-row","sets":[{"id":"s_56767cf6","reps":12,"weight":50,"completed":true},{"id":"s_8689f101","reps":12,"weight":50,"completed":true},{"id":"s_9fbd6843","reps":12,"weight":50,"completed":true}]},{"id":"we_3327b673","exerciseId":"lat-pulldown","sets":[{"id":"s_7d6ca364","reps":12,"weight":50,"completed":true},{"id":"s_8b1ffb3f","reps":12,"weight":50,"completed":true},{"id":"s_11ef0dd2","reps":12,"weight":50,"completed":true}]},{"id":"we_bb1111d6","exerciseId":"cable-curl","sets":[{"id":"s_5b5db6c0","reps":12,"weight":20,"completed":true},{"id":"s_dc6c7d8b","reps":12,"weight":20,"completed":true},{"id":"s_7a535b3e","reps":12,"weight":20,"completed":true}]},{"id":"we_3bd7467b","exerciseId":"triceps-pushdown","sets":[{"id":"s_622c0758","reps":12,"weight":25,"completed":true},{"id":"s_ca6b0b3b","reps":12,"weight":25,"completed":true},{"id":"s_b571764e","reps":12,"weight":25,"completed":true}]},{"id":"we_e9d715e9","exerciseId":"abs","sets":[{"id":"s_65433b6b","reps":16,"weight":10,"completed":true},{"id":"s_a8a985ab","reps":16,"weight":10,"completed":true},{"id":"s_bc352f25","reps":16,"weight":10,"completed":true}]}]},{"id":"w_ede0bd97","date":"2026-11-19","title":"Саша: День 2 — Full body (спина)","programId":"sasha-cookie","programDayId":"sasha-d2","exercises":[{"id":"we_85dba22f","exerciseId":"lat-pulldown","sets":[{"id":"s_5eeb1737","reps":12,"weight":50,"completed":true},{"id":"s_1a62710a","reps":12,"weight":50,"completed":true},{"id":"s_5e36bd60","reps":12,"weight":50,"completed":true}]},{"id":"we_cadc4559","exerciseId":"seated-row","sets":[{"id":"s_7ec3b375","reps":12,"weight":50,"completed":true},{"id":"s_c13f699f","reps":12,"weight":50,"completed":true},{"id":"s_f4fc7990","reps":12,"weight":50,"completed":true}]},{"id":"we_a726a190","exerciseId":"db-row","sets":[{"id":"s_cbd26a26","reps":12,"weight":17.5,"completed":true},{"id":"s_2e948f4b","reps":12,"weight":17.5,"completed":true},{"id":"s_de4e697f","reps":12,"weight":17.5,"completed":true}]},{"id":"we_3ab2a0ff","exerciseId":"chest-press-machine","sets":[{"id":"s_43a8dcfb","reps":12,"weight":50,"completed":true},{"id":"s_1b38e6e0","reps":12,"weight":50,"completed":true},{"id":"s_1dff8c2f","reps":12,"weight":50,"completed":true}]},{"id":"we_a411833c","exerciseId":"pec-deck","sets":[{"id":"s_a4576fe4","reps":12,"weight":20,"completed":true},{"id":"s_057d5897","reps":12,"weight":20,"completed":true},{"id":"s_bb03e8bf","reps":12,"weight":20,"completed":true}]},{"id":"we_d17ffcec","exerciseId":"lateral-raise-seated","sets":[{"id":"s_50a1ea57","reps":12,"weight":9,"completed":true},{"id":"s_5721b799","reps":12,"weight":9,"completed":true},{"id":"s_76000388","reps":12,"weight":9,"completed":true}]},{"id":"we_bf8c87b8","exerciseId":"leg-press","sets":[{"id":"s_83dfc4c8","reps":12,"weight":100,"completed":true},{"id":"s_8e1f1ef0","reps":12,"weight":100,"completed":true},{"id":"s_d67335be","reps":12,"weight":100,"completed":true}]},{"id":"we_39e81df2","exerciseId":"rdl","sets":[{"id":"s_74450bd0","reps":12,"weight":60,"completed":true},{"id":"s_e6d9590f","reps":12,"weight":60,"completed":true},{"id":"s_b9c44893","reps":12,"weight":60,"completed":true}]},{"id":"we_e25949b8","exerciseId":"hammer-curl","sets":[{"id":"s_ac4d8974","reps":12,"weight":12,"completed":true},{"id":"s_538abab3","reps":12,"weight":12,"completed":true}]},{"id":"we_14da6f1b","exerciseId":"abs","sets":[{"id":"s_04b8b8e7","reps":16,"weight":10,"completed":true},{"id":"s_1233bd5a","reps":16,"weight":10,"completed":true},{"id":"s_bf38761e","reps":16,"weight":10,"completed":true}]}]},{"id":"w_5d5ac4c6","date":"2026-11-17","title":"Саша: День 1 — Full body (грудь)","programId":"sasha-cookie","programDayId":"sasha-d1","exercises":[{"id":"we_158e0614","exerciseId":"bench","sets":[{"id":"s_e6737083","reps":10,"weight":60,"completed":true},{"id":"s_bd54a161","reps":10,"weight":60,"completed":true},{"id":"s_08c95734","reps":10,"weight":60,"completed":true}]},{"id":"we_47f8a792","exerciseId":"chest-press-machine","sets":[{"id":"s_1d169db0","reps":12,"weight":50,"completed":true},{"id":"s_12938a4c","reps":12,"weight":50,"completed":true},{"id":"s_4dfb2f58","reps":12,"weight":50,"completed":true}]},{"id":"we_00a5dee1","exerciseId":"lat-pulldown-neutral","sets":[{"id":"s_2f982fbd","reps":12,"weight":50,"completed":true},{"id":"s_0c2bf5a6","reps":12,"weight":50,"completed":true},{"id":"s_171c8b2b","reps":12,"weight":50,"completed":true}]},{"id":"we_d14d880c","exerciseId":"seated-row","sets":[{"id":"s_455f68e3","reps":12,"weight":50,"completed":true},{"id":"s_fc2a209a","reps":12,"weight":50,"completed":true},{"id":"s_cd8472a9","reps":12,"weight":50,"completed":true}]},{"id":"we_5e9ce5fa","exerciseId":"leg-press","sets":[{"id":"s_0a13af54","reps":12,"weight":100,"completed":true},{"id":"s_e81c0a49","reps":12,"weight":100,"completed":true},{"id":"s_93b4240b","reps":12,"weight":100,"completed":true}]},{"id":"we_1d66d139","exerciseId":"rdl","sets":[{"id":"s_45ffcb75","reps":12,"weight":60,"completed":true},{"id":"s_2e6a22c1","reps":12,"weight":60,"completed":true},{"id":"s_26e4740a","reps":12,"weight":60,"completed":true}]},{"id":"we_1e9b5ae2","exerciseId":"bicep-curl","sets":[{"id":"s_62fbcfc6","reps":12,"weight":12,"completed":true},{"id":"s_16cdaf07","reps":12,"weight":12,"completed":true},{"id":"s_199711f7","reps":12,"weight":12,"completed":true}]},{"id":"we_a0dfe6bd","exerciseId":"triceps-pushdown","sets":[{"id":"s_c31ed2b7","reps":12,"weight":20,"completed":true},{"id":"s_f0232a87","reps":12,"weight":20,"completed":true},{"id":"s_0d0950c5","reps":12,"weight":20,"completed":true}]},{"id":"we_b976ac2d","exerciseId":"abs","sets":[{"id":"s_6d8dc678","reps":20,"weight":10,"completed":true},{"id":"s_e7128b71","reps":20,"weight":10,"completed":true},{"id":"s_52acee29","reps":20,"weight":10,"completed":true}]}]},{"id":"w_40cc12bc","date":"2026-11-14","title":"Саша: День 3 — Full body (ноги)","programId":"sasha-cookie","programDayId":"sasha-d3","exercises":[{"id":"we_6438bbaa","exerciseId":"squat","sets":[{"id":"s_eb9a5d52","reps":10,"weight":60,"completed":true},{"id":"s_f644af8d","reps":10,"weight":60,"completed":true},{"id":"s_bf299392","reps":10,"weight":60,"completed":true}]},{"id":"we_98502b2f","exerciseId":"rdl","sets":[{"id":"s_c1c15a6a","reps":10,"weight":60,"completed":true},{"id":"s_fb1ab1c5","reps":10,"weight":60,"completed":true},{"id":"s_c51c182e","reps":10,"weight":60,"completed":true},{"id":"s_9cd4a41e","reps":10,"weight":60,"completed":true}]},{"id":"we_b65b0222","exerciseId":"bench","sets":[{"id":"s_e8460db5","reps":10,"weight":60,"completed":true},{"id":"s_1efb14ab","reps":10,"weight":60,"completed":true},{"id":"s_f4004ee1","reps":10,"weight":60,"completed":true}]},{"id":"we_885ea909","exerciseId":"pec-deck","sets":[{"id":"s_b9857c21","reps":12,"weight":20,"completed":true},{"id":"s_20d87474","reps":12,"weight":20,"completed":true},{"id":"s_613b4cef","reps":12,"weight":20,"completed":true}]},{"id":"we_0c6604fc","exerciseId":"seated-row","sets":[{"id":"s_e6226e9f","reps":12,"weight":45,"completed":true},{"id":"s_bdb48e1f","reps":12,"weight":45,"completed":true},{"id":"s_eaa219c8","reps":12,"weight":45,"completed":true}]},{"id":"we_76fc5877","exerciseId":"lat-pulldown","sets":[{"id":"s_a6e7d0a2","reps":12,"weight":45,"completed":true},{"id":"s_6b631878","reps":12,"weight":45,"completed":true},{"id":"s_05dd8f17","reps":12,"weight":45,"completed":true}]},{"id":"we_dc12431b","exerciseId":"cable-curl","sets":[{"id":"s_cc99e236","reps":12,"weight":20,"completed":true},{"id":"s_872abc76","reps":12,"weight":20,"completed":true},{"id":"s_f9a9dad6","reps":12,"weight":20,"completed":true}]},{"id":"we_6e61a41c","exerciseId":"triceps-pushdown","sets":[{"id":"s_a587cac8","reps":12,"weight":20,"completed":true},{"id":"s_91aadc34","reps":12,"weight":20,"completed":true},{"id":"s_74f59c3a","reps":12,"weight":20,"completed":true}]},{"id":"we_834029b8","exerciseId":"abs","sets":[{"id":"s_36c5258e","reps":16,"weight":10,"completed":true},{"id":"s_fc11f1f2","reps":16,"weight":10,"completed":true},{"id":"s_b92bef13","reps":16,"weight":10,"completed":true}]}]},{"id":"w_ab7a691c","date":"2026-11-12","title":"Саша: День 2 — Full body (спина)","programId":"sasha-cookie","programDayId":"sasha-d2","exercises":[{"id":"we_9e208b83","exerciseId":"lat-pulldown","sets":[{"id":"s_9d5e76c8","reps":12,"weight":45,"completed":true},{"id":"s_8234660a","reps":12,"weight":45,"completed":true},{"id":"s_f371875c","reps":12,"weight":45,"completed":true}]},{"id":"we_fb246850","exerciseId":"seated-row","sets":[{"id":"s_788c021e","reps":12,"weight":45,"completed":true},{"id":"s_38a510a2","reps":12,"weight":45,"completed":true},{"id":"s_cccb8ed6","reps":12,"weight":45,"completed":true}]},{"id":"we_a3f6031c","exerciseId":"db-row","sets":[{"id":"s_f36bba5e","reps":12,"weight":15,"completed":true},{"id":"s_0febf17f","reps":12,"weight":15,"completed":true},{"id":"s_82897c88","reps":12,"weight":15,"completed":true}]},{"id":"we_e6d1fead","exerciseId":"chest-press-machine","sets":[{"id":"s_5e8a4488","reps":12,"weight":50,"completed":true},{"id":"s_ce36d880","reps":12,"weight":50,"completed":true},{"id":"s_8da25c65","reps":12,"weight":50,"completed":true}]},{"id":"we_d17a5186","exerciseId":"pec-deck","sets":[{"id":"s_8c281e2a","reps":12,"weight":15,"completed":true},{"id":"s_ea5c0f84","reps":12,"weight":15,"completed":true},{"id":"s_069c1928","reps":12,"weight":15,"completed":true}]},{"id":"we_b77232ba","exerciseId":"lateral-raise-seated","sets":[{"id":"s_c52734d1","reps":12,"weight":9,"completed":true},{"id":"s_545edf2c","reps":12,"weight":9,"completed":true},{"id":"s_31a6bef3","reps":12,"weight":9,"completed":true}]},{"id":"we_da10de18","exerciseId":"leg-press","sets":[{"id":"s_78b617d0","reps":12,"weight":80,"completed":true},{"id":"s_edfcce3b","reps":12,"weight":80,"completed":true},{"id":"s_2f705d46","reps":12,"weight":80,"completed":true}]},{"id":"we_63388305","exerciseId":"rdl","sets":[{"id":"s_57ec931d","reps":10,"weight":60,"completed":true},{"id":"s_1a880188","reps":10,"weight":60,"completed":true}]},{"id":"we_48e6ea8f","exerciseId":"hammer-curl","sets":[{"id":"s_66ee533f","reps":12,"weight":10,"completed":true},{"id":"s_a7edc19c","reps":12,"weight":10,"completed":true}]},{"id":"we_309697c7","exerciseId":"abs","sets":[{"id":"s_af30e438","reps":16,"weight":10,"completed":true},{"id":"s_d1aa7314","reps":16,"weight":10,"completed":true},{"id":"s_ba04376d","reps":16,"weight":10,"completed":true}]}]},{"id":"w_4b2c51a8","date":"2026-11-10","title":"Саша: День 1 — Full body (грудь)","programId":"sasha-cookie","programDayId":"sasha-d1","exercises":[{"id":"we_fcc80504","exerciseId":"bench","sets":[{"id":"s_6cfe0500","reps":8,"weight":55,"completed":true},{"id":"s_e01d4472","reps":8,"weight":55,"completed":true},{"id":"s_02c7e105","reps":8,"weight":55,"completed":true},{"id":"s_5dfa8559","reps":8,"weight":55,"completed":true}]},{"id":"we_ad2a8c9c","exerciseId":"chest-press-machine","sets":[{"id":"s_a9a2bea1","reps":12,"weight":40,"completed":true},{"id":"s_d6e4d40c","reps":12,"weight":40,"completed":true},{"id":"s_4f15f90c","reps":12,"weight":40,"completed":true}]},{"id":"we_0153a49b","exerciseId":"lat-pulldown-neutral","sets":[{"id":"s_4b8a6452","reps":12,"weight":40,"completed":true},{"id":"s_00b8ec3f","reps":12,"weight":40,"completed":true},{"id":"s_8f04d225","reps":12,"weight":40,"completed":true}]},{"id":"we_b1bf1454","exerciseId":"seated-row","sets":[{"id":"s_24a5e779","reps":12,"weight":40,"completed":true},{"id":"s_731761a8","reps":12,"weight":40,"completed":true},{"id":"s_655b2935","reps":12,"weight":40,"completed":true}]},{"id":"we_b12121a1","exerciseId":"leg-press","sets":[{"id":"s_56fcb0c2","reps":12,"weight":60,"completed":true},{"id":"s_d1933756","reps":12,"weight":60,"completed":true},{"id":"s_ef567679","reps":12,"weight":60,"completed":true}]},{"id":"we_08f7d4d1","exerciseId":"rdl","sets":[{"id":"s_06609fcd","reps":12,"weight":20,"completed":true},{"id":"s_1d55afbc","reps":12,"weight":20,"completed":true},{"id":"s_d89e8e91","reps":12,"weight":20,"completed":true}],"notes":"вес сгибание ног"},{"id":"we_422ac4e3","exerciseId":"bicep-curl","sets":[{"id":"s_4356d703","reps":12,"weight":10,"completed":true},{"id":"s_db99a9c5","reps":12,"weight":10,"completed":true},{"id":"s_a7c1dcfb","reps":12,"weight":10,"completed":true}]},{"id":"we_fb020fc6","exerciseId":"triceps-pushdown","sets":[{"id":"s_67c71c47","reps":12,"weight":12.5,"completed":true},{"id":"s_17ffb960","reps":12,"weight":12.5,"completed":true},{"id":"s_d67493ec","reps":12,"weight":12.5,"completed":true}]},{"id":"we_fab375b8","exerciseId":"abs","sets":[{"id":"s_a3e590dc","reps":16,"weight":5,"completed":true},{"id":"s_bcc85f2c","reps":16,"weight":5,"completed":true},{"id":"s_f918f43d","reps":16,"weight":5,"completed":true}]}],"notes":"румынская тяга: вес сгибание ног"}]},"Артём":{"activeProgramId":"artyom-cyber","workouts":[{"id":"w_83e3e018","date":"2026-11-26","title":"Артём: День 2 — Full body (спина)","programId":"artyom-cyber","programDayId":"artyom-d2","exercises":[{"id":"we_e8797d97","exerciseId":"lat-pulldown","sets":[{"id":"s_796ca0db","reps":12,"weight":50,"completed":true},{"id":"s_77ca785a","reps":12,"weight":50,"completed":true},{"id":"s_7f093e01","reps":12,"weight":50,"completed":true}]},{"id":"we_68398c1f","exerciseId":"seated-row","sets":[{"id":"s_6275dab3","reps":12,"weight":60,"completed":true},{"id":"s_6f55f972","reps":12,"weight":60,"completed":true},{"id":"s_118cbd9","reps":12,"weight":60,"completed":true}]},{"id":"we_4881f72f","exerciseId":"db-row","sets":[{"id":"s_e1b89fb","reps":14,"weight":20,"completed":true},{"id":"s_7353bdda","reps":14,"weight":20,"completed":true}]},{"id":"we_293063ad","exerciseId":"chest-press-machine","sets":[{"id":"s_d90734c9","reps":12,"weight":55,"completed":true},{"id":"s_c29edd8a","reps":12,"weight":55,"completed":true},{"id":"s_a9a4f4d7","reps":12,"weight":55,"completed":true}]},{"id":"we_efaadbb3","exerciseId":"pec-deck","sets":[{"id":"s_6b4fa93f","reps":12,"weight":25,"completed":true},{"id":"s_e1c709b2","reps":12,"weight":25,"completed":true},{"id":"s_4d7075fd","reps":12,"weight":25,"completed":true}]},{"id":"we_6c8d0b5b","exerciseId":"lateral-raise-seated","sets":[{"id":"s_2cd4d6f","reps":12,"weight":10,"completed":true},{"id":"s_d2992682","reps":12,"weight":10,"completed":true},{"id":"s_4afd4d5d","reps":12,"weight":10,"completed":true}]},{"id":"we_f4d7d22f","exerciseId":"leg-press","sets":[{"id":"s_7868f38b","reps":11,"weight":200,"completed":true},{"id":"s_cd2d5f6c","reps":11,"weight":200,"completed":true},{"id":"s_46d4d80d","reps":11,"weight":200,"completed":true}]},{"id":"we_1b600cc8","exerciseId":"leg-curl","sets":[{"id":"s_2b1c062c","reps":12,"weight":50,"completed":true},{"id":"s_d8ed2a57","reps":12,"weight":50,"completed":true},{"id":"s_172aa3a2","reps":12,"weight":50,"completed":true}]},{"id":"we_5958e049","exerciseId":"hammer-curl","sets":[{"id":"s_cc879d8d","reps":12,"weight":12,"completed":true},{"id":"s_f8be9722","reps":12,"weight":12,"completed":true}]},{"id":"we_ee2de9dc","exerciseId":"reverse-curl","sets":[{"id":"s_156af970","reps":12,"weight":50,"completed":true},{"id":"s_166afb03","reps":12,"weight":50,"completed":true}]}]},{"id":"w_5f658d0b","date":"2026-11-24","title":"Артём: День 1 — Full body (грудь)","programId":"artyom-cyber","programDayId":"artyom-d1","exercises":[{"id":"we_33461359","exerciseId":"bench","sets":[{"id":"s_bd3d3545","reps":8,"weight":50,"completed":true},{"id":"s_973a921e","reps":8,"weight":50,"completed":true},{"id":"s_cf95da2f","reps":8,"weight":50,"completed":true}]},{"id":"we_688ea67b","exerciseId":"chest-press-machine","sets":[{"id":"s_92ef866f","reps":12,"weight":55,"completed":true},{"id":"s_96ff2ae0","reps":12,"weight":55,"completed":true},{"id":"s_4f036ea1","reps":12,"weight":55,"completed":true}]},{"id":"we_6f09c189","exerciseId":"lat-pulldown-neutral","sets":[{"id":"s_998567ed","reps":12,"weight":50,"completed":true},{"id":"s_eb0d5048","reps":12,"weight":50,"completed":true},{"id":"s_421765f3","reps":12,"weight":50,"completed":true}]},{"id":"we_4e94da25","exerciseId":"seated-row","sets":[{"id":"s_1c4650d1","reps":12,"weight":60,"completed":true},{"id":"s_7be2bd78","reps":12,"weight":60,"completed":true},{"id":"s_16c7906b","reps":12,"weight":60,"completed":true}]},{"id":"we_1f748401","exerciseId":"leg-press","sets":[{"id":"s_bcb2942d","reps":11,"weight":200,"completed":true},{"id":"s_73b1d736","reps":11,"weight":200,"completed":true},{"id":"s_31e0da2b","reps":11,"weight":200,"completed":true}]},{"id":"we_49d3930e","exerciseId":"leg-curl","sets":[{"id":"s_a9a83d5a","reps":12,"weight":50,"completed":true},{"id":"s_6a13ee05","reps":12,"weight":50,"completed":true},{"id":"s_5b0d7544","reps":12,"weight":50,"completed":true}]},{"id":"we_902aef11","exerciseId":"bicep-curl","sets":[{"id":"s_e11bb99d","reps":12,"weight":12.5,"completed":true},{"id":"s_55ee8a34","reps":12,"weight":12.5,"completed":true},{"id":"s_d3eb17cf","reps":12,"weight":12.5,"completed":true}]},{"id":"we_f02ded02","exerciseId":"reverse-curl","sets":[{"id":"s_5008dde","reps":12,"weight":50,"completed":true},{"id":"s_6008f71","reps":12,"weight":50,"completed":true},{"id":"s_3008ab8","reps":12,"weight":50,"completed":true}]},{"id":"we_6d2061fd","exerciseId":"triceps-pushdown","sets":[{"id":"s_d4f4c049","reps":12,"weight":25,"completed":true},{"id":"s_e6e28428","reps":12,"weight":25,"completed":true},{"id":"s_605274bb","reps":12,"weight":25,"completed":true}]}]},{"id":"w_63e063de","date":"2026-11-21","title":"Артём: День 3 — Full body (ноги)","programId":"artyom-cyber","programDayId":"artyom-d3","exercises":[{"id":"we_d9af5dde","exerciseId":"leg-press","sets":[{"id":"s_5e6a06a2","reps":12,"weight":180,"completed":true},{"id":"s_d16e43dd","reps":12,"weight":180,"completed":true},{"id":"s_32f6396c","reps":12,"weight":180,"completed":true},{"id":"s_609088f","reps":12,"weight":180,"completed":true},{"id":"s_3fb7545e","reps":12,"weight":180,"completed":true}]},{"id":"we_c84fd225","exerciseId":"leg-curl","sets":[{"id":"s_8f9230a1","reps":12,"weight":45,"completed":true},{"id":"s_43e2fde6","reps":12,"weight":45,"completed":true},{"id":"s_516c73ab","reps":12,"weight":45,"completed":true}]},{"id":"we_4bf1af46","exerciseId":"bench","sets":[{"id":"s_20f0222","reps":10,"weight":47.5,"completed":true},{"id":"s_651e8809","reps":10,"weight":47.5,"completed":true},{"id":"s_ac6f2734","reps":10,"weight":47.5,"completed":true}]},{"id":"we_3c3f8b20","exerciseId":"pec-deck","sets":[{"id":"s_3decdd04","reps":12,"weight":20,"completed":true},{"id":"s_8a21c759","reps":12,"weight":20,"completed":true},{"id":"s_2e9f028e","reps":12,"weight":20,"completed":true}]},{"id":"we_8a181828","exerciseId":"seated-row","sets":[{"id":"s_9f497314","reps":12,"weight":60,"completed":true},{"id":"s_8315970d","reps":12,"weight":60,"completed":true},{"id":"s_a2a7eca6","reps":12,"weight":60,"completed":true}]},{"id":"we_e9850590","exerciseId":"lat-pulldown","sets":[{"id":"s_279ceb14","reps":12,"weight":50,"completed":true},{"id":"s_575ecba5","reps":12,"weight":50,"completed":true},{"id":"s_7b0c157e","reps":12,"weight":50,"completed":true}]},{"id":"we_ce400174","exerciseId":"cable-curl","sets":[{"id":"s_9c009120","reps":12,"weight":20,"completed":true},{"id":"s_8a6485c5","reps":12,"weight":20,"completed":true},{"id":"s_59918db6","reps":12,"weight":20,"completed":true}]},{"id":"we_ed2de849","exerciseId":"reverse-curl","sets":[{"id":"s_c6e7668d","reps":12,"weight":50,"completed":true},{"id":"s_c5e764fa","reps":12,"weight":50,"completed":true},{"id":"s_c4e76367","reps":12,"weight":50,"completed":true}]},{"id":"we_16ce6830","exerciseId":"triceps-pushdown","sets":[{"id":"s_4f42a574","reps":12,"weight":25,"completed":true},{"id":"s_6b9a2f65","reps":12,"weight":25,"completed":true},{"id":"s_3dd270fe","reps":12,"weight":25,"completed":true}]},{"id":"we_49d93a56","exerciseId":"abs","sets":[{"id":"s_597b428a","reps":16,"weight":10,"completed":true},{"id":"s_869f6091","reps":16,"weight":10,"completed":true},{"id":"s_8fd59bc","reps":16,"weight":10,"completed":true}]}]},{"id":"w_f4dfed52","date":"2026-11-19","title":"Артём: День 2 — Full body (спина)","programId":"artyom-cyber","programDayId":"artyom-d2","exercises":[{"id":"we_e2fe880d","exerciseId":"lat-pulldown","sets":[{"id":"s_cb68a009","reps":12,"weight":50,"completed":true},{"id":"s_32841978","reps":12,"weight":50,"completed":true},{"id":"s_62332bc3","reps":12,"weight":50,"completed":true}]},{"id":"we_4ade4d01","exerciseId":"seated-row","sets":[{"id":"s_e2055b15","reps":12,"weight":55,"completed":true},{"id":"s_b0f0a2fc","reps":12,"weight":55,"completed":true},{"id":"s_55451bcf","reps":12,"weight":55,"completed":true}]},{"id":"we_6c027539","exerciseId":"db-row","sets":[{"id":"s_fc88936d","reps":12,"weight":17.5,"completed":true},{"id":"s_9015d04","reps":12,"weight":17.5,"completed":true},{"id":"s_5cff3c1b","reps":12,"weight":17.5,"completed":true}]},{"id":"we_fdbac57f","exerciseId":"chest-press-machine","sets":[{"id":"s_4fd7efeb","reps":12,"weight":50,"completed":true},{"id":"s_7d77bd0c","reps":12,"weight":50,"completed":true},{"id":"s_d7918e9d","reps":12,"weight":50,"completed":true}]},{"id":"we_b8b0439","exerciseId":"pec-deck","sets":[{"id":"s_6bbb8525","reps":12,"weight":20,"completed":true},{"id":"s_82dc5450","reps":12,"weight":20,"completed":true},{"id":"s_ee1888e7","reps":12,"weight":20,"completed":true}]},{"id":"we_801f0f75","exerciseId":"lateral-raise-seated","sets":[{"id":"s_941058b9","reps":12,"weight":9,"completed":true},{"id":"s_1f9ff73c","reps":12,"weight":9,"completed":true},{"id":"s_956bb68b","reps":12,"weight":9,"completed":true}]},{"id":"we_ef1a9505","exerciseId":"leg-press","sets":[{"id":"s_ea747569","reps":12,"weight":160,"completed":true},{"id":"s_ba218bd2","reps":12,"weight":160,"completed":true},{"id":"s_75088777","reps":12,"weight":160,"completed":true}]},{"id":"we_c002fe6a","exerciseId":"leg-curl","sets":[{"id":"s_5446633e","reps":12,"weight":45,"completed":true},{"id":"s_34dae8b9","reps":12,"weight":45,"completed":true},{"id":"s_25d46ff8","reps":12,"weight":45,"completed":true}]},{"id":"we_e486292b","exerciseId":"hammer-curl","sets":[{"id":"s_637ec0ff","reps":12,"weight":12,"completed":true},{"id":"s_3ac84dcc","reps":12,"weight":12,"completed":true}]},{"id":"we_7d2af962","exerciseId":"reverse-curl","sets":[{"id":"s_7942dbe","reps":12,"weight":50,"completed":true},{"id":"s_8942f51","reps":12,"weight":50,"completed":true}]},{"id":"we_2cb43809","exerciseId":"abs","sets":[{"id":"s_450f0935","reps":16,"weight":10,"completed":true},{"id":"s_99f0506e","reps":16,"weight":10,"completed":true},{"id":"s_ba6610b7","reps":16,"weight":10,"completed":true}]}]},{"id":"w_e2a822b9","date":"2026-11-17","title":"Артём: День 1 — Full body (грудь)","programId":"artyom-cyber","programDayId":"artyom-d1","exercises":[{"id":"we_221b6f4b","exerciseId":"bench","sets":[{"id":"s_61b10a47","reps":10,"weight":47.5,"completed":true},{"id":"s_9f563c98","reps":10,"weight":47.5,"completed":true},{"id":"s_e82e839d","reps":10,"weight":47.5,"completed":true}]},{"id":"we_c965eb15","exerciseId":"chest-press-machine","sets":[{"id":"s_f86d1d01","reps":12,"weight":50,"completed":true},{"id":"s_2513a742","reps":12,"weight":50,"completed":true},{"id":"s_5fef204f","reps":12,"weight":50,"completed":true}]},{"id":"we_12d58947","exerciseId":"lat-pulldown-neutral","sets":[{"id":"s_e6d4dad3","reps":12,"weight":50,"completed":true},{"id":"s_8707d2b6","reps":12,"weight":50,"completed":true},{"id":"s_c69a50cd","reps":12,"weight":50,"completed":true}]},{"id":"we_608fc587","exerciseId":"seated-row","sets":[{"id":"s_2c59486b","reps":12,"weight":55,"completed":true},{"id":"s_7e40220a","reps":12,"weight":55,"completed":true},{"id":"s_31d808d1","reps":12,"weight":55,"completed":true}]},{"id":"we_2cbff277","exerciseId":"leg-press","sets":[{"id":"s_34ca4103","reps":12,"weight":160,"completed":true},{"id":"s_e3be0d04","reps":12,"weight":160,"completed":true},{"id":"s_6842ae05","reps":12,"weight":160,"completed":true}]},{"id":"we_e8176a30","exerciseId":"leg-curl","sets":[{"id":"s_c2e06724","reps":12,"weight":45,"completed":true},{"id":"s_8e3754af","reps":12,"weight":45,"completed":true},{"id":"s_eff333a","reps":12,"weight":45,"completed":true}]},{"id":"we_91c8b6db","exerciseId":"bicep-curl","sets":[{"id":"s_2aa42ba7","reps":12,"weight":12,"completed":true},{"id":"s_140c3f6","reps":12,"weight":12,"completed":true},{"id":"s_83764f55","reps":12,"weight":12,"completed":true}]},{"id":"we_7f2afc88","exerciseId":"reverse-curl","sets":[{"id":"s_e7162144","reps":12,"weight":50,"completed":true},{"id":"s_e81622d7","reps":12,"weight":50,"completed":true},{"id":"s_e916246a","reps":12,"weight":50,"completed":true}]},{"id":"we_f952584b","exerciseId":"triceps-pushdown","sets":[{"id":"s_d02e35d7","reps":12,"weight":20,"completed":true},{"id":"s_729fb3ee","reps":12,"weight":20,"completed":true},{"id":"s_72ed1715","reps":12,"weight":20,"completed":true}]},{"id":"we_81f14597","exerciseId":"abs","sets":[{"id":"s_a90ee1ab","reps":20,"weight":10,"completed":true},{"id":"s_abb38cf4","reps":20,"weight":10,"completed":true},{"id":"s_19cd5469","reps":20,"weight":10,"completed":true}]}]},{"id":"w_79422372","date":"2026-11-14","title":"Артём: День 3 — Full body (ноги)","programId":"artyom-cyber","programDayId":"artyom-d3","exercises":[{"id":"we_f3592eea","exerciseId":"leg-press","sets":[{"id":"s_6653ab16","reps":12,"weight":140,"completed":true},{"id":"s_76cf03a1","reps":12,"weight":140,"completed":true},{"id":"s_6d95010","reps":12,"weight":140,"completed":true}]},{"id":"we_d71f4391","exerciseId":"leg-curl","sets":[{"id":"s_ef42fe75","reps":12,"weight":40,"completed":true},{"id":"s_eed5560a","reps":12,"weight":40,"completed":true},{"id":"s_6e0d777f","reps":12,"weight":40,"completed":true},{"id":"s_e03c85b4","reps":12,"weight":40,"completed":true}]},{"id":"we_2300c2da","exerciseId":"bench","sets":[{"id":"s_de13a34e","reps":10,"weight":42.5,"completed":true},{"id":"s_6e947b5","reps":10,"weight":42.5,"completed":true},{"id":"s_f228e9d0","reps":10,"weight":42.5,"completed":true}]},{"id":"we_66cb1c10","exerciseId":"pec-deck","sets":[{"id":"s_9c045374","reps":12,"weight":20,"completed":true},{"id":"s_2a849589","reps":12,"weight":20,"completed":true},{"id":"s_bcb513fe","reps":12,"weight":20,"completed":true}]},{"id":"we_9ec47614","exerciseId":"seated-row","sets":[{"id":"s_76d6e648","reps":12,"weight":50,"completed":true},{"id":"s_eb057de1","reps":12,"weight":50,"completed":true},{"id":"s_18a270da","reps":12,"weight":50,"completed":true}]},{"id":"we_2e9051a8","exerciseId":"lat-pulldown","sets":[{"id":"s_fbd497bc","reps":12,"weight":45,"completed":true},{"id":"s_fcca672d","reps":12,"weight":45,"completed":true},{"id":"s_a17ab786","reps":12,"weight":45,"completed":true}]},{"id":"we_3b30384","exerciseId":"cable-curl","sets":[{"id":"s_36ad5db0","reps":12,"weight":20,"completed":true},{"id":"s_1c240195","reps":12,"weight":20,"completed":true},{"id":"s_fc1274c6","reps":12,"weight":20,"completed":true}]},{"id":"we_822b0141","exerciseId":"reverse-curl","sets":[{"id":"s_22b4df95","reps":12,"weight":50,"completed":true},{"id":"s_21b4de02","reps":12,"weight":50,"completed":true},{"id":"s_20b4dc6f","reps":12,"weight":50,"completed":true}]},{"id":"we_34de9338","exerciseId":"triceps-pushdown","sets":[{"id":"s_c9a5602c","reps":12,"weight":20,"completed":true},{"id":"s_e714477d","reps":12,"weight":20,"completed":true},{"id":"s_9b06ca36","reps":12,"weight":20,"completed":true}]},{"id":"we_617b854e","exerciseId":"abs","sets":[{"id":"s_5278d892","reps":16,"weight":10,"completed":true},{"id":"s_7f9b6399","reps":16,"weight":10,"completed":true},{"id":"s_7591b124","reps":16,"weight":10,"completed":true}]}]}]}};
// </PROFILE_SEEDS>
