import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Coffees from "../pages/Coffees";
import Dashboard from "../pages/Dashboard";
import CoffeeCards from "../components/CoffeeCards";
import CoffeeDetails from "../pages/CoffeeDetails";

const router=createBrowserRouter([
    {
        path:"/",
        element:<MainLayout></MainLayout>,
        children:[
            {
                path:"/",
                element:<Home></Home>,
                loader :()=>fetch('/public/assets/categories.json'),
                children:[
                    {
                        path:"/",
                        element:<CoffeeCards></CoffeeCards>,
                        loader:()=>fetch('/public/assets/coffees.json')
                    },
                    {
                        path:"/category/:category",
                        element:<CoffeeCards></CoffeeCards>,
                        loader:()=>fetch('/public/assets/coffees.json')
                    }
                ]
            },
            {
                path:"/coffees",
                element:<Coffees></Coffees>,
                loader:()=>fetch('/public/assets/coffees.json')
            },
            {
                path:"/dashboard",
                element:<Dashboard></Dashboard>
            },
            {
                path:"/coffee/:id",
                element:<CoffeeDetails></CoffeeDetails>,
                loader:()=>fetch('/public/assets/coffees.json')
            }
        ]
    }
])
export default router