export default function Reminders() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 h-full">
      <h2 className="text-base font-bold text-gray-900 mb-4">Reminders</h2>
      <h3 className="text-lg font-bold text-gray-900 mb-1">Meeting with Arc Company</h3>
      <p className="text-sm text-gray-400 mb-4">Time : 02.00 pm - 04.00 pm</p>
      <button className="w-full bg-green-700 text-white py-3 rounded-xl text-sm font-semibold hover:bg-green-800 transition flex items-center justify-center gap-2">
        <span>📹</span> Start Meeting
      </button>
    </div>
  )
}