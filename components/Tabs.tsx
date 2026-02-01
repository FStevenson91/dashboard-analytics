import { Users, MessageSquare } from 'lucide-react'

interface TabsProps {
  activeTab: 'contacts' | 'sessions'
  setActiveTab: (tab: 'contacts' | 'sessions') => void
  contactsCount: number
  sessionsCount: number
}

export default function Tabs({ activeTab, setActiveTab, contactsCount, sessionsCount }: TabsProps) {
  return (
    <div className="flex gap-2 mb-6">
      <button
        onClick={() => setActiveTab('contacts')}
        className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
          activeTab === 'contacts' 
            ? 'bg-blue-600 text-white' 
            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
        }`}
      >
        <Users className="w-5 h-5" />
        Contactos ({contactsCount})
      </button>
      <button
        onClick={() => setActiveTab('sessions')}
        className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
          activeTab === 'sessions' 
            ? 'bg-blue-600 text-white' 
            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
        }`}
      >
        <MessageSquare className="w-5 h-5" />
        Sesiones ({sessionsCount})
      </button>
    </div>
  )
}