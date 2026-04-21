import mongoose from "mongoose";
import todoSchema from "../model/todoSchema.js";

export const createTodo = async (req, res) => {
  try {
    let { title } = req.body;
    title = title.trim();
    const newTodo = await todoSchema.create({ title });
    return res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: newTodo,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Todo not created",
    });
  }
};

export const getAllTodo = async (req, res) => {
  try {
    const allTodo = await todoSchema.find({});
    return res.status(200).json({
      success: true,
      message: "Todo fetched successfully",
      data: allTodo,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Todo not fetched",
    });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
    let { title } = req.body;
    title = title.trim();
    const isTodo = await todoSchema.findOne({ _id: todoId });
    if (!isTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo Not Found",
      });
    } else {
      isTodo.title = title;
      await isTodo.save()
      return res.status(200).json({
        success: true,
        message: "Todo Updated Succesfully",
        data: isTodo,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Todo Not Updated",
    });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
    const deletedTodo = await todoSchema.findByIdAndDelete({ _id: todoId });
    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo Deleted Succesfully",
      data: deletedTodo,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Todo Not Deleted",
    });
  }
};
