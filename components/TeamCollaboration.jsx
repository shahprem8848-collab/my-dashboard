const members = [
  { name: 'Alexandra Deff', task: 'Github Project Repository', status: 'Completed', color: 'bg-pink-300' },
  { name: 'Edwin Adenike', task: 'Integrate User Authentication System', status: 'In Progress', color: 'bg-green-300' },
  { name: 'Isaac Oluwatemilorun', task: 'Develop Search and Filter Functionality', status: 'Pending', color: 'bg-blue-300' },
  { name: 'David Oshodi', task: 'Responsive Layout for Homepage', status: 'In Progress', color: 'bg-orange-300' },
]

const statusColor = {
  'Completed': 'bg-green-100 text-green-700',
  'In Progress': 'bg-yellow-100 text-yellow-700',
  'Pending': 'bg-gray-100 text-gray-600',
}

export default function TeamCollaboration() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-gray-900">Team Collaboration</h2>
        <button className="text-xs border border-gray-300 px-3 py-1 rounded-full text-gray-600 hover:bg-gray-50">+ Add Member</button>
      </div>
      <ul className="space-y-4">
        {members.map((m) => (
          <li key={m.name} className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-full ${m.color} flex-shrink-0 flex items-center justify-center text-xs font-bold text-white`}>{m.name[0]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{m.name}</p>
              <p className="text-xs text-gray-400 truncate">Working on <span className="font-medium text-gray-600">{m.task}</span></p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${statusColor[m.status]}`}>{m.status}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}