import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <Sidebar />

      <main className="md:ml-64 min-h-screen pb-24 md:pb-8">
        <Outlet />
      </main>
    </div>
  )
}