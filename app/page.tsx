export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-900/50 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-white">Hermawan Arifin</div>
          <div className="flex gap-6">
            <a href="#about" className="text-slate-300 hover:text-white transition">About</a>
            <a href="#services" className="text-slate-300 hover:text-white transition">Services</a>
            <a href="#contact" className="text-slate-300 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Profile Avatar */}
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-2xl">
              <span className="text-6xl font-bold text-white">HA</span>
            </div>
          </div>

          {/* Main Content */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Hermawan Arifin
          </h1>
          <p className="text-2xl md:text-3xl text-cyan-400 font-semibold mb-6">
            Client Relations Specialist
          </p>
          <div className="inline-block bg-slate-700/50 border border-slate-600 rounded-full px-6 py-2 mb-8">
            <p className="text-slate-300">at <span className="font-semibold text-white">Vylera</span></p>
          </div>

          <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl mx-auto">
            Building meaningful relationships and delivering exceptional client experiences. 
            Specialized in understanding client needs and creating tailored solutions that drive growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hermawan@vylera.com"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Get in Touch
            </a>
            <a
              href="#about"
              className="px-8 py-4 border-2 border-slate-500 text-white font-semibold rounded-full hover:bg-slate-700/50 transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Professional Focus</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                As a Client Relations Specialist at Vylera, I focus on building strong partnerships and ensuring client satisfaction. 
                With a passion for understanding client needs and delivering exceptional service, I help businesses achieve their goals.
              </p>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Client relationship management
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Account strategy & growth
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Business solution development
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Cross-functional collaboration
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Core Competencies</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-white font-semibold mb-2">Strategic Communication</p>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{width: '95%'}}></div>
                  </div>
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">Problem Solving</p>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">Relationship Building</p>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{width: '98%'}}></div>
                  </div>
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">Project Management</p>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">What I Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-cyan-500/50 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-white mb-3">Client Onboarding</h3>
              <p className="text-slate-400">Seamless integration and personalized introduction to our services and team.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-cyan-500/50 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-white mb-3">Account Management</h3>
              <p className="text-slate-400">Dedicated support and strategic guidance for long-term partnership success.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 hover:border-cyan-500/50 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold text-white mb-3">Custom Solutions</h3>
              <p className="text-slate-400">Tailored strategies and solutions designed to meet your specific business needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Connect</h2>
          <p className="text-slate-300 mb-12 text-lg">
            Ready to discuss how we can work together? Reach out and let's start a conversation.
          </p>
          <div className="space-y-4 mb-12">
            <p className="text-slate-300">
              <span className="font-semibold text-white">Email:</span> hermawan@vylera.com
            </p>
            <p className="text-slate-300">
              <span className="font-semibold text-white">Phone:</span> +62-XXX-XXXX-XXXX
            </p>
            <p className="text-slate-300">
              <span className="font-semibold text-white">LinkedIn:</span> <a href="#" className="text-cyan-400 hover:text-cyan-300">linkedin.com/in/hermawan-arifin</a>
            </p>
          </div>
          <a
            href="mailto:hermawan@vylera.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Send Me an Email
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700/50 py-8 px-6">
        <div className="max-w-4xl mx-auto text-center text-slate-400 text-sm">
          <p>&copy; 2026 Hermawan Arifin. All rights reserved. | Client Relations at Vylera</p>
        </div>
      </footer>
    </div>
  );
}
