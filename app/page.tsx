'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { mockContacts, mockSessions } from '@/lib/mockData'
import { Contact, Session } from '@/types'
import Stats from '@/components/Stats'
import Filters from '@/components/Filters'
import Tabs from '@/components/Tabs'
import ContactsTable from '@/components/ContactsTable'
import SessionsTable from '@/components/SessionsTable'
import HistoryModal from '@/components/HistoryModal'
import ContactModal from '@/components/ContactModal'

export default function Dashboard() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'contacts' | 'sessions'>('contacts')
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [useMockData, setUseMockData] = useState(false)

  async function fetchData() {
    setLoading(true)
    
    try {
      const [contactsRes, sessionsRes] = await Promise.all([
        supabase.from('contacts').select('*').order('created_at', { ascending: false }),
        supabase.from('sessions').select('*').order('updated_at', { ascending: false })
      ])
      
      if (contactsRes.data && contactsRes.data.length > 0) {
        setContacts(contactsRes.data)
        setUseMockData(false)
      } else {
        setContacts(mockContacts)
        setUseMockData(true)
      }
      
      if (sessionsRes.data && sessionsRes.data.length > 0) {
        setSessions(sessionsRes.data)
      } else {
        setSessions(mockSessions)
        setUseMockData(true)
      }
    } catch (error) {
      console.log('Using mock data for demo')
      setContacts(mockContacts)
      setSessions(mockSessions)
      setUseMockData(true)
    }
    
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = 
      contact.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone?.includes(searchTerm) ||
      contact.email?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDate = !dateFilter || 
      new Date(contact.created_at).toISOString().split('T')[0] === dateFilter
    
    return matchesSearch && matchesDate
  })

  const filteredSessions = sessions.filter((session) => {
    const matchesSearch = session.phone?.includes(searchTerm)
    
    const matchesDate = !dateFilter || 
      new Date(session.updated_at).toISOString().split('T')[0] === dateFilter
    
    return matchesSearch && matchesDate
  })

  const totalMessages = sessions.reduce((acc, s) => acc + (s.history?.length || 0), 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="animate-pulse text-xl">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-slate-900 border-b border-slate-800 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            🏠 Dashboard Inmobiliaria AI
          </h1>
          {useMockData && (
            <span className="px-3 py-1 text-xs bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/30">
              Demo Mode
            </span>
          )}
        </div>
        <p className="text-slate-400 text-sm mt-1">
          AI Agent Analytics - Lead Qualification & Session Tracking
        </p>
      </header>

      <div className="p-6">
        <Stats 
          totalContacts={contacts.length}
          totalSessions={sessions.length}
          totalMessages={totalMessages}
        />

        <Filters 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
        />

        <Tabs 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          contactsCount={filteredContacts.length}
          sessionsCount={filteredSessions.length}
        />

        {activeTab === 'contacts' && (
          <ContactsTable 
            contacts={filteredContacts}
            onSelectContact={setSelectedContact}
          />
        )}

        {activeTab === 'sessions' && (
          <SessionsTable 
            sessions={filteredSessions}
            onSelectSession={setSelectedSession}
          />
        )}
      </div>

      {selectedSession && (
        <HistoryModal 
          session={selectedSession}
          onClose={() => setSelectedSession(null)}
        />
      )}

      {selectedContact && (
        <ContactModal 
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
        />
      )}
    </div>
  )
}
