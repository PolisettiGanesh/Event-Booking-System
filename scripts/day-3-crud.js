import { configDotenv } from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js"
import Event from "../models/Event.js"
import Booking from "../models/Booking.js"

configDotenv();
const runCrud = async() =>{

         await connectDB();

        const user = await User.create({
            name:"Ganesh",
            email:"ganeshpolisetti7801@gmail.com",
            password:"Gani@12345"
        })
        console.log("user created with id : ",user._id);

        // CRUD operations

        //1. Create
        const event = await Event.create({
            title:"Nodejs Conference",
            description:"Backend Development Conference",
            category:"Technology",
            location:"Tirupati",
            eventDate:new Date("2027-12-16"),
            eventTime:"10:00 A.M",
            ticketPrice:500,
            totalTickets:100,
            availableTickets:50
        })
        console.log("Event Created : ",event._id);

        // 1. Booking an event
        const booking = await Booking.create({
            user:user._id,
            event:event._id,
            numberOfTickets:2,
            totalAmount:1000
        })
        console.log("Booking Created : ",booking._id)

        // 2.Read
        const events = await Event.find();
        console.log("All Events which are available : ",events);

        //3. Read single event

        const singleEvent = await Event.findById(event._id);
        console.log("Single Event : ",singleEvent);

        // 4. updateEvent

        const updatedEvent = await Event.findByIdAndUpdate(event._id,{ticketPrice:700},{returnDocument:'after',runValidators:true});
        console.log("After Updated Event Ticket Price Event : ",updatedEvent);
        console.log("Updated Event Ticket Price : ",updatedEvent.ticketPrice);

        //5. populate Booking

        const populatedBooking = await Booking.findById(booking._id)
            .populate("user")
            .populate("event");
            console.log("Populated Booking : ",populatedBooking);


}
runCrud();
