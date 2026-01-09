import React from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from 'react-toastify';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import LandingHome from "./pages/Landing/Home/Landing.jsx";
import LandingAbout from "./pages/Landing/About/About.jsx";
import LandingCareer from "./pages/Landing/Career/Career.jsx";
import LandingContact from "./pages/Landing/Contact/Contact.jsx";
import LadingLayout from "./layouts/LandingLayout.jsx";
import './App.css';
import './index.css';

// (optional) error page
const ErrorPage = () => <h1>Page Not Found</h1>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <LadingLayout />,
    children: [
      {
        index: true,
        element: <LandingHome />,
      },
      {
        path: "home",
        element: <LandingHome />,
      },
      {
        path: "about",
        element: <LandingAbout />,
      },
      {
        path: "careers",
        element: <LandingCareer />,
      },
      {
        path: "contact",
        element: <LandingContact />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);



createRoot(document.getElementById('root')).render(
  <>

    <RouterProvider router = {router} />

  <ToastContainer 
      className="customToastContainer"
      toastClassName="customToast"
    />
  </>
);