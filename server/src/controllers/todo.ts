import { Request, Response } from "express";
import { Todo } from "../models/todo.ts";

export const createNewTodo= async(req:Request,res:Response)=>{
    try {
        const{title}=req.body;
        const newTodo=await Todo.create({
            title
        });
        res.status(201).json({message:"New todo added.", todo:newTodo})

    } catch (error) {
        console.log("Controller error: "+error)
        res.status(500).json({mesage:"Controller error."})
    }
}


//Get All
export const getTodos= async (req:Request,res:Response)=>{
    try {
        const todos= await Todo.find();
        res.status(200).json({message:"All todo fetched",todos})
        
    } catch (error) {
        res.status(500).json({message:"Something went wrong."})
    }
}


//Get One
export const getTodo= async (req:Request,res:Response)=>{
    const {todoId}=req.params;
    try {
        const todo= await Todo.findById(todoId)
        res.status(200).json({message:"Todo has been fetched",todo:todo})
    } catch (error) {
        res.status(500).json({message:"Something went wrong."})
    }
}

//update or edit process
export const updateTodo= async (req:Request,res:Response)=>{
    const {todoId}=req.params;
    const {title}=req.body;
    try {
        const updatedTodo= await Todo.findByIdAndUpdate(todoId,{title})
        res.status(500).json({message:"Todo has been updated.",todo: updatedTodo})  
    } catch (error) {
        res.status(500).json({message:"Something went wrong."})
    }
}

//Delete Process
export const deleteTodo= async (req:Request,res:Response)=>{
    const {todoId}=req.params;
    try {
        const todo= await Todo.findByIdAndDelete(todoId)
        res.status(500).json({message:"Todo has been deleted."})  
    } catch (error) {
        res.status(500).json({message:"Something went wrong."})
    }
}






