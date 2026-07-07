import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import FactPage from "./pages/FactPage"; 
import LinkLayOut from "./layouts/LinkLayOut";


const router = createBrowserRouter([
  {
    path: "/",
    Component: LinkLayOut,
    children: [
      {
        index: true, 
        Component: HomePage
      },
      
      {
        path: "about",
        Component: AboutPage
      },
      {
        path: ":factId", 
        Component: FactPage
      },
      
    ]
  }
]);

export default router;