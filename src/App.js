import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Projects } from "./pages/Projects"
import { Contact } from "./pages/Contact"
import { AppLayout } from "./component/layout/AppLayout"
import "./App.css";

 const App = () =>{

  const router = createBrowserRouter ([

    {
      path:"/",
      element:<AppLayout/>,
      children:[
    {
      path:"/",
      element:<Home/>,
    },
    {
      path:"about",
      element:<About/>,
    },
    {
      path:"projects",
      element:<Projects/>,
    },
    {
      path:"contact",
      element:<Contact/>,
    },
  ]
    }
  ]);

   return <RouterProvider router={router}/>    
    
    
}
export default App;