import { Contact, Session } from '@/types'

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    phone: '+56912345678',
    email: 'carlos.mendoza@email.com',
    bant_budget: '$150,000 - $200,000 USD',
    bant_authority: 'Decision maker',
    bant_need: 'Looking for 3-bedroom apartment in Las Condes',
    bant_timeline: '2-3 months',
    status: 'qualified',
    created_at: '2025-01-28T10:30:00Z'
  },
  {
    id: '2',
    name: 'María González',
    phone: '+56987654321',
    email: 'maria.gonzalez@email.com',
    bant_budget: '$80,000 - $120,000 USD',
    bant_authority: 'Needs to consult with partner',
    bant_need: 'First home, 2 bedrooms, Ñuñoa or Providencia',
    bant_timeline: '6 months',
    status: 'follow_up',
    created_at: '2025-01-27T15:45:00Z'
  },
  {
    id: '3',
    name: 'Roberto Silva',
    phone: '+56955555555',
    email: 'roberto.silva@email.com',
    bant_budget: '$300,000+ USD',
    bant_authority: 'Decision maker',
    bant_need: 'Investment property, rental income',
    bant_timeline: 'Immediate',
    status: 'qualified',
    created_at: '2025-01-26T09:15:00Z'
  },
  {
    id: '4',
    name: 'Ana Torres',
    phone: '+56944444444',
    email: 'ana.torres@email.com',
    bant_budget: 'Not defined',
    bant_authority: 'Just researching',
    bant_need: 'General information about the market',
    bant_timeline: 'No urgency',
    status: 'cold',
    created_at: '2025-01-25T14:20:00Z'
  },
  {
    id: '5',
    name: 'Diego Fernández',
    phone: '+56933333333',
    email: 'diego.fernandez@email.com',
    bant_budget: '$200,000 - $250,000 USD',
    bant_authority: 'Decision maker',
    bant_need: 'House with garden, La Reina or Peñalolén',
    bant_timeline: '1 month',
    status: 'hot',
    created_at: '2025-01-28T08:00:00Z'
  }
]

export const mockSessions: Session[] = [
  {
    id: 'session-1',
    phone: '+56912345678',
    created_at: '2025-01-28T10:30:00Z',
    updated_at: '2025-01-28T10:45:00Z',
    history: [
      { role: 'user', content: 'Hola, busco un departamento en Las Condes' },
      { role: 'assistant', content: '¡Hola! Con gusto te ayudo. ¿Cuántas habitaciones necesitas y cuál es tu presupuesto aproximado?' },
      { role: 'user', content: '3 habitaciones, entre 150 y 200 mil dólares' },
      { role: 'assistant', content: 'Excelente, tenemos varias opciones en ese rango. ¿Eres tú quien toma la decisión de compra?' },
      { role: 'user', content: 'Sí, soy yo' },
      { role: 'assistant', content: '¿En qué plazo te gustaría concretar la compra?' },
      { role: 'user', content: 'En los próximos 2-3 meses idealmente' },
      { role: 'assistant', content: 'Perfecto Carlos, te he registrado como lead calificado. Un asesor se pondrá en contacto contigo pronto.' }
    ]
  },
  {
    id: 'session-2',
    phone: '+56987654321',
    created_at: '2025-01-27T15:45:00Z',
    updated_at: '2025-01-27T16:10:00Z',
    history: [
      { role: 'user', content: 'Hola! Estoy buscando mi primera vivienda' },
      { role: 'assistant', content: '¡Felicidades por dar ese paso! ¿Qué zona te interesa y cuántas habitaciones necesitas?' },
      { role: 'user', content: 'Ñuñoa o Providencia, 2 habitaciones' },
      { role: 'assistant', content: '¿Cuál es tu presupuesto aproximado?' },
      { role: 'user', content: 'Entre 80 y 120 mil dólares' },
      { role: 'assistant', content: '¿Tomas tú la decisión o necesitas consultar con alguien más?' },
      { role: 'user', content: 'Tengo que verlo con mi pareja' },
      { role: 'assistant', content: 'Entendido. ¿En qué plazo les gustaría comprar?' },
      { role: 'user', content: 'En unos 6 meses más o menos' },
      { role: 'assistant', content: 'Perfecto María, te mantendremos informada sobre propiedades que se ajusten a lo que buscas.' }
    ]
  },
  {
    id: 'session-3',
    phone: '+56955555555',
    created_at: '2025-01-26T09:15:00Z',
    updated_at: '2025-01-26T09:30:00Z',
    history: [
      { role: 'user', content: 'Busco una propiedad para inversión' },
      { role: 'assistant', content: '¡Excelente! ¿Qué tipo de inversión te interesa? ¿Renta o plusvalía?' },
      { role: 'user', content: 'Renta, quiero ingresos mensuales' },
      { role: 'assistant', content: '¿Cuál es tu presupuesto de inversión?' },
      { role: 'user', content: 'Más de 300 mil dólares' },
      { role: 'assistant', content: '¿Cuándo te gustaría concretar la inversión?' },
      { role: 'user', content: 'Lo antes posible, tengo el capital disponible' },
      { role: 'assistant', content: 'Excelente Roberto, eres un lead prioritario. Un asesor de inversiones te contactará hoy mismo.' }
    ]
  },
  {
    id: 'session-4',
    phone: '+56933333333',
    created_at: '2025-01-28T08:00:00Z',
    updated_at: '2025-01-28T08:25:00Z',
    history: [
      { role: 'user', content: 'Hola, necesito una casa con jardín' },
      { role: 'assistant', content: '¡Hola! ¿En qué comuna te gustaría y cuántas habitaciones necesitas?' },
      { role: 'user', content: 'La Reina o Peñalolén, 4 habitaciones' },
      { role: 'assistant', content: '¿Cuál es tu presupuesto?' },
      { role: 'user', content: 'Entre 200 y 250 mil dólares' },
      { role: 'assistant', content: '¿Eres tú quien decide la compra?' },
      { role: 'user', content: 'Sí' },
      { role: 'assistant', content: '¿Para cuándo necesitas la casa?' },
      { role: 'user', content: 'Lo antes posible, en un mes idealmente' },
      { role: 'assistant', content: '¡Diego, tenemos propiedades que podrían interesarte! Un asesor te llamará en las próximas horas.' }
    ]
  }
]
