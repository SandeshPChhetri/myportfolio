import { useState, useEffect } from "react";
import "./css/App.css";

const ME = {
  name: "Sandesh Pandit Chhetri",
  short: "Sandesh",
  tagline:
    "I am a mern stack developer with knowledge of devops, aws and networking.",
  role: "Software Developer | Networking Enthusiast | Devops | AWS",
  email: "chhetrisameer987@gmail.com",
  phone: "+977 9741668427",
  education: {
    field: "Bachelor in Computer Engineering",
    university: "Purbhanchal University",
    college: "Khwopa Engineering College",
    semester: "8th semester",
    year: "4th year",
  },
  intro: [
    "I'm Sandesh Pandit Chhetri, a Computer Engineering student and aspiring Software Engineer from Nepal.",
    "I'm passionate about building web applications, exploring modern technologies, and understanding how systems work behind the scenes. I have experience working with the MERN stack (MongoDB, Express.js, React.js, and Node.js), Django and a growing interest in Computer Networking, Cloud Computing, and DevOps.",
    "Beyond writing code, I enjoy learning about infrastructure, exploring new tools, solving technical problems, and turning ideas into practical solutions.",
    "I'm continuously working to expand my skills, build meaningful projects, and grow into an engineer who can contribute to both software development and modern technology infrastructure.",
  ],
  // intro: `I'm Sandesh Pandit Chhetri, a Computer Engineering student and aspiring Software Engineer from Nepal. I'm passionate about building web applications, exploring modern technologies, and understanding how systems work behind the scenes. I have experience working with the MERN stack (MongoDB, Express.js, React.js, and Node.js) and a growing interest in Computer Networking, Cloud Computing, and DevOps.Beyond writing code, I enjoy learning about infrastructure, exploring new tools, solving technical problems, and turning ideas into practical solutions.I'm continuously working to expand my skills, build meaningful projects, and grow into an engineer who can contribute to both software development and modern technology infrastructure.`,
  stats: [
    ["5+", "Projects completed", "Web apps and tools built end to end."],
    ["3+", "Years learning", "Self-taught plus university coursework."],
  ],
  socials: [
    ["GitHub", "https://github.com/SandeshPChhetri"],
    ["LinkedIn", "https://www.linkedin.com/in/zerry-chhetri-506798410/"],
  ],
};

const PROJECTS = [
  {
    title: "GrubMate : Food Ordering and Delivery Application ",
    tag: "Web",
    text: "A full-stack ordering platform with three roles: customers, restaurants and delivery riders. It supports food ordering, with real-time order status and live rider location on a map, all updated over WebSockets without polling.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Django REST Framework",
      "Django Channels",
      "WebSockets",
      "TanStack Query",
      "Leaflet",
      "POSTGRESQL",
    ],
    link: "https://github.com/orgs/FoodDeliveryProject/repositories",
  },
  {
    title: "Personal Portfolio Website",
    tag: "Web and DevOps",
    text: "A responsive full-stack personal portfolio built with React and Node.js to showcase my projects and technical skills. It features a REST API-powered contact form with Resend email integration, with the frontend deployed on Vercel and backend hosted on Render.",
    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Resend API",
      "REST API",
      "Vercel",
      "Render",
    ],
    link: "https://github.com/SandeshPChhetri/myportfolio",
  },
  {
    title: "StudyBud : Study and Community Web App",
    tag: "Web and Devops",
    text: "A Django web app where users join topic-based study rooms, chat, search for rooms and see recent activity. It is containerized with Docker Compose (Gunicorn and PostgreSQL), and a GitHub Actions pipeline tests and builds it on every push.",
    stack: ["Django", "PostgreSQL", "Github Actions", "Docker"],
    link: "https://github.com/SandeshPChhetri/studyBud",
  },
  {
    title: "Diabetes For Child And Adolescent Clinical RAG System",
    tag: "ML",
    text: "A retrieval-augmented question-answering system for diabetes in children and adolescents. It retrieves the most relevant research passages, and two fine-tuned BiomedBERT classifiers stop it from answering when a question is out of scope or the evidence is too weak.",
    stack: [
      "Python",
      "PyTorch",
      "BiomedBERT",
      "ChromaDB",
      "MedCPT-Article-Encoder",
      "MedCPT-Query-Encoder",
      "GROQ API",
    ],
    link: "https://github.com/SandeshPChhetri/CRAG",
  },
  {
    title: "Networking Labs : Cisco Packet Tracer",
    tag: "Networking",
    text: "Hands-on practice labs where I design and configure switched and routed networks. They cover VLANs, STP, EtherChannel, HSRP, static routing, RIP, OSPF and EIGRP, plus DHCP, DNS, PPP, ACLs, port security and SSH, with a focus on troubleshooting connectivity layer by layer.",
    stack: ["Cisco Packet Tracer", "CCNA Syllabus Labs"],
    link: "https://github.com/SandeshPChhetri/Cisco-Packet-Tracer-Projects",
  },
  {
    title: "Patient Appointment Management System",
    tag: "Desktop",
    text: "A C++ desktop application with separate Admin, Doctor and Patient dashboards for managing registrations, doctor schedules, appointment booking and patient treatment history, with a graphical interface built on graphics.h.",
    stack: ["C++", "graphics.h"],
    link: "https://github.com/SandeshPChhetri/Patient-Appointment-System-sem3",
  },
  {
    title: "Ethernet Cabling",
    tag: "Networking",
    text: "Practical work terminating Ethernet cables to TIA/EIA standards, building both straight-through and crossover cables.",
    stack: ["TIA/EIA", "cabling"],
    link: "#",
  },
];

