// // general structure of the schema 

// // title : string
// // destination : string
// // description : string
// // price : number
// // durationDays : number
// // availableSeats : number
// // startDate : date
// // image : array of strings 
// // rating : number
// // isActive : boolean

// const mongoose = require("mongoose");

// // creating the object of the schema
// const tourSchema = new mongoose.Schema({   // schema ko object of objects chaiye
//     title:{
//         type : String,
//         required : [true,"Title is required"],
//         minLength : [3, "Title must be at least 3 characters long"],
//         maxLength : [100, "Title must be at most 100 characters long"]
//     },
//     destination : {
//         type : String,
//         required : true,
//         maxLength: [100,"Destination must be less than 100 characters"]
//     },
//     description : {
//         type : String,
//         required : true,
//         minLength: [50,"Description must be more than 50 characters"],
//         maxLength: [500,"Description must be less than 500 characters long"]
//     },
//     price : {
//         type : Number,
//         required : true,
//         min:0
//     },
//     durationDays : {
//         type : Number,
//         required : true,
//         min:0
//     },
//     availableSeats : {
//         type: Number,
//         required : true,
//         min:0
//     },
//     startDate : {
//         type : Date,
//         required : true
//     },
//     image : {
//         type : [String],
//         required : true
//     },
//     rating : {
//         type : Number,
//         min : 0,
//         max :0
//     },
//     isActive : {
//         type : Boolean,
//         required:true
//     }

// })

// // schema ko model me convert kiya hai in the following code and then exported this 

// module.exports = mongoose.model("Tour",tourSchema); // exporting the model we have made above 



// title : string
// destination : string
// decription : string
// price : number
// durationDays : number
// availableSeats : number
// startDate : date
// image : array of strings
// rating : number
// isActive : boolean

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
        required: true
    },
    description: {
        type: String,
        required: true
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
    }
})

module.exports = mongoose.model("Tour", tourSchema);