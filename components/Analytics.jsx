const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const heights = [40, 65, 75, 90, 55, 45, 35]
const colors = ['stripe', 'dark', 'light', 'dark', 'stripe', 'stripe', 'stripe']

export default function Analytics() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 h-full">
      <h2 className="text-base font-bold text-gray-900 mb-4">Project Analytics</h2>
      <div className="flex items-end justify-between gap-2 h-36">
        {days.map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-2 flex-1">
            {i === 2 && <span className="text-xs text-gray-500 font-medium">74%</span>}
            {i !== 2 && <span className="text-xs text-transparent">_</span>}
            <div className="w-full rounded-full relative overflow-hidden"
              style={{ height: `${heights[i]}%`, minHeight: '20px',
                background: colors[i] === 'dark' ? '#15803d' : colors[i] === 'light' ? '#4ade80' : 'repeating-linear-gradient(45deg, #d1d5db 0px, #d1d5db 2px, transparent 2px, transparent 6px)'
              }}
            />
            <span className="text-xs text-gray-400">{day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}