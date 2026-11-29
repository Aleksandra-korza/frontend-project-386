import path from 'node:path'
import { buildApp } from './app.ts'
import { DEMO_MEETING_TYPES } from './demo-data.ts'
import { registerShutdown } from './shutdown.ts'
import { resolveStaticDir } from './static-dir.ts'
import { createStore } from './store.ts'

const port = Number(process.env.PORT ?? 4000)
const host = process.env.HOST ?? '127.0.0.1'

const app = buildApp({
  logger: true,
  store: createStore({ meetingTypes: DEMO_MEETING_TYPES }),
  staticDir: resolveStaticDir({
    nodeEnv: process.env.NODE_ENV,
    staticDirEnv: process.env.STATIC_DIR,
    defaultDir: path.join(import.meta.dirname, '../../frontend/dist'),
  }),
})

registerShutdown(app, process)

try {
  await app.listen({ port, host })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
