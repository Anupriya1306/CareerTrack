const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true,
        trim: true
    },

    role: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    jobType: {
        type: String,
        required: true,
        enum: ['Full-time', 'Part-time', 'Internship']
    },

    date: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
        default: 'Applied'
    }
}, {
    timestamps: true
})

const Application = mongoose.model('Application', applicationSchema)

module.exports = Application