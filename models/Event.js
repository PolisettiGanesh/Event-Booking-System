import mongoose, { trusted } from 'mongoose';

const eventSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    location:{
        type:String,
        required:true
    },
    eventDate:{
        type:Date,
        required:true
    },
    eventTime:{
        type:String,
        required:trusted,
    },
    ticketPrice:{
        type:Number,
        quired:true,
        min:0
    },
    totalTickets:{
        type:String,
        required:true,
        min:1
    },
    availableTickets:{
        type:Number,
        required:true,
        min:0
    }
},{timeStamps:true});

const Event = mongoose.model("Event",eventSchema);

export default Event;
