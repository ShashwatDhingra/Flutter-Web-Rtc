const express = require('express')
const app = express()
const mongoose = require('mongoose')
const http = require('http')
const server = http.createServer(app)
const MONGO_DB_CONFIG = require('./app.config')

const meetingRoute = require('./routes/meeting.route')
const initMeetingServer = require('./meeting-server')

/// Init Meeting Server
initMeetingServer(server)

mongoose.Promise = global.Promise;
mongoose.connect(MONGO_DB_CONFIG.db)
.then((response) => {
    console.log('|| Database Connected 📊 ||');
}, (error) => {
    console.log(`|| Database can\'t be connected ${error} ||`);
})

app.use(express.json())

app.use('/api/v4', meetingRoute)

server.listen(process.env.PORT || 4000, () => {
    console.log('|| Server Launched 🚀 ||')
})