import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Stars,
  Sparkles,
  RoundedBox,
  Sphere,
  Cylinder,
  Torus,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCE_TIMELINE,
  PROJECTS,
  CERTIFICATES,
  SKILL_CATEGORIES,
} from "./data/portfolioData";

/* --- 3D STYLIZED DEVELOPER CHARACTER & WORKSTATION (LIKE REFERENCE VIDEO) --- */
function Developer3DCharacter() {
  const groupRef = useRef();
  const headRef = useRef();
  const ringRef = useRef();

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.12 - 0.3;
      groupRef.current.rotation.y = mouse.x * 0.35 - 0.25;
    }
    if (headRef.current) {
      // Head follows user's cursor smoothly
      headRef.current.rotation.y = mouse.x * 0.55;
      headRef.current.rotation.x = -mouse.y * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[1.8, -0.3, 0]} scale={1.15}>
      {/* Glowing Cyber Platform Base */}
      <Cylinder args={[1.6, 1.8, 0.12, 64]} position={[0, -1.35, 0]}>
        <meshStandardMaterial color="#1e1b4b" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Torus ref={ringRef} args={[1.75, 0.03, 16, 100]} position={[0, -1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={2} />
      </Torus>

      {/* Stylized Developer Torso / Hoodie */}
      <RoundedBox args={[1.1, 1.25, 0.65]} radius={0.25} position={[0, -0.35, 0]}>
        <meshStandardMaterial color="#6d28d9" roughness={0.35} metalness={0.3} />
      </RoundedBox>

      {/* Head Group (Tracks Cursor) */}
      <group ref={headRef} position={[0, 0.75, 0.05]}>
        {/* Stylized Head */}
        <Sphere args={[0.52, 32, 32]}>
          <meshStandardMaterial color="#f1c27d" roughness={0.4} />
        </Sphere>
        {/* Stylized Hair Cap */}
        <Sphere args={[0.54, 32, 32]} position={[0, 0.08, -0.05]} scale={[1.02, 0.95, 1.05]}>
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </Sphere>
        {/* Futuristic AR / Developer Visor Glasses */}
        <RoundedBox args={[0.84, 0.22, 0.25]} radius={0.08} position={[0, 0.04, 0.42]}>
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#22d3ee"
            emissiveIntensity={1.6}
            roughness={0.1}
            metalness={0.9}
          />
        </RoundedBox>
        {/* Headphones */}
        <Cylinder args={[0.18, 0.18, 0.12, 32]} position={[-0.54, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={0.6} />
        </Cylinder>
        <Cylinder args={[0.18, 0.18, 0.12, 32]} position={[0.54, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={0.6} />
        </Cylinder>
      </group>

      {/* Floating Holographic Laptop in Front */}
      <group position={[0, -0.45, 0.85]} rotation={[-0.15, 0, 0]}>
        {/* Laptop Base */}
        <RoundedBox args={[1.15, 0.06, 0.75]} radius={0.02} position={[0, -0.25, 0]}>
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </RoundedBox>
        {/* Glowing Laptop Screen */}
        <RoundedBox args={[1.12, 0.72, 0.04]} radius={0.02} position={[0, 0.1, -0.35]} rotation={[-0.22, 0, 0]}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[1.02, 0.62, 0.045]} radius={0.01} position={[0, 0.1, -0.34]} rotation={[-0.22, 0, 0]}>
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1.2} />
        </RoundedBox>
      </group>

      {/* Orbiting Floating Skill Orbs around Developer */}
      <Float speed={3} floatIntensity={1}>
        <Sphere args={[0.18, 32, 32]} position={[-1.4, 0.8, 0.3]}>
          <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.2} />
        </Sphere>
        <Sphere args={[0.15, 32, 32]} position={[1.45, 0.9, -0.2]}>
          <meshStandardMaterial color="#f472b6" emissive="#db2777" emissiveIntensity={1.2} />
        </Sphere>
        <Sphere args={[0.16, 32, 32]} position={[1.3, -0.5, 0.6]}>
          <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={1.2} />
        </Sphere>
      </Float>
    </group>
  );
}

/* --- 3D INTERACTIVE TECH SPHERES (BOUNCING ORBS) --- */
function BouncingTechSphere({ position, color, radius = 0.55, offset = 0 }) {
  const ref = useRef();
  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 2 + offset) * 0.35;
      ref.current.position.x = position[0] + mouse.x * 0.4;
      ref.current.rotation.y = t * 0.8;
      ref.current.rotation.x = t * 0.5;
    }
  });

  return (
    <Sphere ref={ref} args={[radius, 32, 32]} position={position}>
      <meshPhysicalMaterial
        color={color}
        roughness={0.15}
        metalness={0.75}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </Sphere>
  );
}

