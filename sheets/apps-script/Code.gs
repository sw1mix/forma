/**
 * FORMA Google Sheets DB
 * Развернуть как веб-приложение (доступ: все). URL → FORMA → Ещё.
 *
 * Листы: protocols, protocol_exercises, log_<профиль>, <профиль>
 * GET ?action=init — создать базу с Сашей/Артёмом/Прыжком
 * GET ?action=ping — проверка связи
 */

var BUILTIN_PROGRAMS = [{"id":"jump-90-100","name":"Прыжок 90 → 100+","shortName":"Прыжок","tagline":"7 недель · 3 дня · сила → мощность","description":"Сначала сила, потом мощность и скорость. Прыжки — всегда до тяжёлых приседов. Цель: вертикаль 100+ см.","tone":"jump","rules":["RPE 7–8, до отказа не идём","Боль в колене/пояснице >2/10 — без прыжков: вело + медбол","Присед/тяга: +2.5–5 кг в неделю только с чистой техникой","Сон 8+, белок 180–200 г, вода 2.5–3 л","Замер 1× в неделю на свежих ногах: с места и с разбега"],"progression":["Нед. 1–2 сила: присед 4×5 (75%), прыжки 80–85%, фронт 3×3 (65%)","Нед. 3–4 сила+мощность: присед 4×4 (80–82%), прыжки 85–90%, фронт 70%","Нед. 5–6 мощность: присед 3×3 (85%), прыжки max / меньше объём","Нед. 7 разгрузка: объём −40%, средняя интенсивность"],"days":[{"id":"jump-d1","title":"День 1 — Сила","accent":"Сила","duration":"60–75 мин","note":"Разминка 10–15 мин: лёгкий бег, суставы, махи, ягодичный мост. Заминка: растяжка 5–10 мин.","exercises":[{"exerciseId":"squat","sets":4,"reps":5,"cue":"75–80% 1ПМ · RPE 7–8 · отдых 3 мин"},{"exerciseId":"rdl","sets":4,"reps":6,"cue":"70–75% · RPE 7 · отдых 2–3 мин"},{"exerciseId":"bulgarian-split","sets":3,"reps":8,"cue":"RPE 7 · отдых 2 мин","perSide":true},{"exerciseId":"leg-press","sets":3,"reps":10,"cue":"средний вес · отдых 2 мин","repsMax":12},{"exerciseId":"calf-raise","sets":4,"reps":12,"cue":"взрыв вверх · отдых 1–2 мин","repsMax":15},{"exerciseId":"plank","sets":3,"reps":45,"cue":"45–60 сек","seconds":true,"repsMax":60}]},{"id":"jump-d2","title":"День 2 — Мощность / скорость","accent":"Мощность","duration":"50–60 мин","note":"Разминка 10–15 мин. Альтернатива вело: high knees. Альтернатива толчку: hang high pull.","exercises":[{"exerciseId":"standing-vj","sets":4,"reps":3,"cue":"80–90% от макс · в поле кг пиши см · отдых 2–3 мин"},{"exerciseId":"approach-jump","sets":5,"reps":3,"cue":"волейбольный разбег · 80–90% · отдых 2–3 мин"},{"exerciseId":"squat-jump","sets":3,"reps":5,"cue":"свой вес · взрывно · отдых 2 мин"},{"exerciseId":"bike-sprint","sets":5,"reps":10,"cue":"10 сек max cadence · отдых 60–90 сек","seconds":true},{"exerciseId":"push-press","sets":3,"reps":3,"cue":"50–60% от жима · скорость · отдых 2 мин","repsMax":5},{"exerciseId":"medball-toss","sets":3,"reps":5,"cue":"или взрывные отжимания · взрывно"}]},{"id":"jump-d3","title":"День 3 — Скорость / техника","accent":"Скорость","duration":"60–70 мин","note":"Прыжки первыми. Заминка: растяжка 5–10 мин.","exercises":[{"exerciseId":"approach-jump","sets":4,"reps":3,"cue":"85–90% от макс · отдых 2–3 мин"},{"exerciseId":"box-jump","sets":4,"reps":3,"cue":"тумба 60–75 см · в поле кг можно писать высоту тумбы"},{"exerciseId":"front-squat","sets":3,"reps":3,"cue":"65–70% · НА СКОРОСТЬ · RPE 6–7 · отдых 2–3 мин"},{"exerciseId":"leg-curl","sets":3,"reps":12,"cue":"средний вес · отдых 1–2 мин"},{"exerciseId":"lat-pulldown","sets":3,"reps":8,"cue":"RPE 7 · отдых 2 мин","repsMax":10},{"exerciseId":"hanging-leg-raise","sets":3,"reps":10,"cue":"отдых 1 мин"}]}]},{"id":"sasha-cookie","name":"Саша · Cookie Protocol","shortName":"Саша","tagline":"Full body × 3 · вместе с Артёмом","description":"Та же пекарня, другая начинка: румынская вместо сгибаний ног, в день ног — присед со штангой вместо жима ногами.","tone":"cookie","rules":["3 дня full body: грудь / спина / ноги","Отличия от Артёма: RDL вместо leg curl; Д3 — присед вместо жима ногами","Веса подбирай сам и прогрессируй от недели к неделе"],"days":[{"id":"sasha-d1","title":"День 1 — Full body","accent":"Грудь","duration":"~75 мин","exercises":[{"exerciseId":"bench","sets":4,"reps":8,"repsMax":10},{"exerciseId":"chest-press-machine","sets":4,"reps":10,"repsMax":12},{"exerciseId":"lat-pulldown-neutral","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"bicep-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"sasha-d2","title":"День 2 — Full body","accent":"Спина","duration":"~75 мин","exercises":[{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":10,"repsMax":12},{"exerciseId":"db-row","sets":2,"reps":10,"cue":"с опорой","repsMax":12,"perSide":true},{"exerciseId":"chest-press-machine","sets":3,"reps":10,"repsMax":12},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lateral-raise-seated","sets":2,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"hammer-curl","sets":2,"reps":12,"repsMax":15},{"exerciseId":"dead-bug","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"sasha-d3","title":"День 3 — Full body","accent":"Ноги","duration":"~80 мин","exercises":[{"exerciseId":"squat","sets":5,"reps":6,"cue":"вместо жима ногами у Артёма","repsMax":8},{"exerciseId":"rdl","sets":3,"reps":8,"cue":"вместо сгибаний ног у Артёма","repsMax":10},{"exerciseId":"bench","sets":3,"reps":8,"repsMax":10},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"cable-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]}]},{"id":"artyom-cyber","name":"Артём · Cyber Full Body","shortName":"Артём","tagline":"3× full body · 20/20/20 по крупным","description":"Баланс объёма: грудь / спина / ноги по ~20 подходов в неделю. Классический full body с сгибаниями ног и жимом ногами в день ног.","tone":"cyber","rules":["Недельный объём крупных: грудь 20 · спина 20 · ноги 20","Бицепс ~8, трицепс ~6, кор ~6 подходов / неделя","Д1 акцент грудь, Д2 спина, Д3 ноги"],"days":[{"id":"artyom-d1","title":"День 1 — Full body","accent":"Грудь","duration":"~75 мин","exercises":[{"exerciseId":"bench","sets":4,"reps":8,"repsMax":10},{"exerciseId":"chest-press-machine","sets":4,"reps":10,"repsMax":12},{"exerciseId":"lat-pulldown-neutral","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"bicep-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"artyom-d2","title":"День 2 — Full body","accent":"Спина","duration":"~75 мин","exercises":[{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"seated-row","sets":3,"reps":10,"repsMax":12},{"exerciseId":"db-row","sets":2,"reps":10,"repsMax":12,"perSide":true},{"exerciseId":"chest-press-machine","sets":3,"reps":10,"repsMax":12},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lateral-raise-seated","sets":2,"reps":12,"repsMax":15},{"exerciseId":"leg-press","sets":3,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"hammer-curl","sets":2,"reps":12,"repsMax":15},{"exerciseId":"dead-bug","sets":2,"reps":8,"repsMax":10,"perSide":true}]},{"id":"artyom-d3","title":"День 3 — Full body","accent":"Ноги","duration":"~75 мин","exercises":[{"exerciseId":"leg-press","sets":5,"reps":12,"repsMax":15},{"exerciseId":"leg-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"bench","sets":3,"reps":8,"repsMax":10},{"exerciseId":"pec-deck","sets":3,"reps":12,"repsMax":15},{"exerciseId":"seated-row","sets":3,"reps":12,"repsMax":15},{"exerciseId":"lat-pulldown","sets":3,"reps":10,"repsMax":12},{"exerciseId":"cable-curl","sets":3,"reps":12,"repsMax":15},{"exerciseId":"triceps-pushdown","sets":3,"reps":12,"repsMax":15},{"exerciseId":"pallof","sets":2,"reps":8,"repsMax":10,"perSide":true}]}]}];

function doGet(e) {
  e = e || { parameter: {} };
  var action = String((e.parameter && e.parameter.action) || 'ping').toLowerCase();
  var profile = sanitize_((e.parameter && e.parameter.profile) || '');

  if (action === 'ping' || action === '') {
    return json_({ ok: true, pong: true, time: new Date().toISOString() });
  }
  if (action === 'init') {
    var all = mergePrograms_(BUILTIN_PROGRAMS, readSharedPrograms_());
    writeSharedPrograms_(all);
    writeReadableProtocols_(all);
    return json_({ ok: true, initialized: true, protocols: all.length, names: all.map(function(p){return p.shortName}) });
  }
  if (action === 'push') {
    // запись через GET (POST у Google часто режется)
    var profileG = sanitize_((e.parameter && e.parameter.profile) || '');
    var b64 = (e.parameter && e.parameter.b64) || '';
    if (!profileG) return json_({ ok: false, error: 'profile required' });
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
  if (action === 'pull' && profile) {
    ensureBuiltins_();
    return json_({ ok: true, data: buildPull_(profile) });
  }
  return json_({ ok: true, message: 'FORMA DB', actions: ['ping','init','catalog','pull'] });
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

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
