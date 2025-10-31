import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Update from './Component/update.jsx';






const router = createBrowserRouter([
  {
    path:"/",
    Component:App
  },
  {
    path: "/update/:id",
    loader:({params})=>fetch(`http://localhost:3000/student/${params.id}`),
    element:<Update></Update>
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
