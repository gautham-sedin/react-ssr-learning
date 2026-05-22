import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar';
import CourseList from './components/CourseList';

function App() {
  console.log('App component rendered');

  const [count, setCount] = useState(0);

  console.log('App state value: ', count);

  useEffect(() => {
    console.log('App useEffect executed');

    const rootElement = document.getElementById("root");

    console.log("ROOT INNER HTML:");
    console.log(rootElement.innerHTML);
  }, []);

  const courses = [
    {id: 1, title: 'React fundamentals', price: '$145'},
    {id: 2, title: 'Node.js basics', price: '$92'},
    {id: 3, title: 'The concepts of OOPS', price: '$125'},
  ];

  return (
    <>
      <Navbar></Navbar>

      <div className="counter-section">
        <h2>Render Counter Demo</h2>

        <p>Count: {count}</p>

        <button onClick={() => setCount(count + 1)}>
          Increase Count
        </button>
      </div>

      <CourseList courses={courses} />
    </>
  )
}

export default App
