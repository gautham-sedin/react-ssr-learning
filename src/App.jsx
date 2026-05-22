import React from "react";
import { useState, useEffect } from 'react'
// import './App.css'
import Navbar from './components/Navbar';
import CourseList from './components/CourseList';

function App() {
  console.log('App component rendered');

  const courses = [
    {id: 1, title: 'React fundamentals', price: '$145'},
    {id: 2, title: 'Node.js basics', price: '$92'},
    {id: 3, title: 'The concepts of OOPS', price: '$125'},
  ];

  return (
    <>
      <Navbar></Navbar>
      <CourseList courses={courses} />
    </>
  )
}

export default App
