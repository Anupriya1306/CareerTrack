
import { useState, useEffect } from 'react'
import ApplicationForm from './ApplicationForm'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [applications, setApplications] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get applications from MongoDB
  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch applications')
        }

        const data = await response.json()
        setApplications(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Add new application
  async function addApplication(application) {
    try {
      setError('')

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(application)
      })

      const savedApplication = await response.json()

      if (!response.ok) {
        throw new Error(savedApplication.message || 'Failed to add application')
      }

      setApplications(previousApplications => [
        ...previousApplications,
        savedApplication
      ])

      setSearchTerm('')
      setStatusFilter('All')

      return savedApplication

    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  // Edit application status
  async function editApplication(id, newStatus) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: newStatus
        })
      })

      const updatedApplication = await response.json()

      if (!response.ok) {
        throw new Error(
          updatedApplication.message || 'Failed to update application'
        )
      }

      setApplications(previousApplications =>
        previousApplications.map(app =>
          app._id === id ? updatedApplication : app
        )
      )

    } catch (error) {
      window.alert(error.message)
    }
  }

  // Delete application
  async function deleteApplication(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmDelete) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete application')
      }

      setApplications(previousApplications =>
        previousApplications.filter(app => app._id !== id)
      )

    } catch (error) {
      window.alert(error.message)
    }
  }

  // Search and filter applications
  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.company
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Sort applications
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.date) - new Date(a.date)
    }

    if (sortOrder === 'oldest') {
      return new Date(a.date) - new Date(b.date)
    }

    if (sortOrder === 'company') {
      return a.company.localeCompare(b.company)
    }

    return 0
  })

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>CareerTrack</h2>

        <nav>
          <p onClick={() => setActivePage('Dashboard')}>
            Dashboard
          </p>

          <p onClick={() => setActivePage('My Applications')}>
            My Applications
          </p>

          <p onClick={() => setActivePage('Add Application')}>
            Add Application
          </p>

          <p onClick={() => setActivePage('Settings')}>
            Settings
          </p>
        </nav>
      </aside>

      <main className="main-content">

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        {loading ? (
          <p>Loading applications...</p>
        ) : (
          <>

            {activePage === 'Dashboard' && (
              <>
                <header>
                  <h1>Dashboard</h1>
                  <p>Welcome to CareerTrack!</p>
                </header>

                <section className="stats">

                  <div className="card">
                    <h3>Total Applications</h3>
                    <h2>{applications.length}</h2>
                  </div>

                  <div className="card">
                    <h3>Interviews</h3>
                    <h2>
                      {applications.filter(app => app.status === 'Interview').length}
                    </h2>
                  </div>

                  <div className="card">
                    <h3>Selected</h3>
                    <h2>
                      {applications.filter(app => app.status === 'Selected').length}
                    </h2>
                  </div>

                  <div className="card">
                    <h3>Rejected</h3>
                    <h2>
                      {applications.filter(app => app.status === 'Rejected').length}
                    </h2>
                  </div>

                </section>

                <section className="applications">
                  <h2>Recent Applications</h2>

                  {applications.length === 0 ? (
                    <p>No applications added yet.</p>
                  ) : (
                    [...applications].reverse().slice(0, 3).map(app => (
                      <div className="card" key={app._id}>
                        <h3>{app.company}</h3>
                        <p>Role: {app.role}</p>
                        <p>Status: {app.status}</p>
                      </div>
                    ))
                  )}
                </section>
              </>
            )}

            {activePage === 'Add Application' && (
              <ApplicationForm onAddApplication={addApplication} />
            )}

            {activePage === 'My Applications' && (
              <section className="applications">

                <h2>My Applications</h2>

                <div className="search-filter">

                  <input
                    type="text"
                    placeholder="Search by company name..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />

                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <select
                    value={sortOrder}
                    onChange={e => setSortOrder(e.target.value)}
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="company">Company Name (A-Z)</option>
                  </select>

                </div>

                {sortedApplications.length === 0 ? (
                  <p>No matching applications found.</p>
                ) : (
                  sortedApplications.map(app => (
                    <div className="card" key={app._id}>

                      <h3>{app.company}</h3>

                      <p>Role: {app.role}</p>
                      <p>Location: {app.location}</p>
                      <p>Job Type: {app.jobType}</p>
                      <p>Date: {app.date?.slice(0, 10)}</p>
                      <p>Status: {app.status}</p>

                      <label>Update Status</label>

                      <select
                        value={app.status}
                        onChange={e => editApplication(app._id, e.target.value)}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteApplication(app._id)}
                      >
                        Delete
                      </button>

                    </div>
                  ))
                )}

              </section>
            )}

            {activePage === 'Settings' && (
              <section className="applications">
                <h2>Settings</h2>
                <p>Settings will be available here.</p>
              </section>
            )}

          </>
        )}

      </main>
    </div>
  )
}

export default App
