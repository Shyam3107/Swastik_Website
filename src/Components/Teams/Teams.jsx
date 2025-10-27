//jshint esversion:6
import React, { useState } from "react";

import { teamMembers } from "./TeamDetails";
import Image from "../Image";
import "./styles.css";

function alumnus({ name, designation, description, degree }, index) {
  const imgAddress = "images/Teams/" + name + ".jpg";
  return (
    <div key={index} className="row">
      <div className="col-lg-5 col-md-12 alumnus-pic">
        <Image src={imgAddress} />
      </div>
      <div className="col-lg-5 col-md-12 alumnus-content">
        <h4>Name: {name} {" "} {degree ?`(${degree})`: ""}
        </h4>
        <h4>Designation: {designation}</h4>
        <em>
          <h6>"{description}"</h6>
        </em>
      </div>
      <br />
      <hr />
      <br />
    </div>
  )
}

function Alumni() {
  const teams = teamMembers.map(alumnus);
  return (
    <div style={{ margin: "50px 20px" }}>
      {teams}
    </div>
  );
}

export default Alumni;
