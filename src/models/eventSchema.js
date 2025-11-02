const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
       
    },
    description: {
        type: String,
        
    },
    date: {
        type: Date,
        
    },
    location: {
        type: String,
        
    },
    maxParticipant:{
        type:Number
    },
    currentParticipant:{
        type:Number,
        default:0
    }
}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
