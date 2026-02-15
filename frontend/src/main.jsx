import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import {Toaster} from "react-hot-toast"

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { UserProvider } from './hooks/useUser.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // This acts as your layout
    children: [
      {
        path: "dashboard", // No leading slash needed for children
        element: <DashboardPage />
      },
      {
        path: "register",
        element: <RegisterPage />
      },
      {
        path: "login",
        element: <LoginPage />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
       <Toaster/>
    <RouterProvider router={router}/>
    </UserProvider>
   
  </StrictMode>,
)
