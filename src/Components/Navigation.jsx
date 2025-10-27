//jshint esversion:6
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Link, Route } from "react-router-dom";
import Teams from "./Teams/Teams";
import Member from "./members/Members";
import About from "./About/About";
import Home from "./Home/Home";
import Contact from "./Contact/Contact";

function Navigation() {
  var [isClosed, setIsClosed] = useState(false);
  var toggleChange = function () {
    setIsClosed(!isClosed);
  };

  let [quote, setQuote] = useState("");

  function HeadContent(prop){
    return (
      <div className="headerImg">
      <h1>{prop.page}</h1>
      <h3 className="quote">"{prop.quote}"</h3>
      </div>
  
    )
  }

  return (
    <Router>
    <div>
      <nav className="navbar navbar-expand-lg">
        <div styles={{ display: "flex", alignItems: "center", padding: "10px" }}>
          <Link to="/">
            <img className="logo" src="images/Swastik Logo.png" alt="Swastik Minerals Logo" />
          </Link>
        </div>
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
              <li className="nav-items" onClick={()=>{}}>HOME</li>
            </Link>
            <Link to="/About">
              <li className="nav-items">ABOUT US</li>
            </Link>
            <Link to="/Teams">
              <li className="nav-items">TEAMS</li>
            </Link>
            <Link to="/contact">
              <li className="nav-items">CONTACT US</li>
            </Link>
          </ul>
        </div>

      </nav>
      </div>

      <Routes>
        <Route exact path="/" element={<React.Fragment>
          <HeadContent
            page="SWASTIK MINERALS"
            quote="Delivering Trust. On Time, Every Time."
          />
          <Home />
        </React.Fragment>}>

        </Route>
        <Route path="/members" elements={<React.Fragment>
          {/* <HeadContent
            page="EXECUTIVE BODY"
            quote="Talent wins games, but teamwork and intelligence win championships."
          /> */}
          <Member />
        </React.Fragment>}>
        </Route>

        <Route path="/Teams" element={<React.Fragment>
          {/* <HeadContent
            page="OUR TEAMS"
            quote="Behind every milestone is a team of dedicated professionals whose knowledge and leadership keep our operations strong, safe, and timely."
          /> */}
          <Teams />
        </React.Fragment>}>
        </Route>

        <Route path="/About" element={<React.Fragment>
          {/* <HeadContent
            page="ABOUT US"
            quote="Trusted logistics built on reliability and timely performance"
          /> */}
          <About /></React.Fragment>}>
        </Route>

        <Route path="/contact" element={<React.Fragment>
          {/* <HeadContent
            page="CONTACT US"
            quote="Trusted logistics built on reliability and timely performance"
          /> */}
          <Contact /></React.Fragment>}></Route>

      </Routes>
    </Router>
  );
}

export default Navigation;