const WHY = [
  [
    "Skills",
    "HTML, CSS, JavaScript, Node/Expressjs, Python, Django, React, Docker, Git, CI/CD, PostgreSQL, MongoDB.",
  ],
  ["Learning fast", "I pick up new tools quickly and document what I learn."],
  ["Clear communication", "Short updates, honest estimates, tidy commits."],
];

const EXPERIENCE = [];

// const AWARDS = [
// ];

const NAV = ["Home", "About", "Projects", "Contact"];

function Menu({ open, onClose }) {
  return (
    <div className={`menu ${open ? "open" : ""}`} aria-hidden={!open}>
      <nav>
        {NAV.map((n) => (
          <a
            key={n}
            href={`#${n.toLowerCase()}`}
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            <span>{n}</span>
            <i>+</i>
          </a>
        ))}
      </nav>
      <div className="menu-info">
        <small>Contact email</small>
        <p>{ME.email}</p>
        <small>Contact phone</small>
        <p>{ME.phone}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menu]);

  const onSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setSent(false);
    setError("");

    const form = e.target;

    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
      }

      setSent(true);
      form.reset();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <header className="topbar">
        <a href="#home" className="logo">
          {ME.short}
        </a>
        {/* <nav className="topnav">
          {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
        </nav> */}
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? "Close" : "Menu"}
        </button>
      </header>
      <Menu open={menu} onClose={() => setMenu(false)} />

      {/* hero */}
      {/* <section id="home" className="hero">
        <p className="hero-tag">{ME.tagline}</p>
        <a className="hero-talk" href="#contact">
          <span>
            <small>Let's talk</small>
            <b>{ME.short}</b>
            <em>{ME.role}</em>
          </span>
          <i>↗</i>
        </a>
        <img
          className="hero-photo"
          src="/me.png"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        <h1 className="blurr-name">{ME.name}</h1>
      </section> */}

      {/* ABOUT */}
      <section id="about" className="light about">
        <h2 className="mega">About me</h2>
        <div className="about-grid">
          <div className="about-photo">
            <img
              src="/me_cover.png"
              alt="cover_pic"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
          <div>
            <div id="lead-container">
              {ME.intro.map((para, i) => (
                <p className="lead" key={i}>
                  {para}
                </p>
              ))}
            </div>
            <div id="edu-container">
              <div>
                {/* <p className="lead">{ME.intro}</p> */}
                {ME.stats.map(([n, t, d]) => (
                  <div className="stat" key={t}>
                    <strong>{n}</strong>
                    <div>
                      <b>{t}</b>
                      <p>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div id="edu-div">
                <h2>Education</h2>
                <p>{ME.education.field}</p>
                <p>
                  <span>{ME.education.year}</span>
                  <span>, </span>
                  <span>{ME.education.semester}</span>
                </p>
                <p>{ME.education.college}</p>
                <p>{ME.education.university}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="light">
        <h2 className="mega">
          My <span>projects</span>
        </h2>
        {PROJECTS.map((p, i) => (
          <article className="service" key={p.title}>
            <small>00{i + 1}</small>
            <h3>{p.title}</h3>
            <div>
              <p>{p.text}</p>
              <ul>
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <a className="btn-small" href={p.link}>
                View project in Github <i>↗</i>
              </a>
            </div>
            <div className="thumb">{p.tag}</div>
          </article>
        ))}
      </section>

      {/* WHY */}
      <section className="creamlight">
        <h2 className="mega">
          Focused on <span>work that ships</span>
        </h2>
        <div className="cards">
          {WHY.map(([t, d]) => (
            <div className="card" key={t}>
              <b>
                <span>{t}</span>
              </b>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="light">
        <h2 className="mega">Experience</h2>
        <div className="exp">
          {EXPERIENCE.length > 0
            ? EXPERIENCE.map(([a, b]) => (
                <div key={a}>
                  <div className="exp-img" />
                  <p>
                    {a} [ {b} ]
                  </p>
                </div>
              ))
            : "No experience"}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      {/* <section className="dark">
        <h2 className="mega">{ME.short}® achievements</h2>
        <div className="awards">
          {AWARDS.map(([t, who, yr]) => (
            <div className="award" key={t}>
              <b>{t}</b>
              <p>
                <span>Issuer</span>
                {who}
              </p>
              <p>
                <span>Year</span>
                {yr}
              </p>
            </div>
          ))}
        </div>
      </section> */}

      {/* CONTACT */}
      <section id="contact" className="contact">
        <form onSubmit={onSubmit}>
          <h3>Reach out to me</h3>
          <label>
            Name
            <input name="name" required placeholder="Jane Smith" />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              placeholder="jane@email.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              rows="3"
              placeholder="Your message"
            />
          </label>
          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : sent ? "Message sent!" : "Send message"}
          </button>
          {sent && <p>Thank you! Your message has been sent successfully.</p>}
          {error && <p className="error">{error}</p>}
        </form>
        <div className="contact-copy">
          <h2>Let's create together</h2>
          <p>Open to internships, freelance work, and collaboration.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <h2>Education</h2>
          <p>{ME.education.field}</p>
          <p>
            <span>{ME.education.year}</span>
            <span>,</span>
            <span>{ME.education.semester}</span>
          </p>
          <p>{ME.education.college}</p>
          <p>{ME.education.university}</p>
        </div>
        <div className="foot-links">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}>
              {n}
            </a>
          ))}
          {ME.socials.map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noreferrer">
              {n} ↗
            </a>
          ))}
          <p>
            <span>Contact number: </span>+977 9741668427
          </p>
          <p>
            <span>Email: </span> chhetrisameer987@gmail.com
          </p>
        </div>
        {/* <div className="foot-name">{ME.short}</div> */}
        <small>
          © {new Date().getFullYear()} {ME.name}
        </small>
      </footer>
    </>
  );
}
