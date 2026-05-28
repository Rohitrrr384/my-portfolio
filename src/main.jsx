import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Bug,
  Cpu,
  Code2,
  Crown,
  Download,
  Flag,
  Github,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Timer,
  Trophy,
  X,
} from "lucide-react";
import "./styles.css";

const email = "rohitrathod15032004@gmail.com";
const livePortfolio = "https://portfolio-git-main-rohitrrr384s-projects.vercel.app/";

const soundAliases = {
  intro: ["mka-ladle-meow-gop.mp3"],
  click: ["are-baap-re-yaad-aya.mp3", "fahhh_KcgAXfs.mp3"],
  success: ["alakh-sir-motivation.mp3", "ddlg-1-by-vj.mp3"],
  wrong: ["sorry-sorry.mp3", "aayein-meme.mp3"],
  roast: ["sochna-pdta-hai-re-hindustani-bhau.mp3", "aayein-meme.mp3"],
  bug: ["fahhh_KcgAXfs.mp3", "are-baap-re-yaad-aya.mp3"],
  challenge: ["kbc-question.mp3"],
  boss: ["squid-game-rules-hindi-part-1.mp3", "kbc-question.mp3"],
  win: ["sara-india.mp3", "abki-baar-trump-sarkar.mp3"],
  contact: ["hindi-phone-cannot-be-reached.mp3"],
  resume: ["abki-baar-trump-sarkar.mp3"],
};

function useMemeSounds() {
  const [enabled, setEnabled] = useState(true);
  const unlockedRef = useRef(false);
  const triedIntroRef = useRef(false);

  const playCandidates = useCallback(
    (files, volume = 0.75) =>
      new Promise((resolve, reject) => {
        if (!enabled || !files?.length) {
          resolve(false);
          return;
        }

        let index = 0;
        const tryNext = () => {
          const file = files[index];
          if (!file) {
            reject(new Error("No playable sound found"));
            return;
          }

          const audio = new Audio(encodeURI(`./sound/${file}`));
          audio.volume = volume;
          audio.preload = "auto";
          audio.onended = () => resolve(true);
          audio.onerror = () => {
            index += 1;
            tryNext();
          };
          audio.play().then(() => resolve(true)).catch((error) => reject(error));
        };

        tryNext();
      }),
    [enabled],
  );

  const play = useCallback(
    (name, volume) => {
      playCandidates(soundAliases[name], volume).catch(() => {});
    },
    [playCandidates],
  );

  useEffect(() => {
    if (triedIntroRef.current) return;
    triedIntroRef.current = true;
    playCandidates(soundAliases.intro, 0.6).catch(() => {});
  }, [playCandidates]);

  useEffect(() => {
    const unlockAudio = () => {
      if (!unlockedRef.current) {
        unlockedRef.current = true;
        play("intro", 0.6);
      }
    };

    const playClick = (event) => {
      if (event.target.closest("[data-sound-specific='true']")) return;
      if (event.target.closest("button, a")) {
        play("click", 0.35);
      }
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    document.addEventListener("click", playClick);
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      document.removeEventListener("click", playClick);
    };
  }, [play]);

  return { enabled, setEnabled, play };
}

