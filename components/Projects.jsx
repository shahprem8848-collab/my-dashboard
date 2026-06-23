const projects = [
  { name: 'Develop API Endpoints', due: 'Nov 26, 2024', color: 'bg-blue-500' },
  { name: 'Onboarding Flow', due: 'Nov 28, 2024', color: 'bg-green-500' },
  { name: 'Build Dashboard', due: 'Nov 30, 2024', color: 'bg-purple-500' },
  { name: 'Optimize Page Load', due: 'Dec 5, 2024', color: 'bg-yellow-500' },
  { name: 'Cross-Browser Testing', due: 'Dec 6, 2024', color: 'bg-pink-500' },
]

export default function Projects() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-gray-900">Project</h2>
        <button className="text-xs border border-gray-300 px-3 py-1 rounded-full text-gray-600 hover:bg-gray-50">+ New</button>
      </div>
      <ul className="space-y-3">
        {projects.map((p) => (
          <li key={p.name} className="flex items-center gap-3">
            <div className={`w-6 h-6 rounded-full ${p.color} flex-shrink-0`} />
            <div>
              <p className="text-sm font-medium text-gray-800">{p.name}</p>
              <p className="text-xs text-gray-400">Due date: {p.due}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}