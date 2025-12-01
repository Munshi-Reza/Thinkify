import React, { use } from 'react';



const LatestCourses = ({latestCoursesPromise}) => {
    const courses = use(latestCoursesPromise);
    console.log(courses)
    return (
        <div className='max-w-7xl mx-auto'>
            <h1 className='text-4xl font-bold mb-5 text-center sm:text-start'>Popular Courses:</h1>

            <div className='grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-7xl mx-auto '>
            {
                courses.map(course => <div className="card  w-96 shadow-sm mx-auto bg-gray-800 pt-5 px-3 pb-1">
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

export default LatestCourses;