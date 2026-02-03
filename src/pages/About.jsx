import { FaGraduationCap, FaCertificate, FaDatabase, FaServer, FaTools } from 'react-icons/fa';
import { 
  SiReact, 
  SiVite, 
  SiTailwindcss, 
  SiFigma, 
  SiGit, 
  SiGithub, 
  SiPhp, 
  SiLaravel, 
  SiJavascript, 
  SiNodedotjs, 
  SiMysql,
  SiHtml5,
  SiCss3,
  SiPython
} from 'react-icons/si';

const About = () => {
  
  const education = [
    { icon: <FaGraduationCap />, title: "Bachelor of Computer Science", institution: "Wollo University", details: "2019 - 2023 • Exit Exam: Passed" },
    { icon: <FaCertificate />, title: "Python Programming & Data Science", institution: "INFNOVA Technologies", details: "July 2025" },
    { icon: <FaCertificate />, title: "Data Analysis Fundamentals", institution: "Udacity", details: "October 2024" },
    { icon: <FaCertificate />, title: "Employability Skill", institution: "Dereja Academy", details: "June 2023" },
  ];

  
  const frontendSkills = [
    { name: 'React', level: 80, icon: <SiReact />, color: 'text-blue-400' },
    { name: 'Vite', level: 85, icon: <SiVite />, color: 'text-purple-500' },
    { name: 'Tailwind CSS', level: 90, icon: <SiTailwindcss />, color: 'text-cyan-500' },
    { name: 'HTML5', level: 95, icon: <SiHtml5 />, color: 'text-orange-500' },
    { name: 'CSS3', level: 90, icon: <SiCss3 />, color: 'text-blue-500' },
    { name: 'JavaScript', level: 80, icon: <SiJavascript />, color: 'text-yellow-500' },
  ];

  
  const backendSkills = [
    { name: 'PHP: Laravel', level: 70, icon: <SiPhp />, laravelIcon: <SiLaravel />, color: 'text-purple-600' },
    { name: 'Node.js', level: 75, icon: <SiNodedotjs />, color: 'text-green-600' },
    { name: 'MySQL', level: 80, icon: <SiMysql />, color: 'text-blue-600' },
    { name: 'Python', level: 85, icon: <SiPython />, color: 'text-blue-500' },
    { name: 'Database Management', level: 80, icon: <FaDatabase />, color: 'text-blue-400' },
  ];

  
  const toolsSkills = [
    { name: 'Figma', level: 65, icon: <SiFigma />, color: 'text-pink-600' },
    { name: 'Git', level: 80, icon: <SiGit />, color: 'text-orange-600' },
    { name: 'GitHub', level: 85, icon: <SiGithub />, color: 'text-gray-800 dark:text-gray-300' },
  ];

  const languages = [
    { name: 'Amharic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ];

  const getSkillLevelColor = (level) => {
    if (level >= 80) return 'bg-green-500';
    if (level >= 70) return 'bg-blue-500';
    if (level >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getSkillLevelText = (level) => {
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Intermediate';
    if (level >= 60) return 'Basic';
    return 'Beginner';
  };

  return (
    <section id="about" className="bg-white dark:bg-gray-900 py-12">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        
        <div className="space-y-12">
        
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
              <FaGraduationCap className="text-primary dark:text-blue-400" />
              Education & Certifications
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 dark:bg-blue-900/30 p-3 rounded-lg">
                      <div className="text-primary dark:text-blue-400 text-xl">
                        {edu.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{edu.title}</h4>
                      <p className="text-secondary dark:text-green-400 font-semibold mb-1">{edu.institution}</p>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">{edu.details}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Languages</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl text-center hover:shadow-lg transition-shadow duration-300">
                  <span className="font-bold text-lg text-gray-900 dark:text-white block mb-1">{lang.name}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          
          <div>
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Technical Skills</h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                    <SiReact className="text-blue-500 dark:text-blue-400 text-xl" />
                  </div>
                  Frontend Development
                </h4>
                
                <div className="space-y-5">
                  {frontendSkills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`text-xl ${skill.color}`}>
                            {skill.icon}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                          {getSkillLevelText(skill.level)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                <h4 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                  <FaServer className="text-primary dark:text-blue-400" />
                  Backend & Database
                </h4>
                
                <div className="space-y-5">
                  {backendSkills.map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`text-xl ${skill.color}`}>
                            {skill.icon}
                            {skill.laravelIcon && (
                              <span className="text-lg ml-1">{skill.laravelIcon}</span>
                            )}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">{skill.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                          {getSkillLevelText(skill.level)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            
            <div className="mt-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h4 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-3">
                <SiFigma className="text-pink-500 dark:text-pink-400" />
                Tools & Design
              </h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {toolsSkills.map((skill, index) => (
                  <div key={index} className="flex flex-col items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg hover:shadow-md transition-shadow duration-300">
                    <div className={`text-3xl ${skill.color}`}>
                      {skill.icon}
                    </div>
                    <span className="font-medium text-gray-900 dark:text-white text-center">{skill.name}</span>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                      {getSkillLevelText(skill.level)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;