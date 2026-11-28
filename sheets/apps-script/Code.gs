/**
 * FORMA ↔ Google Sheets
 *
 * 1. В таблице: Расширения → Apps Script → вставь этот код целиком.
 * 2. Развернуть → Новое развёртывание → веб-приложение
 *    - Выполнять от: меня
 *    - Кто имеет доступ: все
 * 3. URL веб-приложения → FORMA → Ещё (НЕ ссылку на таблицу).
 *
 * Листы:
 * - имя профиля (Саша, Тест…) — личные тренировки / активный протокол
 * - _FORMA_PROTOCOLS — общий каталог своих протоколов (видят все)
 */

var SHARED_SHEET = '_FORMA_PROTOCOLS'

function doGet(e) {
  var action = String((e.parameter && e.parameter.action) || '').toLowerCase()
  var profile = sanitize_((e.parameter && e.parameter.profile) || '')
  if (action === 'pull' && profile) {
    return json_({ ok: true, data: buildPull_(profile) })
  }
  if (action === 'catalog') {
    return json_({ ok: true, programs: readSharedPrograms_() })
  }
  return json_({ ok: true, message: 'FORMA Sheets bridge' })
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents)
    var profile = sanitize_(body.profile || '')
    if (!profile) return json_({ ok: false, error: 'profile required' })

    if (body.action === 'push') {
      if (!body.data) return json_({ ok: false, error: 'data required' })
      writeProfile_(profile, body.data)
      mergeSharedPrograms_(body.data.customPrograms || [])
      return json_({ ok: true, sharedCount: readSharedPrograms_().length })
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
  return String(name).trim().slice(0, 80).replace(/[\\\/\?\*\[\]]/g, '_')
}

function sheetFor_(name) {
  var ss = SpreadsheetApp.getActive()
  var sh = ss.getSheetByName(name)
  if (!sh) {
    sh = ss.insertSheet(name)
    sh.getRange('A1').setValue(name === SHARED_SHEET ? '[]' : '{}')
    sh.getRange('B1').setValue('created')
  }
  return sh
}

function readProfileRaw_(profile) {
  var sh = sheetFor_(profile)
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

function writeProfile_(profile, data) {
  var sh = sheetFor_(profile)
  // в личный снимок не дублируем весь каталог — только свои правки пользователя
  sh.getRange('A1').setValue(JSON.stringify(data))
  sh.getRange('B1').setValue(new Date().toISOString())
  var last = sh.getLastRow() + 1
  if (last >= 2) {
    sh.getRange(last, 1, last, 2).setValues([[new Date().toISOString(), 'push']])
  }
}

function readSharedPrograms_() {
  var sh = sheetFor_(SHARED_SHEET)
  var raw = String(sh.getRange('A1').getValue() || '[]')
  try {
    var arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch (e) {
    return []
  }
}

function mergeSharedPrograms_(incoming) {
  if (!incoming || !incoming.length) return
  var map = {}
  readSharedPrograms_().forEach(function (p) {
    if (p && p.id) map[p.id] = p
  })
  incoming.forEach(function (p) {
    if (p && p.id && p.custom) map[p.id] = p
  })
  var out = Object.keys(map).map(function (k) {
    return map[k]
  })
  var sh = sheetFor_(SHARED_SHEET)
  sh.getRange('A1').setValue(JSON.stringify(out))
  sh.getRange('B1').setValue(new Date().toISOString())
}

function buildPull_(profile) {
  var data = readProfileRaw_(profile)
  var shared = readSharedPrograms_()
  var byId = {}
  ;(data.customPrograms || []).forEach(function (p) {
    if (p && p.id) byId[p.id] = p
  })
  shared.forEach(function (p) {
    if (p && p.id && !byId[p.id]) byId[p.id] = p
  })
  data.customPrograms = Object.keys(byId).map(function (k) {
    return byId[k]
  })
  return data
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
