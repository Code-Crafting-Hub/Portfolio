// import { Route, Routes } from "react-router-dom"
// import Home from './pages/Home'
// // import Signup from "./pages/Signup"
// import Projects from "./pages/Projects"
// import Dashboard from "./pages/Dashboard"
// // import Users from "./pages/Users"
// import Settings from "./pages/Settings"
// import Adminl from "./pages/Adminl"
// // import Login from "./pages/Login"
// import Unknown from "./pages/Unknown"
// import "./App.css"
// import Create from "./pages/Create"
// import AddContact from "./componenets/AddContact"

// function App() {

//   return (
//     <>
//     <Routes>
//       <Route path="/" element={<Home/>}/>
//       {/* <Route path="/login" element={<Login/>}/>
//       <Route path="/signup" element={<Signup/>}/> */}
//       <Route path="/projects" element={<Projects/>}/>
//       <Route path="/dashboard" element={<Dashboard/>} />
//       {/* <Route path="/users" element={<Users/>}/> */}
//       <Route path="/settings" element={<Settings/>}/>
//       <Route path="/create" element={<Create/>}/>
//       <Route path="/addContact" element={<AddContact/>}/>
//       <Route path="/admin@123" element={<Adminl/>} />
//       <Route path="*" element={<Unknown/>}/>
//     </Routes>
//     </>
//   )
// }

// export default App


