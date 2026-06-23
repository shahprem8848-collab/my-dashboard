export default function ProjectProgress() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <h2 className="text-base font-bold text-gray-900 mb-4">Project Progress</h2>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-36 h-36">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="100 0" />
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#15803d" strokeWidth="3" strokeDasharray="41 59" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">41%</span>
            <span className="text-xs text-gray-400">Project Ended</span>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-700 inline-block" /> Completed</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> In Progress</span>
        <span className="flex items-center gap-1 border border-dashed border-gray-400 px-1 rounded">Pending</span>
      </div>
    </div>
  )
}