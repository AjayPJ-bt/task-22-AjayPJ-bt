import React from "react"

const courses = [
  {name: "React", trainer: "Ajay", duration: "6 weeks" },
  {name: "JavaScript", trainer: "Arun", duration: "4 weeks" },
  {name: "HTML & CSS", trainer: "Rahul", duration: "3 weeks" },
  {name: "Node.js", trainer: "priya", duration: "5 weeks" },
  {name: "Python", trainer: "Arul", duration: "8 weeks" },
  {name: "SQL", trainer: "Pj", duration: "4 weeks" },
]

function CourseDashboard() {
  return (
    <div>
      <h1>Course Dashboard</h1>
      <div className="grid">
        {courses.map((course) => (
          <div className="card" key={course.id}>
            <h2>{course.name}</h2>
            <p>Trainer: {course.trainer}</p>
            <p>Duration: {course.duration}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourseDashboard