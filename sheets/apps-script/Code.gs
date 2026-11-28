/**
 * FORMA ↔ Google Sheets
 *
 * 1. Создай таблицу Google Sheets.
 * 2. Расширения → Apps Script → вставь этот код.
 * 3. Развернуть → Новое развёртывание → Тип: веб-приложение
 *    - Выполнять от: меня
 *    - Доступ: все (или «все, у кого есть ссылка»)
 * 4. Скопируй URL веб-приложения в FORMA → Ещё → Google Таблица.
 *
 * На каждого человека — отдельный лист с именем профиля (Саша, Артём, …).
 * В ячейке A1 хранится JSON-снимок данных FORMA.
 */

function doGet(e) {
  const action = (e.parameter.action || '').toLowerCase()
  const profile = sanitize_(e.parameter.profile || '')
  if (action === 'pull' && profile) {
    return json_({ ok: true, data: readProfile_(profile) })
  }
  return json_({ ok: true, message: 'FORMA Sheets bridge' })
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents)
    const profile = sanitize_(body.profile || '')
    if (!profile) return json_({ ok: false, error: 'profile required' })

    if (body.action === 'push') {
      if (!body.data) return json_({ ok: false, error: 'data required' })
      writeProfile_(profile, body.data)
      return json_({ ok: true })
    }
    if (body.action === 'pull') {
      return json_({ ok: true, data: readProfile_(profile) })
    }
    return json_({ ok: false, error: 'unknown action' })
  } catch (err) {
    return json_({ ok: false, error: String(err) })
  }
}

function sanitize_(name) {
  return String(name).trim().slice(0, 80).replace(/[\\/?*[\]]/g, '_')
}

function sheetFor_(profile) {
  const ss = SpreadsheetApp.getActive()
  let sh = ss.getSheetByName(profile)
  if (!sh) {
    sh = ss.insertSheet(profile)
    sh.getRange('A1').setValue('{}')
    sh.getRange('B1').setValue('updated')
  }
  return sh
}

function readProfile_(profile) {
  const sh = sheetFor_(profile)
  const raw = String(sh.getRange('A1').getValue() || '{}')
  try {
    return JSON.parse(raw)
  } catch (e) {
    return { version: 1, exercises: [], workouts: [], bodyWeight: [], jumpLogs: [], customPrograms: [] }
  }
}

function writeProfile_(profile, data) {
  const sh = sheetFor_(profile)
  sh.getRange('A1').setValue(JSON.stringify(data))
  sh.getRange('B1').setValue(new Date().toISOString())
  // История синка — новые строки с меткой времени (удобно для аудита)
  const last = sh.getLastRow() + 1
  if (last >= 2) {
    sh.getRange(last, 1, last, 2).setValues([[new Date().toISOString(), 'push']])
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
