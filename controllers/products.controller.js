const uploadToCloudinary = require("../middleware/cloudinary.js")
const Product = require("../models/products.model.js")
const ApiFeature = require("../utils/ApiFeatures.js")
const AppError = require("../utils/AppError.js")
const catchAsync = require("../utils/catchAsync.js")

exports.getAllProducts = catchAsync(async (req, res, next) => {
    // console.log(req.query)
    const features = new ApiFeature(Product.find({ isDeleted: false }), req.query).filter().sort().fields().search().pagination()
    const result = await features.query
    const productsCount = await Product.countDocuments({ isDeleted: false })
    res.status(200).json({
        sucess: true,
        resultCount: result.length,
        productsCount,
        totalPages: Math.ceil(productsCount / result.length),
        data: result
    })
})

exports.getDeletedProducts = catchAsync(async (req, res, next) => {
    const products = await Product.find({ isDeleted: true })
    res.status(200).json({
        sucess: true,
        ProductCount: products.length,
        data: products
    })
})

exports.getOneProduct = catchAsync(async (req, res, next) => {
    //const products =  await product.findById(req.params.id)
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false })
    if (!product) return next(new AppError(404, `Product is not found with this ID ${req.params.id}`))
    res.status(200).json({
        sucess: true,
        data: product
    })
})

exports.getStatus = catchAsync(async (req, res, next) => {
    const status = await Product.aggregate([
        { $sort: { price: -1 } },
        {
            $group: {
                _id: "$category",
                avgPrice: { $avg: "$price" },
                minPrice: { $min: "$price" },
                maxPrice: { $max: "$price" },
                topProducts: { $first: "$$ROOT" }
            }
        },
        {
            $project: {
                _id: 1,
                minPrice: 1,
                maxPrice: 1,
                topProducts: 1,
                avgPrice: {
                    $round: ["$avgPrice", 2]
                }
            }
        }
    ])
    res.status(200).json({
        sucess: true,
        data: status
    })

}
)

exports.getCategory = catchAsync(async (req,res,next) =>{
    let categories = await Product.distinct("category")
    res.status(200).json({
        success: true,
        data: categories
    })
})

exports.createProduct = catchAsync(async (req, res, next) => {
    let imageData = {}
    if (req.file){
        const result = await uploadToCloudinary(req.file.buffer , "Products");
        imageData={
            image:{
                url: result.secure_url,
                publicId: result.public_id,
            }
        };
    }
    const product = await Product.create(...req.body,...imageData)
    res.status(201).json({
        sucess: true,
        message: "Product is Added Successfully",
        data: product
    })
})

exports.updateProduct = catchAsync(
    async (req, res, next) => {
    const product = await Product.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { ...req.body, UpdatedAt: new Date() }, { runValidators: true, returnDocument: "after" })
    if (!product) return next(new AppError(404, `no product to delete with this ID ${req.params.id}`))
    res.status(200).json({
        sucess: true,
        message: "Product is Updated Successfully",
        data: product
    })
})

exports.softDelete = catchAsync(async (req, res, next) => {
    const product = await Product.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { isDeleted: true })
    if (!product) return next(new AppError(404, `no product to delete with this ID ${req.params.id}`))
    res.status(204).send()
})

exports.deleteProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findOneAndDelete({ _id: req.params.id })
    console.log(product);

    if (!product) return next(new AppError(404, `no product to delete with this ID ${req.params.id}`))
    res.status(204).send()
})