import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Home = () => {
  return (
    <section id="home" className="pt-24 md:pt-28">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-3/5">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Hi, I'm <span className="text-primary dark:text-blue-400">Kalid Mohammed</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-secondary dark:text-green-400 mb-6">
              Computer Science Graduate & Software Developer
            </h2>
            <p className="text-gray-800 dark:text-gray-300 mb-8 text-lg">
              Passionate about building innovative software solutions with expertise in 
              Python, React, and data science. Ready to contribute to challenging projects.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="#contact" className="btn-primary">
                Contact Me
              </a>
              <a 
                href="/assets/Kalid_Mohammed_CV.pdf" 
                download="Kalid_Mohammed_CV.pdf"
                className="border-2 border-primary text-primary dark:text-blue-400 hover:bg-primary hover:text-white font-medium py-2 px-6 rounded-lg transition duration-300"
              >
                Download CV
              </a>
            </div>
            
            <div className="flex space-x-6">
              <a href="https://www.linkedin.com/in/kalidmohammed" target="_blank" rel="noopener noreferrer" 
                 className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 text-2xl transition duration-300">
                <FaLinkedin />
              </a>
              <a href="mailto:kalidmohammed5844@gmail.com" 
                 className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 text-2xl transition duration-300">
                <FaEnvelope />
              </a>
              <a href="https://github.com/kalid1738" target="_blank" rel="noopener noreferrer"
                 className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 text-2xl transition duration-300">
                <FaGithub />
              </a>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-primary to-secondary rounded-full w-full h-full flex items-center justify-center overflow-hidden">
                <div className="bg-white dark:bg-gray-800 rounded-full w-[90%] h-[90%] flex items-center justify-center overflow-hidden">
                  <img 
                    src="/assets/profile.jpg" 
                    alt="Kalid Mohammed"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.parentElement.innerHTML = '<div class="text-6xl font-bold text-primary dark:text-blue-400">KM</div>';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;