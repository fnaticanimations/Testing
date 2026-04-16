import React from 'react';
import { ChevronRight, Ship, ArrowRight } from 'lucide-react';
import { CARS } from '@/src/data';
import CarCard from '@/src/components/CarCard';

export default function Inventory() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-screen-2xl mx-auto flex">
        {/* Sidebar Filters */}
        <aside className="fixed left-0 top-20 h-[calc(100vh-5rem)] p-6 space-y-8 w-64 hidden lg:flex flex-col border-r border-zinc-200/20 bg-zinc-50">
          <div>
            <h3 className="text-lg font-bold text-primary">Quick Browse</h3>
            <p className="text-xs text-zinc-500">Shop by Category</p>
          </div>
          
          <nav className="space-y-1">
            {['Toyota', 'Nissan', 'Honda', 'Under $5,000', 'SUVs', 'Hybrids'].map((cat) => (
              <button key={cat} className="w-full flex items-center space-x-3 p-2 text-zinc-500 hover:bg-zinc-100 rounded-sm hover:translate-x-1 transition-transform duration-200">
                <span className="material-symbols-outlined text-primary/60">directions_car</span>
                <span className="text-sm font-medium">{cat}</span>
              </button>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-zinc-200/50">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Price Range</h4>
            <div className="space-y-2">
              <input type="range" className="w-full accent-primary" min="1000" max="50000" />
              <div className="flex justify-between text-[10px] font-bold text-zinc-600">
                <span>$1,000</span>
                <span>$50,000+</span>
              </div>
            </div>
          </div>
          
          <button className="text-sm font-bold text-primary hover:underline text-left mt-auto">View All Filters</button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 md:p-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center text-xs text-zinc-500 gap-2 mb-4">
              <span>Home</span>
              <ChevronRight size={10} />
              <span className="text-primary font-semibold">Inventory</span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-extrabold text-on-surface tracking-tight leading-none mb-2">Available Inventory</h1>
                <p className="text-zinc-500 max-w-xl">Explore our curated selection of high-quality Japanese import vehicles, verified and ready for shipping.</p>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-zinc-500">Sort by:</span>
                <select className="bg-surface-container-lowest border border-zinc-200/50 text-sm font-semibold rounded-sm py-2 px-4 focus:ring-primary focus:outline-none">
                  <option>Newest Listed</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Featured Deal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="md:col-span-2 relative group overflow-hidden rounded-md bg-zinc-900 aspect-[16/9]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs4OO0ChsYEMa-R0QHCK2qMtxhKlIWLoTCEpxNaj_HGDiuyVI3agObmh8kDXuMT4eiltwdAh1jPXy7rtuQNOFXE1Vzoa1rlmO95Zdklm7iqK89kWbcfEEknQ5BRHsWGTK5Fp_-ZhN2Z0OGP_6SdVrXkKF_WwaJfkxHfK9lTl5DATyDqrPpYyC0P1BREIruVI2nVhzZ26kmCWNNxC84UhBbA8n4keUEwiCuj-PUDDXrGjxu1QJdk92vi_soNtw-b0fOkdl2st-Rd37_" 
                alt="Featured Car"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest mb-3 inline-block">Deal of the Week</span>
                <h2 className="text-3xl font-black text-white leading-tight">2021 TOYOTA CROWN HYBRID</h2>
                <div className="flex items-center gap-6 mt-4">
                  <span className="text-2xl font-bold text-white">$24,900</span>
                  <button className="bg-white text-zinc-950 px-6 py-2 rounded-sm font-bold text-sm hover:bg-zinc-100 transition-colors">View Details</button>
                </div>
              </div>
            </div>
            
            <div className="bg-primary text-white p-8 rounded-md flex flex-col justify-between">
              <div>
                <Ship size={40} className="mb-4" />
                <h3 className="text-2xl font-black leading-tight">Global Shipping Available</h3>
                <p className="mt-2 text-sm opacity-90">We handle all export documentation and logistics to your nearest port.</p>
              </div>
              <button className="flex items-center gap-2 font-bold text-sm hover:translate-x-2 transition-transform">
                Calculate Rates <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {CARS.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex items-center justify-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-surface-container-highest text-zinc-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-primary text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-white border border-zinc-200 text-zinc-600 font-bold hover:bg-zinc-100 transition-colors">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-white border border-zinc-200 text-zinc-600 font-bold hover:bg-zinc-100 transition-colors">3</button>
            <span className="text-zinc-400 mx-2">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-white border border-zinc-200 text-zinc-600 font-bold hover:bg-zinc-100 transition-colors">12</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-surface-container-highest text-zinc-600 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
