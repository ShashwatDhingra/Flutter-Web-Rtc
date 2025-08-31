const meetingController  = require('../controllers/meeting.controller')

const express = require('express')
const router = express.Router()

router.post('meeting/start', meetingController.startMeeting)
router.post('meeting/join', meetingController.checkMeetingExists)
router.get('meeting/get', meetingController.getAllMeetingUser)

module.exports = router;