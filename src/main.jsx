import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/Home/Home.jsx';
import RootLayout from './layout/RootLayout.jsx';
import Register from './components/Register/Register.jsx';
import Login from './components/Login/Login.jsx';
import AllCoursesPages from './components/AllCoursesPages/AllCoursesPages.jsx';
import MyCoursesPage from './components/MyCoursesPage/MyCoursesPage.jsx';
import ContactUs from './components/ContactUs/ContactUs.jsx';
import AboutUs from './components/AboutUs/AboutUs.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'allCourses',
        Component: AllCoursesPages
      },
      {
        path: 'myCourses',
        Component: MyCoursesPage
      },
      {
        path: 'contactUs',
        Component: ContactUs
      },
      {
        path: 'aboutUs',
        Component: AboutUs
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
