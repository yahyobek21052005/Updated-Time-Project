const Task = require('../db/modules/task')

async function createTask(req,res){
    try{
        const {title} = req.body
        const task = await Task.create({
            title,
            completed:false
        })
        return res.status(201).json({message:'Task created Successfully',task})
        }
        catch(err){
            return res.status(500).json({message:'Server Error',error:err.message})
        }
}
async function getAll(req,res){
    try{
        const tasks = await Task.find()
        return res.status(201).json({tasks})
    }catch(err){
        return res.status(500).json({message:'Couldnt get the tasks'})
    }
}
async function getById(req,res){
    const id = Number(req.params.id)
    try{
        const task = await Task.findById(id)
        return res.status(201).json({task})
    }catch(err){
        return res.status(500).json({message:'No task found'})
    }
}
async function updateTask(req,res){
    try{
        const id = Number(req.params.id)
        const {title,completed} = req.body
        const task = await Task.findByIdAndUpdate(id,{title,completed},{new:true,runValidators:true})
        return res.status(201).json({message:'Updated Successfully'})
    }catch(err){
        return res.status(500).json({error:err.message})
    }
}
async function deleteTask(req,res){
    const id = Number(req.params.id)
    try{
        await Task.findByIdAndDelete(id)
        return res.status(201).json({message:'Deleted Successfully'})
    }
    catch(err){
        return res.status(500).json({error:err.message})
    }
}

module.exports = {createTask,getAll,updateTask,getById,deleteTask}