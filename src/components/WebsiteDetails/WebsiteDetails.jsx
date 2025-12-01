import React from 'react';

const WebsiteDetails = () => {
    return (
        <div className='max-w-7xl mx-auto mt-5'>
            
            <div className='flex  justify-around flex-col-reverse'>
                
                <div className='mt-5 '>
                    <h1 className='text-7xl font-semibold mb-3 text-center sm:text-start'>Why Choose Us</h1>
                    <ul className='text-2xl font-semibold text-center sm:text-start'>
                        <li>Expert instructors with industry experience</li>
                        <li>Courses designed for practical skills, not just theory</li>
                        <li>Affordable pricing and lifetime access</li>
                        <li>Certificates to boost your career</li>
                        <li>24/7 support for students</li>
                    </ul>
                </div>
                <div>
                    <img src="https://i.ibb.co.com/bjhdc986/download-7.jpg" alt="" />
                </div>
            </div>
            <div className='mt-10 p-15'>
                <h1 className='text-5xl font-semibold mb-3'>Top Instructors:</h1>
                <ul className='text-4xl font-semibold my-7'>
                    <li className='mb-2 mt-10'>1.CEO of Thinkify <span className='text-blue-500 font-bold'>Rezaul Munshi</span></li>
                    <img src="https://i.ibb.co.com/S7489GJ8/515438760-731365002948437-245961020249452323-n.jpg" className='rounded-full' alt="" />
                    <li className='mb-2 mt-10'>2.Advisor Shusmoy Ibn Amzad</li>
                    <img className='rounded-full h-50 w-50' src="https://i.ibb.co/zVPyMYmz/133734729-155084306396859-2750303360136763086-n.jpg" alt="" />
                    <li className='mb-2 mt-10'>3.Professor Jahangir Munshi</li>
                    <li className='mb-2 mt-10'>3.Eng.Ushan Ahmed</li>
                </ul>
            </div>
        </div>
    );
};

export default WebsiteDetails;