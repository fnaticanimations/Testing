import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBig2ExX_J6hO7BnFqulvaPoDkx9LoiAY3Z3STI0ZenBlaywh-aodURmeybyLAtOqHCp2PgMxw68u1DUvmm0m9LoOBkwt259DvI0CnqRcSItpbxr_8d8nraoqGtyz-zNgv5oCBCNZ0Eac-5ziYPtsc_GFYMzUOtcKO1yoibbJ5vlODH8U4iEshL3N0ax6MHAb3nArLRUR1hfnO3x8Heo_S_mgwMLPyq7CDzX32zIiGBzDOGiltPiCIv_tp_SDzvOTSYOxpjBihrFFca" 
            alt="Office" 
            className="w-full h-full object-cover grayscale opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-container to-red-900 opacity-90"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 w-full">
          <h1 className="text-6xl md:text-7xl font-extrabold text-white tracking-tight mb-4">
            Connect With <br/>Our Global Office.
          </h1>
          <p className="text-xl text-white/80 max-w-2xl font-medium">
            Whether you're a local dealer or an international buyer, our team is ready to facilitate your vehicle export journey.
          </p>
        </div>
      </section>

      <section className="max-w-screen-2xl mx-auto px-6 -mt-20 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white p-8 md:p-12 shadow-[0px_20px_40px_rgba(26,28,28,0.06)] rounded-md">
            <h2 className="text-3xl font-bold mb-8 text-on-surface">Send an Inquiry</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Full Name</label>
                  <input type="text" className="input-field" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email Address</label>
                  <input type="email" className="input-field" placeholder="john@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Country</label>
                  <select className="input-field appearance-none">
                    <option>Select Country</option>
                    <option>Japan</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phone Number</label>
                  <input type="tel" className="input-field" placeholder="+81 00 0000 0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Interested In</label>
                <input type="text" className="input-field" placeholder="e.g., Toyota Land Cruiser Prado 2022" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Message</label>
                <textarea className="input-field resize-none" placeholder="Tell us about your requirements..." rows={5}></textarea>
              </div>
              <button className="btn-primary px-12 py-4 text-lg shadow-lg shadow-primary/20" type="submit">
                Submit Inquiry
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-surface-container-low p-6 rounded-md hover:translate-x-1 transition-transform border-l-4 border-primary">
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="text-primary" size={24} />
                  <h3 className="font-bold text-lg">Direct Line</h3>
                </div>
                <p className="text-zinc-500 text-sm mb-1">Local Office</p>
                <p className="text-xl font-bold text-on-surface">+81-3-1234-5678</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-md hover:translate-x-1 transition-transform border-l-4 border-emerald-500">
                <div className="flex items-center gap-4 mb-4">
                  <MessageSquare className="text-emerald-600" size={24} />
                  <h3 className="font-bold text-lg">WhatsApp Export</h3>
                </div>
                <p className="text-zinc-500 text-sm mb-1">International Buyers</p>
                <p className="text-xl font-bold text-on-surface">+81-90-9876-5432</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-md hover:translate-x-1 transition-transform border-l-4 border-blue-500">
                <div className="flex items-center gap-4 mb-4">
                  <Mail className="text-blue-600" size={24} />
                  <h3 className="font-bold text-lg">Email Us</h3>
                </div>
                <p className="text-zinc-500 text-sm mb-1">General Support</p>
                <p className="text-xl font-bold text-on-surface">export@astrading.jp</p>
              </div>
            </div>

            <div className="bg-surface-container-highest rounded-md overflow-hidden h-[340px] relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3HwIc9_0MIaW0tuAGwme4059rY32iAJT7zcNn9GoBgazt03ZA7hhnMLhTh51jYa8iKDwE5kVpG0v0smcO_O_DQ2SCq0xmmBGMM-OZ4tEY6PEkGXw-jDWgcZlCaRphH9PMOvN5CowNeAbFbGpScNgi4sbuuQDkEpzKlDbiTO4zduyWXzYot8XBNGoKzWYhW8KwMidDpf6d7NQdU3N-HUkkfBVuzWcnunV84vTUagPcfipetVJ8fBFTBIB_Sk_q52cbHDlerw6hvOU-" 
                alt="Map" 
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 p-6 shadow-xl backdrop-blur-sm rounded-sm">
                <h4 className="font-black text-primary uppercase text-xs tracking-widest mb-2">Headquarters</h4>
                <p className="font-bold text-on-surface text-lg leading-tight mb-2">AS Trading Co., Ltd.</p>
                <p className="text-zinc-600 text-sm">2-chōme-1-1 Nihonbashimuromachi, Chuo City, Tokyo 103-0022, Japan</p>
                <div className="mt-4 flex gap-4">
                  <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                    <MapPin size={14} /> Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-12 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-6">
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mb-8 text-center">Global Export Network</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale brightness-200">
            {['AFRICA', 'OCEANIA', 'EUROPE', 'MIDDLE EAST', 'ASIA'].map(region => (
              <span key={region} className="text-white font-headline font-black text-2xl tracking-tighter">{region}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
