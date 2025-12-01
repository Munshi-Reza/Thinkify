import React, { use } from 'react';

const allCoursesPromise = fetch('http://localhost:3000/courses/all')
    .then(res => res.json());

const AllCoursesPages = () => {
    
    
const allCourses = use(allCoursesPromise);
console.log(allCourses)
    return (
        <div>
          <h1 className='text-5xl p-5 m-5 font-bold '>All Courses:</h1>


          <div className='grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-7xl mx-auto'>
          {
            allCourses.map(course => <div className="card  w-96 shadow-sm mx-auto bg-gray-800 pt-5 px-3 pb-1">
  <figure>
    <img className='cover'
      src={course.product_image} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{course.product_name}</h2>
    <p>{course.product_description}</p>
    <div className="card-actions justify-end">
        <p>{course.product_rating}</p>
      <button className="btn btn-primary">${course.product_price}</button>
    </div>
  </div>
</div>)
          }
        </div>
        </div>
    );
};

export default AllCoursesPages;