const projects = [
  {
    name: "Black Shell",
    slug: "black-shell",
    category: "Systems",
    type: "Android Terminal Simulator",
    icon: Terminal,
    repo: "https://github.com/Rohitrrr384/Black-Shell",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    quote: "For when your phone deserves to look like it knows sudo.",
    summary:
      "A Linux-style command-line simulator for Android with command parsing, fake filesystem behavior, browser-like commands, command history, and planned Git simulation.",
    stack: ["Java", "Android Studio", "Room", "RecyclerView", "JGit", "Jsoup"],
    wins: ["Command processor", "Linux-like UX", "Filesystem simulation"],
    metric: "Shell UX",
    impact: "Turns Linux command concepts into a mobile-first learning playground.",
    challenge: {
      prompt: "Black Shell unlock: what is the first thing a terminal simulator must understand?",
      answer: "Command parsing",
      options: ["Command parsing", "Payment gateway", "Image compression"],
    },
    accent: "from-ink to-moss",
  },
  {
    name: "MeshComm",
    slug: "meshcomm",
    category: "Networking",
    type: "Offline Mesh Communication",
    icon: Network,
    repo: "https://github.com/Rohitrrr384/Mesh-com",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    quote: "No internet, no SIM, still gossiping packets responsibly.",
    summary:
      "A peer-to-peer Android mesh app where nearby devices discover nodes and route messages hop-by-hop for emergency or disconnected communication.",
    stack: ["Java", "WiFi Direct", "Bluetooth", "Sockets", "Routing"],
    wins: ["Peer discovery", "Multi-hop routing", "Offline messaging"],
    metric: "Multi-hop",
    impact: "Explores disaster-style communication when normal networks disappear.",
    challenge: {
      prompt: "MeshComm unlock: when the destination is far away, how should a message travel?",
      answer: "Hop by hop",
      options: ["Hop by hop", "Only by cloud", "By refreshing UI"],
    },
    accent: "from-aqua to-moss",
  },
  {
    name: "EduGuard",
    slug: "eduguard",
    category: "Security",
    type: "Android MDM",
    icon: ShieldCheck,
    repo: "https://github.com/Rohitrrr384/Edu-guard.git",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
    quote: "Kiosk mode: because focus sometimes needs a bouncer.",
    summary:
      "A student device-management app using Android Device Policy Manager APIs to enforce restrictions, app control, kiosk mode, and monitored usage.",
    stack: ["Java", "Device Policy Manager", "Services", "Broadcast Receivers"],
    wins: ["Policy enforcement", "App restrictions", "Device admin flow"],
    metric: "DPM APIs",
    impact: "Brings enterprise-style device control into an education use case.",
    challenge: {
      prompt: "EduGuard unlock: which Android concept enforces app restrictions?",
      answer: "Device Policy Manager",
      options: ["Device Policy Manager", "RecyclerView Adapter", "CSS Grid"],
    },
    accent: "from-berry to-ink",
  },
  {
    name: "Hostel Manage",
    slug: "hostel-manage",
    category: "Product",
    type: "Flutter Admin System",
    icon: Code2,
    repo: "https://github.com/Rohitrrr384/hostel-manage",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    quote: "Finally, room allocation without a notebook doing overtime.",
    summary:
      "A hostel administration app for student records, room allocation, complaint management, attendance, and scalable admin workflows.",
    stack: ["Dart", "Flutter", "Firebase", "Local Storage"],
    wins: ["Room allocation", "Student records", "Complaint tracking"],
    metric: "Admin Flow",
    impact: "Digitizes the everyday hostel work that usually lives in registers.",
    challenge: {
      prompt: "Hostel Manage unlock: what admin workflow is the heart of this app?",
      answer: "Room allocation",
      options: ["Room allocation", "Packet sniffing", "Shader rendering"],
    },
    accent: "from-flame to-lemon",
  },
  {
    name: "Location Sharing App",
    slug: "location-sharing",
    category: "Realtime",
    type: "Real-time GPS",
    icon: MapPin,
    repo: "https://github.com/Rohitrrr384/LocationSharing-",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=80",
    quote: "Live location, but make the battery negotiate politely.",
    summary:
      "An Android location-sharing app with map visualization, Firebase synchronization, live tracking, and continuous permission-aware updates.",
    stack: ["Java", "Google Maps", "Firebase Realtime DB", "Location Services"],
    wins: ["Live tracking", "Map UI", "Realtime sync"],
    metric: "Live GPS",
    impact: "Combines background permissions, maps, and realtime sync into one flow.",
    challenge: {
      prompt: "Location app unlock: what keeps everyone updated without manual refresh?",
      answer: "Realtime sync",
      options: ["Realtime sync", "Static HTML", "Offline PDF"],
    },
    accent: "from-moss to-aqua",
  },
  {
    name: "Portfolio Website",
    slug: "portfolio-website",
    category: "Frontend",
    type: "Frontend Showcase",
    icon: Sparkles,
    repo: "https://github.com/Rohitrrr384/portfolio",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    quote: "A portfolio so the projects stop hiding in folders named final_final.",
    summary:
      "A responsive portfolio website focused on frontend craft, project storytelling, animations, contact flow, and personal branding.",
    stack: ["React", "Tailwind", "JavaScript", "Vercel"],
    wins: ["Responsive design", "Animations", "Project showcase"],
    metric: "UI/UX",
    impact: "Makes the work easier to scan, explain, and remember.",
    challenge: {
      prompt: "Portfolio unlock: what makes a portfolio more convincing than a list?",
      answer: "Story and interaction",
      options: ["Story and interaction", "Tiny unreadable text", "Hidden contact links"],
    },
    accent: "from-berry to-flame",
  },
  {
    name: "TreeTimer",
    slug: "treetimer",
    category: "Creative",
    type: "Animated Productivity App",
    icon: Timer,
    repo: "https://github.com/Rohitrrr384/TreeTimer",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
    quote: "A timer where leaves fall and guilt becomes aesthetic.",
    summary:
      "A creative focus timer where falling-leaf animations visualize time passing, blending productivity with a calm Android UI.",
    stack: ["Java", "Android Animations", "Canvas", "UI Components"],
    wins: ["Visual countdown", "Smooth animation", "Calm UX"],
    metric: "Motion UX",
    impact: "Uses animation as feedback, not decoration.",
    challenge: {
      prompt: "TreeTimer unlock: in this app, falling leaves represent what?",
      answer: "Time passing",
      options: ["Time passing", "Network packets", "Login attempts"],
    },
    accent: "from-moss to-lemon",
  },
  {
    name: "Auction System",
    slug: "auction-system",
    category: "Full Stack",
    type: "Secure Bidding Platform",
    icon: ArrowUpRight,
    repo: "https://github.com/Rohitrrr384/Auction_system",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
    quote: "Because refreshing for bids is cardio, not architecture.",
    summary:
      "An online auction workflow with authentication, product bidding, timers, bid tracking, and backend transaction concepts.",
    stack: ["Frontend", "Backend", "Database", "Authentication"],
    wins: ["Auction timers", "Bid tracking", "Secure workflows"],
    metric: "Bidding",
    impact: "Models timed, concurrent, authenticated transaction workflows.",
    challenge: {
      prompt: "Auction unlock: what is the tricky backend problem here?",
      answer: "Concurrent bids",
      options: ["Concurrent bids", "Leaf animation", "Bluetooth discovery"],
    },
    accent: "from-ink to-flame",
  },
];

