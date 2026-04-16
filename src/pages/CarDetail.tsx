import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Mail, FileText, Truck, Verified, Languages, MessageSquare } from 'lucide-react';
import { CARS } from '@/src/data';

export default function CarDetail() {
  const { id } = useParams();
  const car = CARS.find(c => c.id === id) || CARS[0];

  return (
    <div className="min-h-screen bg-surface">
      <main className="max-w-screen-2xl mx-auto px-6 py-8">
        <nav className="flex items-center space-x-2 text-sm text-zinc-500 mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/inventory" className="hover:text-primary transition-colors">Inventory</Link>
          <ChevronRight size={12} />
          <span className="text-on-surface font-semibold">{car.make} {car.model}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">
              {car.make} {car.model} {car.year}
            </h1>
            <p className="text-lg text-zinc-500 font-medium uppercase tracking-widest">
              Stock ID: {car.stockId} • {car.chassis}
            </p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-primary mb-1 uppercase tracking-tighter">FOB Price</span>
            <div className="text-5xl font-black text-primary">${car.price.toLocaleString()}</div>
            <div className="text-sm text-zinc-500">Approx. ¥{(car.price * 147).toLocaleString()}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <div className="aspect-[16/9] w-full bg-surface-container-low rounded-md overflow-hidden">
                <img src={car.image} alt={car.model} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-[4/3] bg-surface-container-low rounded-sm overflow-hidden group cursor-pointer relative">
                    <img src={car.image} alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    {i === 4 && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white font-bold">+18 More</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-surface-container-low p-6 rounded-md">
                <div className="flex items-center text-primary mb-2">
                  <span className="material-symbols-outlined">speed</span>
                  <span className="ml-2 font-bold text-xs uppercase">Mileage</span>
                </div>
                <div className="text-2xl font-black">{car.mileage.split(' ')[0]} <span className="text-xs text-zinc-500 font-medium">KM</span></div>
              </div>
              <div className="bg-surface-container-low p-6 rounded-md">
                <div className="flex items-center text-primary mb-2">
                  <span className="material-symbols-outlined">settings</span>
                  <span className="ml-2 font-bold text-xs uppercase">Engine</span>
                </div>
                <div className="text-2xl font-black">{car.engine.split(' ')[0]} <span className="text-xs text-zinc-500 font-medium">CC</span></div>
              </div>
              <div className="bg-surface-container-low p-6 rounded-md">
                <div className="flex items-center text-primary mb-2">
                  <span className="material-symbols-outlined">calendar_month</span>
                  <span className="ml-2 font-bold text-xs uppercase">Year</span>
                </div>
                <div className="text-2xl font-black">{car.year}/06</div>
              </div>
              <div className="bg-surface-container-low p-6 rounded-md">
                <div className="flex items-center text-primary mb-2">
                  <span className="material-symbols-outlined">local_gas_station</span>
                  <span className="ml-2 font-bold text-xs uppercase">Fuel</span>
                </div>
                <div className="text-2xl font-black">{car.fuel}</div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold border-l-4 border-primary pl-4">Vehicle Description</h2>
              <p className="text-lg text-zinc-600 leading-relaxed">{car.description}</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold border-l-4 border-primary pl-4">Technical Specifications</h2>
              <div className="bg-surface-container-low rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    {[
                      { label: 'Model Code', value: car.chassis.split('-')[0] },
                      { label: 'Transmission', value: `${car.transmission} (${car.drive})` },
                      { label: 'Chassis Number', value: car.chassis },
                      { label: 'Color', value: car.color },
                      { label: 'Drive System', value: car.drive },
                      { label: 'Doors / Seats', value: `5 Doors / ${car.seats}` },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-zinc-200/50 last:border-0">
                        <th className="px-6 py-4 font-bold text-sm uppercase text-zinc-500 w-1/3">{row.label}</th>
                        <td className="px-6 py-4 font-medium">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-primary text-white p-8 rounded-md sticky top-28 shadow-xl">
              <h3 className="text-2xl font-extrabold mb-2">Interested in this unit?</h3>
              <p className="text-white/80 mb-8">Secure this vehicle now before it goes to auction. Our specialists are ready to help.</p>
              <div className="space-y-4">
                <button className="w-full bg-white text-primary py-4 rounded-sm font-black text-lg uppercase tracking-tight hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2">
                  <Mail size={20} /> Inquire Now
                </button>
                <button className="w-full bg-primary-container border border-white/20 text-white py-4 rounded-sm font-black text-lg uppercase tracking-tight hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                  <FileText size={20} /> Request Quote
                </button>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined">support_agent</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs font-bold uppercase opacity-70">Sales Agent</p>
                    <p className="font-bold">Kenji Tanaka</p>
                  </div>
                </div>
                <button className="bg-white/10 p-2 rounded-sm hover:bg-white/20 transition-colors">
                  <MessageSquare size={20} />
                </button>
              </div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-md space-y-6">
              <h4 className="font-black text-lg uppercase tracking-tighter border-b border-zinc-200 pb-2">Export Services</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Truck size={20} className="text-primary mt-1" />
                  <div className="ml-3">
                    <p className="font-bold text-sm">Worldwide Shipping</p>
                    <p className="text-xs text-zinc-500">FOB, CIF, and C&F options available to all major ports.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Verified size={20} className="text-primary mt-1" />
                  <div className="ml-3">
                    <p className="font-bold text-sm">Quality Inspection</p>
                    <p className="text-xs text-zinc-500">Pre-shipment inspection and certificate of origin provided.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Languages size={20} className="text-primary mt-1" />
                  <div className="ml-3">
                    <p className="font-bold text-sm">Document Translation</p>
                    <p className="text-xs text-zinc-500">All export documents translated and certified.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
