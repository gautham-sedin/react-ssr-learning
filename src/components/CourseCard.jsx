import React from "react";

function CourseCard({ course }) {
    console.log(`Course card rendered for ${course.title}`);

    return (
        <div className="course-card">
            <h2>{ course.title }</h2>
            <p>Price: {course.price}</p>
        </div>
    );
}

export default CourseCard;