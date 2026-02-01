import { X, MessageSquare, User } from 'lucide-react'
import { Session } from '@/types'

interface HistoryModalProps {
  session: Session
  onClose: () => void
}

export default function HistoryModal({ session, onClose }: HistoryModalProps) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl border border-slate-800">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-400" />
            Historial: {session.phone}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 hover:bg-slate-700 rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {session.history?.map((msg, i) => (
            <div
              key={i}
              className={`mb-3 p-4 rounded-xl ${
                msg.role === 'user'
                  ? 'bg-blue-600/20 ml-8 border border-blue-600/30'
                  : 'bg-slate-800 mr-8 border border-slate-700'
              }`}
            >
              <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
                {msg.role === 'user' ? <User className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                {msg.role === 'user' ? 'Usuario' : 'Agente'}
              </p>
              <p className="text-slate-200">{msg.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}