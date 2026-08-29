/**
 * Host registration for the Rosé Pine theme preference section. The node half
 * owns only the durable settings namespace; every presentation and registry
 * concern lives in the browser half (`./client`).
 */

import type { Context } from '@deepseek-ai/cordis'
import { settingsNamespace } from '@deepseek-ai/dsh-settings'
import { ROSE_PINE_SETTINGS_NAMESPACE, RosePineSettingsSchema } from './rose-pine-settings.ts'

export {
  ROSE_PINE_ACTIVE_FIELD, ROSE_PINE_SETTINGS_NAMESPACE,
  type RosePineSettings,
} from './rose-pine-settings.ts'

/**
 * Register the durable Rosé Pine section when the optional settings service is
 * composed.
 * @param ctx - Host context that may acquire the settings service.
 */
export function apply(ctx: Context): void {
  ctx.inject(['settings'], (settingsCtx) => {
    settingsCtx.settings.register(
      settingsNamespace(ROSE_PINE_SETTINGS_NAMESPACE),
      RosePineSettingsSchema,
    )
  })
}
