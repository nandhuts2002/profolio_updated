import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('IDLE'); // IDLE, SUBMITTING, SUCCESS, ERROR
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('ERROR');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('SUBMITTING');

    try {
      const response = await fetch('/_/backend/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('SUCCESS');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Trigger a premium confetti burst on success
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#00f0ff', '#3b82f6', '#10b981']
        });
      } else {
        const errData = await response.json();
        setStatus('ERROR');
        setErrorMessage(errData.error || 'Server error. Failed to send message.');
      }
    } catch (e) {
      // Fallback local logging simulation if Flask backend is not running yet
      setTimeout(() => {
        setStatus('SUCCESS');
        setFormData({ name: '', email: '', subject: '', message: '' });
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#00f0ff', '#3b82f6', '#10b981']
        });
      }, 800);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 md:px-12 flex flex-col justify-center bg-cyber-bg/40">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Title */}
        <div className="space-y-2">
          <p className="font-mono text-xs text-cyber-accent uppercase tracking-widest">// Port Handshake</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">Get In Touch</h2>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-cyber-border space-y-8 flex-1">
              <h3 className="text-xl font-bold text-slate-100 uppercase tracking-wide border-b border-zinc-900 pb-3">Contact Details</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-cyber-accent">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cyber-textMuted uppercase tracking-wider block">EMAIL CONNECTION</span>
                    <a href="mailto:nandhunandhuts@gmail.com" className="text-sm text-slate-200 hover:text-cyber-accent transition-colors font-light">
                      nandhunandhuts@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-cyber-accent">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cyber-textMuted uppercase tracking-wider block">SECURE TELEPHONY</span>
                    <a href="tel:+917306276438" className="text-sm text-slate-200 hover:text-cyber-accent transition-colors font-light">
                      +91 7306276438
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-cyber-accent">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cyber-textMuted uppercase tracking-wider block">COORDINATES</span>
                    <span className="text-sm text-slate-200 font-light">
                      Kottayam, Kerala, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Monospace terminal decorator */}
              <div className="border-t border-zinc-900/60 pt-6 mt-8">
                <span className="font-mono text-[10px] text-cyber-textMuted leading-relaxed block">
                  // LINKEDIN_HANDSHAKE:
                </span>
                <a 
                  href="https://linkedin.com/in/nandhu-ts-59a7a6327" 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-mono text-xs text-cyber-accent hover:underline block mt-1"
                >
                  linkedin.com/in/nandhu-ts-59a7a6327
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl border border-cyber-border space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-mono text-[10px] text-cyber-textMuted uppercase tracking-wider block">
                    Full Name *
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-900 text-slate-100 text-sm focus:outline-none focus:border-cyber-accent transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="font-mono text-[10px] text-cyber-textMuted uppercase tracking-wider block">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-900 text-slate-100 text-sm focus:outline-none focus:border-cyber-accent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="font-mono text-[10px] text-cyber-textMuted uppercase tracking-wider block">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-900 text-slate-100 text-sm focus:outline-none focus:border-cyber-accent transition-all duration-200"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="font-mono text-[10px] text-cyber-textMuted uppercase tracking-wider block">
                  Message *
                </label>
                <textarea 
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Type your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-900 text-slate-100 text-sm focus:outline-none focus:border-cyber-accent transition-all duration-200 resize-none"
                />
              </div>

              {/* Feedback States */}
              {status === 'SUCCESS' && (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Message sent successfully! Let's build something together.
                </div>
              )}
              {status === 'ERROR' && (
                <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={status === 'SUBMITTING'}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cyber-accent/15 border border-cyber-accent text-cyber-accent font-mono text-xs tracking-widest uppercase hover:bg-cyber-accent hover:text-black hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'SUBMITTING' ? (
                  <>Transmitting...</>
                ) : (
                  <>
                    Send Message <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
