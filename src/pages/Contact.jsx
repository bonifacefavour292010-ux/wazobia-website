
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const businessEmail = 'wazobiacultural2009@gmail.com';
  const whatsappNumber = '2348038255479';

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function getMessage() {
    return `Hello WAZOBIA,

Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;
  }

  function sendEmail(e) {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(getMessage());

    window.location.href =
      `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  }

  function sendWhatsApp(e) {
    e.preventDefault();

    const message = encodeURIComponent(getMessage());

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      '_blank'
    );
  }

  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <p className="eyebrow">LET'S CONNECT</p>

        <h1>
          Let's Bring
          <span>Culture to Life.</span>
        </h1>

        <p className="contact-intro">
          Planning a cultural event, performance, workshop,
          or creative collaboration? We'd love to hear from you.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-content">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">

          <p className="eyebrow">GET IN TOUCH</p>

          <h2>Let's Start a Conversation</h2>

          <p className="contact-description">
            Whether you're planning an event, seeking a cultural
            performance, or interested in our workshops,
            we're ready to connect with you.
          </p>

          <div className="contact-info-cards">

            {/* PHONE */}
            <a
              href={`tel:+${whatsappNumber}`}
              className="info-card"
            >
              <div className="info-icon">☎</div>

              <div className="info-card-text">
                <span>PHONE</span>
                <h3>+234 803 825 5479</h3>
                <p>Call us to discuss your plans</p>
              </div>

              <span className="info-arrow">↗</span>
            </a>

            {/* EMAIL */}
            <a
              href={`mailto:${businessEmail}`}
              className="info-card"
            >
              <div className="info-icon">✉</div>

              <div className="info-card-text">
                <span>EMAIL</span>
                <h3>{businessEmail}</h3>
                <p>Send us your enquiries</p>
              </div>

              <span className="info-arrow">↗</span>
            </a>

            {/* LOCATION */}
            <div className="info-card">
              <div className="info-icon">⌖</div>

              <div className="info-card-text">
                <span>LOCATION</span>
                <h3>Abuja, Nigeria</h3>
                <p>
                  NIKE ART GALLERY, By MRS Filling Station,
                  Km 7.5, Piwoyi
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-card">

          <p className="eyebrow">SEND US A MESSAGE</p>

          <h2>Have a Project in Mind?</h2>

          <form className="contact-form">

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is your enquiry about?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your enquiry..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-buttons">

              <button
                type="button"
                className="contact-button email-button"
                onClick={sendEmail}
              >
                Send via Email ↗
              </button>

              <button
                type="button"
                className="contact-button whatsapp-button"
                onClick={sendWhatsApp}
              >
                Send via WhatsApp ↗
              </button>

            </div>
          </form>
        </div>

      </section>
    </main>
  );
}

export default Contact;