const skillStops = [
  { label: "Java", x: 8, y: 70 },
  { label: "Android", x: 20, y: 38 },
  { label: "Firebase", x: 34, y: 62 },
  { label: "Sockets", x: 48, y: 30 },
  { label: "React", x: 63, y: 55 },
  { label: "Security", x: 78, y: 28 },
  { label: "Maps API", x: 88, y: 66 },
];

const skills = [
  "Android Development",
  "Java",
  "Flutter",
  "React",
  "Tailwind CSS",
  "Firebase",
  "Room Database",
  "Socket Programming",
  "Linux",
  "Cybersecurity Basics",
  "Device Policy Manager",
  "Google Maps API",
];

const commandOutputs = {
  help: "Try: projects, skills, roast, recruiter, contact, resume",
  projects: "Featured: Black Shell, MeshComm, EduGuard. Also built TreeTimer, Auction System, Hostel Manage, Location Sharing.",
  skills: "Java, Android, React, Tailwind, Firebase, WiFi Direct, Room, DPM, Maps API, socket programming.",
  roast: "You clicked a roast button on a portfolio. Curiosity: 10/10. Self-preservation: pending review.",
  recruiter: "Scanning resume... keyword hunting detected. Classic, but respected.",
  contact: `Email ready: ${email}`,
  resume: "Resume is available from the top nav and contact section.",
};

const visitorModes = [
  {
    name: "Normal Visitor",
    line: "You are browsing politely. Suspiciously healthy behavior for the internet.",
  },
  {
    name: "Recruiter Mode",
    line: "Scanning for Java, Android, Firebase, React... yes, the keyword harvest is going well.",
  },
  {
    name: "Hardcore Interviewer",
    line: "You came for edge cases. Good. The portfolio has been emotionally prepared.",
  },
];

