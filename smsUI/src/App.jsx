import logo from "./assets/logo.png";
import building from "./assets/building.png";
import { useState } from 'react'
import photo1 from "./assets/photo1.jpeg";
import './App.css'
import Carousel from "./Carousel";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
  <nav class="navbar">
   

<div class="logo-container">
<img src={logo} alt="School Logo" width="100" height="100" />
    
      <div class="logo-text">UMV MAHADEOPUR</div>
</div>
 <div class="nav-links">
      <a href="#">Home</a>
      <a href="#">About</a>
      <a href="#">Academics</a>
      <a href="#">Admissions</a>
      <a href="#">Contact</a>
    </div>

    <a href="#" class="btn">Apply Now</a>
  </nav>


  <section class="hero">
    <div class="hero-text">
      <h1>Inspiring Young Minds For A Better Tomorrow</h1>
      <p>
          Utkramit Ucch Madhyamik Vidhyalay is dedicated to providing high-quality education
          in a safe, supportive, and inspiring environment. Our mission is to
          nurture young minds, encourage creativity, and build strong values
          that help students succeed in academics and life.
        </p>

        <p>
          With experienced teachers, modern classrooms, advanced learning
          methods, and a focus on overall development, we prepare students to
          become confident, responsible, and future-ready individuals.
        </p>

       

      <a href="#" class="btn">Explore Programs</a>
    </div>

    <div class="">
     <Carousel />
    </div>
  </section>

  <section class="features">
    <div class="section-title">
      <h2>Why Choose Us</h2>
      <p>Providing excellence in education and student development.</p>
    </div>

    <div class="feature-grid">

      <div class="feature-card">
        <div class="icon">📚</div>
        <h3>Quality Education</h3>
        <p>
          Experienced teachers and a modern curriculum designed for success.
        </p>
      </div>

      <div class="feature-card">
        <div class="icon">🏆</div>
        <h3>Achievements</h3>
        <p>
          Award-winning students in academics, sports, and competitions.
        </p>
      </div>

      <div class="feature-card">
        <div class="icon">💻</div>
        <h3>Smart Classes</h3>
        <p>
          Interactive digital classrooms that make learning engaging.
        </p>
      </div>

      <div class="feature-card">
        <div class="icon">⚽</div>
        <h3>Sports & Activities</h3>
        <p>
          Encouraging physical fitness and extracurricular excellence.
        </p>
      </div>

    </div>
  </section>


  <section class="about">
    <img src={building} alt="School Campus"/>

    <div class="about-text">
      <h2>About Our School</h2>

      <p>
        Founded with a vision to empower students through education,
        Utkramit Ucch Madhyamik Vidhyalay combines academic excellence with creativity,
        discipline, and leadership development.
      </p>

      <p>
        We focus on building confident individuals who are ready to face
        global challenges with knowledge and integrity.
      </p>

      <a href="#" class="btn">Read More</a>
    </div>
  </section>


  <section class="stats">

    <div class="stat">
      <h2>1200+</h2>
      <p>Students</p>
    </div>

    <div class="stat">
      <h2>30+</h2>
      <p>Teachers</p>
    </div>

    <div class="stat">
      <h2>70+</h2>
      <p>Years Experience</p>
    </div>

    <div class="stat">
      <h2>90%</h2>
      <p>Success Rate</p>
    </div>

  </section>


  <section class="cta">
    <h2>Admissions Open For 2026</h2>

    <p>
      Join a community that nurtures talent, creativity, and academic
      excellence. Give your child the best environment to learn and grow.
    </p>

    <a href="#" class="btn">Enroll Today</a>
  </section>


  <footer>
    <p>© 2026 Utkramit Ucch Madhyamik Vidhyalay. All Rights Reserved.</p>
  </footer>


      </>
  )
}

export default App
