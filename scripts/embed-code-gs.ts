import { readFileSync, writeFileSync } from 'node:fs'
import { PROGRAMS } from '../src/lib/programs.ts'
import { ARTYOM_PROGRESS } from '../src/data/artyomProgress.ts'
import { SASHA_PROGRESS } from '../src/data/sashaProgress.ts'

const gsPath = new URL('../sheets/apps-script/Code.gs', import.meta.url)
let gs = readFileSync(gsPath, 'utf8')

const builtins = JSON.stringify(PROGRAMS)
gs = gs.replace(/var BUILTIN_PROGRAMS = \[.*?\];/s, `var BUILTIN_PROGRAMS = ${builtins};`)

const seeds = JSON.stringify({
  Саша: {
    activeProgramId: SASHA_PROGRESS.activeProgramId,
    workouts: SASHA_PROGRESS.workouts,
  },
  Артём: {
    activeProgramId: ARTYOM_PROGRESS.activeProgramId,
    workouts: ARTYOM_PROGRESS.workouts,
  },
})

gs = gs.replace(
  /\/\/ <PROFILE_SEEDS>[\s\S]*?\/\/ <\/PROFILE_SEEDS>/,
  `// <PROFILE_SEEDS>\nvar PROFILE_SEEDS = ${seeds};\n// </PROFILE_SEEDS>`,
)

writeFileSync(gsPath, gs)
writeFileSync(
  new URL('../sheets/apps-script/builtin-programs.json', import.meta.url),
  JSON.stringify(PROGRAMS),
)
console.log('embedded builtins', builtins.length, 'seeds', seeds.length, 'Code.gs', gs.length)
