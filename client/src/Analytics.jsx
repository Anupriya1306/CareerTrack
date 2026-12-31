
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

function Analytics({ applications }) {

  const statusData = [
    { name: 'Applied', value: applications.filter(app => app.status === 'Applied').length },
    { name: 'Interview', value: applications.filter(app => app.status === 'Interview').length },
    { name: 'Selected', value: applications.filter(app => app.status === 'Selected').length },
    { name: 'Rejected', value: applications.filter(app => app.status === 'Rejected').length }
  ]

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setMonth(date.getMonth() - (5 - index))

    const month = date.toLocaleString('en-US', { month: 'short' })
    const year = date.getFullYear()

    const count = applications.filter(app => {
      const applicationDate = new Date(app.date)

      return (
        applicationDate.getMonth() === date.getMonth() &&
        applicationDate.getFullYear() === year
      )
    }).length

    return { month, applications: count }
  })

  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444']

  return (
    <section className="analytics-section">

      <div className="analytics-heading">
        <div>
          <h2>Application Analytics</h2>
          <p>Track your job search performance.</p>
        </div>
      </div>

      <div className="analytics-grid">

        <div className="analytics-card">
          <h3>Applications by Status</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={85}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card">
          <h3>Monthly Applications</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />

              <Bar
                dataKey="applications"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </section>
  )
}

export default Analytics
