import React from 'react'
import "./Book.css";
import HTMLFlipBook from 'react-pageflip';
const Book = () => {


  return (
    <>
       <HTMLFlipBook width={300} height={400} size="fixed" showCover={true}>
        <div className="demoPage">
            <div className="page1">
               <h1>Sowbakyavathi</h1>
            </div>
        </div>
                <div className="page">
          <div className="mainf">
            <div className="fis">
            <h1>PORTFOLIO</h1>
            </div>
          
          </div>
        </div>

        <div className="page">
          <div className="content1">
            <h2>About Me</h2>
            <p>
              My name is Sowbakyavathi, and I am a dedicated and motivated individual
              with a strong passion for technology and continuous learning. I have
              a solid understanding of programming concepts, data structures, and
              problem-solving techniques. I enjoy working on practical projects
              that focus on writing clean, efficient, and reliable code. I am quick
              to adapt to new tools.
            </p>
          </div>
        </div>

        <div className="page">
          <div className="content">
            <h2>SKILLS</h2>
            <p>
              <strong>Programming Languages:</strong> C, C++, Python, JavaScript
              <br />
              <strong>Web Technologies:</strong> HTML5, CSS3, React.js
              <br />
              <strong>Tools & Platforms:</strong> Git, GitHub, VS Code
              <br />
              <strong>Core Concepts:</strong> Data Structures & Algorithms,
              Object-Oriented Programming, DBMS, Basic Operating Systems
            </p>
          </div>
        </div>

        <div className="page">
          <div className="content">
            <h2>PROJECTS</h2>
            <p>
              <strong>Personal Portfolio Website:</strong> A responsive personal portfolio website to showcase my skills, projects, and contact details. <br />
              <strong>Tech Used:</strong> HTML, CSS, React <br />
              <strong>Role:</strong> Designed and developed the complete application
            </p>
            <p>
              <strong>Resume Card / UI Components:</strong> Created animated resume cards and UI components with clean CSS animations and layouts. <br />
              <strong>Tech Used:</strong> HTML, CSS <br />
              <strong>Role:</strong> UI design and implementation
            </p>
          </div>
        </div>

        <div className="page">
          <div className="content">
            <h2>EXPERIENCE/INTERNSHIP</h2>
            <p>
               Student Developer: Currently focused on learning, building projects, and improving coding skills through consistent practice and academic coursework.
            </p>
            <h2>EDUCATION</h2>
            <p>B.TECH AI&DS - SECOND YEAR</p>
          </div>
        </div>

        <div className="page">
          <div className="content">
            <h2>CERTIFICATES</h2>
            <p>
              Practicing DSA problems on platforms like LeetCode / CodeChef. <br />
              Completed online courses in Web Development & Programming. <br />
              Active learner with hands-on mini projects.
            </p>
          </div>
        </div>
        <div className="last">
          <div className="last1">
            <h2>CONTACT</h2>
            <p>
              <strong>Email:</strong> XXXXXXXXXXXXXXXXXXXXXX <br />
              <strong>Phone:</strong> +91 763951227 <br />
              <strong>Location:</strong> Dharapuram, Tamil Nadu, India
            </p>
          </div>
        </div>

      </HTMLFlipBook>  
    </>
  )
}

export default Book
