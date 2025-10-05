import React from 'react'
import { NavLink, useLinkClickHandler } from 'react-router-dom'
import '../Style/header.css'

function Header() {

  const clickSide = (props) => {
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
  return (
    <>
      <nav className="navbar">
        <div className="logo">BSD INFOTECH PVT LTD.</div>
        <div className="menu-toggle" onClick={clickSide} id="menu-toggle">☰</div>
        <div className="nav-links" id="nav-links">
       
          <NavLink to="/">Home</NavLink>
          <NavLink to="/About">About</NavLink>
          <NavLink to="/Services">Services</NavLink>

          <a href="#">Contact</a>
        </div>
      </nav>
    </>
  )
}

export default Header