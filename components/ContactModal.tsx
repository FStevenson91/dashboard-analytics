import { X, User, Phone, Mail, CheckCircle, Clock, DollarSign } from 'lucide-react'
import { Contact } from '@/types'

interface ContactModalProps {
  contact: Contact
  onClose: () => void
}

export default function ContactModal({ contact, onClose }: ContactModalProps) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-xl w-full max-w-lg shadow-2xl border border-slate-800">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            {contact.name}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 hover:bg-slate-700 rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800 p-3 rounded-lg">
              <p className="text-slate-400 text-sm flex items-center gap-1">
                <Phone className="w-4 h-4" /> Teléfono
              </p>
              <p className="mt-1">{contact.phone || '-'}</p>
            </div>
            <div className="bg-slate-800 p-3 rounded-lg">
              <p className="text-slate-400 text-sm flex items-center gap-1">
                <Mail className="w-4 h-4" /> Email
              </p>
              <p className="mt-1">{contact.email || '-'}</p>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-4">
            <h3 className="font-bold mb-3 text-blue-400 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" /> Información BANT
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800 p-3 rounded-lg">
                <p className="text-slate-400 text-sm">Necesidad</p>
                <p className="mt-1">{contact.bant_need || '-'}</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <p className="text-slate-400 text-sm flex items-center gap-1">
                  <Clock className="w-4 h-4" /> Timeline
                </p>
                <p className="mt-1">{contact.bant_timeline || '-'}</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <p className="text-slate-400 text-sm flex items-center gap-1">
                  <DollarSign className="w-4 h-4" /> Presupuesto
                </p>
                <p className="mt-1">{contact.bant_budget || '-'}</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg">
                <p className="text-slate-400 text-sm">Autoridad</p>
                <p className="mt-1">{contact.bant_authority || '-'}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 flex justify-between text-sm text-slate-400">
            <span>Status: {contact.status || '-'}</span>
            <span>Creado: {new Date(contact.created_at).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}