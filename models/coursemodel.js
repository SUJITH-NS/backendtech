const mongoose= require("mongoose")
const CourseSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    }
})
const courseModel = mongoose.model("course",CourseSchema)
module.exports=courseModel;