const roasts = [
  "You hovered for too long. Either you are impressed or your WiFi started negotiating.",
  "MeshComm works without internet. Your excuses probably do not.",
  "This UI is dark because light mode saw Android logs and quietly left.",
  "You opened the resume. The ancient PDF ritual begins.",
  "Careful, the terminal knows when you pretend to understand routing.",
  "Click faster. The car has internship anxiety.",
];

const hiddenBugs = [
  { id: "route", x: 18, y: 22, roast: "You found a bug on the route. QA energy unlocked." },
  { id: "panel", x: 74, y: 18, roast: "You clicked the suspicious corner. Debug instincts detected." },
  { id: "footer", x: 52, y: 76, roast: "Tiny bug found. Somewhere, a console.log is proud." },
];

const bossQuestions = [
  {
    prompt: "Interview Panel: why is Black Shell technically interesting?",
    answer: "Command parsing",
    options: ["Command parsing", "Color palette", "Login page"],
  },
  {
    prompt: "What makes MeshComm strong?",
    answer: "Offline multi-hop routing",
    options: ["Offline multi-hop routing", "Only Firebase CRUD", "A fancy splash screen"],
  },
  {
    prompt: "What does EduGuard prove?",
    answer: "Android policy control",
    options: ["Android policy control", "CSS animations", "Image editing"],
  },
];

