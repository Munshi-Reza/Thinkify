import React from 'react';
import { SiStudyverse } from "react-icons/si";
import { Link, NavLink } from 'react-router';


const Navbar = () => {
  const links = <>
     <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to='/allCourses'>All Courses</NavLink></li>
      <li><NavLink to='/myCourses'>My Courses</NavLink></li>
      <li><NavLink to='/contactUs'>Contact Us</NavLink></li>
      <li><NavLink to='/aboutUs'>About Us</NavLink></li>
     </>
    return (

      
     

        <div className="navbar shadow-sm bg-gray-900 opacity-90 z-100 ">
  <div className="navbar-start ">
    <div className="dropdown ">
      <div tabIndex={0} role="button" className="btn btn-ghost hover:bg-green-400 lg:hidden">
        <svg  xmlns="http://www.w3.org/2000/svg" className="h-5 w-5   border-0 btn-ghost text-xl text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-gray-900 rounded-box z-1 mt-3 w-52 p-2 shadow ">
      {links}
        <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="">
    <li><a>Dashboard</a></li>
  </div>
  <ul tabIndex="-1" className="dropdown-content menu bg-gray-900 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>My enrolled course</a></li>
    <li><a>Add course</a></li>
    <li><a>My added course</a></li>
  </ul>
</div>
      </ul>
    </div>
    <Link to='/' className="btn hover:bg-green-400 hover:text-white border-0 btn-ghost text-xl text-green-400 inter-font"><SiStudyverse />Thinkify</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 items-center">
      {links}

      <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="">
    <li><a>Dashboard</a></li>
  </div>
  <ul tabIndex="-1" className="dropdown-content menu bg-gray-900 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>My enrolled course</a></li>
    <li><a>Add course</a></li>
    <li><a>My added course</a></li>
  </ul>
</div>
    </ul>
  </div>
  <div className="navbar-end">
    <Link to="/login" className="btn btn-primary active:text-white">Sign In</Link>
  </div>
</div>
    );
};

export default Navbar;