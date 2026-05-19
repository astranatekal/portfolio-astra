const { useState, useEffect, useRef } = React;
const { motion, useScroll, useTransform, AnimatePresence } = window.Motion;

// ==========================================
// 1. NAVBAR COMPONENT
// ==========================================
const Navbar = ({ isDarkMode, setIsDarkMode }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-soft-white/80 dark:bg-black/80 backdrop-blur-md border-b border-muted-white dark:border-white/10 py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center max-w-6xl">
                <a href="#hero" className="text-2xl font-heading font-bold text-muted-black dark:text-white tracking-wider flex items-center transition-colors">
                    ASTRA<span className="text-fog-gray dark:text-white/50">.</span>
                </a>
                
                {/* Desktop Nav */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="text-base font-semibold text-charcoal dark:text-gray-300 hover:text-muted-black dark:hover:text-white transition-colors duration-300">
                            {link.name}
                        </a>
                    ))}
                    {/* Dark Mode Toggle */}
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-charcoal dark:text-gray-300 hover:text-muted-black dark:hover:text-white transition-colors duration-300 ml-4">
                        <i className={`ph ${isDarkMode ? 'ph-sun' : 'ph-moon'} text-xl`}></i>
                    </button>
                </div>

                {/* Mobile Nav Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-charcoal dark:text-gray-300 hover:text-muted-black dark:hover:text-white transition-colors duration-300">
                        <i className={`ph ${isDarkMode ? 'ph-sun' : 'ph-moon'} text-xl`}></i>
                    </button>
                    <button className="text-muted-black dark:text-white text-2xl transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        <i className={`ph ${mobileMenuOpen ? 'ph-x' : 'ph-list'}`}></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-soft-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-muted-white dark:border-white/10 md:hidden flex flex-col items-center py-8 space-y-6"
                    >
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-lg font-medium text-charcoal dark:text-gray-300 hover:text-muted-black dark:hover:text-white transition-colors duration-300"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

// ==========================================
// 2. HERO SECTION COMPONENT
// ==========================================
const HeroSection = () => {
    const roles = ["IT Graduate", "Project Manager", "UI/UX Designer", "QA Specialist"];
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    
    useEffect(() => {
        const typeSpeed = isDeleting ? 50 : 100;
        const currentFullRole = roles[currentRoleIndex];
        
        const timeout = setTimeout(() => {
            if (!isDeleting && currentText === currentFullRole) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && currentText === "") {
                setIsDeleting(false);
                setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
            } else {
                setCurrentText(currentFullRole.substring(0, currentText.length + (isDeleting ? -1 : 1)));
            }
        }, typeSpeed);
        
        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentRoleIndex, roles]);

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-24 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col items-center"
                >
                    {/* Profile Image */}
                    <div className="mb-8 relative w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-[5px] border-muted-white dark:border-white/15 shadow-[0_0_35px_rgba(0,0,0,0.08)] dark:shadow-[0_0_40px_rgba(255,255,255,0.08)]">
                        <img 
                            src="images/prof_image.jpg" 
                            alt="Profile" 
                            className="w-full h-full object-cover" 
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150?text=Astra"; }} 
                        />
                    </div>


                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 tracking-tight text-muted-black dark:text-white transition-colors">
                        Astra
                    </h1>
                    <div className="h-8 md:h-12 mb-8">
                        <span className="text-xl md:text-3xl font-light text-charcoal dark:text-gray-300 transition-colors">
                            I am a <span className="font-semibold text-muted-black dark:text-white">{currentText}</span>
                            <span className="typewriter-cursor"></span>
                        </span>
                    </div>
                    
                    <p className="text-charcoal dark:text-gray-400 max-w-2xl mx-auto mb-12 text-lg leading-relaxed transition-colors">
                        Passionate about building modern digital experiences, managing impactful projects, and creating user-centered solutions.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
                        <a href="#projects" className="glass-button-primary flex items-center gap-2 w-full sm:w-auto justify-center">
                            Explore Projects <i className="ph ph-arrow-right font-bold"></i>
                        </a>
                        <a href="cv/hadjara_resume.pdf" target="_blank" rel="noopener noreferrer" className="glass-button flex items-center gap-2 w-full sm:w-auto justify-center">
                            View CV <i className="ph ph-eye font-bold"></i>
                        </a>
                        <a href="cv/hadjara_resume.pdf" download="hadjara_resume.pdf" className="glass-button flex items-center gap-2 w-full sm:w-auto justify-center">
                            Download CV <i className="ph ph-download-simple font-bold"></i>
                        </a>
                        <a href="#contact" className="glass-button w-full sm:w-auto text-center">
                            Hire Me
                        </a>
                    </div>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-ash-shadow dark:text-gray-500 hover:text-muted-black dark:hover:text-white transition-colors"
            >
                <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
                <motion.div 
                    animate={{ y: [0, 10, 0] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <i className="ph ph-arrow-down text-xl"></i>
                </motion.div>
            </motion.div>
        </section>
    );
};

