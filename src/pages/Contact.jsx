import { FaPhone, FaEnvelope, FaLinkedin, FaTelegram, FaGithub, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 dark:bg-gray-900 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Contact</h2>
          <p className="text-gray-600 dark:text-gray-400">Get in touch through any of these channels</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
                  <FaPhone className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-white">+251 945 474 210</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-lg">
                  <FaEnvelope className="text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">kalidmohammed5844@gmail.com</p>
                </div>
              </div>
            </div>

            
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Connect with me</h3>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://linkedin.com/in/kalidmohammed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition duration-300"
                >
                  <FaLinkedin className="text-lg" />
                  <span className="font-medium">LinkedIn</span>
                </a>

                <a
                  href="https://t.me/kalid_1738"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg transition duration-300"
                >
                  <FaTelegram className="text-lg" />
                  <span className="font-medium">Telegram</span>
                </a>

                <a
                  href="https://wa.me/251945474210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg transition duration-300"
                >
                  <FaWhatsapp className="text-lg" />
                  <span className="font-medium">WhatsApp</span>
                </a>

                <a
                  href="https://github.com/kalid1738"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-800 text-white p-3 rounded-lg transition duration-300"
                >
                  <FaGithub className="text-lg" />
                  <span className="font-medium">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;