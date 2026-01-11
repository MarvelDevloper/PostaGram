const { default: mongoose } = require("mongoose")

const DBConnection=()=>{
    mongoose.connect('mongodb://127.0.0.1:27017/Instagram').then(()=>{
        console.log('DB Connected')
    }).catch(()=>{
        console.log('DB failed to connect')
    })
}

module.exports=DBConnection