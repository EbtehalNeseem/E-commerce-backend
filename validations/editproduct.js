const yup = require("yup") 

const editProduct = yup.object({
    name:yup.string().min(3,"Name min char length is 3").max(30,"Name max char length is 30"),
    description:yup.string().min(10,"Description min char length is 10"),
    category:yup.string(),
    image:yup.string().url("Image URL is not valid"),
    price:yup.number().min(0,"Price must be a positive number"),
})

module.exports = editProduct