import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todo/todo.slice";
import themeReducer from "./theme/theme.slice";
import counterReducer from "./counter/counter.slice";


export const store = configureStore({
  reducer: {
    todo: todoReducer,
    theme: themeReducer,
    counter: counterReducer,
  },
});