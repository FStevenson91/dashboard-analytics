export interface Contact {
  id: string
  name: string
  phone: string
  email: string
  bant_need: string
  bant_timeline: string
  bant_budget: string
  bant_authority: string
  status: string
  created_at: string
}

export interface Session {
  id: string
  phone: string
  history: Array<{role: string, content: string}>
  created_at: string
  updated_at: string
}