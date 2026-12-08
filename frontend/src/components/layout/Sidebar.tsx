import { NavLink } from 'react-router-dom'
import {
  FilePlus2,
  Files,
  Truck,
} from 'lucide-react'

const navigation = [
  {
    name: 'Add Invoice',
    path: '/',
    icon: FilePlus2,
  },
  {
    name: 'Invoices',
    path: '/invoices',
    icon: Files,
  },
]

export default function Sidebar() {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex-col">
        <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-100">
          <div className="bg-blue-600 text-white p-2 rounded-xl">
            <Truck size={23} />
          </div>
          <div>
            <h1 className="font-bold text-lg"> Shri Ganesh Transport</h1>
            <p className="text-xs text-slate-500">Billing Management</p>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 flex justify-around p-3">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-xs font-medium ${
                isActive ? 'text-blue-600' : 'text-slate-500'
              }`
            }
          >
            <Icon size={22} />
            {name}
          </NavLink>
        ))}
      </nav>
    </>
  )
}