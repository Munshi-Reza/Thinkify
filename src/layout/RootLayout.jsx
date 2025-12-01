import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';
import AllCoursesPages from '../components/AllCoursesPages/AllCoursesPages';

const RootLayout = () => {
    return (
        <div className='bg-[#0a0a0a] text-white inter-font'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
            
        </div>
    );
};

export default RootLayout;