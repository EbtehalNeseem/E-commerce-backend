const yup = require("yup") //or joy or zud

const addProduct = yup.object({
    name:yup.string().required("name is required").min(3 ,"3 is min char length").max(30, "30 is max char length"),
    description:yup.string().required("Description is required").min(10 , "10 is min char length"),
    category:yup.string().required("Category is required"),
    image:yup.string().optional().required("Image is required"),
    price:yup.number().required("Price is required").min(0).positive("Price must be a positive number"),
})
.required()  // makes the body is required all 

module.exports = addProduct