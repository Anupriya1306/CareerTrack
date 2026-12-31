
const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')

const Application = require('../models/Application')

// GET - View all applications
router.get('/', async (req, res) => {
    try {
        const applications = await Application.find()
        res.status(200).json(applications)
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch applications' })
    }
})

// POST - Add a new application
router.post('/', async (req, res) => {
    try {
        const newApplication = new Application(req.body)
        const savedApplication = await newApplication.save()

        res.status(201).json(savedApplication)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

// PUT - Update an application
router.put('/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid application ID' })
        }

        const updatedApplication = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!updatedApplication) {
            return res.status(404).json({ message: 'Application not found' })
        }

        res.status(200).json(updatedApplication)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

// DELETE - Delete an application
router.delete('/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid application ID' })
        }

        const deletedApplication = await Application.findByIdAndDelete(
            req.params.id
        )

        if (!deletedApplication) {
            return res.status(404).json({ message: 'Application not found' })
        }

        res.status(200).json({ message: 'Application deleted successfully' })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

module.exports = router
