
import "./About.css";

const culturalPurpose = [
  {
    number: "01",
    title: "Celebrating Heritage",
    description:
      "Honouring the traditions, stories, music, dance, and artistic expressions that connect us to our roots.",
  },
  {
    number: "02",
    title: "Encouraging Creativity",
    description:
      "Creating opportunities for cultural expression through performance, artistic practice, and learning.",
  },
  {
    number: "03",
    title: "Connecting Communities",
    description:
      "Sharing cultural experiences that bring people together and encourage appreciation of our differences.",
  },
];

const specializations = [
  {
    title: "Performing Arts",
    items: [
      "Traditional and contemporary dance performances",
      "African drumming and flute performances",
      "Dance drama and theatrical storytelling",
      "Highlife band performances",
    ],
  },
  {
    title: "Visual and Creative Arts",
    items: [
      "African textile production (Batik, Indigo dyeing – Adire)",
      "Painting and wood carving",
      "Bead making and wire art",
      "Hat making and quilting",
      "Embroidery, hand stitching, and fashion design",
    ],
  },
  {
    title: "Education and Cultural Development",
    items: [
      "Training workshops and skill development programs",
      "Art exhibitions and cultural showcases",
      "Community outreach programs",
      "Event management and cultural programming",
    ],
  },
];

const objectives = [
  "Promoting creativity and craftsmanship among young people",
  "Empowering youths to earn sustainable income through arts and culture",
  "Supporting vulnerable groups including orphans, widows, inmates, persons with disabilities, and underprivileged communities",
  "Organizing training programs, workshops, and consultancy services for schools and cultural institutions",
  "Providing high-quality cultural performances and exhibitions for festivals, official ceremonies, and international events",
];

const performanceHistory = [
  {
    year: "1999",
    events: [
      "Performance during the visit of former US President Bill Clinton to Nigeria",
    ],
  },
  {
    year: "2000",
    events: [
      "Performance at Nigeria @40 Celebration in the Netherlands (Netherlands Congress Hall)",
    ],
  },
  {
    year: "2001",
    events: [
      "Organized workshop, exhibition, and performance in Belgium during Nigerian Cultural Heritage Celebration at Wereld Culturen Centrum",
    ],
  },
  {
    year: "2005–2006",
    events: [
      "Conducted traditional dance and percussion training at École Française Marcel Pagnol, Abuja",
    ],
  },
  {
    year: "2006",
    events: [
      "Performance at Dantata & Sawoe 30th Anniversary, National Stadium Abuja",
    ],
  },
  {
    year: "2008",
    events: [
      "Organized Batik and African drumming workshop in collaboration with Nike Art and Cultural Research Centre and the United States Embassy",
    ],
  },
  {
    year: "2009",
    events: [
      "Conducted Batik, tie and dye workshop and exhibition for the former Italian Ambassador's wife (in collaboration with Nike Art Centre)",
    ],
  },
  {
    year: "2010",
    events: [
      "Performance at Nigeria @50 Celebration organized by Salini Nigeria Ltd (Cultural Centre and Millennium Tower Abuja)",
      "Performance at Nigeria Oil and Gas 10th Anniversary, Abuja",
    ],
  },
  {
    year: "2011–2014",
    events: [
      "Annual performances at Nigeria Oil and Gas Awards Ceremony, Abuja",
    ],
  },
  {
    year: "2014",
    events: [
      "Performance at Green World Awards Night, Abuja",
      "Scripted, directed, and performed dance drama for Hope of Africa Reality Show, Abuja",
    ],
  },
];

