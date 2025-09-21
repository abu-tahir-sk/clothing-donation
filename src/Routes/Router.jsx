import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "../components/ErrorPage/ErrorPage";
import Home from "../HomeLayout/Home";
import Main from "../Layouts/Main/Main";

const Router = createBrowserRouter([
      {
            path:"/",
            element:<Main></Main>,
            children:[
                  {
                       path:"/",
                       element:<Home></Home>
                  }
            ]
      },
      {
            path:"*",
            element:<ErrorPage></ErrorPage>
      }
])
      
export default Router;