const stats = [
  { label: 'Total Projects', value: '24', note: 'Increased from last month', green: true },
  { label: 'Ended Projects', value: '10', note: 'Increased from last month' },
  { label: 'Running Projects', value: '12', note: 'Increased from last month' },
  { label: 'Pending Project', value: '2', note: 'On Discuss' },
]

export default function StatsRow() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className={`rounded-2xl p-5 ${stat.green ? 'bg-green-700 text-white' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center justify-between mb-3">
            <p className={`text-sm font-medium ${stat.green ? 'text-green-100' : 'text-gray-600'}`}>{stat.label}</p>
            <span className={`text-xs border rounded-full w-7 h-7 flex items-center justify-center ${stat.green ? 'border-green-400 text-green-100' : 'border-gray-300 text-gray-400'}`}>↗</span>
          </div>
          <p className={`text-4xl font-bold mb-2 ${stat.green ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
          <p className={`text-xs ${stat.green ? 'text-green-200' : 'text-gray-400'}`}>↑ {stat.note}</p>
        </div>
      ))}
    </div>
  )
}