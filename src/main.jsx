import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import './index.css'

import HomePage from './pages/HomePage.jsx';
import ResizePage from './pages/ResizePage.jsx';
import RemoveBgPage from './pages/RemoveBgPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App menjadi layout utama
    children: [
      { index: true, element: <HomePage /> },
      { path: "resize", element: <ResizePage /> },
      { path: "remove-background", element: <RemoveBgPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)