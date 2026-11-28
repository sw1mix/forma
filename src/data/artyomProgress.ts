import type { Workout } from '../types'

export interface ArtyomSeed {
  version: 1
  activeProgramId: string
  workouts: Workout[]
  jumpLogs: []
  bodyWeight: []
}

/** История Артёма: те же дни, что у Саши (чуть короче).
 *  Жим 50 · обратные сгибания 50 · тяги 60 · жим ногами 200×11 · бицепс как у Саши.
 *  RDL → сгибания ног, присед Д3 → жим ногами.
 */
export const ARTYOM_PROGRESS: ArtyomSeed = {
  "version": 1,
  "activeProgramId": "artyom-cyber",
  "workouts": [
    {
      "id": "w_83e3e018",
      "date": "2026-11-26",
      "title": "Артём: День 2 — Full body (спина)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d2",
      "exercises": [
        {
          "id": "we_e8797d97",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_796ca0db",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_77ca785a",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_7f093e01",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_68398c1f",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_6275dab3",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_6f55f972",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_118cbd9",
              "reps": 12,
              "weight": 60,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4881f72f",
          "exerciseId": "db-row",
          "sets": [
            {
              "id": "s_e1b89fb",
              "reps": 14,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_7353bdda",
              "reps": 14,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_293063ad",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_d90734c9",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_c29edd8a",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_a9a4f4d7",
              "reps": 12,
              "weight": 55,
              "completed": true
            }
          ]
        },
        {
          "id": "we_efaadbb3",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_6b4fa93f",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_e1c709b2",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_4d7075fd",
              "reps": 12,
              "weight": 25,
              "completed": true
            }
          ]
        },
        {
          "id": "we_6c8d0b5b",
          "exerciseId": "lateral-raise-seated",
          "sets": [
            {
              "id": "s_2cd4d6f",
              "reps": 12,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_d2992682",
              "reps": 12,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_4afd4d5d",
              "reps": 12,
              "weight": 10,
              "completed": true
            }
          ]
        },
        {
          "id": "we_f4d7d22f",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_7868f38b",
              "reps": 11,
              "weight": 200,
              "completed": true
            },
            {
              "id": "s_cd2d5f6c",
              "reps": 11,
              "weight": 200,
              "completed": true
            },
            {
              "id": "s_46d4d80d",
              "reps": 11,
              "weight": 200,
              "completed": true
            }
          ]
        },
        {
          "id": "we_1b600cc8",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_2b1c062c",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_d8ed2a57",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_172aa3a2",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_5958e049",
          "exerciseId": "hammer-curl",
          "sets": [
            {
              "id": "s_cc879d8d",
              "reps": 12,
              "weight": 12,
              "completed": true
            },
            {
              "id": "s_f8be9722",
              "reps": 12,
              "weight": 12,
              "completed": true
            }
          ]
        },
        {
          "id": "we_ee2de9dc",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_156af970",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_166afb03",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_5f658d0b",
      "date": "2026-11-24",
      "title": "Артём: День 1 — Full body (грудь)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d1",
      "exercises": [
        {
          "id": "we_33461359",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_bd3d3545",
              "reps": 8,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_973a921e",
              "reps": 8,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_cf95da2f",
              "reps": 8,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_688ea67b",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_92ef866f",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_96ff2ae0",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_4f036ea1",
              "reps": 12,
              "weight": 55,
              "completed": true
            }
          ]
        },
        {
          "id": "we_6f09c189",
          "exerciseId": "lat-pulldown-neutral",
          "sets": [
            {
              "id": "s_998567ed",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_eb0d5048",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_421765f3",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4e94da25",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_1c4650d1",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_7be2bd78",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_16c7906b",
              "reps": 12,
              "weight": 60,
              "completed": true
            }
          ]
        },
        {
          "id": "we_1f748401",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_bcb2942d",
              "reps": 11,
              "weight": 200,
              "completed": true
            },
            {
              "id": "s_73b1d736",
              "reps": 11,
              "weight": 200,
              "completed": true
            },
            {
              "id": "s_31e0da2b",
              "reps": 11,
              "weight": 200,
              "completed": true
            }
          ]
        },
        {
          "id": "we_49d3930e",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_a9a83d5a",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_6a13ee05",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_5b0d7544",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_902aef11",
          "exerciseId": "bicep-curl",
          "sets": [
            {
              "id": "s_e11bb99d",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_55ee8a34",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            },
            {
              "id": "s_d3eb17cf",
              "reps": 12,
              "weight": 12.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_f02ded02",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_5008dde",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_6008f71",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_3008ab8",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_6d2061fd",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_d4f4c049",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_e6e28428",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_605274bb",
              "reps": 12,
              "weight": 25,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_63e063de",
      "date": "2026-11-21",
      "title": "Артём: День 3 — Full body (ноги)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d3",
      "exercises": [
        {
          "id": "we_d9af5dde",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_5e6a06a2",
              "reps": 12,
              "weight": 180,
              "completed": true
            },
            {
              "id": "s_d16e43dd",
              "reps": 12,
              "weight": 180,
              "completed": true
            },
            {
              "id": "s_32f6396c",
              "reps": 12,
              "weight": 180,
              "completed": true
            },
            {
              "id": "s_609088f",
              "reps": 12,
              "weight": 180,
              "completed": true
            },
            {
              "id": "s_3fb7545e",
              "reps": 12,
              "weight": 180,
              "completed": true
            }
          ]
        },
        {
          "id": "we_c84fd225",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_8f9230a1",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_43e2fde6",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_516c73ab",
              "reps": 12,
              "weight": 45,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4bf1af46",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_20f0222",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            },
            {
              "id": "s_651e8809",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            },
            {
              "id": "s_ac6f2734",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3c3f8b20",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_3decdd04",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_8a21c759",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_2e9f028e",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_8a181828",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_9f497314",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_8315970d",
              "reps": 12,
              "weight": 60,
              "completed": true
            },
            {
              "id": "s_a2a7eca6",
              "reps": 12,
              "weight": 60,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e9850590",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_279ceb14",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_575ecba5",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_7b0c157e",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_ce400174",
          "exerciseId": "cable-curl",
          "sets": [
            {
              "id": "s_9c009120",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_8a6485c5",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_59918db6",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_ed2de849",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_c6e7668d",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_c5e764fa",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_c4e76367",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_16ce6830",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_4f42a574",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_6b9a2f65",
              "reps": 12,
              "weight": 25,
              "completed": true
            },
            {
              "id": "s_3dd270fe",
              "reps": 12,
              "weight": 25,
              "completed": true
            }
          ]
        },
        {
          "id": "we_49d93a56",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_597b428a",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_869f6091",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_8fd59bc",
              "reps": 16,
              "weight": 10,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_f4dfed52",
      "date": "2026-11-19",
      "title": "Артём: День 2 — Full body (спина)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d2",
      "exercises": [
        {
          "id": "we_e2fe880d",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_cb68a009",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_32841978",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_62332bc3",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_4ade4d01",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_e2055b15",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_b0f0a2fc",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_55451bcf",
              "reps": 12,
              "weight": 55,
              "completed": true
            }
          ]
        },
        {
          "id": "we_6c027539",
          "exerciseId": "db-row",
          "sets": [
            {
              "id": "s_fc88936d",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            },
            {
              "id": "s_9015d04",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            },
            {
              "id": "s_5cff3c1b",
              "reps": 12,
              "weight": 17.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_fdbac57f",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_4fd7efeb",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_7d77bd0c",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_d7918e9d",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_b8b0439",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_6bbb8525",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_82dc5450",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_ee1888e7",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_801f0f75",
          "exerciseId": "lateral-raise-seated",
          "sets": [
            {
              "id": "s_941058b9",
              "reps": 12,
              "weight": 9,
              "completed": true
            },
            {
              "id": "s_1f9ff73c",
              "reps": 12,
              "weight": 9,
              "completed": true
            },
            {
              "id": "s_956bb68b",
              "reps": 12,
              "weight": 9,
              "completed": true
            }
          ]
        },
        {
          "id": "we_ef1a9505",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_ea747569",
              "reps": 12,
              "weight": 160,
              "completed": true
            },
            {
              "id": "s_ba218bd2",
              "reps": 12,
              "weight": 160,
              "completed": true
            },
            {
              "id": "s_75088777",
              "reps": 12,
              "weight": 160,
              "completed": true
            }
          ]
        },
        {
          "id": "we_c002fe6a",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_5446633e",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_34dae8b9",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_25d46ff8",
              "reps": 12,
              "weight": 45,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e486292b",
          "exerciseId": "hammer-curl",
          "sets": [
            {
              "id": "s_637ec0ff",
              "reps": 12,
              "weight": 12,
              "completed": true
            },
            {
              "id": "s_3ac84dcc",
              "reps": 12,
              "weight": 12,
              "completed": true
            }
          ]
        },
        {
          "id": "we_7d2af962",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_7942dbe",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_8942f51",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_2cb43809",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_450f0935",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_99f0506e",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_ba6610b7",
              "reps": 16,
              "weight": 10,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_e2a822b9",
      "date": "2026-11-17",
      "title": "Артём: День 1 — Full body (грудь)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d1",
      "exercises": [
        {
          "id": "we_221b6f4b",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_61b10a47",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            },
            {
              "id": "s_9f563c98",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            },
            {
              "id": "s_e82e839d",
              "reps": 10,
              "weight": 47.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_c965eb15",
          "exerciseId": "chest-press-machine",
          "sets": [
            {
              "id": "s_f86d1d01",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_2513a742",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_5fef204f",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_12d58947",
          "exerciseId": "lat-pulldown-neutral",
          "sets": [
            {
              "id": "s_e6d4dad3",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_8707d2b6",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_c69a50cd",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_608fc587",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_2c59486b",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_7e40220a",
              "reps": 12,
              "weight": 55,
              "completed": true
            },
            {
              "id": "s_31d808d1",
              "reps": 12,
              "weight": 55,
              "completed": true
            }
          ]
        },
        {
          "id": "we_2cbff277",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_34ca4103",
              "reps": 12,
              "weight": 160,
              "completed": true
            },
            {
              "id": "s_e3be0d04",
              "reps": 12,
              "weight": 160,
              "completed": true
            },
            {
              "id": "s_6842ae05",
              "reps": 12,
              "weight": 160,
              "completed": true
            }
          ]
        },
        {
          "id": "we_e8176a30",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_c2e06724",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_8e3754af",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_eff333a",
              "reps": 12,
              "weight": 45,
              "completed": true
            }
          ]
        },
        {
          "id": "we_91c8b6db",
          "exerciseId": "bicep-curl",
          "sets": [
            {
              "id": "s_2aa42ba7",
              "reps": 12,
              "weight": 12,
              "completed": true
            },
            {
              "id": "s_140c3f6",
              "reps": 12,
              "weight": 12,
              "completed": true
            },
            {
              "id": "s_83764f55",
              "reps": 12,
              "weight": 12,
              "completed": true
            }
          ]
        },
        {
          "id": "we_7f2afc88",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_e7162144",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_e81622d7",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_e916246a",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_f952584b",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_d02e35d7",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_729fb3ee",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_72ed1715",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_81f14597",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_a90ee1ab",
              "reps": 20,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_abb38cf4",
              "reps": 20,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_19cd5469",
              "reps": 20,
              "weight": 10,
              "completed": true
            }
          ]
        }
      ]
    },
    {
      "id": "w_79422372",
      "date": "2026-11-14",
      "title": "Артём: День 3 — Full body (ноги)",
      "programId": "artyom-cyber",
      "programDayId": "artyom-d3",
      "exercises": [
        {
          "id": "we_f3592eea",
          "exerciseId": "leg-press",
          "sets": [
            {
              "id": "s_6653ab16",
              "reps": 12,
              "weight": 140,
              "completed": true
            },
            {
              "id": "s_76cf03a1",
              "reps": 12,
              "weight": 140,
              "completed": true
            },
            {
              "id": "s_6d95010",
              "reps": 12,
              "weight": 140,
              "completed": true
            }
          ]
        },
        {
          "id": "we_d71f4391",
          "exerciseId": "leg-curl",
          "sets": [
            {
              "id": "s_ef42fe75",
              "reps": 12,
              "weight": 40,
              "completed": true
            },
            {
              "id": "s_eed5560a",
              "reps": 12,
              "weight": 40,
              "completed": true
            },
            {
              "id": "s_6e0d777f",
              "reps": 12,
              "weight": 40,
              "completed": true
            },
            {
              "id": "s_e03c85b4",
              "reps": 12,
              "weight": 40,
              "completed": true
            }
          ]
        },
        {
          "id": "we_2300c2da",
          "exerciseId": "bench",
          "sets": [
            {
              "id": "s_de13a34e",
              "reps": 10,
              "weight": 42.5,
              "completed": true
            },
            {
              "id": "s_6e947b5",
              "reps": 10,
              "weight": 42.5,
              "completed": true
            },
            {
              "id": "s_f228e9d0",
              "reps": 10,
              "weight": 42.5,
              "completed": true
            }
          ]
        },
        {
          "id": "we_66cb1c10",
          "exerciseId": "pec-deck",
          "sets": [
            {
              "id": "s_9c045374",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_2a849589",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_bcb513fe",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_9ec47614",
          "exerciseId": "seated-row",
          "sets": [
            {
              "id": "s_76d6e648",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_eb057de1",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_18a270da",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_2e9051a8",
          "exerciseId": "lat-pulldown",
          "sets": [
            {
              "id": "s_fbd497bc",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_fcca672d",
              "reps": 12,
              "weight": 45,
              "completed": true
            },
            {
              "id": "s_a17ab786",
              "reps": 12,
              "weight": 45,
              "completed": true
            }
          ]
        },
        {
          "id": "we_3b30384",
          "exerciseId": "cable-curl",
          "sets": [
            {
              "id": "s_36ad5db0",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_1c240195",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_fc1274c6",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_822b0141",
          "exerciseId": "reverse-curl",
          "sets": [
            {
              "id": "s_22b4df95",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_21b4de02",
              "reps": 12,
              "weight": 50,
              "completed": true
            },
            {
              "id": "s_20b4dc6f",
              "reps": 12,
              "weight": 50,
              "completed": true
            }
          ]
        },
        {
          "id": "we_34de9338",
          "exerciseId": "triceps-pushdown",
          "sets": [
            {
              "id": "s_c9a5602c",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_e714477d",
              "reps": 12,
              "weight": 20,
              "completed": true
            },
            {
              "id": "s_9b06ca36",
              "reps": 12,
              "weight": 20,
              "completed": true
            }
          ]
        },
        {
          "id": "we_617b854e",
          "exerciseId": "abs",
          "sets": [
            {
              "id": "s_5278d892",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_7f9b6399",
              "reps": 16,
              "weight": 10,
              "completed": true
            },
            {
              "id": "s_7591b124",
              "reps": 16,
              "weight": 10,
              "completed": true
            }
          ]
        }
      ]
    }
  ],
  "jumpLogs": [],
  "bodyWeight": []
}
