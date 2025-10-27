//jshint esversion:6
import React from "react";
import WhatWeDo from "./What-we-do";
import { FaTruck, FaBoxOpen, FaMedal, FaHandshake } from "react-icons/fa";
import { IoDiamondSharp } from "react-icons/io5";

import "./styles.css";

function About() {
  return (
    <>
      <section style={{margin:"20px", textAlign:"center"}}>
        <p>With over 25 years of operational excellence, Swastik Minerals stands as a trusted name in logistics and material transportation across India. Headquartered in Kohka Tilda, Raipur (Chhattisgarh), and with branch operations in Hirmi, Rawan, Baikunth, Ahiwara, Semradih, and Kurkudih, we specialize in the efficient, safe, and timely movement of bulk and industrial materials including coal, clinker, cement, slag, gypsum, and iron scrap.</p>
        <p>Backed by a robust fleet of 200+ vehicles and a dedicated team of professionals, we ensure seamless logistics solutions across Chhattisgarh, Odisha, Madhya Pradesh, Jharkhand, Andhra Pradesh, and neighboring states.</p>
        <p>Partnering with reputed industrial giants like Ultratech Cement, Shree Cement, JK Lakshmi Cement, and Ambuja Cement, we take pride in delivering reliability, precision, and performance in every consignment.</p>
        <p>
          At Swastik Minerals, we move more than materials — we move trust, efficiency, and progress across India’s industrial landscape.
        </p>
      </section>
      {/* Specialization Section */}
      <section className="specialization">
        <h2>Our Values</h2>
        <div className="specialization-cards">
          <div className="special-card">
            <IoDiamondSharp size={50} />
            <h3>Reliability</h3>
            <p>We deliver on our promises — ensuring that goods reach their destination safely and on time, every time.</p>
          </div>
          <div className="special-card">
            <IoDiamondSharp size={50} />
            <h3>Safety First</h3>
            <p>We prioritize the safety of our drivers, vehicles, and cargo through strict compliance and continuous monitoring.</p>
          </div>
          <div className="special-card">
            <IoDiamondSharp size={50} />
            <h3>Efficiency</h3>
            <p>We optimize routes, resources, and operations to ensure cost-effective and timely delivery of every shipment.</p>
          </div>
          <div className="special-card">
            <IoDiamondSharp size={50} />
            <h3>Customer Commitment</h3>
            <p>Our clients are at the heart of everything we do — we strive to exceed expectations and build lasting relationships.</p>
          </div>
          <div className="special-card">
            <IoDiamondSharp size={50} />
            <h3>Innovation</h3>
            <p>We embrace technology and continuous improvement to enhance logistics operations and customer experience.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
