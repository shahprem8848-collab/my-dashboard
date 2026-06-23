export default function TimeTracker() {
  return (
    <div className="bg-gray-900 rounded-2xl p-5 text-white">
      <h2 className="text-sm font-semibold text-gray-300 mb-3">Time Tracker</h2>
      <p className="text-4xl font-bold text-white mb-4 tracking-widest">01:24:08</p>
      <div className="flex gap-3">
        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-800 hover:bg-gray-100 transition">⏸</button>
        <button className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition">⏹</button>
      </div>
    </div>
  )
}