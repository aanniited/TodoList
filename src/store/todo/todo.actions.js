export const addTodoAction = (payload ) => ({

    type: 'ADD_TODO' ,
    payload 
    
 

})

export const deleteTodoAction = (id) => ({
  type: 'DELETE_TODO',
  payload: id,
});




export const toggleTodoAction = (id) => ({
  type: 'TOGGLE_TODO',
  payload: id,
});


export default addTodoAction 