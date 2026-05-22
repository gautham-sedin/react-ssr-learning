import React from "react";
import CourseCard from "./CourseCard";

function CourseList({ courses }) {
    console.log('Course Card rendered');
    return (
        <div className="course-list">
            {
                courses.map((course) => (
                    <CourseCard key={course.id} course={course}></CourseCard>
                ))
            }
        </div>
    );
}

export default CourseList;