import React, { useState, useEffect } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [activeSection, setActiveSection] = useState("home");

  const words = [
    "Modern Web Applications.",
    "Full Stack Solutions.",
    "Digital Experiences.",
    "Secure Applications."
  ];

  // Typing animation
  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function type() {
      const current = words[wordIndex];

      setTypedText(current.substring(0, charIndex));

      if (!deleting && charIndex < current.length) {
        charIndex++;
        timer = setTimeout(type, 75);
      } else if (deleting && charIndex > 0) {
        charIndex--;
        timer = setTimeout(type, 35);
      } else {
        deleting = !deleting;

        if (!deleting) {
          wordIndex = (wordIndex + 1) % words.length;
        }

        timer = setTimeout(type, 850);
      }
    }

    type();

    return () => clearTimeout(timer);
  }, []);

  // Scroll reveal and active navigation
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach(el => {
      observer.observe(el);
    });

    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "home";

      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Contact form
  const handleContact = e => {
    e.preventDefault();

    const data = new FormData(e.target);

    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    const recipient = "your-email@example.com";

    const body =
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    window.location.href =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const projects = [
    {
      number: "01",
      name: "Interview Analysis System",
      description:
        "An HR management dashboard concept for employee onboarding, leaves, salary slips, team allocation and performance reporting.",
      icon: "fa-users-gear",
      cover: "cover-one",
      tags: ["JavaScript", "Frontend", "Backend", "HR Dashboard"],
      github:
        "https://github.com/Code-Crafting-Hub/Interview-Analysis-System"
    },
    {
      number: "02",
      name: "Selling Course",
      description:
        "A demo course-selling website designed to demonstrate an online course platform.",
      icon: "fa-graduation-cap",
      cover: "cover-two",
      tags: ["JavaScript", "Frontend", "Backend", "Web Development"],
      github:
        "https://github.com/Code-Crafting-Hub/selling_course"
    },
    {
      number: "03",
      name: "Kalsi Turban",
      description:
        "A web development project with a live website available for visitors to explore.",
      icon: "fa-store",
      cover: "cover-three",
      tags: ["JavaScript", "Frontend", "Backend", "Web Application"],
      github:
        "https://github.com/Code-Crafting-Hub/Kalsiturban",
      live: "https://kalsiturban.vercel.app/"
    },
    {
      number: "04",
      name: "Pokemon Finder",
      description:
        "A Pokémon-themed project from my GitHub repository collection.",
      icon: "fa-gamepad",
      cover: "cover-four",
      tags: ["JavaScript", "Web Development"],
      github:
        "https://github.com/Code-Crafting-Hub/pokemonfinder"
    },
    {
      number: "05",
      name: "Fashion Footware",
      description:
        "A fashion and footwear-related web project from my GitHub repositories.",
      icon: "fa-shoe-prints",
      cover: "cover-five",
      tags: ["JavaScript", "Web Development"],
      github:
        "https://github.com/Code-Crafting-Hub/fashionfootware"
    }
  ];

  const skills = [
    {
      icon: "fa-html5",
      title: "Frontend Development",
      description:
        "HTML5, CSS3, JavaScript, React.js and responsive web interfaces."
    },
    {
      icon: "fa-server",
      title: "Backend Development",
      description:
        "Node.js, Express.js, REST APIs and server-side development."
    },
    {
      icon: "fa-database",
      title: "Database",
      description:
        "MongoDB, Mongoose and database management fundamentals."
    },
    {
      icon: "fa-js",
      title: "Programming",
      description:
        "JavaScript, Python and programming fundamentals."
    },
    {
      icon: "fa-shield-halved",
      title: "Cybersecurity",
      description:
        "Ethical hacking, security fundamentals and networking concepts."
    },
    {
      icon: "fa-github",
      title: "Developer Tools",
      description:
        "Git, GitHub, VS Code, Postman and development workflows."
    }
  ];

  const journey = [
    {
      status: "COMPLETED",
      title: "MERN Stack Development",
      description:
        "Completed a MERN Stack Developer course covering MongoDB, Express.js, React.js and Node.js."
    },
    {
      status: "CURRENTLY LEARNING",
      title: "Ethical Hacking & Cybersecurity",
      description:
        "Exploring ethical hacking, network security, security principles and cybersecurity practices."
    },
    {
      status: "ONGOING",
      title: "Building Real-World Projects",
      description:
        "Developing web applications, experimenting with new technologies and improving problem-solving skills."
    }
  ];

  const navItems = [
    "home",
    "about",
    "skills",
    "projects",
    "journey",
    "contact"
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html { scroll-behavior: smooth; }

        body {
          background: #080b12;
          color: #edf4fa;
          font-family: 'Manrope', sans-serif;
          line-height: 1.7;
          overflow-x: hidden;
        }

        a { text-decoration: none; color: inherit; }

        button { font-family: inherit; }

        .portfolio {
          --bg: #080b12;
          --surface: #101620;
          --surface2: #151e2b;
          --text: #edf4fa;
          --muted: #8d9bab;
          --cyan: #58e1e6;
          --purple: #a78bfa;
          --border: rgba(255,255,255,.09);
          --mono: 'DM Mono', monospace;
          background: var(--bg);
          min-height: 100vh;
          color: var(--text);
        }

        .container {
          width: min(1120px, 90%);
          margin: auto;
        }

        section { padding: 105px 0; }

        .background-glow {
          position: fixed;
          width: 450px;
          height: 450px;
          border-radius: 50%;
          filter: blur(150px);
          opacity: .10;
          pointer-events: none;
          z-index: 0;
        }

        .glow-one {
          background: #58e1e6;
          top: -200px;
          right: -150px;
        }

        .glow-two {
          background: #a78bfa;
          bottom: 0;
          left: -250px;
        }

        header {
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          background: rgba(8,11,18,.85);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--border);
        }

        nav {
          height: 76px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .logo span, footer span { color: var(--cyan); }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 30px;
        }

        .nav-links a {
          font-size: 13px;
          color: var(--muted);
          transition: .3s;
          text-transform: capitalize;
        }

        .nav-links a:hover,
        .nav-links a.active { color: var(--cyan); }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .github-nav {
          padding: 9px 15px;
          border: 1px solid var(--border);
          border-radius: 7px;
          font-size: 12px;
          transition: .3s;
        }

        .github-nav:hover {
          border-color: var(--cyan);
          color: var(--cyan);
        }

        .menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 22px;
          cursor: pointer;
        }

        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 130px;
          padding-bottom: 80px;
          position: relative;
          z-index: 1;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.25fr .75fr;
          align-items: center;
          gap: 50px;
        }

        .availability {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 13px;
          border: 1px solid var(--border);
          border-radius: 30px;
          color: var(--muted);
          font-size: 11px;
          margin-bottom: 27px;
          font-family: var(--mono);
        }

        .dot {
          height: 7px;
          width: 7px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 12px #4ade80;
        }

        .hero h1 {
          font-size: clamp(43px, 6vw, 75px);
          line-height: 1.13;
          letter-spacing: -4px;
          font-weight: 800;
        }

        .gradient {
          background: linear-gradient(100deg,#58e1e6,#a78bfa);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero h2 {
          font-size: clamp(19px, 2.5vw, 27px);
          color: #b3c0cd;
          margin-top: 20px;
          font-weight: 600;
        }

        .hero h2 span { color: #58e1e6; }

        .hero-description {
          max-width: 570px;
          color: var(--muted);
          font-size: 14px;
          margin-top: 20px;
          line-height: 2;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 32px;
        }

        .btn {
          padding: 13px 21px;
          border-radius: 7px;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: .3s;
        }

        .btn-primary {
          color: #071014;
          background: #58e1e6;
        }

        .btn-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px #58e1e633;
        }

        .btn-secondary {
          border: 1px solid var(--border);
          color: white;
        }

        .btn-secondary:hover {
          border-color: #58e1e6;
          color: #58e1e6;
        }

        .socials {
          display: flex;
          gap: 22px;
          margin-top: 32px;
        }

        .socials a {
          color: var(--muted);
          font-size: 19px;
          transition: .3s;
        }

        .socials a:hover {
          color: #58e1e6;
          transform: translateY(-3px);
        }

        .code-card {
          background: #0d1420;
          border: 1px solid rgba(88,225,230,.2);
          border-radius: 13px;
          overflow: hidden;
          box-shadow: 0 20px 80px #0008;
          transform: rotate(2deg);
          transition: .4s;
        }

        .code-card:hover { transform: rotate(0deg); }

        .code-top {
          height: 43px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          padding: 0 16px;
          gap: 7px;
        }

        .circle {
          height: 9px;
          width: 9px;
          border-radius: 50%;
          background: #f87171;
        }

        .circle:nth-child(2) { background: #fbbf24; }
        .circle:nth-child(3) { background: #4ade80; }

        .code-title {
          margin-left: auto;
          font-family: var(--mono);
          font-size: 10px;
          color: var(--muted);
        }

        .code-content {
          padding: 28px 23px;
          font-family: var(--mono);
          font-size: 12px;
          line-height: 2.4;
          overflow-x: auto;
        }

        .code-comment { color: #718096; }
        .code-purple { color: #c4a7ff; }
        .code-cyan { color: #58e1e6; }
        .code-yellow { color: #facc76; }

        .code-bottom {
          border-top: 1px solid var(--border);
          padding: 12px 18px;
          display: flex;
          justify-content: space-between;
          color: var(--muted);
          font-size: 10px;
          font-family: var(--mono);
        }

        .section-heading { margin-bottom: 48px; }

        .eyebrow {
          color: #58e1e6;
          font-size: 11px;
          letter-spacing: 2px;
          font-family: var(--mono);
        }

        .section-heading h2 {
          font-size: clamp(30px, 4vw, 43px);
          letter-spacing: -1.5px;
          margin-top: 8px;
        }

        .section-heading p {
          color: var(--muted);
          font-size: 13px;
          margin-top: 8px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 45px;
        }

        .about-visual {
          min-height: 320px;
          background: linear-gradient(145deg,#132431,#151329);
          border: 1px solid var(--border);
          border-radius: 14px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .about-visual::before {
          content: "";
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 1px solid #58e1e644;
          position: absolute;
        }

        .about-symbol {
          font-family: var(--mono);
          font-size: 85px;
          color: #58e1e6;
          z-index: 1;
        }

        .about-text h3 {
          font-size: 23px;
          margin-bottom: 16px;
        }

        .about-text p {
          color: var(--muted);
          font-size: 13px;
          margin-bottom: 15px;
          line-height: 2;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 12px;
          margin-top: 28px;
        }

        .stat {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 9px;
          padding: 15px 10px;
        }

        .stat h4 { color: #58e1e6; font-size: 18px; }
        .stat p { font-size: 10px; margin: 0; }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 17px;
        }

        .skill-card {
          padding: 23px;
          border-radius: 11px;
          border: 1px solid var(--border);
          background: var(--surface);
          transition: .3s;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          border-color: #58e1e655;
          background: var(--surface2);
        }

        .skill-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: grid;
          place-items: center;
          color: #58e1e6;
          background: #58e1e614;
          font-size: 18px;
          margin-bottom: 17px;
        }

        .skill-card h3 { font-size: 15px; margin-bottom: 10px; }
        .skill-card p { font-size: 12px; color: var(--muted); line-height: 1.9; }

        .project-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .project-count {
          color: var(--muted);
          font-family: var(--mono);
          font-size: 11px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2,1fr);
          gap: 20px;
        }

        .project-card {
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          overflow: hidden;
          transition: .35s;
        }

        .project-card:hover {
          transform: translateY(-6px);
          border-color: #58e1e655;
        }

        .project-cover {
          height: 185px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .cover-one { background: linear-gradient(130deg,#172d46,#152338); }
        .cover-two { background: linear-gradient(130deg,#32234c,#172c40); }
        .cover-three { background: linear-gradient(130deg,#173b3a,#18293d); }
        .cover-four { background: linear-gradient(130deg,#382b32,#20233e); }
        .cover-five { background: linear-gradient(130deg,#25294c,#183b49); }

        .project-cover i {
          font-size: 65px;
          color: rgba(255,255,255,.85);
          transition: .4s;
        }

        .project-card:hover .project-cover i {
          transform: scale(1.15);
          color: #58e1e6;
        }

        .project-number {
          position: absolute;
          top: 14px;
          left: 16px;
          font-family: var(--mono);
          font-size: 10px;
          color: #ffffff88;
        }

        .project-body { padding: 23px; }
        .project-body h3 { font-size: 17px; margin-bottom: 9px; }

        .project-body p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
          min-height: 46px;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin: 17px 0;
        }

        .project-tags span {
          color: #58e1e6;
          font-family: var(--mono);
          font-size: 9px;
          padding: 5px 8px;
          border: 1px solid #58e1e622;
          background: #58e1e60a;
          border-radius: 4px;
        }

        .project-links {
          display: flex;
          gap: 18px;
          border-top: 1px solid var(--border);
          padding-top: 15px;
          flex-wrap: wrap;
        }

        .project-links a {
          font-size: 11px;
          font-weight: 700;
          color: var(--muted);
          transition: .3s;
        }

        .project-links a:hover { color: #58e1e6; }

        .all-projects {
          text-align: center;
          margin-top: 35px;
        }

        .journey {
          max-width: 750px;
          border-left: 1px solid #58e1e655;
          margin-left: 10px;
          padding-left: 30px;
        }

        .journey-item {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 23px;
          border-radius: 10px;
          margin-bottom: 22px;
          position: relative;
        }

        .journey-item::before {
          content: "";
          position: absolute;
          height: 10px;
          width: 10px;
          border-radius: 50%;
          background: #58e1e6;
          left: -36px;
          top: 30px;
          box-shadow: 0 0 12px #58e1e6;
        }

        .journey-item small {
          color: #58e1e6;
          font-family: var(--mono);
          font-size: 10px;
        }

        .journey-item h3 { font-size: 16px; margin: 8px 0; }
        .journey-item p { color: var(--muted); font-size: 12px; }

        .github-banner {
          background: linear-gradient(110deg,#142832,#19182e);
          border: 1px solid #58e1e633;
          border-radius: 15px;
          padding: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .github-banner h3 { font-size: 23px; }
        .github-banner p { color: var(--muted); font-size: 12px; margin-top: 7px; }
        .github-banner > i { font-size: 48px; color: #58e1e6; }

        .contact-grid {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 35px;
        }

        .contact-info h3 { font-size: 22px; margin-bottom: 12px; }
        .contact-info > p { font-size: 13px; color: var(--muted); line-height: 2; }

        .contact-detail {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 15px 0;
          border-bottom: 1px solid var(--border);
        }

        .contact-detail i { color: #58e1e6; font-size: 18px; }
        .contact-detail span { color: var(--muted); font-size: 12px; }

        .contact-form {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 25px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 13px;
          margin-bottom: 13px;
          background: #080e18;
          border: 1px solid var(--border);
          border-radius: 6px;
          outline: none;
          color: white;
          font: inherit;
          font-size: 12px;
        }

        .contact-form input:focus,
        .contact-form textarea:focus { border-color: #58e1e6; }

        .contact-form textarea { min-height: 125px; resize: vertical; }
        .contact-form button { border: none; cursor: pointer; }

        footer {
          padding: 25px 0;
          border-top: 1px solid var(--border);
          text-align: center;
          color: var(--muted);
          font-size: 11px;
        }

        .reveal {
          opacity: 0;
          transform: translateY(25px);
          transition: .7s ease;
        }

        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        @media(max-width:850px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 76px;
            left: 0;
            width: 100%;
            background: #101620;
            padding: 25px;
            flex-direction: column;
            gap: 18px;
            text-align: center;
            border-bottom: 1px solid var(--border);
          }

          .nav-links.open { display: flex; }
          .menu-btn { display: block; }
          .hero-grid { grid-template-columns: 1fr; }
          .code-card { max-width: 500px; }
          .about-grid { grid-template-columns: 1fr; }
          .skills-grid { grid-template-columns: repeat(2,1fr); }
          .contact-grid { grid-template-columns: 1fr; }
        }

        @media(max-width:600px) {
          section { padding: 75px 0; }
          .container { width: 91%; }
          .hero h1 { letter-spacing: -2px; }
          .hero-grid { gap: 40px; }
          .skills-grid, .projects-grid { grid-template-columns: 1fr; }
          .project-body p { min-height: auto; }
          .github-banner { padding: 25px; flex-direction: column; align-items: flex-start; }
          .form-row { grid-template-columns: 1fr; gap: 0; }
          .github-nav { display: none; }
          .about-stats { grid-template-columns: repeat(3,1fr); }
          .section-heading h2 { font-size: 32px; }
          .project-toolbar { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="portfolio">

        <div className="background-glow glow-one" />
        <div className="background-glow glow-two" />

        {/* NAVBAR */}

        <header>
          <nav className="container">

            <a href="#home" className="logo">
              YASH<span>.</span>
            </a>

            <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
              {navItems.map(item => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className={activeSection === item ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-right">
              <a
                className="github-nav"
                href="https://github.com/Code-Crafting-Hub"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-github" /> GitHub
              </a>

              <button
                className="menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
              >
                <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} />
              </button>
            </div>

          </nav>
        </header>

        {/* HERO */}

        <section className="hero" id="home">
          <div className="container hero-grid">

            <div className="hero-content">

              <div className="availability">
                <span className="dot" />
                DEVELOPER PORTFOLIO / 2026
              </div>

              <h1>
                Hi, I'm<br />
                <span className="gradient">Yashkaran Singh.</span>
              </h1>

              <h2>
                I build <span>{typedText}</span>
              </h2>

              <p className="hero-description">
                A developer passionate about building modern web
                applications, exploring new technologies and
                understanding cybersecurity. I enjoy turning ideas
                into functional digital experiences.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-primary">
                  Explore Projects <i className="fas fa-arrow-right" />
                </a>

                <a href="#contact" className="btn btn-secondary">
                  Let's Connect
                </a>
              </div>

              <div className="socials">
                <a href="https://github.com/Code-Crafting-Hub"
                   target="_blank" rel="noreferrer" aria-label="GitHub">
                  <i className="fab fa-github" />
                </a>
                <a href="https://www.linkedin.com/in/yashkaran-singh/"
                   target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <i className="fab fa-linkedin" />
                </a>
                <a href="mailto:yashkaran6813@gmail.com" aria-label="Email">
                  <i className="fas fa-envelope" />
                </a>
              </div>

            </div>

            <div className="code-card">
              <div className="code-top">
                <span className="circle" />
                <span className="circle" />
                <span className="circle" />
                <span className="code-title">developer.js</span>
              </div>

              <div className="code-content">
                <div className="code-comment">// A little about me</div>
                <div><span className="code-purple">const</span> developer = {"{"}</div>
                <div>&nbsp;&nbsp;name: <span className="code-yellow">"Yashkaran Singh"</span>,</div>
                <div>&nbsp;&nbsp;username: <span className="code-yellow">"Code-Crafting-Hub"</span>,</div>
                <div>&nbsp;&nbsp;role: <span className="code-yellow">"Full Stack Developer"</span>,</div>
                <div>&nbsp;&nbsp;stack: [</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-yellow">"React"</span>,</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-yellow">"Node.js"</span>,</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-yellow">"MongoDB"</span></div>
                <div>&nbsp;&nbsp;],</div>
                <div>&nbsp;&nbsp;interests: [</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-yellow">"Web Development"</span>,</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-yellow">"Cybersecurity"</span></div>
                <div>&nbsp;&nbsp;],</div>
                <div>&nbsp;&nbsp;learning: <span className="code-cyan">true</span>,</div>
                <div>&nbsp;&nbsp;mindset: <span className="code-yellow">"Build. Learn. Repeat."</span></div>
                <div>{"};"}</div>
                <br />
                <div><span className="code-purple">export default</span> developer;</div>
              </div>

              <div className="code-bottom">
                <span>🟢 Available to build</span>
                <span>JavaScript</span>
              </div>
            </div>

          </div>
        </section>

        {/* ABOUT */}

        <section id="about">
          <div className="container">

            <div className="section-heading reveal">
              <span className="eyebrow">01 / ABOUT ME</span>
              <h2>Behind the <span className="gradient">Code.</span></h2>
              <p>A little introduction about who I am.</p>
            </div>

            <div className="about-grid reveal">

              <div className="about-visual">
                <div className="about-symbol">&lt;/&gt;</div>
              </div>

              <div className="about-text">
                <h3>Building, Learning & Exploring.</h3>

                <p>
                  Hey! I'm Yashkaran Singh, a web developer interested
                  in creating practical, user-friendly and modern
                  digital applications.
                </p>

                <p>
                  I have completed a MERN Stack Development course,
                  working with technologies such as React, Node.js,
                  Express and MongoDB.
                </p>

                <p>
                  Alongside development, I'm learning ethical hacking
                  and cybersecurity. I believe that building
                  applications and understanding how to secure them
                  go hand in hand.
                </p>

                <p>
                  My focus is to keep improving my skills, work on
                  real-world projects and create technology that
                  solves actual problems.
                </p>

                <div className="about-stats">
                  <div className="stat">
                    <h4>17</h4>
                    <p>Public Repositories</p>
                  </div>
                  <div className="stat">
                    <h4>MERN</h4>
                    <p>Development Stack</p>
                  </div>
                  <div className="stat">
                    <h4>∞</h4>
                    <p>Learning Mindset</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills">
          <div className="container">

            <div className="section-heading reveal">
              <span className="eyebrow">02 / TECH STACK</span>
              <h2>Tools I <span className="gradient">Work With.</span></h2>
              <p>Technologies and areas I'm learning and developing with.</p>
            </div>

            <div className="skills-grid reveal">
              {skills.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <div className="skill-icon">
                    <i className={`fas ${skill.icon}`} />
                  </div>
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects">
          <div className="container">

            <div className="section-heading reveal">
              <span className="eyebrow">03 / SELECTED WORK</span>
              <h2>Things I've <span className="gradient">Built.</span></h2>
              <p>A selection of projects from my GitHub profile.</p>
            </div>

            <div className="project-toolbar">
              <span className="project-count">FEATURED REPOSITORIES</span>
              <span className="project-count">GITHUB / CODE-CRAFTING-HUB</span>
            </div>

            <div className="projects-grid reveal">
              {projects.map(project => (
                <article className="project-card" key={project.number}>

                  <div className={`project-cover ${project.cover}`}>
                    <span className="project-number">
                      PROJECT / {project.number}
                    </span>
                    <i className={`fas ${project.icon}`} />
                  </div>

                  <div className="project-body">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a href={project.github}
                         target="_blank" rel="noreferrer">
                        <i className="fab fa-github" /> Source Code
                      </a>

                      <a
                        href={project.live || project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.live ? "Live Website" : "Repository"}
                        {" "}
                        <i className="fas fa-arrow-up-right-from-square" />
                      </a>
                    </div>
                  </div>

                </article>
              ))}
            </div>

            <div className="all-projects">
              <a
                href="https://github.com/Code-Crafting-Hub?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Explore All GitHub Repositories
                <i className="fas fa-arrow-right" />
              </a>
            </div>

          </div>
        </section>

        {/* JOURNEY */}

        <section id="journey">
          <div className="container">

            <div className="section-heading reveal">
              <span className="eyebrow">04 / MY JOURNEY</span>
              <h2>Learning Never <span className="gradient">Stops.</span></h2>
              <p>My learning and development journey.</p>
            </div>

            <div className="journey reveal">
              {journey.map((item, index) => (
                <div className="journey-item" key={index}>
                  <small>{item.status}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* GITHUB */}

        <section>
          <div className="container reveal">

            <div className="github-banner">
              <div>
                <h3>Let's explore the code.</h3>
                <p>
                  Visit my GitHub profile to explore repositories,
                  projects and my development journey.
                </p>
                <br />

                <a
                  href="https://github.com/Code-Crafting-Hub"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Visit My GitHub
                  <i className="fas fa-arrow-right" />
                </a>
              </div>

              <i className="fab fa-github" />
            </div>

          </div>
        </section>

        {/* CONTACT */}

        <section id="contact">
          <div className="container">

            <div className="section-heading reveal">
              <span className="eyebrow">05 / CONTACT</span>
              <h2>
                Let's Build Something{" "}
                <span className="gradient">Together.</span>
              </h2>
              <p>Have an idea, opportunity or project? Let's talk.</p>
            </div>

            <div className="contact-grid reveal">

              <div className="contact-info">
                <h3>Get in touch.</h3>

                <p>
                  I'm interested in connecting with developers,
                  exploring collaborations and working on
                  interesting projects.
                </p>

                <div className="contact-detail">
                  <i className="fas fa-envelope" />
                  <span>yashkaran6813@gmail.com</span>
                </div>

                <div className="contact-detail">
                  <i className="fab fa-github" />
                  <span>github.com/Code-Crafting-Hub</span>
                </div>

                <div className="contact-detail">
                  <i className="fas fa-code" />
                  <span>Full Stack Web Development</span>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContact}>

                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />

                <textarea
                  name="message"
                  placeholder="Tell me about your idea..."
                  required
                />

                <button type="submit" className="btn btn-primary">
                  Send Message
                  <i className="fas fa-paper-plane" />
                </button>

              </form>

            </div>
          </div>
        </section>

        {/* FOOTER */}

        <footer>
          <div className="container">
            <p>
              Designed & Built by <span>Yashkaran Singh</span>
              {" | "}© {new Date().getFullYear()}
            </p>

            <p style={{ marginTop: "7px" }}>
              Built with React, CSS & JavaScript.
              {" "}
              <span>Build. Learn. Repeat.</span>
            </p>
          </div>
        </footer>

      </div>
    </>
  );
}
