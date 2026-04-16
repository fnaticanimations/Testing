import React from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Settings, ArrowRight } from 'lucide-react';
import { Car } from '@/src/data';
import { cn } from '@/src/lib/utils';

interface CarCardProps {
  car: Car;
  featured?: boolean;
}

export default function CarCard({ car, featured }: CarCardProps) {
  return (
    <Link to={`/inventory/${car.id}`} className="group block">
      <div className="bg-surface-container-lowest rounded-md overflow-hidden transition-all duration-300 hover:shadow-[0px_20px_40px_rgba(26,28,28,0.06)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={car.image} 
            alt={`${car.make} ${car.model}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {car.status && (
            <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black px-2 py-1 tracking-widest uppercase rounded-sm">
              {car.status}
            </div>
          )}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded-sm text-zinc-800">
            SN: {car.stockId.split('-')[1]}
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-lg font-bold group-hover:text-primary transition-colors mb-2">
            {car.year} {car.make} {car.model}
          </h3>
          
          <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium mb-4">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">speed</span> {car.mileage}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">settings</span> {car.transmission}
            </span>
          </div>
          
          <div className="flex justify-between items-end">
            <p className="text-2xl font-black text-primary">
              FOB ${car.price.toLocaleString()}
            </p>
            <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight size={20} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
