/**
 * Host registration for the extra theme pack preference section. The node
 * half owns only the durable settings namespace; every presentation and
 * registry concern lives in the browser half (`./client`).
 */

import type { Context } from '@deepseek-ai/cordis'
import { settingsNamespace } from '@deepseek-ai/dsh-settings'
import { EXTRA_SETTINGS_NAMESPACE, ExtraSettingsSchema } from './extra-settings.ts'

export {
  EXTRA_ACTIVE_FIELD, EXTRA_SETTINGS_NAMESPACE,
  type ExtraSettings,
} from './extra-settings.ts'

/**
 * Register the durable extra theme pack section when the optional settings
 * service is composed.
 * @param ctx - Host context that may acquire the settings service.
 */
export function apply(ctx: Context): void {
  ctx.inject(['settings'], (settingsCtx) => {
    settingsCtx.settings.register(
      settingsNamespace(EXTRA_SETTINGS_NAMESPACE),
      ExtraSettingsSchema,
    )
  })
}
