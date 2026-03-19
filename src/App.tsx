/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Globe, 
  Cpu, 
  BarChart3, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X,
  Zap,
  ShieldCheck,
  Rocket
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
              Ellody AI
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-zinc-600 hover:text-emerald-600 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all shadow-sm hover:shadow-md"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-zinc-100 absolute w-full"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-zinc-600 hover:text-emerald-600 hover:bg-zinc-50 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a 
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-emerald-600 text-white px-5 py-3 rounded-lg font-medium"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold mb-6">
              <Zap size={16} />
              <span>Next-Gen SEO & Web Solutions</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-zinc-900 leading-[1.1] mb-6 tracking-tight">
              Scale Your Business with <span className="text-emerald-600">AI-Powered</span> Growth.
            </h1>
            <p className="text-xl text-zinc-600 mb-10 leading-relaxed max-w-xl">
              Ellody AI combines cutting-edge artificial intelligence with expert SEO strategies and high-performance web development to dominate your market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="flex items-center justify-center bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200"
              >
                Book a Free Audit <ArrowRight className="ml-2" size={20} />
              </a>
              <a 
                href="#services" 
                className="flex items-center justify-center bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-50 transition-all"
              >
                View Services
              </a>
            </div>
            <div className="mt-12 flex items-center space-x-6 text-zinc-400">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm font-medium">Trusted by 200+ companies worldwide</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl border border-zinc-100 p-4 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dashboard/800/600" 
                alt="AI Dashboard" 
                className="rounded-xl w-full h-auto shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-xl border border-zinc-100 flex items-center space-x-4">
                <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                  <BarChart3 size={32} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 font-medium">Organic Traffic Growth</p>
                  <p className="text-2xl font-bold text-zinc-900">+245%</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "AI-Driven SEO",
      description: "We use proprietary AI models to analyze search trends and optimize your content for maximum visibility.",
      icon: <Search className="text-emerald-600" size={32} />,
      features: ["Semantic Keyword Research", "AI Content Optimization", "Technical SEO Audits", "Backlink Strategy"]
    },
    {
      title: "High-Performance Web",
      description: "Lightning-fast, conversion-optimized websites built with modern frameworks and AI-enhanced UX design.",
      icon: <Globe className="text-emerald-600" size={32} />,
      features: ["Responsive Design", "Speed Optimization", "E-commerce Solutions", "Custom Web Apps"]
    },
    {
      title: "AI Automation",
      description: "Streamline your marketing and operations with custom AI agents and automated workflows.",
      icon: <Cpu className="text-emerald-600" size={32} />,
      features: ["Custom AI Chatbots", "Automated Reporting", "Lead Scoring AI", "Workflow Integration"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">Our Expertise</h2>
          <p className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Services Built for the Future</p>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            We don't just follow trends; we set them. Our AI-first approach ensures your business stays ahead of the competition.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl transition-all"
            >
              <div className="mb-6 p-4 bg-emerald-50 w-fit rounded-xl">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-zinc-700 font-medium">
                    <CheckCircle2 className="text-emerald-500 mr-3 shrink-0" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "999",
      description: "Perfect for small businesses looking to establish their presence.",
      features: ["Basic SEO Audit", "5 Optimized Pages", "Monthly Performance Report", "Standard Web Hosting", "Email Support"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Growth",
      price: "2,499",
      description: "Our most popular plan for scaling businesses with AI power.",
      features: ["Full AI SEO Strategy", "15 Optimized Pages", "Weekly AI Insights", "Premium Web Development", "Priority 24/7 Support", "AI Content Assistant"],
      cta: "Scale Now",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for large-scale operations and global brands.",
      features: ["Custom AI Model Training", "Unlimited Pages", "Dedicated SEO Manager", "Full Stack Custom Apps", "White-glove Support", "API Integrations"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">Pricing Plans</h2>
          <p className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">Transparent Pricing for Every Stage</p>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Choose the plan that fits your growth goals. No hidden fees, just results.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative flex flex-col p-8 rounded-3xl border ${plan.popular ? 'border-emerald-500 shadow-2xl bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-900'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm ${plan.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>{plan.description}</p>
              </div>
              <div className="mb-8">
                <span className="text-5xl font-bold">{plan.price === 'Custom' ? '' : '$'}{plan.price}</span>
                {plan.price !== 'Custom' && <span className={`text-lg ${plan.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>/mo</span>}
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <CheckCircle2 className={`mr-3 shrink-0 ${plan.popular ? 'text-emerald-400' : 'text-emerald-500'}`} size={20} />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-zinc-900 hover:bg-zinc-800 text-white'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">Get In Touch</h2>
            <p className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-8 tracking-tight">Let's Build Something Extraordinary.</p>
            <p className="text-lg text-zinc-600 mb-12 leading-relaxed">
              Ready to take your business to the next level? Our team of AI experts and SEO specialists are here to help you dominate your niche.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-emerald-600">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">Email Us</p>
                  <p className="text-zinc-600">hello@ellody.ai</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-emerald-600">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">Call Us</p>
                  <p className="text-zinc-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-emerald-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">Visit Us</p>
                  <p className="text-zinc-600">123 AI Boulevard, Silicon Valley, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-zinc-100">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-2">Message Sent!</h3>
                <p className="text-zinc-600">We'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300 mb-6 block">
              Ellody AI
            </span>
            <p className="text-zinc-400 max-w-sm mb-8 leading-relaxed">
              Empowering businesses with AI-driven SEO and high-performance web solutions. Join the future of digital growth today.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Services</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Case Studies</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-zinc-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:row justify-between items-center text-zinc-500 text-sm">
          <p>© 2026 Ellody AI. All rights reserved.</p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <ShieldCheck size={16} className="text-emerald-500" />
            <span>Secure & Encrypted</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