// ==========================================
// 3. ABOUT SECTION COMPONENT
// ==========================================
const AboutSection = () => {
    return (
        <section id="about" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl font-heading font-bold text-muted-black dark:text-white transition-colors">About Me</h2>
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 flex-grow transition-colors"></div>
                    </div>
                    
                    <div className="glass-card mb-12 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/40 dark:bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/60 dark:group-hover:bg-white/10 transition-colors duration-700"></div>
                        <i className="ph ph-user-circle text-4xl text-ash-shadow dark:text-gray-500 mb-6 inline-block transition-colors"></i>
                        <p className="text-charcoal dark:text-gray-300 text-lg leading-relaxed relative z-10 space-y-4 transition-colors">
                            <span>You can call me Astra, and I am a graduate of Saint Columban College (2025–2026). I am passionate about creativity, technology, and continuous learning. I enjoy building ideas into meaningful projects, especially in web development and design.</span>
                            <br/><br/>
                            <span>I’m always eager to grow my skills, explore new technologies, and improve myself both personally and professionally. My goal is to create work that is not only functional but also visually engaging and impactful.</span>
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[{
                            icon: "ph-target",
                            title: "Goals",
                            desc: "Creating impactful, user-centered digital solutions that solve real-world problems."
                        }, {
                            icon: "ph-lightbulb",
                            title: "Innovation",
                            desc: "Constantly exploring modern web aesthetics, glassmorphism, and responsive design."
                        }, {
                            icon: "ph-users",
                            title: "Leadership",
                            desc: "Effective team coordination, active communication, and structured project planning."
                        }].map((item, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass-card hover:border-fog-gray dark:hover:border-white/20 transition-colors"
                            >
                                <i className={`ph ${item.icon} text-3xl mb-4 text-muted-black dark:text-white transition-colors`}></i>
                                <h3 className="text-xl font-semibold mb-2 font-heading text-muted-black dark:text-white transition-colors">{item.title}</h3>
                                <p className="text-charcoal dark:text-gray-400 text-sm transition-colors">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 4. SKILLS SECTION COMPONENT
// ==========================================
const SkillsSection = () => {
    const technicalSkills = ["HTML", "CSS", "Java", "C++", "PHP", "SQL", "MySQL", "Android Studio", "Figma", "Canva", "Microsoft Office", "UI/UX Design", "QA Testing", "Project Management"];
    const professionalSkills = ["Leadership", "Team Coordination", "Communication", "Problem Solving", "Critical Thinking", "Organization"];

    return (
        <section id="skills" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-12">
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 flex-grow transition-colors"></div>
                        <h2 className="text-4xl font-heading font-bold text-muted-black dark:text-white transition-colors">Skills & Expertise</h2>
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 w-12 transition-colors"></div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass-card">
                            <div className="flex items-center gap-3 mb-8">
                                <i className="ph ph-terminal-window text-2xl text-muted-black dark:text-white transition-colors"></i>
                                <h3 className="text-2xl font-heading font-semibold text-muted-black dark:text-white transition-colors">Technical</h3>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {technicalSkills.map((skill, i) => (
                                    <span key={i} className="glass-badge">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card">
                            <div className="flex items-center gap-3 mb-8">
                                <i className="ph ph-brain text-2xl text-muted-black dark:text-white transition-colors"></i>
                                <h3 className="text-2xl font-heading font-semibold text-muted-black dark:text-white transition-colors">Professional</h3>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {professionalSkills.map((skill, i) => (
                                    <span key={i} className="glass-badge">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 5. EXPERIENCE SECTION COMPONENT
// ==========================================
const ExperienceSection = () => {
    const experiences = [
        {
            title: "Project Manager & QA Specialist",
            company: "NCIP-IX Job Portal System",
            date: "Recent",
            details: ["Project planning & team coordination", "QA testing & bug tracking", "Requirement discussions & system evaluation"]
        },
        {
            title: "IT Support Specialist",
            company: "National Commission on Indigenous Peoples (NCIP)",
            date: "Previous",
            details: ["Technical troubleshooting", "User support & training", "Hardware/software assistance", "Microsoft Office support"]
        }
    ];

    return (
        <section id="experience" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-16">
                        <h2 className="text-4xl font-heading font-bold text-muted-black dark:text-white transition-colors">Experience</h2>
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 flex-grow transition-colors"></div>
                    </div>

                    <div className="relative border-l border-muted-white dark:border-white/10 pl-8 ml-4 md:ml-0 md:pl-0 md:border-none space-y-12 transition-colors">
                        {experiences.map((exp, i) => (
                            <div key={i} className="relative md:grid md:grid-cols-5 md:gap-8 items-center">
                                {/* Timeline Dot */}
                                <div className="absolute -left-10 md:left-auto md:relative md:col-span-1 flex justify-center mt-1.5 md:mt-0">
                                    <div className="w-4 h-4 bg-muted-black dark:bg-white rounded-full shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.8)] z-10 transition-colors"></div>
                                    <div className="hidden md:block absolute top-0 bottom-[-3rem] left-1/2 w-[1px] bg-muted-white dark:bg-white/20 -translate-x-1/2 transition-colors"></div>
                                </div>
                                
                                <motion.div 
                                    className="md:col-span-4 glass-card group transition-colors"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.2 }}
                                >
                                    <span className="text-xs font-semibold tracking-wider text-ash-shadow dark:text-gray-400 uppercase mb-2 block transition-colors">{exp.date}</span>
                                    <h3 className="text-xl md:text-2xl font-bold font-heading mb-1 text-muted-black dark:text-white transition-colors">{exp.title}</h3>
                                    <h4 className="text-charcoal dark:text-gray-300 mb-4 font-medium transition-colors">{exp.company}</h4>
                                    <ul className="space-y-2 text-charcoal dark:text-gray-400 text-sm md:text-base transition-colors">
                                        {exp.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <i className="ph ph-check-circle text-fog-gray dark:text-white/60 mt-1 transition-colors"></i>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 6. PROJECTS SECTION COMPONENT
// ==========================================
const ProjectsSection = () => {
    const projects = [
        {
            title: "NCIP IX Job Portal",
            desc: "Web-Based Job Portal System developed for NCIP Region IX to streamline job applications and employment processes.",
            role: "Project Manager",
            tags: ["Web Dev", "Portal", "Management"],
            github: "#",
            live: "https://ncip-ix-job-portal.vercel.app/"
        },
        {
            title: "D’MARSIANS Admission System",
            desc: "Web-Based Admission and Progress Tracking with Real-Time Visualization System.",
            role: "Project Manager",
            tags: ["Web Dev", "Real-time", "Management"],
            github: "#",
            live: "https://dmarsian-taekwondo-gym.com/"
        },
        {
            title: "FoodTrack",
            desc: "A desktop-based, offline Sales Management System designed for efficient sales tracking and reporting, successfully deployed and operational for the client.",
            role: "Project Manager",
            tags: ["Desktop App", "Offline System", "Sales Management"],
            github: "#",
            live: "#"
        },
        {
            title: "PawPointment",
            desc: "A mobile APK application designed for veterinary clinics, facilitating seamless appointment scheduling and successfully deployed for the client's operations.",
            role: "Project Manager",
            tags: ["Mobile App", "Android APK", "Scheduling"],
            github: "#",
            live: "#"
        }
    ];

    return (
        <section id="projects" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-16">
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 flex-grow transition-colors"></div>
                        <h2 className="text-4xl font-heading font-bold text-muted-black dark:text-white transition-colors">Featured Projects</h2>
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 w-12 transition-colors"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {projects.map((proj, i) => (
                            <motion.div 
                                key={i}
                                className="glass-card group flex flex-col h-full"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <i className="ph ph-folder-open text-4xl text-muted-black dark:text-white transition-colors"></i>
                                    <div className="flex gap-2 text-xl text-ash-shadow dark:text-gray-400 transition-colors">
                                        {proj.github && proj.github !== "#" && (
                                            <a href={proj.github} target="_blank" rel="noopener noreferrer" className="hover:text-muted-black dark:hover:text-white transition-colors">
                                                <i className="ph ph-github-logo"></i>
                                            </a>
                                        )}
                                        {proj.live && proj.live !== "#" && (
                                            <a href={proj.live} target="_blank" rel="noopener noreferrer" className="hover:text-muted-black dark:hover:text-white transition-colors">
                                                <i className="ph ph-arrow-up-right"></i>
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold font-heading mb-3 text-muted-black dark:text-white group-hover:text-muted-black dark:group-hover:text-white transition-colors">{proj.title}</h3>
                                <p className="text-charcoal dark:text-gray-400 mb-6 flex-grow text-sm leading-relaxed transition-colors">{proj.desc}</p>
                                
                                <div>
                                    <p className="text-xs text-ash-shadow dark:text-gray-500 mb-3 font-semibold uppercase tracking-wider transition-colors">Role: {proj.role}</p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {proj.tags.map((tag, idx) => (
                                            <span key={idx} className="text-xs text-charcoal dark:text-gray-300 font-mono bg-white/40 dark:bg-white/5 px-2 py-1 rounded-md border border-muted-white dark:border-white/10 transition-colors">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 7. ACHIEVEMENTS SECTION COMPONENT
// ==========================================
const AchievementsSection = () => {
    const certificates = [
        "ReactJS Workshop",
        "AI Agents for Beginners 2025",
        "Workflow Automation",
        "Software Engineer with Knowledge of Graph",
        "Microsoft Word Beginner to Expert",
        "Advanced PowerPoint Course"
    ];

    return (
        <section id="achievements" className="py-24 relative z-10">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-16">
                        <h2 className="text-4xl font-heading font-bold text-muted-black dark:text-white transition-colors">Achievements</h2>
                        <div className="h-[1px] bg-muted-white dark:bg-white/10 flex-grow transition-colors"></div>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {certificates.map((cert, i) => (
                            <motion.div 
                                key={i}
                                className="glass-card hover:border-fog-gray dark:hover:border-white/40 group relative overflow-hidden transition-colors"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                            >
                                <div className="absolute -right-4 -top-4 text-white/50 dark:text-white/5 group-hover:text-white/80 dark:group-hover:text-white/10 transition-colors duration-500 transform group-hover:scale-110">
                                    <i className="ph-fill ph-certificate text-8xl"></i>
                                </div>
                                <i className="ph ph-medal text-2xl text-muted-black dark:text-white mb-4 relative z-10 transition-colors"></i>
                                <h4 className="text-lg font-medium text-charcoal dark:text-white relative z-10 leading-tight transition-colors">{cert}</h4>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 8. CONTACT SECTION COMPONENT
// ==========================================
const ContactSection = () => {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <section id="contact" className="py-32 relative z-10">
            <div className="container mx-auto px-6 max-w-6xl">
                
                {/* Outer Glass Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glass-card !p-10 md:!p-16 lg:!p-20 relative overflow-hidden border-muted-white dark:border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
                >
                    {/* Cinematic Background Glows */}
                    <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-white/60 dark:bg-white/10 blur-[120px] rounded-full pointer-events-none transition-colors duration-700"></div>
                    <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-warm-gray/60 dark:bg-white/5 blur-[120px] rounded-full pointer-events-none transition-colors duration-700"></div>
                    
                    {/* Grid Layout */}
                    <div className="grid md:grid-cols-[1.1fr_1fr] gap-16 lg:gap-24 relative z-10 items-center">
                        
                        {/* Left Side: Typography & Socials */}
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="text-center md:text-left"
                        >
                            <motion.p variants={itemVariants} className="text-xs uppercase tracking-[0.3em] font-medium text-fog-gray dark:text-gray-500 mb-4 transition-colors">
                                Contact
                            </motion.p>
                            <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-heading font-black tracking-tighter mb-6 text-muted-black dark:text-white leading-[1.1] transition-colors">
                                Let's Work<br/>Together.
                            </motion.h2>
                            <motion.p variants={itemVariants} className="text-charcoal dark:text-gray-400 mb-12 text-lg font-light leading-loose max-w-md mx-auto md:mx-0 transition-colors">
                                Feel free to reach out for collaborations, project inquiries, or just to say hello. I'm always open to discussing new opportunities and bringing ideas to life.
                            </motion.p>
                            
                            <motion.div variants={itemVariants} className="flex gap-4 justify-center md:justify-start flex-wrap">
                                {[
                                    { icon: "linkedin-logo", url: "https://www.linkedin.com/in/hadjara-salem-b3533a350" },
                                    { icon: "envelope", url: "mailto:arazensalem@gmail.com" },
                                    { icon: "telegram-logo", url: "https://t.me/e_astraa" }
                                ].map((social, i) => {
                                    const isMail = social.url.startsWith("mailto:");
                                    return (
                                        <a 
                                            key={i} 
                                            href={social.url} 
                                            target={isMail ? undefined : "_blank"} 
                                            rel={isMail ? undefined : "noopener noreferrer"} 
                                            className="social-icon group"
                                        >
                                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition-colors duration-300"></div>
                                            <i className={`ph ph-${social.icon} text-2xl relative z-10`}></i>
                                        </a>
                                    );
                                })}
                            </motion.div>
                        </motion.div>

                        {/* Right Side: Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6 flex flex-col justify-center w-full">
                                {/* Web3Forms Configuration */}
                                <input type="hidden" name="access_key" value="c0ecac52-6e59-4396-a45f-65f5d2234e8e" />
                                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                                
                                <div>
                                    <input type="text" name="name" placeholder="Name" required className="glass-input" />
                                </div>
                                <div>
                                    <input type="email" name="email" placeholder="Email" required className="glass-input" />
                                </div>
                                <div>
                                    <textarea rows="5" name="message" placeholder="Message" required className="glass-input resize-none"></textarea>
                                </div>
                                <button type="submit" className="glass-button w-full flex justify-center items-center gap-3 group mt-4 overflow-hidden">
                                    <div className="absolute inset-0 w-full h-full bg-white/0 group-hover:bg-white/20 dark:group-hover:bg-white/10 transition-colors duration-500"></div>
                                    <span className="relative z-10 text-lg font-semibold tracking-wide text-charcoal dark:text-white group-hover:text-black transition-colors">Send Message</span>
                                    <i className="ph ph-arrow-right relative z-10 text-xl text-charcoal dark:text-white group-hover:text-black group-hover:translate-x-2 transition-all duration-300"></i>
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ==========================================
// 9. FOOTER COMPONENT
// ==========================================
const Footer = () => {
    return (
        <footer className="py-8 border-t border-muted-white dark:border-white/10 relative z-10 text-center text-sm text-ash-shadow dark:text-gray-500 transition-colors">
            <div className="container mx-auto px-6">
                <p>&copy;{new Date().getFullYear()} Hadjara Salem (Astra). Built with curiosity, discipline, and purpose. All rights reserved.</p>
            </div>
        </footer>
    );
};

// ==========================================
// 10. CHATBOT COMPONENT (ASTRA'S ASSISTANT)
// ==========================================
const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: "Hi! I'm Astra's Assistant. How can I help you explore Astra's portfolio? You can ask about my skills, projects, or achievements!" }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');

        // Simulate chatbot response
        setTimeout(() => {
            const botMsg = generateBotResponse(userMsg.toLowerCase());
            setMessages(prev => [...prev, { role: 'bot', text: botMsg }]);
        }, 600);
    };

    const generateBotResponse = (text) => {
        if (text.includes('owner') || text.includes('creator') || text.includes('hadjara') || text.includes('salem') || text.includes('who made') || text.includes('who owns') || text.includes('astra') || text.includes('whos') || text.includes('who\'s') || text.includes('who is')) {
            return "The owner of this portfolio is Hadjara Salem, but you can call her Astra! Hadjara is a passionate IT graduate from Saint Columban College (2025–2026) who is deeply passionate about innovation, technology, web and system development, leadership, and continuous self-improvement. She is dedicated to designing modern, clean digital solutions and building systems that solve real-world problems. She is a friendly team collaborator and a fast learner who loves creating premium experiences!";
        }
        if (text.includes('good') || text.includes('wow') || text.includes('great') || text.includes('nice') || text.includes('awesome') || text.includes('cool') || text.includes('amazing') || text.includes('excellent') || text.includes('perfect')) {
            return "Thank you so much. I truly appreciate your kind words, and I really hope you liked Astra for being her. Please let me know if there is anything else I can guide you with!";
        }
        if (text.includes('hi') || text.includes('hello') || text.includes('who are you')) {
            return "Hello! I'm Astra's Portfolio Assistant. How can I help you explore Hadjara's work today? You can ask me about her projects, skills, or achievements!";
        }
        if (text.includes('skill') || text.includes('expert') || text.includes('what can you do')) {
            return "Astra's professional skills and expertise include:\n\n• Web development understanding\n• Basic technical support knowledge\n• System analysis and design\n• UI/UX awareness (modern, clean design thinking)\n• Problem-solving and logical thinking\n• Team collaboration and leadership experience";
        }
        if (text.includes('ncip') || text.includes('job portal')) {
            return "The **NCIP IX Job Portal** is a web-based job portal system developed for NCIP Region IX. It focuses on improving job application access and streamlining employment-related processes.\n\nLink to NCIP IX Job Portal: https://ncip-ix-job-portal.vercel.app/";
        }
        if (text.includes('taekwondo') || text.includes('dmarsian') || text.includes('d\'marsian')) {
            return "The **D’Marsian Taekwondo System** is a web-based admission and progress tracking system designed for D’Marsian Taekwondo Gym. It helps manage student enrollment, training progress, and gym records efficiently.\n\nLink to D’Marsian Gym: https://dmarsian-taekwondo-gym.com/";
        }
        if (text.includes('foodtrack') || text.includes('food track')) {
            return "The **FoodTrack System** is a desktop-based, offline Sales Management System designed for efficient tracking and reporting of sales activities. It has been successfully deployed and is fully operational on the client's local system.";
        }
        if (text.includes('pawpoint') || text.includes('paw point')) {
            return "The **PawPoint Mobile App** (PawPointment) is an Android mobile APK application designed for pet-related veterinary services and appointment scheduling. It has been successfully deployed and is in active use by the client.";
        }
        if (text.includes('project') || text.includes('work') || text.includes('portfolio')) {
            return "Astra has worked on several featured projects:\n\n• **NCIP IX Job Portal**\n• **D’Marsian Taekwondo System**\n• **FoodTrack System**\n• **PawPoint Mobile App**\n\nWhich one would you like to know more about?";
        }
        if (text.includes('achieve') || text.includes('award') || text.includes('accomplish')) {
            return "Astra's academic accomplishments and milestones include:\n\n• Outstanding academic achievements from Saint Columban College (Graduate 2025–2026)\n• Successful delivery of the NCIP IX Job Portal and D’Marsian gym admission tracking system\n• Practical, real-world experience during OJT\n• Rapidly growing expertise in modern frontend development and clean UX design";
        }
        if (text.includes('ojt') || text.includes('experience') || text.includes('intern') || text.includes('train')) {
            return "Astra's OJT / internship experience includes:\n\n• Real-world system development exposure\n• Documentation and system workflow analysis\n• Active team collaboration in fast-paced development environments\n• Practical application of complex IT concepts";
        }
        
        return "I'm sorry, I'm not sure how to answer that. Let's keep it related to Astra's portfolio!\n\nYou can ask me about:\n• Astra's skills & expertise\n• Featured projects (NCIP IX, D'Marsian, FoodTrack, etc.)\n• Academic achievements\n• OJT & experience";
    };

    const parseMessageText = (text) => {
        if (!text) return "";
        
        const parts = [];
        let lastIndex = 0;
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        let match;

        while ((match = linkRegex.exec(text)) !== null) {
            if (match.index > lastIndex) {
                parts.push(text.substring(lastIndex, match.index));
            }
            parts.push(
                <a 
                    key={match.index} 
                    href={match[2]} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-charcoal dark:text-white underline font-bold hover:opacity-75 transition-opacity"
                >
                    {match[1]}
                </a>
            );
            lastIndex = linkRegex.lastIndex;
        }

        if (lastIndex < text.length) {
            parts.push(text.substring(lastIndex));
        }

        return parts.map((part, index) => {
            if (typeof part !== 'string') return part;

            const subParts = [];
            const boldRegex = /\*\*([^*]+)\*\*/g;
            let subMatch;
            let subLastIndex = 0;

            while ((subMatch = boldRegex.exec(part)) !== null) {
                if (subMatch.index > subLastIndex) {
                    subParts.push(part.substring(subLastIndex, subMatch.index));
                }
                subParts.push(
                    <strong key={subMatch.index} className="font-bold text-muted-black dark:text-white">
                        {subMatch[1]}
                    </strong>
                );
                subLastIndex = boldRegex.lastIndex;
            }

            if (subLastIndex < part.length) {
                subParts.push(part.substring(subLastIndex));
            }

            return <span key={index}>{subParts}</span>;
        });
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="mb-4 w-[90vw] sm:w-[350px] h-[500px] max-h-[70vh] glass-card !p-0 overflow-hidden flex flex-col shadow-2xl border-white/20 dark:border-white/10"
                    >
                        {/* Header */}
                        <div className="bg-white/40 dark:bg-black/40 backdrop-blur-md p-4 border-b border-muted-white dark:border-white/10 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-charcoal dark:bg-white flex items-center justify-center text-white dark:text-black">
                                    <i className="ph ph-robot"></i>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm text-muted-black dark:text-white">Astra's Assistant</h3>
                                    <p className="text-xs text-charcoal/70 dark:text-gray-400">Online</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-charcoal dark:text-gray-400 hover:text-muted-black dark:hover:text-white transition-colors">
                                <i className="ph ph-x text-lg"></i>
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-soft-white/50 dark:bg-black/20">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                                        msg.role === 'user' 
                                        ? 'bg-charcoal text-white dark:bg-white dark:text-black rounded-br-sm shadow-md' 
                                        : 'bg-white dark:bg-[#1a1a1a] text-muted-black dark:text-gray-200 rounded-bl-sm border border-muted-white dark:border-white/10 shadow-sm'
                                    }`}>
                                        {parseMessageText(msg.text)}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 bg-white/40 dark:bg-black/40 backdrop-blur-md border-t border-muted-white dark:border-white/10">
                            <form onSubmit={handleSend} className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask about my skills..." 
                                    className="flex-1 bg-white/60 dark:bg-white/5 border border-muted-white dark:border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-charcoal dark:focus:border-white/30 transition-colors"
                                />
                                <button type="submit" disabled={!input.trim()} className="w-10 h-10 rounded-full bg-charcoal dark:bg-white text-white dark:text-black flex items-center justify-center disabled:opacity-50 transition-opacity">
                                    <i className="ph ph-paper-plane-right"></i>
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 ${
                    isOpen 
                    ? 'bg-muted-white dark:bg-white/20 text-charcoal dark:text-white' 
                    : 'bg-charcoal dark:bg-white text-white dark:text-black hover:shadow-[0_0_20px_rgba(43,43,43,0.3)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                }`}
            >
                <i className={`ph ${isOpen ? 'ph-x' : 'ph-chat-teardrop-dots'}`}></i>
            </button>
        </div>
    );
};

// ==========================================
// 11. MAIN APP COMPONENT
// ==========================================
const App = () => {
    const [isDarkMode, setIsDarkMode] = useState(true);

    useEffect(() => {
        // Toggle dark class on html tag
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    return (
        <div className="relative">
            <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ExperienceSection />
                <ProjectsSection />
                <AchievementsSection />
                <ContactSection />
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
};

// Mount the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
