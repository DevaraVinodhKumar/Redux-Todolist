//Todo Get
import { GET_TODO_SUCCESS, POST_TODO_FAILURE, POST_TODO_REQUEST, POST_TODO_SUCCESS, TODO_FAILURE, TODO_REQUEST } from "./actionType"

//Loading page
export const todoRequestAction = () => {
    return {type : TODO_REQUEST}
}

//Success 
export const todoSuccessAction = (payload) => {
    return {type : GET_TODO_SUCCESS, payload : payload}
}

//Failure
export const todoFailureAction = () => {
    return {type : TODO_FAILURE}
}

//POST REQUEST

//post Loading
export const todoPostRequestAction = () => {
    return {type : POST_TODO_REQUEST}
}

//post Success
export const todoPostSuccessAction = (payload) => {
    return {type : POST_TODO_SUCCESS , payload : payload}
}

//post failure
export const todoPostFailureAction = () => {
    return {type : POST_TODO_FAILURE}
}

 