import { Phone, Clock, MessageSquare } from 'lucide-react'
import { Session } from '@/types'

interface SessionsTableProps {
  sessions: Session[]
  onSelectSession: (session: Session) => void
}

export default function SessionsTable({ sessions, onSelectSession }: SessionsTableProps) {
  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
      <table className="w-full">
        <thead className="bg-slate-800">
          <tr>
            <th className="p-4 text-left text-slate-400 font-medium">Teléfono</th>
            <th className="p-4 text-left text-slate-400 font-medium">Mensajes</th>
            <th className="p-4 text-left text-slate-400 font-medium">Última actividad</th>
            <th className="p-4 text-left text-slate-400 font-medium">Acción</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id} className="border-t border-slate-800 hover:bg-slate-800/50 transition-colors">
              <td className="p-4">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-500" />
                  {session.phone}
                </span>
              </td>
              <td className="p-4">
                <span className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                  {session.history?.length || 0} mensajes
                </span>
              </td>
              <td className="p-4 text-slate-400">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {new Date(session.updated_at).toLocaleString()}
                </span>
              </td>
              <td className="p-4">
                <button
                  onClick={() => onSelectSession(session)}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Ver historial
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}