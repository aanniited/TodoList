import { useState } from 'react';
import '../ToDoApp.css';

function TodoApp() {
  const [inputValue, setInputValue] = useState("");
  const availavleColors = ["red", "blue", "green", "yellow"]  
  // 1. სამი დამოუკიდებელი სთეითი სამი სვეტისთვის
  const [todos, setTodos] = useState([]);          // Backlog
  const [inProgress, setInProgress] = useState([]);  // In Progress
  const [doneTodos, setDoneTodos] = useState([]);    // Done

  const onChange = (event) => {
    setInputValue(event.target.value);
  };

  const addTodo = () => {
    if (inputValue.trim() === "") return;

    const randomIndex = Math.floor(Math.random() * availavleColors.length);
    const assignedColor = availavleColors[randomIndex];

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      color: assignedColor,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const moveToInProgress = (id) => {
    const todoToMove = todos.find(todo => todo.id === id);
    setTodos(todos.filter(todo => todo.id !== id));
    setInProgress([...inProgress, todoToMove]);
  };

  
  const moveBackToTodo = (id) => {
    const todoToMove = inProgress.find(todo => todo.id === id);
    setInProgress(inProgress.filter(todo => todo.id !== id));
    setTodos([...todos, todoToMove]);
  };

  
  const moveToDone = (id) => {
    const todoToMove = inProgress.find(todo => todo.id === id);
    setInProgress(inProgress.filter(todo => todo.id !== id));
    setDoneTodos([...doneTodos, todoToMove]);
  };

  
  const moveBackToInProgress = (id) => {
    const todoToMove = doneTodos.find(todo => todo.id === id);
    setDoneTodos(doneTodos.filter(todo => todo.id !== id));
    setInProgress([...inProgress, todoToMove]);
  };

  
  const deleteFromInProgress = (id) => {
    setInProgress(inProgress.filter(todo => todo.id !== id));
  };
console.log('todos', todos)
  const deleteFromDone = (id) => {
    setDoneTodos(doneTodos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-page">
      <div className="todo-wrapper">
        <h2>To-Do აპლიკაცია</h2>

        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={onChange}
            placeholder="ჩაწერე დავალება..."
            className="todo-input"
          />
          <button onClick={addTodo} className="add-button">
            დამატება
          </button>
        </div>

        <div className="columns-container">
          
          {/* 1. სვეტი: Backlog */}
          <div className="todo-column Backlog">
            <h3>Backlog</h3>
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} style={{
                border: `1px solid ${todo.color}`
              }}>
                  <span>{todo.text}</span>
                  <button
                    onClick={() => moveToInProgress(todo.id)}
                    style={{
                      backgroundColor: '#2196F3',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      padding: '5px 10px'
                    }}
                  >
                    წინ 
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. სვეტი: In Progress */}
          <div className="todo-column In-progress">
            <h3>In progress</h3>
            <ul className="todo-list">
              {inProgress.map((todo) => (
                <li key={todo.id} style={{
                border: `1px solid ${todo.color}`
              }}>
                  <span>{todo.text}</span>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button onClick={() => moveBackToTodo(todo.id)}>
                      უკან
                    </button>
                    <button 
                      onClick={() => moveToDone(todo.id)}
                      style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '3px', padding: '5px 10px', cursor: 'pointer' }}
                    >
                      წინ 
                    </button>
                    <button
                      onClick={() => deleteFromInProgress(todo.id)}
                      style={{
                        backgroundColor: todo.color,
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        padding: '5px 10px'
                      }}
                    >
                      წაშლა
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. სვეტი: Done */}
          <div className="todo-column Done">
            <h3>Done</h3>
            <ul className="todo-list">
              {doneTodos.map((todo) => (
                <li key={todo.id} style={{
                border: `1px solid ${todo.color}`
              }}>
                  <span>{todo.text}</span>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button onClick={() => moveBackToInProgress(todo.id)}>
                      უკან
                    </button>
                    <button
                      onClick={() => deleteFromDone(todo.id)}
                      style={{
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        padding: '5px 10px'
                      }}
                    >
                      წაშლა
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TodoApp;