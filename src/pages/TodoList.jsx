import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteTodoThunk, toggleTodoAction, fetchTodos } from "../store/todo/todo.slice";
import { toggleTheme } from "../store/theme/theme.slice";

const TodoListPage = () => {
  const dispatch = useDispatch();
  const { todoList, loading } = useSelector((state) => state.todo);
  const { isDarkMode } = useSelector((state) => state.theme);

  useEffect(() => {
    if (todoList.length === 0) {
      dispatch(fetchTodos());
    }
  }, [dispatch, todoList.length]);

  const activeTodos = todoList?.filter((item) => !item.isDone) || [];

  return (
    <div style={{
      backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
      color: isDarkMode ? "#ffffff" : "#000000",
      minHeight: "100vh",
      padding: "20px"
    }}>
      <button onClick={() => dispatch(toggleTheme())} style={{ marginBottom: "15px" }}>
        {isDarkMode ? " Light Mode" : "Dark Mode"}
      </button>

      <h2>Todo List</h2>

      {loading ? (
        <p>იტვირთება მონაცემები...</p>
      ) : activeTodos.length === 0 ? (
        <p>არ არის დავალებები</p>
      ) : (
        activeTodos.map((item) => (
          <div key={item.id} style={{ display: "flex", gap: "10px", marginBottom: "8px", alignItems: "center" }}>
            <span>{item.text || item.title}</span>

            <button className="btn btn-done" onClick={() => dispatch(toggleTodoAction(item.id))}>
              Done
            </button>

            <button className="btn btn-delete" onClick={() => dispatch(deleteTodoThunk(item.id))}>
              წაშლა
            </button>
          </div>
        ))
      )}

      <br />
      <Link className="nav-link" to="/create" style={{ color: isDarkMode ? "#4dabf7" : "#007bff" }}>
        To Create Page
      </Link>
    </div>
  );
};

export default TodoListPage;