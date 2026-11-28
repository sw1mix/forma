/**
 * FORMA — Google Sheets как база
 *
 * Листы:
 *   protocols            — все протоколы (Саша, Артём, Прыжок + свои)
 *   protocol_exercises   — упражнения дней (плоская таблица)
 *   log_<профиль>        — подходы пользователя (читаемый лог)
 *   <профиль>            — JSON-снимок (для полного restore)
 *   _FORMA_PROTOCOLS     — JSON каталога (служебный)
 *
 * После вставки кода: Развернуть → новое веб-приложение → URL в FORMA → Ещё.
 */

var SHARED_JSON = '_FORMA_PROTOCOLS'

function doGet(e) {
  var action = String((e.parameter && e.parameter.action) || '').toLowerCase()
  var profile = sanitize_((e.parameter && e.parameter.profile) || '')
  if (action === 'pull' && profile) {
    return json_({ ok: true, data: buildPull_(profile) })
  }
  if (action === 'catalog') {
    return json_({ ok: true, programs: readSharedPrograms_() })
  }
  return json_({
    ok: true,
    message: 'FORMA DB',
    sheets: ['protocols', 'protocol_exercises', 'log_<profile>'],
  })
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents)
    var profile = sanitize_(body.profile || '')
    if (!profile) return json_({ ok: false, error: 'profile required' })

    if (body.action === 'push' || body.action === 'seed') {
      var catalog = body.catalog || (body.data && body.data.customPrograms) || []
      if (catalog.length) {
        writeSharedPrograms_(catalog)
        writeReadableProtocols_(catalog)
      }
      if (body.data) {
        writeProfile_(profile, body.data)
        writeWorkoutLog_(profile, body.data)
      }
      return json_({
        ok: true,
        protocols: readSharedPrograms_().length,
        profile: profile,
      })
    }
    if (body.action === 'pull') {
      return json_({ ok: true, data: buildPull_(profile) })
    }
    return json_({ ok: false, error: 'unknown action' })
  } catch (err) {
    return json_({ ok: false, error: String(err) })
  }
}

function sanitize_(name) {
  return String(name)
    .trim()
    .slice(0, 80)
    .replace(/[\\\/\?\*\[\]]/g, '_')
}

function ss_() {
  return SpreadsheetApp.getActive()
}

function ensureSheet_(name) {
  var ss = ss_()
  var sh = ss.getSheetByName(name)
  if (!sh) sh = ss.insertSheet(name)
  return sh
}

function writeSharedPrograms_(programs) {
  var map = {}
  readSharedPrograms_().forEach(function (p) {
    if (p && p.id) map[p.id] = p
  })
  ;(programs || []).forEach(function (p) {
    if (p && p.id) map[p.id] = p
  })
  var out = Object.keys(map).map(function (k) {
    return map[k]
  })
  var sh = ensureSheet_(SHARED_JSON)
  sh.getRange('A1').setValue(JSON.stringify(out))
  sh.getRange('B1').setValue(new Date().toISOString())
}

function readSharedPrograms_() {
  var sh = ensureSheet_(SHARED_JSON)
  var raw = String(sh.getRange('A1').getValue() || '[]')
  try {
    var arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch (e) {
    return []
  }
}

/** Человекочитаемая база протоколов */
function writeReadableProtocols_(programs) {
  var proto = ensureSheet_('protocols')
  proto.clear()
  proto.appendRow([
    'id',
    'name',
    'shortName',
    'tagline',
    'tone',
    'custom',
    'days',
    'description',
    'updated',
  ])

  var ex = ensureSheet_('protocol_exercises')
  ex.clear()
  ex.appendRow([
    'programId',
    'programName',
    'dayId',
    'dayTitle',
    'dayAccent',
    'order',
    'exerciseId',
    'sets',
    'reps',
    'repsMax',
    'cue',
    'perSide',
  ])

  var now = new Date().toISOString()
  ;(programs || []).forEach(function (p) {
    if (!p || !p.id) return
    proto.appendRow([
      p.id,
      p.name || '',
      p.shortName || '',
      p.tagline || '',
      p.tone || '',
      p.custom ? 'yes' : 'no',
      (p.days && p.days.length) || 0,
      p.description || '',
      now,
    ])
    ;(p.days || []).forEach(function (d) {
      ;(d.exercises || []).forEach(function (t, i) {
        ex.appendRow([
          p.id,
          p.name || '',
          d.id || '',
          d.title || '',
          d.accent || '',
          i + 1,
          t.exerciseId || '',
          t.sets || '',
          t.reps || '',
          t.repsMax || '',
          t.cue || '',
          t.perSide ? 'yes' : '',
        ])
      })
    })
  })
}

function writeProfile_(profile, data) {
  var sh = ensureSheet_(profile)
  sh.getRange('A1').setValue(JSON.stringify(data))
  sh.getRange('B1').setValue(new Date().toISOString())
}

function writeWorkoutLog_(profile, data) {
  var sh = ensureSheet_('log_' + profile)
  sh.clear()
  sh.appendRow([
    'date',
    'workoutId',
    'title',
    'programId',
    'exerciseId',
    'set',
    'weight',
    'reps',
    'completed',
  ])
  var workouts = (data && data.workouts) || []
  workouts.forEach(function (w) {
    ;(w.exercises || []).forEach(function (ex) {
      ;(ex.sets || []).forEach(function (s, i) {
        sh.appendRow([
          w.date || '',
          w.id || '',
          w.title || '',
          w.programId || '',
          ex.exerciseId || '',
          i + 1,
          s.weight || 0,
          s.reps || 0,
          s.completed ? 'yes' : 'no',
        ])
      })
    })
  })
}

function readProfileRaw_(profile) {
  var sh = ensureSheet_(profile)
  var raw = String(sh.getRange('A1').getValue() || '{}')
  try {
    return JSON.parse(raw)
  } catch (e) {
    return {
      version: 1,
      exercises: [],
      workouts: [],
      bodyWeight: [],
      jumpLogs: [],
      customPrograms: [],
    }
  }
}

function buildPull_(profile) {
  var data = readProfileRaw_(profile)
  var shared = readSharedPrograms_()
  var byId = {}
  ;(data.customPrograms || []).forEach(function (p) {
    if (p && p.id) byId[p.id] = p
  })
  shared.forEach(function (p) {
    if (p && p.id) byId[p.id] = p
  })
  data.customPrograms = Object.keys(byId).map(function (k) {
    return byId[k]
  })
  data._catalogFromSheet = shared
  return data
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
