const meetingService = require('../services/meeting.service')

async function startMeeting(req, res, next) {
    const {hostId, hostName} = req.body;

    var model = {
        hostId,
        hostName,
        startTime: Date.now
    }

    meetingService.startMeeting(model, (error, result)=>{
        if(error){
            return next(error)
        }
        
        return res.status(201).send({
            message: "Meeting Started Succesfully",
            data: result.id
        })
    })
}

async function checkMeetingExists(req, res, next){
    const {meeting} = req.query;

    meetingService.checkMeetingExists(meetingId, (error, result)=>{
        if(error){
            return next(error)
        }

        return res.status(200).send({
            'message': 'Success',
            "data": result
        })
    })
}

async function getAllMeetingUser(req, res, next){
    const {meetingId} = req.query

    meetingService.getAllMeetingUsers(meetingId, (error, result) => {
        if(error){
            next(error)
        }
        return res.status(200).send({
            "message": "Success",
            "data": result
        })
    })
}

module.exports = {
    startMeeting, checkMeetingExists, getAllMeetingUser
}