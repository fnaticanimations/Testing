import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car as CarIcon, CreditCard, Box, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SearchFilters from '@/src/components/SearchFilters';
import CarCard from '@/src/components/CarCard';
import { CARS } from '@/src/data';

export default function Home() {
  const categories = [
    { name: 'Toyota', icon: <CarIcon size={18} /> },
    { name: 'Nissan', icon: <CarIcon size={18} /> },
    { name: 'Honda', icon: <CarIcon size={18} /> },
    { name: 'Under $5,000', icon: <CreditCard size={18} /> },
    { name: 'SUVs', icon: <Box size={18} /> },
    { name: 'Hybrids', icon: <Zap size={18} />, active: true },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5JCSO6bLlIx06YZtd70IGIaf97NJlVtsK7lwLe2KyhyfG--No1cwGSS7ZB6DD-ROZlUgG_wbH4qdeUZposRZsWui7Nv-fMvmd0oeJRVfMjdZNgamFXXFKLKEYDT-w6YaYktQFvdfIAhdNbCpgFI5i-Vj9pXvWpDxAEI_-ZRHXrTqxvIpcfcFCsPN7HLlYeJ7nCCaYKRKkRAEG9YpONRa3a1uFnxgBOJYz_RGu0y69BQFrGGR0TOzURF6WvGYIVKI4SwfwHUFv_IT3" 
            alt="Premium Japanese Car"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-on-surface/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-screen-2xl mx-auto w-full px-6">
          <div className="max-w-3xl">
            <h1 className="text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Precision Japanese <br/> Engineering, <span className="text-primary-container">Delivered.</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-xl">
              Direct access to high-quality Japanese vehicle exports with transparent pricing and global logistics expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-screen-2xl mx-auto px-6 -mt-24 relative z-20">
        <SearchFilters />
      </section>

      {/* Main Content */}
      <section className="max-w-screen-2xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-28">
            <div className="mb-8">
              <h3 className="text-lg font-bold text-primary">Quick Browse</h3>
              <p className="text-sm text-zinc-500">Shop by Category</p>
            </div>
            
            <nav className="space-y-1">
              {categories.map((cat) => (
                <Link 
                  key={cat.name}
                  to="/inventory"
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-200 hover:translate-x-1",
                    cat.active 
                      ? "bg-white dark:bg-zinc-800 text-primary font-semibold shadow-sm" 
                      : "text-zinc-500 hover:bg-zinc-100"
                  )}
                >
                  <span className={cat.active ? "text-primary" : "text-primary/60"}>
                    {cat.icon}
                  </span>
                  <span className="text-sm">{cat.name}</span>
                </Link>
              ))}
            </nav>
            
            <button className="w-full mt-10 py-3 border border-zinc-200 text-zinc-600 font-bold text-sm rounded-sm hover:bg-zinc-50 transition-colors">
              View All Filters
            </button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight mb-2">Recently Added</h2>
              <div className="h-1 w-20 bg-primary"></div>
            </div>
            <Link to="/inventory" className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
              View All New Arrivals
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {CARS.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface-container-low py-20">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h4 className="text-xl font-bold">Certified Inspections</h4>
              <p className="text-zinc-500 leading-relaxed text-sm">Every vehicle undergoes a rigorous 150-point inspection by certified engineers before listing.</p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">public</span>
              </div>
              <h4 className="text-xl font-bold">Global Logistics</h4>
              <p className="text-zinc-500 leading-relaxed text-sm">We manage the entire shipping process, from Japan port to your destination, including customs documentation.</p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">account_balance</span>
              </div>
              <h4 className="text-xl font-bold">Secure Transactions</h4>
              <p className="text-zinc-500 leading-relaxed text-sm">Trusted escrow services and transparent pricing ensures your investment is safe and predictable.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
