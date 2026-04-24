'use client'

import { TrendingUp, Users, DollarSign, Mountain } from 'lucide-react'

export default function StatsSection() {
  return (
    <section className="py-16 bg-boil-darker/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-boil-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Mountain className="text-boil-primary" size={32} />
            </div>
            <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">137.77M m³</div>
            <div className="text-sm text-gray-400">Verified Reserves (159yr life)</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-boil-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-boil-secondary" size={32} />
            </div>
            <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">8–53%</div>
            <div className="text-sm text-gray-400">Staking APY Range</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-boil-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="text-boil-accent" size={32} />
            </div>
            <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">2.5B</div>
            <div className="text-sm text-gray-400">SILIKA Fixed Supply</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-boil-success/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <DollarSign className="text-boil-success" size={32} />
            </div>
            <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">$27.77B</div>
            <div className="text-sm text-gray-400">Global Silica Market (2025)</div>
          </div>
        </div>
      </div>
    </section>
  )
}
