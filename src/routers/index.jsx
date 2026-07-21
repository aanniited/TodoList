import CreateTodoPage from "../pages/CreateTodo";
import TodoListPage from "../pages/TodoList";

const routers = [
  {
    element: <CreateTodoPage />,
    path: "/create",
  },
  {
    element: <TodoListPage />,
    path: "/",
  },
];

export default routers;