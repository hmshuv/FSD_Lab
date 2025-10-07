import React from "react";
import "../App.css";

function About() {
  return (
    <div className="container">
      <h1 className="title">About This App</h1>
      <p className="about-text">
        This Task Manager app is a simple React-based project that allows users to 
        add, delete, and mark tasks as completed. It uses localStorage for saving data 
        and demonstrates multi-page navigation using React Router.
      </p>

      <div className="about-info">
        <p><strong>Developed by:</strong> Himanshu Gupta</p>
        <p><strong>Roll Number:</strong> (Your Roll No)</p>
        <p><strong>Course:</strong> TY B.Tech - CSE (Cyber Security)</p>
      </div>
    </div>
  );
}

export default About;
