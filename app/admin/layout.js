
import RightSidebar from './dashboard/RightSideBar.jsx'

export default function AdminLayout({ children }) {
  return (
    <div className="h-dvh w-full flex overflow-hidden bg-white">

      {/* Permanent Left Sidebar */}
      <RightSidebar />

      {/* Right Side Page Content */}
      <main className="flex-1 min-w-0 min-h-0 h-full overflow-y-auto overflow-x-hidden">
        {children}
      </main>

    </div>
  )
}
