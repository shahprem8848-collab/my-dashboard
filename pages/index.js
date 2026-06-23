import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatsRow from '../components/StatsRow'
import Analytics from '../components/Analytics'
import Reminders from '../components/Reminders'
import Projects from '../components/Projects'
import TeamCollaboration from '../components/TeamCollaboration'
import ProjectProgress from '../components/ProjectProgress'
import TimeTracker from '../components/TimeTracker'

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500 text-sm mt-1">Plan, prioritize, and accomplish your tasks with ease.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-800 transition">+ Add Project</button>
              <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition">Import Data</button>
            </div>
          </div>
          <StatsRow />
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="col-span-2"><Analytics /></div>
            <div><Reminders /></div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div><TeamCollaboration /></div>
            <div><ProjectProgress /></div>
            <div className="flex flex-col gap-4">
              <Projects />
              <TimeTracker />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}