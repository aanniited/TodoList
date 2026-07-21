import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router-dom"





import { deleteTodoAction, toggleTodoAction } from "../store/todo/todo.actions"

const TodoListPage = () => {
  const { todoList } = useSelector((state) => state.todo)
  const dispatch = useDispatch()

 
  const activeTodos = todoList.filter((item) => !item.isDone)

  return (
    <div>
      <h2>Todo List</h2>
      
      {activeTodos.length === 0 ? (
        <p>არ არის  დავალებები</p>
      ) : (
        activeTodos.map((item) => (
          <div key={item.id} style={{ display: "flex", gap: "10px", marginBottom: "8px", alignItems: "center" }}>
            
            <span>{item.text || item.title}</span>

            
            <button className="btn btn-done" onClick={() => dispatch(toggleTodoAction(item.id))}>
              Done
            </button>

           
            <button className="btn btn-delete" onClick={() => dispatch(deleteTodoAction(item.id))}>
              წაშლა
            </button>
          </div>
        ))
      )}

      <br />
      <Link className="nav-link" to="/create">To Create Page</Link>
    </div>
  )
}

export default TodoListPage