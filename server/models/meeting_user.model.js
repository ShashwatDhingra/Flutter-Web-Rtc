const mongoose = require('mongoose')

const meetingUserModel = mongoose.model(
    "MeetingUser" , new mongoose.Schema({
        socketId: {
            type: String,
        },
        meetingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Meeting"
        },
        userId: {
            type: String,
            required: true
        },
        joined: {
            type: Boolean,
            required: true
        },
        name: {
            type: String,
            reqruied: true
        },
        isAlive: {
            type: Boolean,
            required: true
        }
    }, {timestamps: true})
)

module.exports = meetingUserModel