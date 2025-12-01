import React from "react";
import LatestCourses from "../LatestCourses/LatestCourses";
import Caursel from "../Caursel/Caursel";
import WebsiteDetails from "../WebsiteDetails/WebsiteDetails";

const latestCoursesPromise = fetch('http://localhost:3000/courses/limit')
.then(res => res.json());

const Home = () => {
  return (
    <div>
      <Caursel></Caursel>
    
    <LatestCourses latestCoursesPromise={latestCoursesPromise}></LatestCourses>
    <WebsiteDetails></WebsiteDetails>
    </div>

    


    

  );
};

export default Home;
