import { User, Phone, Mail, DollarSign } from 'lucide-react'
import { Contact } from '@/types'

interface ContactsTableProps {
  contacts: Contact[]
  onSelectContact: (contact: Contact) => void
}

export default function ContactsTable({ contacts, onSelectContact }: ContactsTableProps) {
  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
      <table className="w-full">
        <thead className="bg-slate-800">
          <tr>
            <th className="p-4 text-left text-slate-400 font-medium">Nombre</th>
            <th className="p-4 text-left text-slate-400 font-medium">Teléfono</th>
            <th className="p-4 text-left text-slate-400 font-medium">Email</th>
            <th className="p-4 text-left text-slate-400 font-medium">Necesidad</th>
            <th className="p-4 text-left text-slate-400 font-medium">Presupuesto</th>
            <th className="p-4 text-left text-slate-400 font-medium">Fecha</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr 
              key={contact.id} 
              className="border-t border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors"
              onClick={() => onSelectContact(contact)}
            >
              <td className="p-4 flex items-center gap-2">
                <User className="w-4 h-4 text-slate-500" />
                {contact.name || '-'}
              </td>
              <td className="p-4">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-500" />
                  {contact.phone || '-'}
                </span>
              </td>
              <td className="p-4">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  {contact.email || '-'}
                </span>
              </td>
              <td className="p-4">{contact.bant_need || '-'}</td>
              <td className="p-4">
                <span className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  {contact.bant_budget || '-'}
                </span>
              </td>
              <td className="p-4 text-slate-400">{new Date(contact.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}