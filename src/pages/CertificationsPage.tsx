import { motion } from 'framer-motion';
import { Calendar, Award, Briefcase, BookOpen } from 'lucide-react';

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

// Placeholder data - replace with your information
const internships = [
  {
    id: 1,
    company: "Witspire",
    role: "Full Stack Development Intern",
    duration: "20 Days",
    keyLearnings: [
      "Gained hands-on exposure to full stack web development concepts.",
      "Worked on frontend technologies such as HTML, CSS, and JavaScript."
    ]
  }
];

const Certifications = [
  {
    id: 1,
    title: "Full Stack Development Internship Certification",
    issuer: "Witspire",
    date: "",
    skills: ["Full Stack Development", "HTML", "CSS", "JavaScript"]
  },
  {
    id: 2,
    title: "Programming in Java",
    issuer: "NPTEL",
    date: "",
    skills: ["Java"]
  },
  {
    id: 3,
    title: "Cybersecurity and Privacy",
    issuer: "NPTEL",
    date: "",
    skills: ["Cybersecurity", "Privacy"]
  }
];

export default function CertificationsPage() {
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
        <h1 className="heading-2 mb-4">Certifications & Achievements</h1>
        <p className="text-gray-700 max-w-3xl mx-auto">
          A collection of professional certifications, internships, and education details
          that demonstrate my expertise and continuous learning journey.
        </p>
      </motion.div>

      {/* Internships */}
      <motion.div
        className="glass-card mb-8"
        variants={itemVariants}
      >
        <div className="flex items-center gap-3 mb-6">
          <Briefcase size={24} className="text-primary-600" />
          <h2 className="heading-3">Internships</h2>
        </div>

        <div className="space-y-6">
          {internships.map((internship) => (
            <div key={internship.id} className="border-l-4 border-primary-500 pl-4 py-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{internship.company}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar size={14} className="mr-1" />
                  {internship.duration}
                </div>
              </div>
              <p className="text-primary-600 font-medium mb-2">{internship.role}</p>
              <h4 className="text-sm font-semibold text-gray-700 mb-1">Key Learnings:</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {internship.keyLearnings.map((learning, index) => (
                  <li key={index}>{learning}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Professional Certifications */}
      <motion.div
        className="glass-card mb-8"
        variants={itemVariants}
      >
        <div className="flex items-center gap-3 mb-6">
          <Award size={24} className="text-primary-600" />
          <h2 className="heading-3">Professional Certifications</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Certifications.map((cert) => (
            <div key={cert.id} className="bg-white/50 rounded-lg p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{cert.title}</h3>
              <div className="flex items-center justify-between mb-3">
                <p className="text-primary-600">{cert.issuer}</p>
                {cert.date && <p className="text-sm text-gray-600">{cert.date}</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-full text-xs font-medium bg-primary-100/50 text-primary-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        className="glass-card"
        variants={itemVariants}
      >
        <h2 className="heading-3 mb-4">Education</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-primary-500 pl-4 py-1">
            <h3 className="text-xl font-semibold text-gray-900">B.E. Computer Science and Engineering</h3>
            <p className="text-primary-600 font-medium">Dhanalakshmi Srinivasan Engineering College, Perambalur</p>
            <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
              <span>Batch: 2022 – 2023</span>
              <span>CGPA: 9.2</span>
            </div>
          </div>
          <div className="border-l-4 border-secondary-500 pl-4 py-1">
            <h3 className="text-xl font-semibold text-gray-900">Higher Secondary School (HSS)</h3>
            <p className="text-secondary-600 font-medium">Raj Vidya Bhavan Matric Higher Secondary School, Thuraiyur</p>
            <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
              <span></span>
              <span>Percentage: 92%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}