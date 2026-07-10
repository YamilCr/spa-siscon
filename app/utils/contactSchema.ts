import { z } from 'zod'

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Ingresa tu nombre.').max(120),
  company: z.string().trim().min(2, 'Ingresa la empresa.').max(160),
  email: z.string().trim().email('Ingresa un email valido.').max(180),
  phone: z.string().trim().min(6, 'Ingresa un telefono valido.').max(60),
  serviceType: z.string().trim().min(2, 'Selecciona un tipo de servicio.').max(120),
  location: z.string().trim().min(2, 'Ingresa la ubicacion.').max(160),
  timeline: z.string().trim().min(2, 'Selecciona la urgencia.').max(120),
  message: z.string().trim().min(10, 'Contanos un poco mas sobre la necesidad.').max(2000),
  website: z.string().trim().max(0).optional(),
})

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>
