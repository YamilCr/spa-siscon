import type { ContactSubmission } from '~/types/contact'

export const createSubmissionId = () =>
  `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`

export const sendLeadToCrm = async (
  submission: ContactSubmission,
  submissionId: string,
) => {
  const config = useRuntimeConfig()
  const webhookUrl = String(config.crmWebhookUrl || '')

  if (!webhookUrl) {
    console.info('CRM webhook not configured. Lead accepted in mock mode.', {
      company: submission.company,
      serviceType: submission.serviceType,
      submissionId,
    })

    return { delivered: false, provider: 'mock' }
  }

  await $fetch(webhookUrl, {
    method: 'POST',
    body: {
      submissionId,
      ...submission,
    },
  })

  return { delivered: true, provider: 'webhook' }
}
