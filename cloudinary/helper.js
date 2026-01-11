const cloudinary=require('cloudinary').v2

cloudinary.config({
    cloud_name: 'dfiznktuu',
    api_key: '434648319642415',
    api_secret: 'yH91jW6Qf7GfXSwMxhdUZ8fRS0g'
});

const uploadFile=async(filepath)=>{
    const result = await cloudinary.uploader.upload(filepath)
       .catch((error) => {
           console.log(error);
       });
    
    return result
}

module.exports=uploadFile