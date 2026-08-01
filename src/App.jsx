import { RouterProvider, createBrowserRouter } from "react-router-dom";
import routers from "./routers";
import './App.css';

function App() {
  const router = createBrowserRouter(routers);

  return <RouterProvider router={router} />;
}

export default App;