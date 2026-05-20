const cloudinary = require("../config/cloudinary")
const streamifier = require("streamifier")

const uploadToCloudinary = async (buffer, folder)=>{
    return new Promise((res,rej)=>{
        cloudinary.uploader.upload_stream(
            {folder},
            (err, result)=>{
                if(result) res(result)
                else rej(err)
            }
    )
    })
    streamifier.createReadStream(buffer).pipe(result)   
}

// const deleteImage = async (publicId)=>{
//    try {
//     const result = await cloudinary.uploader.destroy(publicId)
//     console.log(result);
    
//    } catch (error) {
//     console.log(error);
    
//    }
// }

module.exports = uploadToCloudinary 