const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const applicationRoutes = require('./routes/applicationRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Test route
app.get('/', (req, res) => {
    res.send('CareerTrack Backend is Running!')
})

// Application API routes
app.use('/api/applications', applicationRoutes)

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!')

        const PORT = process.env.PORT || 5000

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    })
    .catch((error) => {
        console.log('MongoDB Connection Failed:', error.message)
    })