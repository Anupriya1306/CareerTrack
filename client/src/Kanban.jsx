
import { useState } from 'react'

function Kanban({ applications, onStatusChange }) {

  const [selectedApplication, setSelectedApplication] = useState(null)

  const statuses = [
    'Applied',
    'Interview',
    'Selected',
    'Rejected'
  ]

  function handleDragStart(event, applicationId) {
    event.dataTransfer.setData('applicationId', applicationId)
  }

  function handleDrop(event, newStatus) {
    event.preventDefault()

    const applicationId = event.dataTransfer.getData('applicationId')

    if (applicationId) {
      onStatusChange(applicationId, newStatus)
    }
  }

  return (
    <section className="kanban-section">

      <div className="kanban-heading">
        <h2>Application Kanban Board</h2>
        <p>Drag applications between columns to update their status.</p>
      </div>

      <div className="kanban-board">

        {statuses.map(status => {

          const statusApplications = applications.filter(
            app => app.status === status
          )

          return (
            <div
              className="kanban-column"
              key={status}
              onDragOver={event => event.preventDefault()}
              onDrop={event => handleDrop(event, status)}
            >

              <div className="kanban-column-heading">
                <h3>{status}</h3>
                <span>{statusApplications.length}</span>
              </div>

              {statusApplications.length === 0 ? (
                <p className="kanban-empty">
                  No applications
                </p>
              ) : (
                statusApplications.map(app => (

                  <div
                    className="kanban-card"
                    key={app._id}
                    draggable
                    onDragStart={event =>
                      handleDragStart(event, app._id)
                    }
                  >
                    <h4>{app.company}</h4>
                    <p>{app.role}</p>
                    <p>{app.location}</p>

                    <small>
                      {app.date?.slice(0, 10)}
                    </small>

                    <button
                      type="button"
                      onClick={() => setSelectedApplication(app)}
                      onMouseDown={event => event.stopPropagation()}
                    >
                      View Details
                    </button>

                  </div>

                ))
              )}

            </div>
          )
        })}

      </div>

      {/* Application Details Popup */}
      {selectedApplication && (
        <div className="details-overlay">

          <div className="details-modal">

            <h2>Application Details</h2>

            <div className="details-content">

              <p>
                <strong>Company:</strong>
                {' '}{selectedApplication.company}
              </p>

              <p>
                <strong>Job Role:</strong>
                {' '}{selectedApplication.role}
              </p>

              <p>
                <strong>Location:</strong>
                {' '}{selectedApplication.location}
              </p>

              <p>
                <strong>Job Type:</strong>
                {' '}{selectedApplication.jobType}
              </p>

              <p>
                <strong>Application Date:</strong>
                {' '}{selectedApplication.date?.slice(0, 10)}
              </p>

              <p>
                <strong>Status:</strong>
                {' '}{selectedApplication.status}
              </p>

            </div>

            <button
              type="button"
              onClick={() => setSelectedApplication(null)}
            >
              Close
            </button>

          </div>

        </div>
      )}

    </section>
  )
}

export default Kanban
