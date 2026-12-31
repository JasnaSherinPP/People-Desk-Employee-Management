import {Router} from 'express';
import Employee from '../models/Employee.js';
const router=Router();
router.get('/',async(req,res,next)=>{try{
 const {search='',department='',status=''}=req.query; const q={};
 if(department)q.department=department;if(status)q.status=status;
 if(search){const r=new RegExp(search.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\$&'),'i');
 q.$or=['firstName','lastName','email','employeeId','department','position'].map(k=>({[k]:r}));}
 res.json(await Employee.find(q).sort({createdAt:-1}));
}catch(e){next(e)}});
router.get('/:id',async(req,res,next)=>{try{const x=await Employee.findById(req.params.id);if(!x)return res.status(404).json({message:'Employee not found.'});res.json(x)}catch(e){next(e)}});
router.post('/',async(req,res,next)=>{try{res.status(201).json(await Employee.create(req.body))}catch(e){next(e)}});
router.put('/:id',async(req,res,next)=>{try{const x=await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!x)return res.status(404).json({message:'Employee not found.'});res.json(x)}catch(e){next(e)}});
router.delete('/:id',async(req,res,next)=>{try{const x=await Employee.findByIdAndDelete(req.params.id);if(!x)return res.status(404).json({message:'Employee not found.'});res.json({message:'Employee deleted.'})}catch(e){next(e)}});
export default router;
