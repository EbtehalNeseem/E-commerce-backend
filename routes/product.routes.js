const { getAllProducts, getStatus, getOneProduct, createProduct, getDeletedProducts, softDelete, updateProduct, deleteProduct, getCategory } = require("../controllers/products.controller")
const upload = require("../middleware/multer")

const router = require("express").Router()
const validator = require("../middleware/validator")
const addProduct = require("../validations/addProduct")
const editProduct = require("../validations/editproduct")

router.route("/").get(getAllProducts).post( upload.single('image'), validator(addProduct) , createProduct)

router.route("/deleted-products").get(getDeletedProducts)

router.route("/get-status").get(getStatus)
router.route("/get-category").get(getCategory)

router.route("/upload").post
router.route("/softdelete/:id").patch(softDelete)

router.route("/:id")
.get(getOneProduct)
.patch(validator(editProduct) ,updateProduct)
.delete(deleteProduct)

module.exports = router