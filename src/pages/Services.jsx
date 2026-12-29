
import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  const services = [
    {
      number: "01",
      title: "Traditional Cultural Performances",
      description:
        "Experience the richness of African heritage through captivating traditional performances, storytelling, music, and dance.",
      category: "Performances",
    },
    {
      number: "02",
      title: "African Dance & Drumming",
      description:
        "Feel the rhythm of Africa through energetic traditional dance, live drumming, and authentic cultural expression.",
      category: "Dance",
    },
    {
      number: "03",
      title: "Cultural Workshops & Education",
      description:
        "Discover the meaning behind our traditions through engaging workshops designed to educate and inspire.",
      category: "Workshops",
    },
    {
      number: "04",
      title: "Festivals & Special Events",
      description:
        "Bring your festivals, celebrations, and special occasions to life with unforgettable African cultural experiences.",
      category: "Festivals",
    },
  ];

  return (
    <main className="services-page">
      <section className="services-hero">
        <p className="eyebrow">WHAT WE DO</p>

        <h1>
          Bringing Culture
          <span>To Life Through Art.</span>
        </h1>

        <p>
          We connect people with the beauty of African heritage
          through performances, creativity, education, and
          unforgettable cultural experiences.
        </p>
      </section>

      <section className="services-grid">
        {services.map((service) => (
          <Link
            to={`/gallery?category=${encodeURIComponent(service.category)}`}
            className="service-card"
            key={service.number}
          >
            <span className="service-number">
              {service.number}
            </span>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <span className="service-arrow">↗</span>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default Services;
