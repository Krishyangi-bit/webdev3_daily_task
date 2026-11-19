const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        minlength: [3, "Title must be at least 3 characters long"],
        maxlength: [100, "Title must be at most 100 characters long"]
    },
    destination: {
        type: String,
        required: true,
        maxLength:[100,"Destination must be at most 100 characters long"]
    },
    description: {
        type: String,
        required: true,
        maxLength:[1000,"Description must be at most 1000 characters long"]
    },
    price: {
        type: Number,
        required: true
    },
    durationDays: {
        type: Number,
        required: true
    },
    availableSeats: {
        type: Number,
        required: true
    },
    startDate: {
        type: Date,
        required: false
    },
    image: {
        type: [String],
        required: true
    },
    rating: {
        type: Number,
        min: 0,
        max: 5
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true 
    }
})

module.exports = mongoose.model("Tour", tourSchema);