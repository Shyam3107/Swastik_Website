import React from "react";
import { FaTruck, FaBoxOpen, FaMedal, FaHandshake } from "react-icons/fa";
import "./Home.css";

const Homepage = () => {

  const clients = ["Ultratech Cement Ltd.", "Shree Cement Ltd", "Ambuja Cement Ltd.", "JK Laxmi Cement Ltd.", "ACC Cement Ltd."];

  const achievements = [
    {
      head: "25+ Years of Excellence",
      detail: "Delivering reliable transport services since our inception.",
    },
    {
      head: "Strong Client Partnerships",
      detail: "Building lasting relationships with industry leaders.",
    },
    {
      head: "Modern Fleet Management",
      detail: "Utilizing advanced technology for efficient logistics.",
    },
    {
      head: "Advanced Logistics Solutions",
      detail: "Implementing cutting-edge strategies for supply chain optimization.",
    }
  ]

  const specializations = [
    {
      title: "Cement & Clinker",
      description: "We ensure smooth transportation of cement and clinker from plants to project sites and distributors, maintaining timely delivery and material integrity. Our fleet is equipped to handle bulk loads efficiently, minimizing spillage and delays.",
    },
    {
      title: "Slag & Fly Ash",
      description: "We manage the movement of slag and fly ash used in cement and construction industries. With specialized handling systems, we guarantee safe and environment-friendly transportation for both dry and wet materials."
    },
    {
      title: "Coal & Minerals",
      description: "From mining zones to industrial consumers, we provide end-to-end logistics for coal, bauxite, limestone, and other minerals. Our network ensures steady supply chains for energy and production industries."
    },
    {
      title: "Iron & Steel Products",
      description: "We transport finished and semi-finished steel, TMT bars, sheets, coils, billets, and ingots with utmost care and precision. Our strong coordination with mills and warehouses enables uninterrupted movement."
    }
  ]

  return (
    <div className="homepage">

      {/* Vision Section */}
      <section className="vision">
        <h2>Our Vision</h2>
        <p>
          Our vision is to become the most trusted and technologically advanced logistics partner in the industry — one that seamlessly connects businesses and people across the globe. We aspire to redefine the logistics experience by setting new standards of reliability, transparency, and efficiency in every delivery we make.
        </p>
        <p>
          We envision a future where logistics isn’t just about moving goods from one place to another, but about creating smarter supply chains that empower businesses to grow without boundaries. Through innovation, digital transformation, and sustainable practices, we aim to deliver not just shipments, but confidence — ensuring that our clients can rely on us for precision, consistency, and excellence every single time.
        </p>
        <p>
          Our ultimate goal is to build a logistics ecosystem that drives progress, supports economic growth, and brings the world closer through dependable transportation and intelligent connectivity.
        </p>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to simplify logistics through smart technology, efficient operations, and exceptional customer service — making every delivery safe, swift, and stress-free. We are dedicated to helping businesses of all sizes move their goods seamlessly, whether across the city or across continents, by combining modern infrastructure with data-driven solutions
        </p>
        <p>
          We operate with a customer-first mindset — understanding the unique needs of each client and delivering tailor-made transportation and supply chain solutions that add real value. Our mission goes beyond logistics; it’s about building long-term partnerships rooted in trust, reliability, and transparency.
        </p>
        <p>
          Through continuous improvement, sustainability initiatives, and the adoption of cutting-edge logistics technology, we are on a mission to move the world forward — one delivery at a time.
        </p>
      </section>

      {/* Specialization Section */}
      <section className="specialization">
        <h2><ul>Our Specialization</ul></h2>
        <div className="specialization-cards">
          {specializations.map((spec, index) => (
            <div key={index} className="special-card">
              <FaBoxOpen size={50} />
              <h3>{spec.title}</h3>
              <p>{spec.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements">
        <h2>Our Achievements</h2>
        <div className="achievement-cards">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <FaMedal size={50} />
              <h3>{achievement.head}</h3>
              <p>{achievement.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients">
        <h2>Our Business Associates</h2>
        <div className="client-logos">
          {clients.map((client, index) => (
            <div key={index} className="client-card">
              <FaHandshake size={50} />
              <p>{client}</p>
            </div>
          ))}
        </div>
      </section>




    </div>
  );
};

export default Homepage;
