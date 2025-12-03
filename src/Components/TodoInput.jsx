import React, { useEffect, useState } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import { todoPostFailureAction, todoPostRequestAction, todoPostSuccessAction } from '../action';

const TodoInput = () => {
  //Initially the state is empty string 
  const [title,setTitle] = useState("");
  const dispatch = useDispatch()
  //Fetching data using Axios
  const postTodo = () => {
    dispatch(todoPostRequestAction()); //for loading
    const newTodo = {
        title : title,
    };
    axios.post("http://localhost:3000/todo",newTodo)
    .then((req) => {
       // to the store ---> Success
       dispatch(todoPostSuccessAction(res.data))
    }).catch((error) => {
       // to the store ---> error
       dispatch(todoPostFailureAction(error))
    })
  }

  //useEffect
  useEffect(() => {
    postTodo();
  },[])
  
  //button function here
  const addTodo= () => {
    postTodo();
    setTitle("")
  }

  //Post Request
  //Want to add todo to redux store

  return (
    <div>
        <input type="text" value={title}  onChange={(event) => setTitle(event.target.value)}/>
        <button onClick={addTodo}>Submit</button>
    </div>
  )
}

export default TodoInput