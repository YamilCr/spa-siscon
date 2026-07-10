import { contactSubmissionSchema } from '~/utils/contactSchema'
import { createSubmissionId, sendLeadToCrm } from '~/utils/commercialIntegrations'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = contactSubmissionSchema.safeParse(body)

  if (!parsed.success) {
    setResponseStatus(event, 422)

    return {
      ok: false,
      message: 'Revisa los campos marcados.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const submission = parsed.data
  const submissionId = createSubmissionId()

  await sendLeadToCrm(submission, submissionId)

  return {
    ok: true,
    message: 'Consulta recibida. Te contactaremos para revisar el alcance tecnico.',
    submissionId,
  }
})
