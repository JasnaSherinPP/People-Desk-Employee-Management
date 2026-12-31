import mongoose from 'mongoose';
const employeeSchema = new mongoose.Schema({
 employeeId:{type:String,required:true,unique:true,trim:true},
 firstName:{type:String,required:true,trim:true}, lastName:{type:String,required:true,trim:true},
 email:{type:String,required:true,unique:true,lowercase:true,trim:true}, phone:{type:String,default:''},
 department:{type:String,required:true}, position:{type:String,required:true},
 status:{type:String,enum:['Active','On Leave','Inactive'],default:'Active'},
 joiningDate:{type:Date,default:Date.now}
},{timestamps:true});
export default mongoose.model('Employee',employeeSchema);