function Header({ soundEnabled, onToggleSound, playSound }) {
  const [open, setOpen] = useState(false);
  const links = ["Projects", "Skills", "Contact"];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-night/88 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="font-display text-lg font-black tracking-normal text-paper">
          Rohit<span className="text-flame">.</span>
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
          <a href="./Rohit_Rathod_Resume.pdf" className="btn btn-dark" target="_blank" data-sound-specific="true" onClick={() => playSound("resume", 0.65)}>
            <Download size={17} /> Resume
          </a>
          <button className="sound-toggle" onClick={onToggleSound}>
            {soundEnabled ? "Sound on" : "Sound off"}
          </button>
        </div>
        <button className="icon-btn md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-night px-4 py-3 md:hidden">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} className="mobile-link">
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function TerminalWindow({ playSound }) {
  const [history, setHistory] = useState([
    { cmd: "whoami", out: "Rohit Rathod - Android developer who likes systems that do real work." },
    { cmd: "ls projects", out: "Black-Shell  MeshComm  EduGuard  TreeTimer  Auction-System" },
  ]);
  const [activeCommand, setActiveCommand] = useState("help");

  const runCommand = (command) => {
    playSound(command === "roast" || command === "recruiter" ? "roast" : "click", 0.45);
    setActiveCommand(command);
    setHistory((items) => [
      ...items.slice(-4),
      { cmd: command, out: commandOutputs[command] },
    ]);
  };

  return (
    <div className="terminal-window">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-2">
          <span className="dot bg-flame" />
          <span className="dot bg-lemon" />
          <span className="dot bg-aqua" />
        </div>
        <span className="font-mono text-xs text-white/50">~/rohit/portfolio</span>
      </div>
      <div className="space-y-5 p-4 font-mono text-sm sm:p-5">
        {history.map((line, index) => (
          <div key={line.cmd} className="terminal-line" style={{ animationDelay: `${index * 0.35}s` }}>
            <p className="text-aqua">
              <span className="text-lemon">$</span> {line.cmd}
            </p>
            <p className="mt-1 text-white/78">{line.out}</p>
          </div>
        ))}
        <p className="text-white/80">
          <span className="text-lemon">$</span> {activeCommand}
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-aqua animate-blink" />
        </p>
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
          {Object.keys(commandOutputs).map((command) => (
            <button key={command} className="terminal-command" data-sound-specific="true" onClick={() => runCommand(command)}>
              {command}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero({ playSound }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <section
      id="home"
      className="hero-stage px-4 pb-12 pt-28 sm:px-6 lg:pt-32"
      onPointerMove={handlePointerMove}
      style={{ "--spot-x": `${spotlight.x}%`, "--spot-y": `${spotlight.y}%` }}
    >
      <div className="mx-auto hero-grid min-h-screen max-w-7xl">
      <div className="flex flex-col justify-center">
        <p className="eyebrow">Android + networks + security + frontend</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl font-black leading-[0.95] text-paper sm:text-6xl lg:text-7xl">
          I build mobile systems with a terminal soul and a product designer's impatience.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/72">
          Rohit Rathod here. I like projects where the hard part is real: command parsing, mesh routing, device policy,
          realtime maps, and UI that does not make users squint at sadness.
        </p>
        <p className="mt-4 max-w-xl rounded-md border-2 border-aqua bg-panel/90 px-4 py-3 font-mono text-sm font-bold text-lemon shadow-sharp">
          Developer turning coffee into clean code and bugs into features.
        </p>
        <div className="mt-7 grid max-w-2xl grid-cols-3 gap-3">
          <div className="stat-tile"><strong>8</strong><span>Projects</span></div>
          <div className="stat-tile"><strong>4</strong><span>Android domains</span></div>
          <div className="stat-tile"><strong>1</strong><span>Very patient email</span></div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-dark">
            <Terminal size={18} /> View Projects
          </a>
          <a href={`mailto:${email}?subject=Portfolio query for Rohit`} className="btn btn-light" data-sound-specific="true" onClick={() => playSound("contact", 0.7)}>
            <Mail size={18} /> Message Me
          </a>
          <a href="https://github.com/Rohitrrr384" target="_blank" className="btn btn-light">
            <Github size={18} /> GitHub
          </a>
          <a href={livePortfolio} target="_blank" className="btn btn-light">
            <ArrowUpRight size={18} /> Live Site
          </a>
        </div>
      </div>
      <div className="relative flex items-center justify-center">
        <div className="orbit-ring" />
        <button className="portrait-card" data-sound-specific="true" onClick={() => playSound("win", 0.75)} aria-label="Play profile sound">
          <img src="./rohit-photo.jpg" alt="Rohit Rathod" className="h-full w-full object-cover" />
        </button>
        <div className="quote-tag left-0 top-10 bg-lemon">I debug therefore I am... usually.</div>
        <div className="quote-tag bottom-16 right-0 bg-aqua text-white">Android logs are my morning newspaper.</div>
        <div className="mini-console">
          <span className="text-aqua">build</span> passed
          <span className="mx-2 text-white/30">|</span>
          UI confidence: 94%
        </div>
      </div>
      <div className="lg:col-span-2">
        <TerminalWindow playSound={playSound} />
      </div>
      </div>
    </section>
  );
}

function RoastArena({ playSound }) {
  const [mode, setMode] = useState(visitorModes[0]);
  const [roastIndex, setRoastIndex] = useState(0);
  const [foundBugs, setFoundBugs] = useState([]);
  const activeRoast = roasts[roastIndex % roasts.length];

  const collectBug = (bug) => {
    setFoundBugs((items) => (items.includes(bug.id) ? items : [...items, bug.id]));
    playSound("bug", 0.75);
    setRoastIndex((value) => value + 1);
  };

  return (
    <section className="section bg-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="roast-panel">
            <p className="eyebrow">Roast terminal</p>
            <h2>Choose your visitor mode. The portfolio will judge you lightly.</h2>
            <div className="mode-grid">
              {visitorModes.map((item) => (
                <button
                  key={item.name}
                  className={mode.name === item.name ? "active" : ""}
                onClick={() => setMode(item)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="roast-output">
              <Terminal size={20} />
              <div>
                <p>{mode.line}</p>
                <strong>{activeRoast}</strong>
              </div>
            </div>
            <button className="btn btn-dark mt-5" data-sound-specific="true" onClick={() => {
              playSound("roast", 0.75);
              setRoastIndex((value) => value + 1);
            }}>
              <Sparkles size={18} /> Roast Me Again
            </button>
          </div>

          <div className="bug-hunt">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase text-lemon">Bug hunt mini game</p>
                <h3>Find the tiny bugs hiding in the dashboard.</h3>
              </div>
              <div className="bug-score">
                <Bug size={18} /> {foundBugs.length}/{hiddenBugs.length}
              </div>
            </div>
            <div className="bug-board">
              <div className="bug-track-line" />
              {hiddenBugs.map((bug) => {
                const found = foundBugs.includes(bug.id);
                return (
                  <button
                    key={bug.id}
                    className={`hidden-bug ${found ? "found" : ""}`}
                    data-sound-specific="true"
                    style={{ left: `${bug.x}%`, top: `${bug.y}%` }}
                    onClick={() => collectBug(bug)}
                    aria-label={`Find bug ${bug.id}`}
                  >
                    <Bug size={18} />
                  </button>
                );
              })}
              <p className="bug-caption">
                {foundBugs.length === hiddenBugs.length
                  ? "All bugs found. QA would like your location."
                  : "Tip: tiny icons are hiding on the board. Click them before they become features."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, isActive, isUnlocked, onSelect }) {
  const Icon = project.icon;
  return (
    <article className={`project-card ${isActive ? "is-active" : ""}`} onClick={onSelect}>
      <div className={`h-2 bg-gradient-to-r ${project.accent}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="project-icon">
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-paper/46">0{index + 1} / {project.type}</p>
              <h3 className="mt-1 font-display text-2xl font-black text-paper">{project.name}</h3>
            </div>
          </div>
          {project.repo && (
            <a href={project.repo} target="_blank" className="icon-btn" aria-label={`${project.name} repository`}>
              <ArrowUpRight size={19} />
            </a>
          )}
        </div>
        <div className="project-thumb mt-5">
          <img src={project.image} alt="" loading="lazy" />
          <span>{isUnlocked ? "Unlocked" : "Challenge locked"}</span>
        </div>
        <p className="mt-5 rounded-md border border-white/10 bg-night px-3 py-2 font-mono text-sm text-lemon">
          "{project.quote}"
        </p>
        <p className="mt-4 leading-7 text-paper/72">
          {isUnlocked ? project.summary : "Drive here and solve the stop challenge to reveal the project details."}
        </p>
        <p className="mt-3 font-bold text-aqua">{isUnlocked ? project.impact : "Locked route stop"}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {project.wins.map((win) => (
            <span key={win} className="win-pill">
              {win}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function Projects({ playSound }) {
  const [selectedSlug, setSelectedSlug] = useState("black-shell");
  const [unlocked, setUnlocked] = useState(["black-shell"]);
  const [result, setResult] = useState("");
  const selected = projects.find((project) => project.slug === selectedSlug) ?? projects[0];
  const SelectedIcon = selected.icon;
  const currentIndex = projects.findIndex((project) => project.slug === selected.slug);
  const carLeft = `${8 + currentIndex * 12}%`;
  const carTop = currentIndex % 2 === 0 ? "36%" : "64%";
  const isSelectedUnlocked = unlocked.includes(selected.slug);

  const chooseAnswer = (answer) => {
    if (answer === selected.challenge.answer) {
      setUnlocked((items) => (items.includes(selected.slug) ? items : [...items, selected.slug]));
      setResult("Correct. Project details unlocked.");
      playSound("success", 0.78);
    } else {
      setResult("Not quite. Try another answer and make the car less nervous.");
      playSound("wrong", 0.78);
    }
  };

  return (
    <section id="projects" className="section bg-night text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="section-heading">
            <p className="eyebrow border-paper/20 text-lemon">Project road game</p>
            <h2>Drive the route, solve a task, unlock each project.</h2>
          </div>
          <div className="route-score">
            <Flag size={18} />
            {unlocked.length}/{projects.length} stops unlocked
          </div>
        </div>

        <div className="road-game" aria-label="Interactive project route map">
          <svg className="road-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M8 50 C18 18 30 18 39 50 S58 82 68 50 S82 18 92 50" />
          </svg>
          <div className="route-car" style={{ left: carLeft, top: carTop }} aria-hidden="true">
            <span className="car-body" />
            <span className="car-window" />
            <span className="wheel left" />
            <span className="wheel right" />
          </div>
          {projects.map((project, index) => {
            const Icon = project.icon;
            const left = `${8 + index * 12}%`;
            const top = index % 2 === 0 ? "36%" : "64%";
            const open = unlocked.includes(project.slug);
            return (
              <button
                key={project.slug}
                className={`route-stop ${selected.slug === project.slug ? "active" : ""} ${open ? "open" : ""}`}
                style={{ left, top }}
                onClick={() => {
                  setSelectedSlug(project.slug);
                  setResult("");
                  playSound("challenge", 0.55);
                }}
                data-sound-specific="true"
              >
                <Icon size={18} />
                <span>{project.name}</span>
              </button>
            );
          })}
        </div>

        <div className="skill-route">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-lemon">Skill route</p>
            <h3>Skills are checkpoints, not badges.</h3>
          </div>
          <div className="skill-map">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M8 70 L20 38 L34 62 L48 30 L63 55 L78 28 L88 66" />
            </svg>
            {skillStops.map((skill) => (
              <span key={skill.label} className="skill-stop" style={{ left: `${skill.x}%`, top: `${skill.y}%` }}>
                {skill.label}
              </span>
            ))}
          </div>
        </div>

        <div className="featured-project">
          <div className="featured-copy">
            <div className="flex items-center gap-3">
              <div className="project-icon bg-lemon">
                <SelectedIcon size={24} />
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase text-lemon">{selected.category} / {selected.metric}</p>
                <h3>{selected.name}</h3>
              </div>
            </div>
            <div className="challenge-box">
              <p>{selected.challenge.prompt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.challenge.options.map((option) => (
                  <button key={option} data-sound-specific="true" onClick={() => chooseAnswer(option)}>
                    {option}
                  </button>
                ))}
              </div>
              {result && <strong>{result}</strong>}
            </div>
            <p className="mt-5 text-lg leading-8 text-paper/75">
              {isSelectedUnlocked ? selected.summary : "Complete the mini task above to reveal the full explanation."}
            </p>
            <p className="mt-4 rounded-md border border-white/10 bg-white/10 p-4 font-mono text-sm text-lemon">
              "{selected.quote}"
            </p>
            {isSelectedUnlocked && (
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.stack.map((item) => (
                  <span key={item} className="dark-chip">{item}</span>
                ))}
              </div>
            )}
          </div>
          <div className="featured-device">
            <img src={selected.image} alt="" className="device-bg" loading="lazy" />
            <div className="device-top">
              <span />
              <span />
              <span />
            </div>
            <div className="device-screen">
              <p className="font-mono text-aqua">$ run {selected.slug}</p>
              {selected.wins.map((win) => (
                <div key={win} className="device-row">
                  <Play size={14} /> {win}
                </div>
              ))}
              <div className="signal-map">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
              isActive={selected.slug === project.slug}
              isUnlocked={unlocked.includes(project.slug)}
              onSelect={() => setSelectedSlug(project.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [activeSkill, setActiveSkill] = useState("Android Development");

  return (
    <section id="skills" className="section bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Skills map</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight text-paper sm:text-5xl">
            Android-first engineering with enough frontend taste to make it behave.
          </h2>
          <p className="mt-5 leading-8 text-paper/70">
            My work sits at the intersection of mobile systems, real-time communication, security permissions, and clean
            interfaces. Translation: I enjoy the parts where apps usually become complicated.
          </p>
          <div className="skill-readout">
            <Cpu size={20} />
            <span>{activeSkill}</span>
            <small>selected capability</small>
          </div>
        </div>
        <div className="skill-board">
          {skills.map((skill, index) => (
            <button
              key={skill}
              className={`skill-tile ${activeSkill === skill ? "active" : ""}`}
              style={{ "--delay": `${index * 0.04}s` }}
              onClick={() => setActiveSkill(skill)}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function InterviewBoss({ playSound }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Answer the panel. Survive the vibes.");
  const question = bossQuestions[current];
  const won = score >= bossQuestions.length;

  useEffect(() => {
    playSound("boss", 0.55);
  }, [playSound]);

  const answerQuestion = (answer) => {
    if (answer === question.answer) {
      const nextScore = score + 1;
      setScore(nextScore);
      if (nextScore >= bossQuestions.length) {
        setMessage("Boss defeated. Rohit is ready. Give him the offer before he builds another app.");
        playSound("win", 0.85);
      } else {
        setCurrent((value) => value + 1);
        setMessage("Correct. The panel pretends not to be impressed.");
        playSound("success", 0.75);
      }
      return;
    }
    setMessage("Wrong answer. The panel wrote something in a notebook. Concerning.");
    playSound("wrong", 0.78);
  };

  return (
    <section className="section bg-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="boss-card">
          <div>
            <p className="eyebrow">Final boss</p>
            <h2>The Interview Panel</h2>
            <p className="mt-4 leading-8 text-paper/70">
              Beat the mini interview by choosing the strongest technical explanations. No whiteboard marker required.
            </p>
          </div>
          <div className="boss-console">
            <div className="boss-health">
              <Crown size={20} />
              <span>Panel pressure</span>
              <div>
                <i style={{ width: `${Math.max(12, 100 - score * 34)}%` }} />
              </div>
            </div>
            {won ? (
              <div className="boss-win">
                <Trophy size={42} />
                <h3>Offer Gate Unlocked</h3>
                <p>{message}</p>
            <a href={`mailto:${email}?subject=Portfolio query for Rohit`} className="btn btn-dark" data-sound-specific="true" onClick={() => playSound("contact", 0.7)}>
              <Mail size={18} /> Contact Rohit
            </a>
              </div>
            ) : (
              <>
                <p className="boss-question">{question.prompt}</p>
                <div className="boss-options">
                  {question.options.map((option) => (
                    <button key={option} data-sound-specific="true" onClick={() => answerQuestion(option)}>
                      {option}
                    </button>
                  ))}
                </div>
                <p className="boss-message">{message}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ playSound }) {
  const [form, setForm] = useState({ name: "", message: "" });
  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio query from ${form.name || "visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name || "Visitor"}`);
    return `mailto:${email}?subject=${subject}&body=${body}`;
  }, [form]);

  return (
    <section id="contact" className="section bg-night">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">Queries welcome</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight text-paper sm:text-5xl">
            Have a role, idea, or question? Send it before the terminal gets dramatic.
          </h2>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${email}`} className="contact-row" data-sound-specific="true" onClick={() => playSound("contact", 0.7)}>
              <Mail size={20} /> {email}
            </a>
            <a href="https://github.com/Rohitrrr384" target="_blank" className="contact-row">
              <Github size={20} /> github.com/Rohitrrr384
            </a>
            <a href={livePortfolio} target="_blank" className="contact-row">
              <ArrowUpRight size={20} /> Live portfolio
            </a>
            <a href="./Rohit_Rathod_Resume.pdf" target="_blank" className="contact-row" data-sound-specific="true" onClick={() => playSound("resume", 0.65)}>
              <Download size={20} /> Download resume
            </a>
          </div>
        </div>
        <form className="message-panel" onSubmit={(event) => event.preventDefault()}>
          <div className="flex items-center gap-3">
            <div className="project-icon bg-lemon">
              <MessageSquareText size={22} />
            </div>
            <div>
              <h3 className="font-display text-2xl font-black text-paper">Message Rohit</h3>
              <p className="text-sm text-paper/60">This opens your email app with the query ready.</p>
            </div>
          </div>
          <label className="form-label">
            Your name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Recruiter, teammate, curious human..."
            />
          </label>
          <label className="form-label">
            Query
            <textarea
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              placeholder="Hi Rohit, I saw Black Shell and wanted to ask..."
              rows="6"
            />
          </label>
          <a href={mailto} className="btn btn-dark w-full justify-center">
            <Mail size={18} /> Send Email Query
          </a>
        </form>
      </div>
    </section>
  );
}

function App() {
  const { enabled, setEnabled, play } = useMemeSounds();

  return (
    <>
      <Header soundEnabled={enabled} onToggleSound={() => setEnabled((value) => !value)} playSound={play} />
      <main>
        <Hero playSound={play} />
        <RoastArena playSound={play} />
        <Projects playSound={play} />
        <Skills />
        <InterviewBoss playSound={play} />
        <Contact playSound={play} />
      </main>
      <footer className="border-t border-white/10 bg-ink px-4 py-8 text-center text-sm text-paper/60">
        Built with React, Tailwind CSS, terminal energy, clickable project chaos, and a suspicious amount of confidence in semicolons.
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
