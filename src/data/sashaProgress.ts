import type { Workout } from '../types'

export interface SashaSeed {
  version: 1
  activeProgramId: string
  workouts: Workout[]
  jumpLogs: []
  bodyWeight: []
}

/** Прогресс Саши из Тренировки.xlsx */
export const SASHA_PROGRESS: SashaSeed = {
  "version": 1,
  "activeProgramId": "sasha-cookie",
  "workouts": [
    {
      "id": "w_5d46b421",
      "date": "2026-11-26",
      "title": "Саша: День 2 — Full body (спина)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d2",
      "exercises": [
        {
          "id": "we_458aaa8f",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_4646f4c5",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_d608a176",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_40a4f755",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e808614f",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_d2efd12b",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_f0294ca5",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_c0b28b8f",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_31f299de",
          "exerciseId": "db-row",
          "sets": [
            {
              "id": "s_ef8a31b3",
              "reps": 14,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_b0fda920",
              "reps": 14,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3b498a35",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_c93eff1e",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_75322453",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_b0fad7e5",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_5f15d559",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_5a5d6ac3",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_966d4f6a",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_b4c165a1",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_1cb7c061",
          "exerciseId": "lateral-raise-seated",
          "sets": [
            {
              "id": "s_cc06876d",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_e6975cf0",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_f4705918",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_603bf29d",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_55f15244",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            },
            {
              "id": "s_a9dfd15d",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            },
            {
              "id": "s_7535a8b4",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_04393967",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_8c795f1b",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_2480f77d",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_b9e643cd",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_58a02a73",
          "exerciseId": "hammer-curl",
          "sets": [
            {
              "id": "s_1ffe1622",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            },
            {
              "id": "s_e05d97d3",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_2b7c054b",
      "date": "2026-11-24",
      "title": "Саша: День 1 — Full body (грудь)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d1",
      "exercises": [
        {
          "id": "we_06b48fb4",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_368c262d",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_e52d7a4a",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_86986ed5",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4c19518a",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_f354cacf",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_1cf5e0a7",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_3d58a37b",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3ba9101e",
          "exerciseId": "lat-pulldown-neutral",
          "sets": [
            {
              "id": "s_088846d6",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_b6d13cbf",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_f22a7e7b",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_f59bd68e",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_83d1be16",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_bb86ec21",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_45f7be92",
              "reps": 12,
              "weight": 55.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_c6555cb2",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_75fd94e9",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            },
            {
              "id": "s_c8ca6166",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            },
            {
              "id": "s_d7ac88c4",
              "reps": 12,
              "weight": 120.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3d652a69",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_55a6f5ee",
              "reps": 12,
              "weight": 22.5,
              "completed": true
            },
            {
              "id": "s_81c8ddb1",
              "reps": 12,
              "weight": 22.5,
              "completed": true
            },
            {
              "id": "s_9da48879",
              "reps": 12,
              "weight": 22.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_fb4e9670",
          "exerciseId": "bicep-curl",
          "sets": [
            {
              "id": "s_d0b2ba74",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_5c6fd7c1",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_660fe88d",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_25542be4",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_5f746275",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_6e393772",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_20bc17b5",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_7c1c0aa8",
      "date": "2026-11-21",
      "title": "Саша: День 3 — Full body (ноги)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d3",
      "exercises": [
        {
          "id": "we_b45e6599",
          "exerciseId": "squat",
          "sets": [
            {
              "id": "s_95a63e9b",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_576372f7",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_5efd91e7",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_74511995",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            },
            {
              "id": "s_27a4d82f",
              "reps": 8,
              "weight": 70.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_90bed96a",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_78a05cb9",
              "reps": 10,
              "weight": 80.0,
              "completed": true
            },
            {
              "id": "s_1969ab02",
              "reps": 10,
              "weight": 80.0,
              "completed": true
            },
            {
              "id": "s_17e7c2d1",
              "reps": 10,
              "weight": 80.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4c10e914",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_195d7e18",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_eee7048e",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_4dc4eb55",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_746aeb36",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_5ecc7b3b",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_fb2d2929",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_bcb0375c",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_66f7162a",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_56767cf6",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_8689f101",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_9fbd6843",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3327b673",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_7d6ca364",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_8b1ffb3f",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_11ef0dd2",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_bb1111d6",
          "exerciseId": "cable-curl",
          "sets": [
            {
              "id": "s_5b5db6c0",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_dc6c7d8b",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_7a535b3e",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3bd7467b",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_622c0758",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_ca6b0b3b",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            },
            {
              "id": "s_b571764e",
              "reps": 12,
              "weight": 25.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e9d715e9",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_65433b6b",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_a8a985ab",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_bc352f25",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_ede0bd97",
      "date": "2026-11-19",
      "title": "Саша: День 2 — Full body (спина)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d2",
      "exercises": [
        {
          "id": "we_85dba22f",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_5eeb1737",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_1a62710a",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_5e36bd60",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_cadc4559",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_7ec3b375",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_c13f699f",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_f4fc7990",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_a726a190",
          "exerciseId": "db-row",
          "sets": [
            {
              "id": "s_cbd26a26",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            },
            {
              "id": "s_2e948f4b",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            },
            {
              "id": "s_de4e697f",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3ab2a0ff",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_43a8dcfb",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_1b38e6e0",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_1dff8c2f",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_a411833c",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_a4576fe4",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_057d5897",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_bb03e8bf",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_d17ffcec",
          "exerciseId": "lateral-raise-seated",
          "sets": [
            {
              "id": "s_50a1ea57",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            },
            {
              "id": "s_5721b799",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            },
            {
              "id": "s_76000388",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_bf8c87b8",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_83dfc4c8",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            },
            {
              "id": "s_8e1f1ef0",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            },
            {
              "id": "s_d67335be",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_39e81df2",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_74450bd0",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_e6d9590f",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_b9c44893",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e25949b8",
          "exerciseId": "hammer-curl",
          "sets": [
            {
              "id": "s_ac4d8974",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            },
            {
              "id": "s_538abab3",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_14da6f1b",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_04b8b8e7",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_1233bd5a",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_bf38761e",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_5d5ac4c6",
      "date": "2026-11-17",
      "title": "Саша: День 1 — Full body (грудь)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d1",
      "exercises": [
        {
          "id": "we_158e0614",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_e6737083",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_bd54a161",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_08c95734",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_47f8a792",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_1d169db0",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_12938a4c",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_4dfb2f58",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_00a5dee1",
          "exerciseId": "lat-pulldown-neutral",
          "sets": [
            {
              "id": "s_2f982fbd",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_0c2bf5a6",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_171c8b2b",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_d14d880c",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_455f68e3",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_fc2a209a",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_cd8472a9",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_5e9ce5fa",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_0a13af54",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            },
            {
              "id": "s_e81c0a49",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            },
            {
              "id": "s_93b4240b",
              "reps": 12,
              "weight": 100.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_1d66d139",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_45ffcb75",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_2e6a22c1",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_26e4740a",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_1e9b5ae2",
          "exerciseId": "bicep-curl",
          "sets": [
            {
              "id": "s_62fbcfc6",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            },
            {
              "id": "s_16cdaf07",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            },
            {
              "id": "s_199711f7",
              "reps": 12,
              "weight": 12.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_a0dfe6bd",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_c31ed2b7",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_f0232a87",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_0d0950c5",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b976ac2d",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_6d8dc678",
              "reps": 20,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_e7128b71",
              "reps": 20,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_52acee29",
              "reps": 20,
              "weight": 10.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_40cc12bc",
      "date": "2026-11-14",
      "title": "Саша: День 3 — Full body (ноги)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d3",
      "exercises": [
        {
          "id": "we_6438bbaa",
          "exerciseId": "squat",
          "sets": [
            {
              "id": "s_eb9a5d52",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_f644af8d",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_bf299392",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_98502b2f",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_c1c15a6a",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_fb1ab1c5",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_c51c182e",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_9cd4a41e",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b65b0222",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_e8460db5",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_1efb14ab",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_f4004ee1",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_885ea909",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_b9857c21",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_20d87474",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_613b4cef",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_0c6604fc",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_e6226e9f",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_bdb48e1f",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_eaa219c8",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_76fc5877",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_a6e7d0a2",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_6b631878",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_05dd8f17",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_dc12431b",
          "exerciseId": "cable-curl",
          "sets": [
            {
              "id": "s_cc99e236",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_872abc76",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_f9a9dad6",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_6e61a41c",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_a587cac8",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_91aadc34",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_74f59c3a",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_834029b8",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_36c5258e",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_fc11f1f2",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_b92bef13",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_ab7a691c",
      "date": "2026-11-12",
      "title": "Саша: День 2 — Full body (спина)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d2",
      "exercises": [
        {
          "id": "we_9e208b83",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_9d5e76c8",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_8234660a",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_f371875c",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_fb246850",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_788c021e",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_38a510a2",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            },
            {
              "id": "s_cccb8ed6",
              "reps": 12,
              "weight": 45.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_a3f6031c",
          "exerciseId": "db-row",
          "sets": [
            {
              "id": "s_f36bba5e",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            },
            {
              "id": "s_0febf17f",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            },
            {
              "id": "s_82897c88",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e6d1fead",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_5e8a4488",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_ce36d880",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            },
            {
              "id": "s_8da25c65",
              "reps": 12,
              "weight": 50.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_d17a5186",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_8c281e2a",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            },
            {
              "id": "s_ea5c0f84",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            },
            {
              "id": "s_069c1928",
              "reps": 12,
              "weight": 15.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b77232ba",
          "exerciseId": "lateral-raise-seated",
          "sets": [
            {
              "id": "s_c52734d1",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            },
            {
              "id": "s_545edf2c",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            },
            {
              "id": "s_31a6bef3",
              "reps": 12,
              "weight": 9.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_da10de18",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_78b617d0",
              "reps": 12,
              "weight": 80.0,
              "completed": true
            },
            {
              "id": "s_edfcce3b",
              "reps": 12,
              "weight": 80.0,
              "completed": true
            },
            {
              "id": "s_2f705d46",
              "reps": 12,
              "weight": 80.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_63388305",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_57ec931d",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_1a880188",
              "reps": 10,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_48e6ea8f",
          "exerciseId": "hammer-curl",
          "sets": [
            {
              "id": "s_66ee533f",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_a7edc19c",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_309697c7",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_af30e438",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_d1aa7314",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_ba04376d",
              "reps": 16,
              "weight": 10.0,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_4b2c51a8",
      "date": "2026-11-10",
      "title": "Саша: День 1 — Full body (грудь)",
      "programId": "sasha-cookie",
      "programDayId": "sasha-d1",
      "exercises": [
        {
          "id": "we_fcc80504",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_6cfe0500",
              "reps": 8,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_e01d4472",
              "reps": 8,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_02c7e105",
              "reps": 8,
              "weight": 55.0,
              "completed": true
            },
            {
              "id": "s_5dfa8559",
              "reps": 8,
              "weight": 55.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_ad2a8c9c",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_a9a2bea1",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_d6e4d40c",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_4f15f90c",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_0153a49b",
          "exerciseId": "lat-pulldown-neutral",
          "sets": [
            {
              "id": "s_4b8a6452",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_00b8ec3f",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_8f04d225",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b1bf1454",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_24a5e779",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_731761a8",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            },
            {
              "id": "s_655b2935",
              "reps": 12,
              "weight": 40.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b12121a1",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_56fcb0c2",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_d1933756",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            },
            {
              "id": "s_ef567679",
              "reps": 12,
              "weight": 60.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_08f7d4d1",
          "exerciseId": "rdl",
          "sets": [
            {
              "id": "s_06609fcd",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_1d55afbc",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            },
            {
              "id": "s_d89e8e91",
              "reps": 12,
              "weight": 20.0,
              "completed": true
            }
          ],
          "notes": "вес сгибание ног"
        },
        {
          "id": "we_422ac4e3",
          "exerciseId": "bicep-curl",
          "sets": [
            {
              "id": "s_4356d703",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_db99a9c5",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            },
            {
              "id": "s_a7c1dcfb",
              "reps": 12,
              "weight": 10.0,
              "completed": true
            }
          ]
        },
        {
          "id": "we_fb020fc6",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_67c71c47",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_17ffb960",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_d67493ec",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_fab375b8",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_a3e590dc",
              "reps": 16,
              "weight": 5.0,
              "completed": true
            },
            {
              "id": "s_bcc85f2c",
              "reps": 16,
              "weight": 5.0,
              "completed": true
            },
            {
              "id": "s_f918f43d",
              "reps": 16,
              "weight": 5.0,
              "completed": true
            }
          ]
        }
      ],
      "notes": "румынская тяга: вес сгибание ног"
    }
  ],
  "jumpLogs": [],
  "bodyWeight": []
}
