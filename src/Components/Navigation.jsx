//jshint esversion:6
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Link, Route } from "react-router-dom";
import Alumni from "./Alumni/Alumni";
import Member from "./members/Members";
import Events from "./Events/Event";
import About from "./About/About";
import HeadContent from "./HeadContent";
import Home from "./Home/Home";
import Contact from "./Contact/Contact";
function Navigation() {
  var [isClosed, setIsClosed] = useState(false);
  var toggleChange = function () {
    setIsClosed(!isClosed);
  };

  return (
    <Router>
      <nav className="navbar fixed-top navbar-expand-lg">
        <Link to="/">
          <img className="logo" src="images/Swastik Logo.png" alt="Swastik Minerals Logo"/>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#top"
          aria-controls="top"
          aria-expanded="false"
          aria-label="Toggle navigation"
          onClick={toggleChange}
        >
          <span className={isClosed ? "menuOpen" : "menuClose"}></span>
          <span className={isClosed ? "menuOpen" : "menuClose"}></span>
          <span className={isClosed ? "menuOpen" : "menuClose"}></span>
        </button>

        <div className="collapse navbar-collapse" id="top">
          <ul className="navbar-nav ml-auto">
            <Link to="/">
              <li className="nav-items">HOME</li>
            </Link>
            <Link to="/Events">
              <li className="nav-items">EVENTS</li>
            </Link>
            <Link to="/Teams">
              <li className="nav-items">OUR TEAMS</li>
            </Link>
            <Link to="/About">
              <li className="nav-items">ABOUT US</li>
            </Link>
            <Link to="/contact">
              <li className="nav-items">CONTACT US</li>
            </Link>
          </ul>
        </div>
      </nav>

      <Routes>
        <Route exact path="/" element={<React.Fragment>
          <HeadContent
            page="Swastik Minerals"
            quote="Good roads coupled with good transportations are essential for good trading."
          />
          <Home />
        </React.Fragment>}>

        </Route>

        <Route path="/Events" element={<React.Fragment>
          <HeadContent
            page="EVENTS"
            quote="Events, we have completed demonstrate what we know. Future Events show what we learn."
          />
          <Events />
        </React.Fragment>}>
        </Route>

        <Route path="/members" elements={<React.Fragment>
          <HeadContent
            page="EXECUTIVE BODY"
            quote="Talent wins games, but teamwork and intelligence win championships."
          />
          <Member />
        </React.Fragment>}>
        </Route>

        <Route path="/Teams" element={<React.Fragment>
          <HeadContent
            page="OUR TEAMS"
            quote="Behind every milestone is a team of dedicated professionals whose knowledge and leadership keep our operations strong, safe, and timely."
          />
          <Alumni />
        </React.Fragment>}>
        </Route>

        <Route path="/About" element={<React.Fragment>
          <HeadContent
            page="ABOUT US"
            quote="Trusted logistics built on reliability and timely performance"
          />
          <About /></React.Fragment>}>
        </Route>

        <Route path="/contact" element={<React.Fragment>
          <HeadContent
            page="CONTACT US"
            quote="Trusted logistics built on reliability and timely performance"
          />
          <Contact /></React.Fragment>}></Route>

      </Routes>
    </Router>
  );
}

export default Navigation;
