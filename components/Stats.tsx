import { Users, MessageSquare, CheckCircle } from 'lucide-react'

interface StatsProps {
  totalContacts: number
  totalSessions: number
  totalMessages: number
}

export default function Stats({ totalContacts, totalSessions, totalMessages }: StatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-sm">Total Contactos</p>
            <p className="text-3xl font-bold mt-1">{totalContacts}</p>
          </div>
          <Users className="w-12 h-12 text-blue-300 opacity-80" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-200 text-sm">Sesiones Activas</p>
            <p className="text-3xl font-bold mt-1">{totalSessions}</p>
          </div>
          <MessageSquare className="w-12 h-12 text-purple-300 opacity-80" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-green-600 to-green-800 p-6 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-200 text-sm">Mensajes Totales</p>
            <p className="text-3xl font-bold mt-1">{totalMessages}</p>
          </div>
          <CheckCircle className="w-12 h-12 text-green-300 opacity-80" />
        </div>
      </div>
    </div>
  )
}