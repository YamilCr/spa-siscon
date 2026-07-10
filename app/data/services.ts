import type { Service } from '~/types/content'
import { mediaAssets } from './media'

export const services: Service[] = [
  {
    title: 'Electricidad BT y MT',
    slug: 'electricidad-bt-mt',
    summary:
      'Proyectos electricos para instalaciones industriales, potencia en baja y media tension, tableros, subestaciones, iluminacion industrial y sistemas de proteccion.',
    category: 'Electricidad',
    capabilities: [
      'Instalaciones electricas de baja y media tension',
      'Sistemas estancos antiexplosivos para entornos de riesgo',
      'Subestaciones transformadoras, tableros, CCM, iluminacion industrial y PAT',
    ],
    benefits: ['Operacion electrica segura', 'Cumplimiento normativo', 'Continuidad de planta'],
    media: mediaAssets.serviceElectro,
    featured: true,
    order: 1,
  },
  {
    title: 'Soldadura y estructuras',
    slug: 'soldadura-estructuras',
    summary:
      'Servicios de soldadura industrial para lineas de acero, adecuaciones mecanicas y estructuras metalicas livianas o pesadas, con procedimientos certificados.',
    category: 'Mecanica',
    capabilities: [
      'Construccion y montaje de lineas de acero soldadas',
      'Adecuaciones mecanicas en equipos de superficie',
      'Estructuras metalicas bajo criterios ASME IX, API 1104 y AWS D1.1',
    ],
    benefits: ['Resistencia y trazabilidad', 'Calidad de union controlada', 'Respuesta en campo'],
    media: mediaAssets.servicePiping,
    featured: true,
    order: 2,
  },
  {
    title: 'Obras civiles industriales',
    slug: 'obras-civiles-industriales',
    summary:
      'Ejecucion de plateas, bases, camaras, columnas, vigas, salas de operaciones y cercos perimetrales para infraestructura industrial.',
    category: 'Obra civil',
    capabilities: [
      'Plateas y bases de hormigon armado',
      'Camaras, columnas y vigas adaptadas a cada instalacion',
      'Salas de operaciones y cercos perimetrales para campamentos y plantas',
    ],
    benefits: ['Infraestructura segura', 'Orden constructivo', 'Soporte para operaciones industriales'],
    media: mediaAssets.serviceCivil,
    featured: true,
    order: 3,
  },
  {
    title: 'Instrumentacion',
    slug: 'instrumentacion',
    summary:
      'Provision, montaje, configuracion y calibracion de instrumentos para medicion de presion, temperatura, nivel y caudal en procesos industriales.',
    category: 'Instrumentacion',
    capabilities: [
      'Montaje y conexionado de instrumentos de proceso',
      'Configuracion y calibracion en campo',
      'Medicion de presion, temperatura, nivel y caudal',
    ],
    benefits: ['Medicion confiable', 'Precision operativa', 'Integracion con sistemas de control'],
    media: mediaAssets.serviceInstrumentation,
    featured: true,
    order: 4,
  },
  {
    title: 'Control y telesupervision',
    slug: 'control-telesupervision',
    summary:
      'Diseno, provision y montaje de sistemas de control, telemetria y monitoreo remoto para optimizar operaciones industriales en tiempo real.',
    category: 'Automatizacion',
    capabilities: [
      'Sistemas de control y telemetria',
      'PLC, RTU y arquitectura SCADA',
      'Monitoreo, supervision y operacion remota',
    ],
    benefits: ['Mayor control operativo', 'Datos en tiempo real', 'Base para mejora de procesos'],
    media: mediaAssets.serviceAutomation,
    featured: true,
    order: 5,
  },
  {
    title: 'Provision de equipos',
    slug: 'provision-equipos',
    summary:
      'Suministro de tableros, variadores, instrumentacion, valvulas, placas, HMI y sistemas SCADA para proyectos de Oil & Gas, mineria y energia.',
    category: 'Suministros',
    capabilities: [
      'Tableros de potencia y comando, CCM, variadores y arrancadores suaves',
      'Sensores y controladores de presion, temperatura, nivel y caudal',
      'Valvulas ON-OFF y modulantes, placas electronicas, HMI y SCADA',
    ],
    benefits: ['Menos dispersion de proveedores', 'Compatibilidad tecnica', 'Disponibilidad para obra'],
    media: mediaAssets.serviceMaintenance,
    featured: true,
    order: 6,
  },
  {
    title: 'Georradar y deteccion',
    slug: 'georradar-deteccion',
    summary:
      'Deteccion de interferencias subterraneas antes de excavar, incluyendo tuberias no conductoras, fibra optica y otros activos bajo tierra.',
    category: 'Relevamiento',
    capabilities: [
      'Deteccion con radar Leica DS2000',
      'Lecturas en tiempo real de posicion y profundidad',
      'Identificacion de amenazas potenciales antes de iniciar excavaciones',
    ],
    benefits: ['Menor riesgo de roturas', 'Excavaciones mas seguras', 'Planificacion con informacion precisa'],
    media: mediaAssets.serviceEnergy,
    featured: true,
    order: 7,
  },
]
