const Experience = () => {
  const experiences = [
    {
      title: "Payment Gateway Software Engineer",
      company: "Arif Pay Financial Technologies",
      period: "JUNE 2025 - Present",
      location: "Addis Ababa, Ethiopia",
      responsibilities: [
        "Develop, enhance, and maintain payment gateway software solutions",
        "Ensure security, reliability, and scalability of payment systems",
        "Integrate payment gateway solutions with external APIs"
      ]
    },
    {
      title: "Front End Developer & LMS Designer",
      company: "Edu Tech ICT Solutions",
      period: "SEPT 2024 - OCT 2025",
      location: "Addis Ababa, Ethiopia",
      responsibilities: [
        "Develop responsive websites using HTML, CSS, and JavaScript",
        "Ensure optimal performance across devices and browsers",
        "Develop user-friendly web interfaces for LMS platform"
      ]
    },
    {
      title: "IT Intern",
      company: "Wollo University Dessie ICT Complex",
      period: "JUL 2022 - AUG 2022",
      location: "Dessie, Ethiopia",
      responsibilities: [
        "Assist in routine maintenance of servers",
        "Perform patch management and optimize server performance",
        "Help with cabling, racking, and connecting device setup"
      ]
    }
  ];

  return (
    <section id="experience" className="bg-gray-50 dark:bg-gray-900 py-12">
      <div className="section-container">
        <h2 className="section-title">Work Experience</h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-primary dark:text-blue-400 mb-1">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <p className="text-secondary dark:text-green-400 font-medium">{exp.company}</p>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">•</span>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{exp.location}</p>
                  </div>
                </div>
                <span className="bg-primary/10 text-primary dark:text-blue-400 text-sm font-medium px-3 py-1 rounded-full md:self-start">
                  {exp.period}
                </span>
              </div>
              
              <ul className="space-y-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start">
                    <div className="text-primary dark:text-blue-400 mr-2 mt-1">•</div>
                    <span className="text-gray-700 dark:text-gray-300">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;