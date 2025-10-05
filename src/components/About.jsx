import React from 'react'
import '../Style/about.css'
import SubHeaer from './Pages/SubHeaer'

function About() {
  return (
  <>
<SubHeaer pors={{desc:"We are passionate about building awesome things 🚀",header:'About'}}></SubHeaer>
  <section className="mission">
    <h2>Our Mission</h2>
    <p>
      At <strong>Awesome Inc.</strong>, our mission is to create user-friendly
      digital experiences that inspire and empower. We believe in innovation,
      teamwork, and making technology accessible for everyone.
    </p>
  </section>
  <section className="team">
    <h2>Meet Our Team</h2>
    <div className="team-grid">
      <div className="team-member">
        <img src="https://via.placeholder.com/100" alt="Team Member" />
        <h3>Jane Doe</h3>
        <p>CEO &amp; Visionary</p>
      </div>
      <div className="team-member">
        <img src="https://images.unsplash.com/photo-1758445048994-d337f97acf4c?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Team Member" />
        <h3>John Smith</h3>
        <p>Lead Developer</p>
      </div>
      <div className="team-member">
        <img src="https://via.placeholder.com/100" alt="Team Member" />
        <h3>Emily Davis</h3>
        <p>UI/UX Designer</p>
      </div>
      <div className="team-member">
        <img src="https://via.placeholder.com/100" alt="Team Member" />
        <h3>Michael Lee</h3>
        <p>Project Manager</p>
      </div>
    </div>
  </section>
  <section className="contact">
    <h2>Get in Touch</h2>
    <p>We’d love to hear from you. Reach out anytime!</p>
    <a href="mailto:hello@example.com">Email Us</a>
    <a href="#">LinkedIn</a>
    <a href="#">Twitter</a>
  </section>
</>

  )
}

export default About