export default function App() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [activeTab, setActiveTab] = useState("develop");

  return (
    <div className="min-h-screen bg-[#05040C] text-white font-sans selection:bg-purple-600 selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-md bg-[#05040C]/80 border-b border-purple-500/15">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a
            href="#hero"
            className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
          >
            {PERSONAL_INFO.brandName}
          </a>

          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-purple-400 transition">What I Do</a>
            <a href="#experience" className="hover:text-purple-400 transition">Experience</a>
            <a href="#work" className="hover:text-purple-400 transition">Projects</a>
            <a href="#certificates" className="hover:text-purple-400 transition">Certificates</a>
            <a href="#stack" className="hover:text-purple-400 transition">Tech Stack</a>
          </div>

          {/* VIEW & DOWNLOAD RESUME BUTTONS */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowResumeModal(true)}
              className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-purple-500/30 text-xs font-semibold tracking-wide flex items-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-400" /> VIEW RESUME
            </button>
            <a
              href={PERSONAL_INFO.resumePdf}
              download="R_Selvamani_Resume.pdf"
              className="px-3.5 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-lg shadow-purple-600/30 transition"
            >
              <Download className="w-3.5 h-3.5" /> DOWNLOAD
            </a>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION WITH 3D DEVELOPER AVATAR */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0.3, 6.2], fov: 45 }}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 6, 5]} intensity={2.2} color="#ffffff" />
            <pointLight position={[-4, 3, 4]} intensity={2} color="#a855f7" />
            <pointLight position={[4, -2, 3]} intensity={1.8} color="#22d3ee" />
            <Environment preset="city" />
            <Stars radius={90} depth={50} count={3500} factor={4} fade speed={1.2} />
            <Sparkles count={100} scale={10} size={2} speed={0.4} color="#c084fc" />
            <Developer3DCharacter />
            <ContactShadows position={[1.8, -1.8, 0]} opacity={0.5} scale={8} blur={2.5} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-auto"
          >
            <p className="text-gray-400 text-lg mb-1">Hello! I'm</p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
              {PERSONAL_INFO.name}
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent mb-6">
              A Creative Full-Stack & 3D Developer
            </h2>
            <p className="text-gray-300 max-w-lg leading-relaxed mb-8">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a
                href="#work"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-semibold shadow-lg shadow-purple-600/30 transition"
              >
                Explore Projects
              </a>
              <button
                onClick={() => setShowResumeModal(true)}
                className="px-5 py-3 rounded-xl border border-cyan-500/40 bg-[#05040C]/70 backdrop-blur-sm hover:bg-cyan-500/15 font-semibold flex items-center gap-2 transition"
              >
                <FileText className="w-4 h-4 text-cyan-400" /> View Resume
              </button>
              <a
                href={PERSONAL_INFO.resumePdf}
                download="R_Selvamani_Resume.pdf"
                className="px-5 py-3 rounded-xl border border-purple-500/40 bg-[#05040C]/70 backdrop-blur-sm hover:bg-purple-500/15 font-semibold flex items-center gap-2 transition"
              >
                <Download className="w-4 h-4 text-purple-400" /> Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHAT I DO (3D TILT PILLARS) */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            WHAT <span className="text-purple-400">I DO</span>
          </h2>
          <p className="text-gray-400 mt-3">Engineering production-grade systems from cloud backends to 3D interfaces</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              key: "develop",
              icon: <Terminal className="w-7 h-7 text-purple-400" />,
              title: "FULL-STACK & CLOUD",
              desc: "Scalable web & mobile architectures with React, Next.js, Node.js, FastAPI, PostgreSQL, and AWS Cloud.",
              tags: ["React.js", "Next.js", "Node.js", "AWS", "Docker"],
            },
            {
              key: "enterprise",
              icon: <Cpu className="w-7 h-7 text-cyan-400" />,
              title: "HEALTHCARE & ERP",
              desc: "Real-time AI telemedicine systems (MEDEXPRESS), native Android doctor networks, and custom Odoo ERP modules.",
              tags: ["PostgreSQL", "Odoo ERP", "React Native", "REST APIs"],
            },
            {
              key: "ar3d",
              icon: <Code2 className="w-7 h-7 text-fuchsia-400" />,
              title: "AR & 3D INTERACTIVE",
              desc: "Unity Hackathon Finalist building C# 3D simulations, target-detection AR apps, and WebGL experiences.",
              tags: ["Unity 3D", "C#", "AR SDK", "Three.js"],
            },
          ].map((item) => (
            <motion.div
              key={item.key}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              transition={{ type: "spring", stiffness: 250 }}
              onClick={() => setActiveTab(item.key)}
              style={{ transformPerspective: 1000 }}
              className={`p-8 rounded-2xl border transition cursor-pointer ${
                activeTab === item.key
                  ? "bg-purple-950/30 border-purple-500 shadow-xl shadow-purple-600/15"
                  : "bg-white/[0.02] border-white/10 hover:border-purple-500/40"
              }`}
            >
              <div className="mb-4 p-3 w-fit rounded-xl bg-white/5">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{item.desc}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. GLOWING EXPERIENCE & INTERNSHIP TIMELINE */}
      <section id="experience" className="py-24 max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          My Career & <span className="text-purple-400">Experience</span>
        </h2>

        <div className="relative border-l-2 border-purple-500/40 ml-4 md:ml-8 space-y-12">
          {EXPERIENCE_TIMELINE.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12"
            >
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_15px_#a855f7]" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {exp.year}
                </span>
              </div>
              <p className="text-purple-400 font-medium text-sm mb-2">
                {exp.company} • <span className="text-gray-400">{exp.type}</span>
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. MY WORK (3D TILT NUMBERED PROJECT CARDS) */}
      <section id="work" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">
              My <span className="text-purple-400">Work</span>
            </h2>
            <p className="text-gray-400 mt-2">Production applications, enterprise ERP modules & AR experiences</p>
          </div>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
          >
            View All Repositories on GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj) => (
            <motion.div
              key={proj.number}
              whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 250 }}
              style={{ transformPerspective: 1000 }}
              className="group relative p-7 rounded-2xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-600/15 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-4xl font-black text-purple-500/40 group-hover:text-purple-400 transition">
                    {proj.number}
                  </span>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/5 hover:bg-purple-600 transition"
                  >
                    <FolderGit2 className="w-5 h-5" />
                  </a>
                </div>
                <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                  {proj.category}
                </span>
                <h3 className="text-2xl font-bold mt-1 mb-3">{proj.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{proj.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {proj.tech.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded bg-white/5 text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE CERTIFICATES VAULT */}
      <section id="certificates" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs mb-3">
            <ShieldCheck className="w-4 h-4" /> Click Any Certificate to View Original Credential
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Verified <span className="text-purple-400">Certificates</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Industry credentials from TRDFIN, Google Cloud, IBM, Infosys, Tata, NASA & HackerRank
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert) => (
            <motion.button
              key={cert.id}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCert(cert)}
              className="text-left p-6 rounded-2xl bg-[#0D0B1A] border border-purple-500/25 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-600/20 transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 text-cyan-300">
                    {cert.badge}
                  </span>
                </div>
                <h3 className="font-bold text-base text-white group-hover:text-purple-300 transition mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-400 mb-4">{cert.issuer} • {cert.date}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-purple-400 font-medium">
                <span>View Certificate</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 6. 3D TECH STACK SECTION (ALL RESUME SKILLS + 3D SPHERES) */}
      <section id="stack" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            MY <span className="text-purple-400">TECH STACK</span>
          </h2>
          <p className="text-gray-400">Move cursor or drag 3D spheres • Complete technical arsenal from my resume</p>
        </div>

        {/* Interactive 3D Floating Spheres Canvas */}
        <div className="h-64 w-full rounded-3xl overflow-hidden border border-purple-500/30 bg-gradient-to-b from-purple-950/25 to-[#070510] mb-12">
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
            <pointLight position={[-4, -2, 3]} intensity={1.5} color="#22d3ee" />
            <Environment preset="city" />
            <BouncingTechSphere position={[-3.8, 0.2, 0]} color="#38bdf8" radius={0.55} offset={0} />
            <BouncingTechSphere position={[-2.2, -0.3, 0.4]} color="#a855f7" radius={0.62} offset={1.2} />
            <BouncingTechSphere position={[-0.7, 0.4, -0.2]} color="#10b981" radius={0.52} offset={2.4} />
            <BouncingTechSphere position={[0.8, -0.2, 0.3]} color="#f59e0b" radius={0.6} offset={3.6} />
            <BouncingTechSphere position={[2.3, 0.3, -0.1]} color="#ec4899" radius={0.55} offset={4.8} />
            <BouncingTechSphere position={[3.8, -0.2, 0.2]} color="#6366f1" radius={0.58} offset={6.0} />
            <OrbitControls enableZoom={false} />
          </Canvas>
        </div>

        {/* Categorized Full Resume Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group) => (
            <motion.div
              key={group.category}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-[#0D0B1A] border border-purple-500/20 hover:border-purple-400/50 transition"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Layers className="w-5 h-5 text-purple-400" />
                <h3 className={`font-bold text-lg bg-gradient-to-r ${group.color} bg-clip-text text-transparent`}>
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-gray-200 hover:border-purple-400 hover:bg-purple-600/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER & CONTACT */}
      <footer className="border-t border-white/10 py-16 bg-[#04030A]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-2xl font-bold">{PERSONAL_INFO.brandName}</h3>
            <p className="text-gray-400 text-sm mt-1">
              B.E. Computer Science Engineering | MBA Systems Management
            </p>
            <div className="flex flex-wrap gap-5 text-xs text-gray-400 mt-4">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-purple-400" /> {PERSONAL_INFO.location}</span>
              <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-purple-400" /> {PERSONAL_INFO.phone}</span>
              <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-purple-400" /> {PERSONAL_INFO.email}</span>
            </div>
          </div>

          <div className="flex gap-4">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" title="GitHub" className="p-3 rounded-xl bg-white/5 hover:bg-purple-600 transition">
              <Code2 className="w-5 h-5" />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" title="LinkedIn" className="p-3 rounded-xl bg-white/5 hover:bg-purple-600 transition">
              <Globe className="w-5 h-5" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} title="Email" className="p-3 rounded-xl bg-white/5 hover:bg-purple-600 transition">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* RESUME VIEWER & DOWNLOAD MODAL */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResumeModal(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-[#0E0B1D] border border-purple-500/40 overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">R Selvamani – Curriculum Vitae</h3>
                  <p className="text-xs text-purple-400">B.E. Computer Science Engineering • MBA Systems Management</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.resumePdf}
                    download="R_Selvamani_Resume.pdf"
                    className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </a>
                  <button
                    onClick={() => setShowResumeModal(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#070510]">
                <iframe
                  src={PERSONAL_INFO.resumePdf}
                  title="R Selvamani Resume"
                  className="w-full h-[72vh] rounded-xl border border-white/10 bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORIGINAL CERTIFICATE IMAGE LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-[#0E0B1D] border border-purple-500/40 overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedCert.title}</h3>
                  <p className="text-xs text-purple-400">
                    Issued by {selectedCert.issuer} • {selectedCert.date}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={selectedCert.imageUrl}
                    download
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </a>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 bg-[#070510] flex flex-col items-center">
                <div className="w-full max-h-[68vh] overflow-auto rounded-xl border border-white/15 bg-black/60 flex items-center justify-center p-2">
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.title}
                    className="max-h-[64vh] w-auto object-contain rounded-lg shadow-lg"
                  />
                </div>

                <div className="w-full mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((s) => (
                      <span key={s} className="text-xs px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
