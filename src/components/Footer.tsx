import React from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-100 py-16 px-6 border-t border-zinc-200">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="text-xl font-black tracking-tighter text-zinc-900">AS Trading</div>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Premium automotive export specialists based in Yokohama, Japan. Quality vehicles, professional service, and global logistics expertise since 2004.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900">Quick Links</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link to="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">Terms of Service</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">Privacy Policy</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">Export Regulations</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors underline decoration-primary/20 underline-offset-4">Contact Support</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900">Categories</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link to="#" className="hover:text-primary transition-colors">Toyota Inventory</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Performance Cars</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Auction Services</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Commercial Vehicles</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900">Newsletter</h4>
          <p className="text-sm text-zinc-500">Get new inventory alerts daily.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="flex-1 bg-white border border-zinc-200 rounded-l-sm px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button className="bg-primary text-white px-4 py-2 rounded-r-sm hover:bg-primary-container transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-screen-2xl mx-auto mt-16 pt-8 border-t border-zinc-200 text-center">
        <p className="text-xs text-zinc-400">© 2024 AS Trading Co., Ltd. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
