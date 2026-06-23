export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 w-64">
        <span className="text-gray-400 text-sm">🔍</span>
        <input type="text" placeholder="Search task" className="bg-transparent text-sm text-gray-600 outline-none w-full" />
        <span className="text-xs text-gray-400 border border-gray-300 rounded px-1">⌘F</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-gray-700">✉</button>
        <button className="text-gray-500 hover:text-gray-700">🔔</button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-orange-300 flex items-center justify-center text-sm font-bold text-white">T</div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Totok Michael</p>
            <p className="text-xs text-gray-400">tmichael20@mail.com</p>
          </div>
        </div>
      </div>
    </header>
  )
}