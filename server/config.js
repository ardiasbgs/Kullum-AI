const provider = (url, key) => ({ url: url || '', key: key || '' });

export function loadConfig(env = process.env) {
  const config = {
    port: Number(env.KULLUM_API_PORT || 8787),
    appOrigin: (env.APP_ORIGIN || 'http://127.0.0.1:5173').replace(/\/$/, ''),
    auth: provider(env.AUTH_PROVIDER_URL, env.AUTH_API_KEY),
    ai: {
      ...provider(env.AI_PROVIDER_URL, env.AI_API_KEY),
      model: env.AI_MODEL || ''
    },
    storage: provider(env.STORAGE_PROVIDER_URL, env.STORAGE_API_KEY),
    payments: {
      ...provider(env.PAYMENT_PROVIDER_URL, env.PAYMENT_API_KEY),
      webhookSecret: env.PAYMENT_WEBHOOK_SECRET || '',
      webhookForwardUrl: env.PAYMENT_WEBHOOK_FORWARD_URL || ''
    },
    gallery: provider(env.GALLERY_PROVIDER_URL, env.GALLERY_API_KEY),
    supportWebhookUrl: env.SUPPORT_WEBHOOK_URL || '',
    supportWhatsappUrl: env.SUPPORT_WHATSAPP_URL || '',
    lessonVideoBaseUrl: env.LESSON_VIDEO_BASE_URL || ''
  };
  return {
    ...config,
    flags: {
      authEnabled: Boolean(config.auth.url && config.auth.key),
      aiEnabled: Boolean(config.ai.url && config.ai.key),
      storageEnabled: Boolean(config.storage.url && config.storage.key),
      paymentsEnabled: Boolean(config.payments.url && config.payments.key),
      galleryEnabled: Boolean(config.gallery.url && config.gallery.key),
      supportEnabled: Boolean(config.supportWebhookUrl)
    }
  };
}

export function toPublicConfig(config) {
  return {
    ...config.flags,
    supportWhatsappUrl: config.supportWhatsappUrl,
    lessonVideoBaseUrl: config.lessonVideoBaseUrl
  };
}
