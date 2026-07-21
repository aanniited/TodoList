import { useState } from "react"
import { useDispatch } from "react-redux"
import addTodoAction from "../store/todo/todo.actions"
import { Link } from "react-router-dom"


const CreateTodo = () => {
  const dispatch = useDispatch()
  const [value, setValue] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()

    if (!value.trim()) return 
    
    dispatch(
      addTodoAction({
        id: Date.now(),    
        text: value,       
        isDone: false,     
      })
    )

    console.log(value)
    setValue('')
  }

  return (
    <form onSubmit={onSubmit}>
      <input 
        type="text" 
        className="todo-input"
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
      />
      <button type="submit" className="btn btn-primary"> დამატება </button>
      <Link to={'/'} className="nav-link"> To List</Link>
    </form>
  )
}

export default CreateTodo