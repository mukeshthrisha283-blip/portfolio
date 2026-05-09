import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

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

const projects = [
  {
    id: 1,
    title: "Language Chatbot Application",
    description: "Developed a chatbot application to support language-based interactions. Implemented logic to process user inputs and generate appropriate responses. Focused on improving user interaction and basic automation.",
    technologies: ["Python", "PHP"],
    imageUrl: "/chatbot_project.png" // placeholder
  },
  {
    id: 2,
    title: "Student Database Management System",
    description: "Designed and developed a student database system to store and manage student records efficiently. Implemented CRUD operations using PHP and MySQL. Used XAMPP for local server deployment and database connectivity.",
    technologies: ["PHP", "MySQL", "XAMPP"],
    imageUrl: "/student_db_project.png" // placeholder
  }
];

export default function ProjectsPage() {
  return (
    <motion.div 
      className="section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div 
        className="mb-8 text-center"
        variants={itemVariants}
      >
        <h1 className="heading-2 mb-4">Projects & Known Applications</h1>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Here are some of the key projects I've worked on, showcasing my skills and experience
          across different technologies and domains.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            variants={itemVariants}
            className="glass-card group overflow-hidden"
          >
            <div className="h-48 overflow-hidden rounded-lg mb-4 relative bg-gray-100 flex items-center justify-center">
              {project.imageUrl ? (
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement?.classList.add('bg-primary-50');
                    const span = document.createElement('span');
                    span.className = 'text-primary-400 font-medium text-lg';
                    span.innerText = project.title.substring(0, 2).toUpperCase();
                    target.parentElement?.appendChild(span);
                  }}
                />
              ) : (
                <span className="text-primary-400 font-medium text-lg">{project.title.substring(0, 2).toUpperCase()}</span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
            <p className="text-gray-700 mb-4">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="px-2 py-1 rounded-full text-xs font-medium bg-primary-100/50 text-primary-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
