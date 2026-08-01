import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// async-ები 
export const fetchTodos = createAsyncThunk("todo/fetchTodos", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
  return await res.json();
});

export const addTodoThunk = createAsyncThunk("todo/addTodoThunk", async (newTodo) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTodo),
  });
  return await res.json();
});

export const deleteTodoThunk = createAsyncThunk("todo/deleteTodoThunk", async (id) => {
  await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: "DELETE",
  });
  return id;
});

const initialState = {
  todoList: [],
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  
  reducers: {
    addTodoAction: (state, action) => {
      state.todoList.unshift(action.payload);
    },
    deleteTodoAction: (state, action) => {
      state.todoList = state.todoList.filter((item) => item.id !== action.payload);
    },
    toggleTodoAction: (state, action) => {
      const item = state.todoList.find((i) => i.id === action.payload);
      if (item) {
        item.isDone = !item.isDone;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todoList = action.payload.map((item) => ({
          ...item,
          isDone: item.completed,
          text: item.title,
        }));
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTodoThunk.fulfilled, (state, action) => {
        state.todoList.unshift({
          ...action.payload,
          isDone: false,
          text: action.payload.text || action.payload.title,
        });
      })
      .addCase(deleteTodoThunk.fulfilled, (state, action) => {
        state.todoList = state.todoList.filter((item) => item.id !== action.payload);
      });
  },
});

export const { addTodoAction, deleteTodoAction, toggleTodoAction } = todoSlice.actions;
export default todoSlice.reducer;