const recentPerformances = [
  {
    year: "2023",
    events: [
      "Performance for the Vice President of South Korea at Nike Art Gallery and South Korea National Day at Transcorp Hilton Abuja",
      "Performance for the Chinese Ambassador at Nike Art Gallery",
    ],
  },
  {
    year: "2024",
    events: [
      "Performance at Institut Français during JAPA Dance Drama debut",
      "Performance at Colors of Africa Festival, CSO Centre, Ankara, Turkey",
      "October — Performance for the Turkish Ambassador at Turkish National Day Celebration",
    ],
  },
  {
    year: "2025",
    events: [
      "Performance for the French Embassy (JAPA Dance Drama)",
      "June — Performance for First Ladies of African Nations and the First Lady of Nigeria",
      "June — Performance at Pakistan Embassy, Abuja",
      "June — Performance for Former Minister of Information Lai Mohammed and Minister of Art, Culture & Tourism Hannatu Musa Musawa",
      "July — Performance at Aso Rock Presidential Villa",
      "August — Performance for the Vice President of Colombia",
      "September — Performance for National Counter Terrorism Centre (The Presidency)",
      "Second appearance at Colors of Africa Festival, Ankara, Turkey",
      "September — Performance at New Yam Festival, Transcorp Abuja",
      "November — Performance at Afrimax Cultural Infusion",
      "December — Performance at Groovy December Festival (15–17 December)",
    ],
  },
];

