import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodoThunk } from "../store/todo/todo.slice";
import { Link } from "react-router-dom";

const CreateTodo = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");
  const { isDarkMode } = useSelector((state) => state.theme);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    dispatch(
      addTodoThunk({
        title: value,
        text: value,
        completed: false,
      })
    );

    setValue("");
  };

  return (
    <div style={{
      backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
      color: isDarkMode ? "#ffffff" : "#000000",
      minHeight: "100vh",
      width: "100%",
      padding: "20px"
    }}>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          className="todo-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">დამატება</button>
        <br /><br />
        <Link to={"/"} className="nav-link" style={{ color: isDarkMode ? "#4dabf7" : "#007bff" }}>
          To List
        </Link>
      </form>
    </div>
  );
};

export default CreateTodo;