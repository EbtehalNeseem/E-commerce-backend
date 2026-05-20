const { getAllUsers, getStatus, getOneUser, createUser, getDeletedUsers, softDelete, updateUser, deleteUser } = require("../controllers/users.controller")
const router = require("express").Router()
const validator = require("../middleware/validator")
const authMiddleware = require("../middleware/auth.js")
const restrictedTo = require("../middleware/restrictedTo.js")
// const addUser = require("../validations/addUser")
// const editUser = require("../validations/editUser")
// validator(addUser) , validator(editUser) , 
router.route("/").get(authMiddleware , restrictedTo("admin") ,getAllUsers).post(createUser)

// router.route("/deleted-users").get(getDeletedUsers)

// router.route("/softdelete/:id").patch(softDelete)

router.route("/:id")
.get(getOneUser)
.patch(updateUser)
.delete(deleteUser)

module.exports = router