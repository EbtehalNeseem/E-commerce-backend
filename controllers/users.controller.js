const User = require("../models/user.model.js")
const ApiFeature = require("../utils/ApiFeatures.js")
const AppError = require("../utils/AppError.js")

exports.getAllUsers = async (req, res, next) => {
    const users = await User.find({isDeleted:false})
    res.status(200).json({
        sucess: true,
        usersCount : users.length,
        data: users
    })
}

// exports.getDeletedUsers =  async (req, res, next) => {
//     const users = await User.find({isDeleted:true})
//     res.status(200).json({
//         sucess: true,
//         userCount: users.length,
//         data: users
//     })
// }

exports.getOneUser = async (req, res, next) => {
    const user = await User.findOne({ _id: req.params.id, isDeleted: false })
    if (!user) return next(new AppError(404 , `User is not found with this ID ${req.params.id}`) )
    res.status(200).json({
        sucess: true,
        data: user
    })
}

exports.createUser = async (req, res, next) => {
    const user = await User.create(req.body)
   res.status(201).json({
        sucess: true,
        message: "User is Added Successfully",
        data: user
    })
}

exports.updateUser =  async (req, res, next) => {
    const user = await User.findOneAndUpdate({_id: req.params.id , isDeleted:false} , {...req.body , UpdatedAt: new Date()} , {runValidators:true, returnDocument: "after"} )
    if (!user) return next(new AppError(404 , `no  to delete with this ID ${req.params.id}` ))
    res.status(200).json({
        sucess: true,
        message: "User is Updated Successfully",
        data: user
    })
}

// exports.softDelete =  async (req, res, next) => {
//     const user = await User.findOneAndUpdate({_id: req.params.id , isDeleted:false} , {isDeleted:true})
//     if (!user) return next(new AppError(404 , `no User to delete with this ID ${req.params.id}` ))
//     res.status(204).send()
// }   

exports.deleteUser =  async (req, res, next) => {
    const user = await User.findOneAndDelete({_id: req.params.id})
    
    if (!user) return next(new AppError(404 ,  `no User to delete with this ID ${req.params.id}` ))
    res.status(204).send()
}