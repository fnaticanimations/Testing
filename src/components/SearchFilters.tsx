import React from 'react';
import { Search } from 'lucide-react';

export default function SearchFilters() {
  return (
    <div className="bg-primary-container bg-gradient-to-br from-primary to-primary-container p-8 rounded-sm shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-on-primary-container uppercase tracking-wider">Make</label>
          <select className="w-full bg-surface-container-lowest border-none rounded-sm py-3 px-4 text-on-surface font-medium focus:ring-2 focus:ring-white/20 appearance-none">
            <option>All Makes</option>
            <option>Toyota</option>
            <option>Nissan</option>
            <option>Honda</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-on-primary-container uppercase tracking-wider">Model</label>
          <select className="w-full bg-surface-container-lowest border-none rounded-sm py-3 px-4 text-on-surface font-medium focus:ring-2 focus:ring-white/20 appearance-none">
            <option>All Models</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-on-primary-container uppercase tracking-wider">Year</label>
          <div className="grid grid-cols-2 gap-2">
            <select className="w-full bg-surface-container-lowest border-none rounded-sm py-3 px-2 text-on-surface font-medium appearance-none">
              <option>From</option>
            </select>
            <select className="w-full bg-surface-container-lowest border-none rounded-sm py-3 px-2 text-on-surface font-medium appearance-none">
              <option>To</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-on-primary-container uppercase tracking-wider">Max Price (USD)</label>
          <input 
            type="text" 
            placeholder="e.g. 15000"
            className="w-full bg-surface-container-lowest border-none rounded-sm py-3 px-4 text-on-surface font-medium focus:ring-2 focus:ring-white/20"
          />
        </div>
        
        <div className="flex items-end">
          <button className="w-full bg-on-surface text-white py-3 rounded-sm font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
            <Search size={16} />
            Search Inventory
          </button>
        </div>
      </div>
    </div>
  );
}
