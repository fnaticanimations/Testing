import React from 'react';
import { Car, HelpCircle, CreditCard, Ship, Home, CheckCircle, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function HowToBuy() {
  const steps = [
    {
      num: '01',
      title: 'Vehicle Selection',
      icon: <Car className="text-primary" size={32} />,
      desc: 'Browse our meticulously curated inventory or access live Japanese auctions. Filter by make, model, year, and technical specifications to find the perfect vehicle.',
      tags: ['High-Res Photos', 'Auction Sheet Translation', '360° View']
    },
    {
      num: '02',
      title: 'Inquiry & Quotation',
      icon: <HelpCircle className="text-primary" size={32} />,
      desc: 'Submit an inquiry for your chosen vehicle. Our export specialists will provide a detailed Total Landed Cost (TLC) quotation, including FOB price and shipping estimates.',
      stats: [
        { label: 'Average Response', value: 'Under 24 Hours' },
        { label: 'Pricing Model', value: 'Fixed & Transparent' }
      ]
    },
    {
      num: '03',
      title: 'Proforma Invoice & Payment',
      icon: <CreditCard className="text-primary" size={32} />,
      desc: 'Once you approve the quote, we issue a Proforma Invoice. Payment is typically made via Telegraphic Transfer (T/T). Upon receipt, we secure your vehicle immediately.',
      highlight: 'All transactions are processed through secured banking channels with full AML compliance.',
      active: true
    },
    {
      num: '04',
      title: 'Shipping & Documentation',
      icon: <Ship className="text-primary" size={32} />,
      desc: 'We handle all logistics including JEVIC/JAAI inspections, export certificates, and booking the first available vessel. All original documents are couriered via DHL/UPS.',
      list: ['Export Certificate', 'Bill of Lading (B/L)', 'Marine Insurance', 'Commercial Invoice']
    },
    {
      num: '05',
      title: 'Port Delivery',
      icon: <Home className="text-primary" size={32} />,
      desc: 'Collect your vehicle at your designated destination port. Present the original documents to your local agent for customs clearance and final delivery.'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh9miCILLC-ik9jR0Nyk0cvpMDq7Lw2qgaP9fzV3bGGEAWW_qcS-7xEFLmzXaUjjfXHqQoJqF4DS-dFuIdb8WfH7DopxBAF5dnr4V9rwDhWtYHgYxqMxewgiXcyC5zCIbTifvV8VnjFDvWsoWVSY82K3P_dn8MXq3xK4IRsh02Hj95sHSZumCNfrZnUMbXJPvtloxPt8fb28s7RvcTF3h7QRAzvlyBXy7bebyNRoN9AJ4xUnqjzugEdXZliHVImWINPW8qqmMV02wi" 
            alt="Shipping" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tighter">
              Global Export <br/><span className="text-primary-container">Made Simple</span>
            </h1>
            <p className="mt-6 text-xl text-zinc-300">
              Your professional guide to sourcing, purchasing, and shipping vehicles from Japan to any port in the world.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 sticky top-32 h-fit">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Step-by-Step Guide</span>
            <h2 className="text-4xl font-extrabold mt-4 mb-8">The Precision Showroom Workflow</h2>
            <div className="w-12 h-1 bg-primary"></div>
            <p className="mt-8 text-zinc-500 leading-relaxed">
              We have streamlined the international car buying process into five technical phases. Each step is designed to ensure maximum transparency and technical accuracy.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-12">
            {steps.map((step) => (
              <div key={step.num} className="flex gap-8 group">
                <div className="flex-none">
                  <span className="text-7xl font-black text-surface-container-highest group-hover:text-primary/10 transition-colors duration-500">
                    {step.num}
                  </span>
                </div>
                <div className={cn(
                  "p-8 rounded-md w-full transition-all duration-300",
                  step.active ? "bg-white shadow-xl border-l-4 border-primary" : "bg-surface-container-low"
                )}>
                  <div className="flex items-center gap-4 mb-4">
                    {step.icon}
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-zinc-500 leading-relaxed mb-6">{step.desc}</p>
                  
                  {step.tags && (
                    <div className="flex flex-wrap gap-2">
                      {step.tags.map(tag => (
                        <span key={tag} className="bg-white px-3 py-1 text-xs font-semibold text-zinc-500 rounded-full border border-zinc-100">{tag}</span>
                      ))}
                    </div>
                  )}

                  {step.stats && (
                    <div className="grid grid-cols-2 gap-4">
                      {step.stats.map(stat => (
                        <div key={stat.label} className="bg-white p-4 rounded-sm border border-zinc-100">
                          <p className="text-xs text-zinc-400 font-bold uppercase">{stat.label}</p>
                          <p className="text-lg font-bold">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {step.highlight && (
                    <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-sm flex items-start gap-4">
                      <CheckCircle className="text-amber-600 flex-shrink-0" size={20} />
                      <p className="text-sm text-zinc-500">{step.highlight}</p>
                    </div>
                  )}

                  {step.list && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
                      {step.list.map(item => (
                        <li key={item} className="flex items-center gap-2 text-sm text-zinc-600">
                          <CheckCircle className="text-primary" size={14} /> {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight mb-4">Frequently Asked Questions</h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Get answers to the most common queries regarding international vehicle procurement.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: 'What is included in the FOB price?', a: 'FOB (Free On Board) includes the cost of the vehicle and all domestic charges in Japan, such as inland transport to the port and customs clearance fees.' },
              { q: 'How long does the shipping process take?', a: 'Shipping time varies by destination. Typically, shipping from Japan to Asia/Oceania takes 2-3 weeks, while Africa, Europe, and the Caribbean can take 4-8 weeks.' },
              { q: 'Do you offer vehicle inspection services?', a: 'Yes, all our stock vehicles undergo a rigorous technical inspection. For auction items, we provide third-party inspection services (JEVIC, QISJ) upon request.' }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-md group cursor-pointer hover:shadow-sm transition-all">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-lg">{faq.q}</h4>
                  <Plus className="text-zinc-400 group-hover:text-primary transition-colors" size={20} />
                </div>
                <p className="mt-4 text-zinc-500 leading-relaxed hidden group-hover:block">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
