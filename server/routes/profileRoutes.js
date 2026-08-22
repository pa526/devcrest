const express = require('express')
const Profile = require('../models/Profile')

const router = express.Router()

router.get('/', async (_req, res, next) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 })
    res.json(profiles)
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const profile = await Profile.create(req.body)
    res.status(201).json(profile)
  } catch (error) {
    next(error)
  }
})

module.exports = router

