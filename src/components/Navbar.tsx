import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Inventory', path: '/inventory' },
    { name: 'Auctions', path: '#' },
    { name: 'How to Buy', path: '/how-to-buy' },
    { name: 'Shipping', path: '#' },
    { name: 'About Us', path: '#' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="glass-nav sticky top-0 z-50 w-full">
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tighter text-primary">
          AS Trading
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === link.path 
                  ? "text-primary border-b-2 border-primary pb-1" 
                  : "text-zinc-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors">
            Login
          </button>
          <button className="btn-primary text-sm">
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}
