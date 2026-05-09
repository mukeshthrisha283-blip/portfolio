import { motion } from 'framer-motion';
import { Linkedin, Mail, Phone, MapPin, Github } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.1,
      duration: 0.5 
    } 
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 } 
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const personalInfo = {
  name: "THIRISHA V",
  title: "Computer Science Engineering Graduate & Aspiring Full-Stack Developer",
  location: "Tamil Nadu, India",
  email: "mukeshthrisha283@gmail.com",
  phone: "+91 8610473956",
  linkedin: "linkedin.com/in/thrisha-v-0a578631b",
  github: "github.com/mukeshthrisha283-blip",
  bio: "Computer Science Engineering graduate skilled in Java, C, SQL, and DBMS, seeking an entry-level Full-Stack Developer role. Strong in problem-solving, OOP concepts, and eager to learn modern web technologies."
};

const skills = {
  technical: [
    "Java", "C", "HTML", "CSS", "JavaScript", 
    "MySQL", "GitHub", "VS Code", "XAMPP", "Eclipse"
  ],
  soft: [
    "Problem Solving", "Object-Oriented Programming (OOP)", "Eager to Learn", "Adaptability"
  ]
};

export default function AboutPage() {
  return (
    <motion.div 
      className="section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div 
        className="glass-card mb-8 relative overflow-hidden"
        variants={itemVariants}
      >
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/50 shadow-xl flex-shrink-0">
            <img 
              src="/profile.png" 
              alt="Profile" 
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement?.classList.add('bg-primary-50', 'flex', 'items-center', 'justify-center');
                const span = document.createElement('span');
                span.className = 'text-primary-400 font-bold text-4xl';
                span.innerText = personalInfo.name.substring(0, 2).toUpperCase();
                target.parentElement?.appendChild(span);
              }}
            />
          </div>
          
          <div className="flex-1">
            <h1 className="heading-1 text-center md:text-left">{personalInfo.name}</h1>
            <h2 className="text-xl md:text-2xl text-primary-600 font-medium mb-4 text-center md:text-left">{personalInfo.title}</h2>
            
            <div className="flex flex-wrap gap-4 mb-6 justify-center md:justify-start">
              <div className="flex items-center text-gray-700 gap-1">
                <MapPin size={16} className="text-primary-500" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center text-gray-700 gap-1">
                <Mail size={16} className="text-primary-500" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center text-gray-700 gap-1">
                <Phone size={16} className="text-primary-500" />
                <span>{personalInfo.phone}</span>
              </div>
            </div>
            
            <div className="flex gap-3 mb-6 justify-center md:justify-start">
              <a 
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline flex items-center gap-2"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a 
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline flex items-center gap-2"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a 
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline flex items-center gap-2"
              >
                <Mail size={16} />
                <span>Gmail</span>
              </a>
            </div>
            
            <p className="text-gray-700 leading-relaxed">{personalInfo.bio}</p>
          </div>
        </div>
      </motion.div>
      
      <motion.div 
        className="glass-card mb-8"
        variants={itemVariants}
      >
        <h2 className="heading-3 mb-6">Technical Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.technical.map((skill) => (
            <span 
              key={skill} 
              className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100/50 text-primary-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
      
      <motion.div 
        className="glass-card"
        variants={itemVariants}
      >
        <h2 className="heading-3 mb-6">Soft Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.soft.map((skill) => (
            <span 
              key={skill} 
              className="px-3 py-1 rounded-full text-sm font-medium bg-secondary-100/50 text-secondary-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
