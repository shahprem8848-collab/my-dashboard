import Link from 'next/link'

const menuItems = [
  { icon: '▦', label: 'Dashboard', active: true },
  { icon: '✓', label: 'Tasks', badge: '12+' },
  { icon: '📅', label: 'Calendar' },
  { icon: '📊', label: 'Analytics' },
  { icon: '👥', label: 'Team' },
]

const generalItems = [
  { icon: '⚙', label: 'Settings' },
  { icon: '?', label: 'Help' },
  { icon: '↩', label: 'Logout' },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center text-white text-xs font-bold">D</div>
          <span className="text-xl font-bold text-gray-900">Donezo</span>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <p className="text-xs text-gray-400 font-semibold uppercase mb-3">Menu</p>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.label}>
              <a href="#" className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition ${item.active ? 'bg-green-700 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                <span className="flex items-center gap-3">{item.icon} {item.label}</span>
                {item.badge && <span className="bg-green-200 text-green-800 text-xs px-2 py-0.5 rounded-full">{item.badge}</span>}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-400 font-semibold uppercase mt-6 mb-3">General</p>
        <ul className="space-y-1">
          {generalItems.map((item) => (
            <li key={item.label}>
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition">{item.icon} {item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="m-4 bg-gray-900 rounded-2xl p-4 text-white">
        <p className="text-sm font-bold mb-1">Download our Mobile App</p>
        <p className="text-xs text-gray-400 mb-3">Get easy in another way</p>
        <button className="w-full bg-green-700 text-white text-xs font-semibold py-2 rounded-full hover:bg-green-600 transition">Download</button>
      </div>
    </div>
  )
}