function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <p className="eyebrow">OUR HERITAGE, OUR IDENTITY</p>

        <h1>
          A Heritage
          <span>in Motion</span>
        </h1>

        <p className="about-intro">
          Celebrating African creativity, preserving cultural heritage,
          and sharing the beauty of our traditions through the arts.
        </p>

        <a href="#founder" className="about-button">
          Meet Our Founder <span>↗</span>
        </a>
      </section>

      {/* FOUNDER */}
      <section className="about-founder section-container" id="founder">
        <div className="section-heading">
          <p className="eyebrow">THE PERSON BEHIND THE VISION</p>
          <h2>
            About the <span>Founder</span>
          </h2>
          <p>
            Meet the founder and artistic director behind WAZOBIA Arts
            and Cultural Performances.
          </p>
        </div>

        <div className="founder-grid">
          <div className="founder-photo">
            <img
              src="/images/founder.jpg"
              alt="Mr. Opara Stanley Chinedu, founder and artistic director of WAZOBIA"
              loading="lazy"
            />

            <div className="founder-photo-caption">
              <span>FOUNDER & ARTISTIC DIRECTOR</span>
              <h3>Mr. Opara Stanley Chinedu</h3>
            </div>
          </div>

          <div className="founder-story">
            <span className="founder-label">OUR LEADERSHIP</span>

            <h2>Mr. Opara Stanley Chinedu</h2>

            <p>
              Mr. Opara Stanley Chinedu is the Founder and Artistic
              Director of WAZOBIA Arts and Cultural Performances (WAC&P).
              He is the former Financial Secretary of the Dance Guild
              of Nigeria (Abuja Branch) and currently serves as Cultural
              Manager at Nike Centre for Arts and Culture.
            </p>

            <p>
              He is also a member of the African Arts and Cultural
              Heritage Association (AACHAA).
            </p>

            <p>
              He is a former professor of traditional dance and percussion
              at Ecole Française Marcel Pagnol of Abuja and a recipient
              of the Certificate of Cultural Awareness by the United
              States Embassy Mission.
            </p>

            <div className="founder-highlight">
              <span aria-hidden="true">✦</span>
              <p>
                Through his work in arts and culture, he contributes to
                celebrating and sharing the richness of cultural
                expression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CULTURAL PURPOSE */}
      <section className="about-purpose">
        <div className="section-container">
          <div className="section-heading">
            <p className="eyebrow">WHAT MATTERS TO US</p>
            <h2>
              Our Cultural <span>Purpose</span>
            </h2>
            <p>
              We celebrate culture as a living expression of identity,
              creativity, and community.
            </p>
          </div>

          <div className="purpose-grid">
            {culturalPurpose.map((item) => (
              <article className="purpose-card" key={item.number}>
                <span className="purpose-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE IN ACTION */}
      <section className="about-approach section-container">
        <div className="approach-panel">
          <div>
            <p className="eyebrow">CULTURE IN ACTION</p>
            <h2>
              Keeping Culture <span>Alive</span>
            </h2>
            <p>
              Cultural heritage continues to grow when it is practised,
              shared, taught, and experienced. WAZOBIA Arts and Cultural
              Performances celebrates this living connection between
              tradition and creativity.
            </p>
          </div>

          <a href="/services" className="about-button">
            Explore Our Services <span>↗</span>
          </a>
        </div>
      </section>

      {/* COMPANY PROFILE */}
      <section className="company-about section-container" id="company-about">
        <div className="company-heading">
          <p className="eyebrow">OUR COMPANY PROFILE</p>
          <h2>
            Our Heritage. <span>Our Legacy.</span>
          </h2>
        </div>

        {/* ORGANIZATION HISTORY */}
        <div className="profile-block">
          <h3>About the Organization</h3>

          <p>
            Wazobia Art and Cultural Performances (WACP) is a
            professional cultural and performing arts company
            based in Abuja, Nigeria. The organization was
            officially registered with the Corporate Affairs
            Commission (CAC) in 2009.
          </p>

          <p>
            WACP was originally founded in 2002 in Lagos,
            Nigeria, under the name Small World Cultural
            Troupe. Over the years, the organization expanded
            its vision, structure, and artistic impact, leading
            to its rebranding as Wazobia Art and Cultural
            Performances.
          </p>

          <p>
            Today, WACP stands as a creative hub where talent
            is discovered, nurtured, and professionally
            developed. We combine traditional African heritage
            with modern stage presentation to promote culture
            locally and internationally.
          </p>
        </div>

        {/* SPECIALIZATIONS */}
        <div className="profile-block">
          <div className="profile-section-heading">
            <p className="eyebrow">OUR AREAS OF SPECIALIZATION</p>
            <h3>What We Do</h3>
          </div>

          <div className="specialization-grid">
            {specializations.map((area, index) => (
              <article className="specialization-card" key={area.title}>
                <span className="purpose-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h4>{area.title}</h4>

                <ul>
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* OBJECTIVES */}
        <div className="profile-block objectives-block">
          <h3>Our Aims and Objectives</h3>

          <p>
            WACP is committed to cultural preservation,
            youth empowerment, and social development.
            Our core objectives include:
          </p>

          <ul className="objectives-list">
            {objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>

        {/* PAST PERFORMANCES */}
        <div className="profile-block">
          <p className="eyebrow">OUR JOURNEY THROUGH THE YEARS</p>
          <h3>Major Past Performances, Workshops & Exhibitions</h3>

          <p>
            Over the years, WACP has successfully delivered
            performances and cultural programs both in
            Nigeria and internationally.
          </p>

          <div className="profile-timeline">
            {performanceHistory.map((item) => (
              <article className="timeline-item" key={item.year}>
                <strong>{item.year}</strong>

                <div>
                  {item.events.map((event) => (
                    <p key={event}>{event}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* RECENT PERFORMANCES */}
        <div className="profile-block">
          <p className="eyebrow">CULTURE ON THE WORLD STAGE</p>
          <h3>Recent Major Performances (2023–2025)</h3>

          <p>
            WACP continues to represent Nigerian culture on
            prestigious local and international platforms.
          </p>

          <div className="profile-timeline">
            {recentPerformances.map((item) => (
              <article className="timeline-item" key={item.year}>
                <strong>{item.year}</strong>

                <div>
                  {item.events.map((event) => (
                    <p key={event}>{event}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* VISION */}
        <div className="profile-block profile-vision">
          <p className="eyebrow">LOOKING TO THE FUTURE</p>
          <h3>Our Vision</h3>

          <p>
            To become a leading African cultural organization
            that promotes heritage, creativity, and social
            impact through world-class artistic performances
            and training programs.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
