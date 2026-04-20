import mongoose from "mongoose"
import todoSchema from "../model/todoSchema.js"


export const createTodo = async(req, res)=>{
    try {
        let {title} = req.body
        title = title.trim()
        const newTodo = await todoSchema.create({title})
        return res.status(201).json({
            success:true,
            message:"Todo created successfully",
            data:newTodo
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Todo not created"
        })
    }
}


export const getAllTodo = async(req, res)=>{
    try {
        const allTodo = await todoSchema.find({})
        return res.status(200).json({
            success:true,
            message:"Todo fetched successfully",
            data:allTodo
        })
        
    } catch (error) {
         return res.status(500).json({
            success:false,
            message:"Todo not fetched"
        })   
    }
}


export const updateTodo = async(req, res)=>{
    try {
        const {id} = req.params
        let {title} = req.body
        title = title.trim()
        const updatedTodo = await todoSchema.findByIdAndUpdate(
            id,
            {title}
        )
        return res.status(200).json({
            success: true,
            message: "Todo Updated Succesfully",
            data: updatedTodo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo Not Updated"
        })
    }
}


export const deleteTodo = async(req, res)=>{
    try {
        const {id} = req.params
        const deletedTodo = await todoSchema.findByIdAndDelete(id)

        return res.status(200).json({
            success: true,
            message: "Todo Deleted Succesfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo Not Deleted"
        })
    }
}

