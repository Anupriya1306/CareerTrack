
import { useState } from 'react'

function ApplicationForm({ onAddApplication }) {
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.target
    const formData = new FormData(form)

    const application = {
      company: formData.get('company').trim(),
      role: formData.get('role').trim(),
      location: formData.get('location').trim(),
      jobType: formData.get('jobType'),
      date: formData.get('date'),
      status: formData.get('status')
    }

    if (
      !application.company ||
      !application.role ||
      !application.location ||
      !application.jobType ||
      !application.date ||
      !application.status
    ) {
      setMessage('Please fill in all the fields.')
      setMessageType('error')
      return
    }

    try {
      setSubmitting(true)
      setMessage('')

      await onAddApplication(application)

      form.reset()
      setMessage('Application added successfully!')
      setMessageType('success')

    } catch (error) {
      setMessage(error.message || 'Unable to add application.')
      setMessageType('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="applications">
      <h2>Add New Application</h2>

      {message && (
        <p
          style={{
            color: messageType === 'success' ? 'green' : 'red',
            marginTop: '10px'
          }}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>Company Name</label>
        <input
          name="company"
          type="text"
          placeholder="Enter company name"
          required
        />

        <label>Job Role</label>
        <input
          name="role"
          type="text"
          placeholder="Enter job role"
          required
        />

        <label>Location</label>
        <input
          name="location"
          type="text"
          placeholder="Enter location"
          required
        />

        <label>Job Type</label>
        <select name="jobType" required>
          <option value="">Select job type</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>

        <label>Application Date</label>
        <input
          name="date"
          type="date"
          required
        />

        <label>Application Status</label>
        <select name="status" required>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : 'Add Application'}
        </button>
      </form>
    </div>
  )
}

export default ApplicationForm
