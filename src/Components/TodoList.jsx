import React, { useEffect } from 'react'
import axios from "axios"
import { useDispatch, useSelector } from 'react-redux'
import { todoFailureAction, todoSuccessAction } from '../action'
import TodoInput from './TodoInput'

export const TodoList = () => {
  const {todo, isLoading ,isError }= useSelector((store) => store.todo);
//   const isLoading = useSelector((store) => store.isLoading);
//   const error = useSelector((store) => store.isError);
  const dispatch = useDispatch()
  //First time --> from db.json
  //new todo item will get update from store
  //1.Todo item 2. loadingScreen 3.Error
  const getTodo = () => {
    axios.get("http://localhost:3000/todo")
    .then((res) => {
       console.log(res.data);
       //This is success Part
       dispatch(todoSuccessAction(res.data))

    }).catch((error) => {
       console.log("Error",error);
       //This is Error part
       dispatch(todoFailureAction(error))
    })
  }

  //useEffect for side Effect and calling function here
  useEffect(() => {
   
    getTodo();

  },[]);


  return (
    <div>
        <h1>Todo</h1>
        {isLoading && <h1>Loading....</h1>}
        {isError && <h1>Error....</h1>}
        <TodoInput/>
        {todo.map((element) => {
            return <div key={element.id}>{element.title}</div>
        })}
    </div>
  )
}
