import { describe, expect, test } from 'vitest'
import { buildApp } from './app.ts'
import { DEMO_MEETING_TYPES } from './demo-data.ts'
import { createStore } from './store.ts'

describe('демо-типы встреч', () => {
  test('каждый демо-тип принимается API как обычный тип встречи', async () => {
    const app = buildApp()
    for (const meetingType of DEMO_MEETING_TYPES) {
      const response = await app.inject({
        method: 'POST',
        url: '/api/meeting-types',
        payload: meetingType,
      })
      expect(response.statusCode, meetingType.id).toBe(201)
      expect(response.json()).toEqual(meetingType)
    }
    await app.close()
  })

  test('хранилище с демо-типами отдаёт их в каталоге гостя', async () => {
    const app = buildApp({
      store: createStore({ meetingTypes: DEMO_MEETING_TYPES }),
    })
    const response = await app.inject({ url: '/api/meeting-types' })
    expect(response.json()).toEqual(DEMO_MEETING_TYPES)
    await app.close()
  })
})
