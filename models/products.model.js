const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
        unique: true,
        minLength: [3, "min length is 3"],
        maxLength: [30, "max length is 30"]
    },
    description: {
        type: String,
        required: [true, "description is required"],
        minLength: [10, "min length is 10"]
    },
    image: {
        url: String,
        publicId:String,
    },
    category: {
        type: String,
        enum : ["clothes" , "electronics" , "sports" ],
        required: [true, "category is required"]
    },
    price: {
        type: Number,
        required: [true, "price is required"],
        min: [0, "price must be a positive number"]
    }, 
    isDeleted: {
        type: Boolean,
        select: false,
        default: false
    }
}, {
    versionKey: false,
    timestamps: true
})

const Product = mongoose.model("Product", productSchema)
module.exports = Product