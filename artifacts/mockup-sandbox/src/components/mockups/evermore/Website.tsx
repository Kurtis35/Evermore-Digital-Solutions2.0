import React, { useEffect, useState } from 'react';
import { 
  Menu, X, ArrowRight, ChevronRight, Monitor, Smartphone, 
  Lightbulb, Rocket, Zap, Heart, CheckCircle2, Instagram, 
  Twitter, Linkedin, Github, ExternalLink
} from 'lucide-react';

export default function Website() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050A1F] text-white font-sans selection:bg-[#5B3FF8] selection:text-white overflow-x-hidden">
      <style>{`
        html { scroll-behavior: smooth; }
        
        .glass-nav {
          background: rgba(5, 10, 31, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass-card:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(91, 63, 248, 0.4);
          box-shadow: 0 0 30px rgba(91, 63, 248, 0.15);
          transform: translateY(-5px);
        }

        .text-gradient {
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .gradient-primary {
          background-image: linear-gradient(135deg, #5B3FF8 0%, #D4AF37 100%);
        }

        .gradient-mesh {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          background-color: #050A1F;
        }

        .orb-1, .orb-2, .orb-3 {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
          animation: float 20s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
        }

        .orb-1 {
          background: #5B3FF8;
          width: 50vw;
          height: 50vw;
          top: -10vw;
          left: -10vw;
          animation-delay: 0s;
        }

        .orb-2 {
          background: #D4AF37;
          width: 40vw;
          height: 40vw;
          bottom: -10vw;
          right: -10vw;
          opacity: 0.3;
          animation-delay: -5s;
        }

        .orb-3 {
          background: #2a1b80;
          width: 60vw;
          height: 60vw;
          top: 30%;
          left: 40%;
          opacity: 0.4;
          animation-delay: -10s;
        }

        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, 5%) scale(1.1); }
          100% { transform: translate(-5%, 10%) scale(0.9); }
        }

        .float-animation {
          animation: float-y 6s ease-in-out infinite;
        }

        .float-animation-delayed {
          animation: float-y 6s ease-in-out infinite;
          animation-delay: 3s;
        }

        @keyframes float-y {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        
        .work-overlay {
          background: linear-gradient(to top, rgba(5, 10, 31, 0.9) 0%, rgba(5, 10, 31, 0) 100%);
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .work-card:hover .work-overlay {
          opacity: 1;
        }
        
        .work-text {
          transform: translateY(20px);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .work-card:hover .work-text {
          transform: translateY(0);
        }

        .button-glow:hover {
          box-shadow: 0 0 20px rgba(91, 63, 248, 0.6);
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5B3FF8] to-[#D4AF37] flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#050A1F]"></div>
            </div>
            <span className="font-serif tracking-widest text-lg font-light">EVERMORE</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 text-sm font-medium text-gray-300">
              <a href="#services" className="hover:text-white transition-colors hover:text-[#D4AF37]">Services</a>
              <a href="#work" className="hover:text-white transition-colors hover:text-[#D4AF37]">Work</a>
              <a href="#pricing" className="hover:text-white transition-colors hover:text-[#D4AF37]">Pricing</a>
              <a href="#contact" className="hover:text-white transition-colors hover:text-[#D4AF37]">Contact</a>
            </div>
            <a 
              href="#contact" 
              className="bg-[#5B3FF8] hover:bg-[#4a31d6] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all button-glow flex items-center gap-2"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050A1F]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-light tracking-wide hover:text-[#D4AF37]">Services</a>
          <a href="#work" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-light tracking-wide hover:text-[#D4AF37]">Work</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-light tracking-wide hover:text-[#D4AF37]">About</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-light tracking-wide hover:text-[#D4AF37]">Contact</a>
          <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 bg-gradient-to-r from-[#5B3FF8] to-[#D4AF37] text-white px-8 py-4 rounded-full text-lg font-semibold"
          >
            Start a Project
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
        <div className="gradient-mesh">
          <div className="orb-1"></div>
          <div className="orb-2"></div>
          <div className="orb-3"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card text-sm font-medium mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              Where Vision Meets the Digital Infinite
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6">
              WE BUILD DIGITAL EXPERIENCES THAT <span className="text-gradient gradient-primary italic pr-4">LAST FOREVER</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
              Award-winning web design studio crafting immersive digital worlds for visionary brands. We blend cutting-edge technology with timeless aesthetics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#work" className="bg-white text-[#050A1F] hover:bg-gray-100 px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-transform hover:scale-105">
                Explore Our Work
              </a>
              <a href="#case-studies" className="glass-card px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
                View Case Studies
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 relative h-full min-h-[400px] hidden lg:block">
            {/* Floating Stats Cards */}
            <div className="absolute top-10 -left-10 glass-card p-6 rounded-2xl w-48 float-animation">
              <p className="text-[#D4AF37] text-4xl font-bold mb-1">150+</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">Projects Delivered</p>
            </div>
            
            <div className="absolute top-1/2 right-0 glass-card p-6 rounded-2xl w-48 float-animation-delayed">
              <p className="text-[#5B3FF8] text-4xl font-bold mb-1">12</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">Countries Reached</p>
            </div>

            <div className="absolute bottom-10 left-10 glass-card p-6 rounded-2xl w-48 float-animation">
              <div className="flex text-[#D4AF37] mb-2">
                {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
              </div>
              <p className="text-white text-3xl font-bold mb-1">8</p>
              <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">Industry Awards</p>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative bg-[#030614]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <h2 className="text-[#5B3FF8] font-mono tracking-widest text-sm mb-4 uppercase">What We Create</h2>
            <p className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">Capabilities designed for the modern web.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Lightbulb className="w-10 h-10 text-[#D4AF37]" />,
                title: "Brand Identity & Strategy",
                desc: "We forge unforgettable digital identities that resonate deeply with your target audience and stand the test of time."
              },
              {
                icon: <Monitor className="w-10 h-10 text-[#5B3FF8]" />,
                title: "Web Design & Development",
                desc: "Bespoke, high-performance websites that look stunning and convert flawlessly across all devices."
              },
              {
                icon: <Rocket className="w-10 h-10 text-pink-500" />,
                title: "Digital Marketing & SEO",
                desc: "Data-driven strategies to amplify your reach, engage your audience, and drive meaningful growth."
              }
            ].map((service, i) => (
              <div key={i} className="glass-card p-10 rounded-3xl group cursor-pointer">
                <div className="mb-8 p-4 bg-[#050A1F] rounded-2xl inline-block group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#5B3FF8] group-hover:to-[#D4AF37] transition-all">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-8 font-light text-lg">
                  {service.desc}
                </p>
                <div className="flex items-center text-sm font-semibold uppercase tracking-wider text-white group-hover:text-[#D4AF37] transition-colors mt-auto">
                  Learn More <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-32 relative bg-[#050A1F]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-[#5B3FF8] font-mono tracking-widest text-sm mb-4 uppercase">Our Work</h2>
              <p className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">Selected projects from our archive.</p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 border-b border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors uppercase tracking-widest text-sm font-semibold">
              View All Work <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Aura Fintech",
                category: "Web App Design",
                bg: "bg-gradient-to-br from-indigo-900 via-purple-900 to-[#050A1F]"
              },
              {
                title: "Lumina Lifestyle",
                category: "E-Commerce",
                bg: "bg-gradient-to-br from-[#D4AF37]/40 via-orange-900/40 to-[#050A1F]"
              },
              {
                title: "Nexus AI",
                category: "Corporate Site",
                bg: "bg-gradient-to-bl from-teal-900 via-blue-900 to-[#050A1F]"
              },
              {
                title: "Odyssey Travel",
                category: "Interactive Experience",
                bg: "bg-gradient-to-tr from-pink-900 via-red-900 to-[#050A1F]"
              }
            ].map((project, i) => (
              <div key={i} className={`work-card relative h-[500px] rounded-3xl overflow-hidden cursor-pointer ${project.bg}`}>
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <div className="absolute inset-0 work-overlay flex flex-col justify-end p-10">
                  <div className="work-text">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-sm mb-4 font-medium tracking-wide">
                      {project.category}
                    </span>
                    <h3 className="text-4xl font-bold text-white mb-2">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-32 relative bg-[#02040d]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-[#5B3FF8] font-mono tracking-widest text-sm mb-4 uppercase text-center">The Evermore Difference</h2>
          <p className="text-4xl md:text-5xl font-bold text-center mb-24 leading-tight">Why visionaries choose us.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {[
              { num: "01", title: "Pixel-Perfect Design", desc: "Obsessive attention to detail ensuring flawless execution across every breakpoint." },
              { num: "02", title: "Conversion-Focused", desc: "Beautiful aesthetics paired with psychological design principles to drive action." },
              { num: "03", title: "Lightning Fast", desc: "Optimized performance and architecture for incredibly fast load times and seamless interactions." },
              { num: "04", title: "Always On Support", desc: "Dedicated partnership that extends far beyond launch with proactive maintenance." }
            ].map((feature, i) => (
              <div key={i} className="relative group">
                <div className="text-7xl font-bold text-white/5 mb-6 group-hover:text-[#5B3FF8]/20 transition-colors duration-500">
                  {feature.num}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#D4AF37] transition-colors">{feature.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{feature.desc}</p>
                <div className="absolute top-8 left-0 w-8 h-[1px] bg-[#5B3FF8] group-hover:w-full transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative overflow-hidden bg-[#050A1F]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#5B3FF8] rounded-full filter blur-[150px] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <h2 className="text-[#D4AF37] font-mono tracking-widest text-sm mb-4 uppercase text-center">Trusted by Visionaries</h2>
          <p className="text-4xl md:text-5xl font-bold text-center mb-16 leading-tight">Hear from our partners.</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Evermore transformed our digital presence completely. Their eye for detail and understanding of our brand ethos was unparalleled. The results speak for themselves.",
                name: "Sarah Jenkins",
                role: "CMO, Horizon Tech"
              },
              {
                quote: "Working with this team felt like working with an extension of our own company. They don't just build websites; they craft digital experiences that captivate users.",
                name: "Marcus Thorne",
                role: "Founder, Luxe & Co"
              },
              {
                quote: "The level of polish and performance they achieved is astounding. Our conversion rates doubled within the first month of launching the new platform.",
                name: "Elena Rodriguez",
                role: "Director of Digital, Vertex"
              }
            ].map((t, i) => (
              <div key={i} className="glass-card p-10 rounded-3xl relative">
                <div className="text-[#5B3FF8] mb-6">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21L16.417 14.597C16.598 14.072 16.689 13.518 16.689 12.955V3H23.999V12.955C23.999 15.659 23.21 18.23 21.75 20.403L14.017 21ZM0 21L2.4 14.597C2.581 14.072 2.672 13.518 2.672 12.955V3H9.982V12.955C9.982 15.659 9.193 18.23 7.733 20.403L0 21Z" />
                  </svg>
                </div>
                <p className="text-gray-300 text-lg italic mb-8 leading-relaxed">"{t.quote}"</p>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative bg-[#02040d]">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-[#5B3FF8] font-mono tracking-widest text-sm mb-4 uppercase">Simple Pricing</h2>
            <p className="text-4xl md:text-5xl font-bold leading-tight mb-6">Premium Web Design,<br />One Transparent Fee</p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
              Everything you need to launch a stunning, high-converting website. No hidden costs, no surprises—just world-class design.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5B3FF8] via-[#D4AF37] to-[#5B3FF8] rounded-[40px] opacity-75 blur-xl group-hover:opacity-100 transition-all duration-500"></div>
            
            <div className="relative glass-card rounded-[40px] p-12 md:p-16 text-center bg-[#0a0f2b]/80">
              <div className="inline-block px-6 py-2 rounded-full bg-[#5B3FF8]/20 border border-[#5B3FF8]/40 mb-8">
                <span className="text-[#D4AF37] font-semibold uppercase tracking-widest text-xs">Most Popular</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Complete Website Design</h3>
              
              <div className="mb-10">
                <span className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#5B3FF8] to-[#D4AF37]">
                  R5,000
                </span>
                <p className="text-gray-300 mt-3 text-lg">One-time investment • Unlimited revisions included</p>
              </div>

              <div className="space-y-4 mb-10 text-left max-w-2xl mx-auto">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">Bespoke website design tailored to your brand</span>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">Full responsive design (mobile, tablet, desktop)</span>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">SEO optimization and performance tuning</span>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">Conversion optimization and analytics setup</span>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">3 months of free support and maintenance</span>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <span className="text-gray-300 font-light">Content management system (CMS) integration</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-[#5B3FF8] to-[#D4AF37] text-white px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 button-glow flex items-center justify-center gap-2">
                  Get Started Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="glass-card text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors border border-white/20">
                  Schedule Consultation
                </button>
              </div>

              <p className="text-gray-400 text-sm mt-8 font-light">
                Ready to transform your digital presence? Let's create something extraordinary together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why You Win Section */}
      <section className="py-32 relative bg-[#050A1F]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-[#D4AF37] font-mono tracking-widest text-sm mb-4 uppercase">The Real Value</h2>
            <p className="text-4xl md:text-5xl font-bold leading-tight">What You Really Win</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "💰",
                title: "R5,000 Once-Off",
                desc: "Complete website built, delivered, and live. No additional markup or hidden fees ever."
              },
              {
                icon: "🌐",
                title: "1 Year Free Domain",
                desc: "Your premium domain registered and included for 12 months with zero additional cost."
              },
              {
                icon: "🔧",
                title: "1 Month Free Maintenance",
                desc: "Post-launch support and minor tweaks covered for a full month after your site goes live."
              },
              {
                icon: "🚀",
                title: "No Hosting Fees",
                desc: "We configure and optimize your hosting. No recurring hosting charges billed by us."
              }
            ].map((item, i) => (
              <div key={i} className="group relative">
                <div className="glass-card p-8 rounded-3xl h-full flex flex-col items-center text-center hover:bg-white/8 transition-all duration-300">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-300 font-light leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 rounded-3xl bg-gradient-to-r from-[#5B3FF8]/10 via-transparent to-[#D4AF37]/10 border border-[#5B3FF8]/30">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-gray-300 text-lg font-light mb-6">
                That's <span className="text-[#D4AF37] font-bold">R5,000 total</span> for a fully functional, beautifully designed website with <span className="text-white font-semibold">a year of domain registration and a month of free support</span>. 
                No hosting bills from us. No surprise costs. Ever.
              </p>
              <p className="text-sm text-gray-400 font-light">
                Most agencies charge this much just for design mockups. We deliver the entire website, live and ready to convert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden bg-gradient-to-br from-[#1a1060] to-[#0a0f2b] border border-white/10 shadow-[0_0_80px_rgba(91,63,248,0.3)]">
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#5B3FF8]/20 mix-blend-overlay"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
                READY TO BUILD SOMETHING <span className="text-[#D4AF37] italic">EXTRAORDINARY?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
                Let's discuss how we can elevate your brand and create a digital experience that leaves a lasting impression.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-[#050A1F] hover:bg-gray-100 px-8 py-4 rounded-full font-bold transition-transform hover:scale-105">
                  Start Your Project
                </button>
                <button className="glass-card text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors border border-white/20">
                  Schedule a Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020308] pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5B3FF8] to-[#D4AF37] flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[#020308]"></div>
                </div>
                <span className="font-serif tracking-widest text-lg font-light">EVERMORE</span>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
                An elite web design agency crafting immersive, high-performance digital worlds for visionary brands globally.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#5B3FF8] hover:border-transparent transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#5B3FF8] hover:border-transparent transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#5B3FF8] hover:border-transparent transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-[#5B3FF8] hover:border-transparent transition-all">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Navigation</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a></li>
                <li><a href="#work" className="hover:text-[#D4AF37] transition-colors">Our Work</a></li>
                <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li>hello@evermoredigital.com</li>
                <li>+1 (555) 123-4567</li>
                <li className="pt-4">
                  1200 Digital Avenue<br />
                  Suite 400<br />
                  San Francisco, CA 94103
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Evermore Digital Solutions. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StarIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
