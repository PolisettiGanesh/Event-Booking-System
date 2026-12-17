import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    event:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Event",
        required:true
    },
    numberOfTickets:{
        type:Number,
        required:true,
        min:1
    },
    totalAmount:{
        type:Number,
        required:true,
        min:0
    },
    status:{
        type:String,
        enum:["CONFIRMED","CANCELLED"],
        default:"CONFIRMED"
    }
},{timeStamps:true})

const Booking = mongoose.model("booking",bookingSchema);
export default Booking;
