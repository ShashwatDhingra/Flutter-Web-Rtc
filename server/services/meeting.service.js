const meetingModel = require('../models/meeting.model')
const meetingUserModel = require('../models/meeting_user.model')

class MeetingService{

    /// callback => (err, data)
    /// using await
    async getAllMeetingUsers(meetId, callback){
        try{
            const response = await meetingUserModel.find({meetingId: meetId})
            return callback(null, response)
        }catch(e){
            return callback(e)
        }

    }

    /// using .then & .catch
    async joinMeeting(params, callback){
            const newMeetingUser = new meetingUserModel(params)

            newMeetingUser.save()
            .then(async(response) => {
                await meetingModel.findOneAndUpdate({id: params.meetingId}, {$addToSet: {'meetingUsers': newMeetingUser}})
                return callback(null, response)
            })
            .catch((e) => {
                return callback(e)
            }) 
            
    }

    async startMeeting(params, callback){
        const newMeeting = new meetingModel(params)

        newMeeting.save()
        .then((response) => {
            return callback(null, response)
        })
        .catch((e) => {
            return callback(e)
        })
    }

    async isMeetingPresent(meetId, callback){
        meetingModel.findById(meetId)
        .populate("meetingUsers", "MeetingUser")
        .then((response)=>{
            if(!response) callback("Invalid Meeting Id")
            else callback(null, true)
        })
        .catch((e)=>{
            callback(e, null)
        })
    }

    async checkMeetingExists(meetId, callback){
        meetingModel.findById(meetId, "hostId, hostName, startTime")
        .then((response)=>{
            if(!response) callback("Invalid Meeting Id")
            else callback(null, response)
        })
        .catch((e)=>{
            callback(e, null)
        })
    }

    async getMeetingUser(params, callback){
        const {meetingId, userId} = params
        meetingUserModel.find({meetingId ,userId})
        .then((response) => {
            return callback(null, response[0])
        })
        .catch((e)=>{
            callback(e, null)
        })
    }

    async updateMeetinUser(params, callback){
        meetingUserModel.updateOne({userId: params.userId}, {$set: params}, {new: true})
        .then((response) => {
            return callback(null, response)
        })
        .catch((e)=>{
            callback(e, null)
        })
    }

    async getUserBySocketId(params, callback){
        const {meetingId, userId} = params

        meetingUserModel.find({meetingId, socketId})
        .limit(1)
        .then((response) => {
            return callback(null, response)
        })
        .catch((e)=>{
            callback(e, null)
        })
    } 
}


module.exports = new MeetingService()