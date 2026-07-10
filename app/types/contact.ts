export interface ContactSubmission {
  name: string
  company: string
  email: string
  phone: string
  serviceType: string
  location: string
  timeline: string
  message: string
  website?: string
}

export interface ContactResponse {
  ok: boolean
  message: string
  submissionId?: string
  fieldErrors?: Partial<Record<keyof ContactSubmission, string[]>>
}
