import { Router } from "express";
import { createNewTodo,getTodos,getTodo,deleteTodo,updateTodo } from "../controllers/todo.ts";

const router=Router();

router.post('/create',createNewTodo)
//router.get('/todos',getTodos)
//router.get('/todo/:todoId',getTodo)
router.get('/todos',getTodos)
router.get('/todo/:todoId',getTodo)
router.put('/todo/:todoId',updateTodo)
router.delete('/todo/:todoId',deleteTodo)

export default router;

