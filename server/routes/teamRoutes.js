const express = require('express')
const Profile = require('../models/Profile')

const router = express.Router()

router.get('/recommendations', async (req, res, next) => {
  try {
    const size = Math.min(Math.max(Number(req.query.size) || 4, 2), 10)
    const profiles = await Profile.find().sort({ createdAt: -1 }).limit(size)
    const roles = [...new Set(profiles.map((profile) => profile.role))]
    const skills = [...new Set(profiles.flatMap((profile) => profile.skills))]

    res.json({
      team: profiles,
      score: profiles.length ? Math.round((roles.length / profiles.length) * 100) : 0,
      explanation: profiles.length
        ? `This suggested team covers ${roles.length} distinct roles and ${skills.length} combined skills.`
        : 'Create participant profiles to receive team recommendations.'
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router

