import { FaGithub, FaExternalLinkAlt, FaCar, FaUniversity, FaShoppingCart, FaGraduationCap } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Addis Car Rentals",
      description: "Car rental management system with booking and fleet management features.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/kalid1738/Adiss-Car-Rentals",
      live: null,
      icon: <FaCar />,
      status: "Completed"
    },
    {
      title: "Bank Management System",
      description: "Java-based banking application for account and transaction management.",
      technologies: ["Java", "Java Swing", "MySQL", "JDBC"],
      github: "https://github.com/kalid1738/Bank-Managment-System-Using-Java",
      live: null,
      icon: <FaUniversity />,
      status: "Completed"
    },
    {
      title: "Multi-Seller E-Market System",
      description: "E-commerce platform supporting multiple sellers and product management.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/kalid1738/Multi-Seller-E-Market-System",
      live: null,
      icon: <FaShoppingCart />,
      status: "Completed"
    },
    {
      title: "Etemari E-Learning Platform",
      description: "Learning Management System built using Moodle for online education.",
      technologies: ["Moodle", "PHP", "JavaScript", "MySQL", "CSS"],
      github: null,
      live: "https://etemari.net/",
      icon: <FaGraduationCap />,
      status: "Live"
    }
  ];

  return (
    <section id="projects" className="bg-white dark:bg-gray-900 py-12">
      <div className="section-container">
        <h2 className="section-title">Projects</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-gray-700 dark:text-gray-300 text-xl">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{project.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${project.status === 'Live' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              
              <div className="p-4">
                <div className="mb-4">
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{project.description}</p>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-sm">Languages & Tools Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 text-xs px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                
                <div className="flex gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 text-white text-sm font-medium py-1.5 px-3 rounded transition duration-300 flex-1 justify-center"
                    >
                      <FaGithub className="text-sm" />
                      <span>View Code</span>
                    </a>
                  )}
                  
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-primary hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-medium py-1.5 px-3 rounded transition duration-300 flex-1 justify-center"
                    >
                      <FaExternalLinkAlt className="text-sm" />
                      <span>Live Site</span>
                    </a>
                  )}
                  
                  {!project.github && !project.live && (
                    <span className="text-gray-500 dark:text-gray-400 text-xs italic py-1.5 px-3">
                      Proprietary codebase
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        
        <div className="mt-8 text-center">
          <a 
            href="https://github.com/kalid1738" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-medium py-2.5 px-6 rounded-lg transition duration-300"
          >
            <FaGithub />
            <span>View More on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;