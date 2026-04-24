'use client'

import { TrendingUp, Users, DollarSign, Mountain, BarChart3, Activity, Clock, Target } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function AdvancedStats() {
  // 5-Year Revenue Projections (from whitepaper)
  const tvlData = [
    { month: 'Year 1', value: 2.6 },
    { month: 'Year 2', value: 5.5 },
    { month: 'Year 3', value: 13.6 },
    { month: 'Year 4', value: 38.2 },
    { month: 'Year 5', value: 62.7 }
  ]

  // Market grade progression (price per ton & margin)
  const productionData = [
    { site: 'Construction', production: 15, apy: 6.7 },
    { site: 'Industrial', production: 28, apy: 36.4 },
    { site: 'Glass', production: 50, apy: 53.8 },
    { site: 'Optical/PV', production: 220, apy: 83.4 }
  ]

  // CAPEX deployment phases
  const stakersGrowth = [
    { week: 'Ph1 Y1', stakers: 3.14 },
    { week: 'Ph2 Y2', stakers: 6.0 },
    { week: 'Ph3 Y3', stakers: 14.0 },
    { week: 'Ph3 Y4', stakers: 22.0 },
    { week: 'Ph3 Y5', stakers: 30.0 }
  ]

  // Token Distribution (from whitepaper)
  const portfolioDistribution = [
    { name: 'Public Sale', value: 20, color: '#C9A55C' },
    { name: 'Private & Seed', value: 20, color: '#4DB6AC' },
    { name: 'Reserve Pool', value: 20, color: '#1E6A9E' },
    { name: 'Ecosystem & DeFi', value: 15, color: '#7C6FFF' },
    { name: 'Team & Founders', value: 10, color: '#59C3D1' },
    { name: 'Buyback Reserve', value: 6, color: '#0D2F4F' },
    { name: 'Advisors', value: 5, color: '#9FB4BB' },
    { name: 'Community', value: 4, color: '#3D8AB5' }
  ]

  const stats = [
    {
      label: 'Proven Reserves',
      value: '137.77M m³',
      change: '159yr life',
      trend: 'up',
      icon: Mountain,
      color: 'primary',
      detail: 'Geologically verified'
    },
    {
      label: 'Year 5 Revenue',
      value: '$62.7M',
      change: '+2,311%',
      trend: 'up',
      icon: TrendingUp,
      color: 'secondary',
      detail: 'Projected growth'
    },
    {
      label: 'EBITDA Year 5',
      value: '$24.9M',
      change: 'Operating',
      trend: 'up',
      icon: DollarSign,
      color: 'accent',
      detail: 'Operating earnings'
    },
    {
      label: 'IRR',
      value: '17.4%',
      change: '>12-15% hurdle',
      trend: 'up',
      icon: BarChart3,
      color: 'success',
      detail: 'Internal rate of return'
    },
    {
      label: 'Payback Period',
      value: '4.2 Years',
      change: 'Full recovery',
      trend: 'stable',
      icon: Clock,
      color: 'primary',
      detail: 'Capital recovery'
    },
    {
      label: 'Total CAPEX',
      value: '~$30M',
      change: '5yr phased',
      trend: 'stable',
      icon: Activity,
      color: 'secondary',
      detail: '3 phases'
    },
    {
      label: 'Token Price',
      value: '$0.015',
      change: 'BEP-20',
      trend: 'stable',
      icon: Target,
      color: 'accent',
      detail: '2.5B fixed supply'
    },
    {
      label: 'NPV @ 12%',
      value: '$1.185M',
      change: 'Net PV',
      trend: 'up',
      icon: Users,
      color: 'success',
      detail: 'Net present value'
    }
  ]

  return (
    <section className="py-20 bg-boil-darker/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-boil-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-boil-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="badge-info">LIVE METRICS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-audiowide mb-4">
            <span className="gradient-text-premium">Platform Analytics</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real-time data powered by on-chain verification and production oracles
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="stat-card-premium animate-slide-up group"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl bg-boil-${stat.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`text-boil-${stat.color}`} size={22} />
                  </div>
                  {stat.trend === 'up' && (
                    <span className="badge-success text-xs">{stat.change}</span>
                  )}
                  {stat.trend === 'stable' && (
                    <span className="badge-info text-xs">{stat.change}</span>
                  )}
                </div>
                
                <div className="text-2xl md:text-3xl font-bold mb-1 gradient-text">
                  {stat.value}
                </div>
                
                <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.detail}</div>
              </div>
            )
          })}
        </div>

        {/* Professional Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto mb-12">
          {/* TVL Growth Chart */}
          <div className="energy-card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">5-Year Revenue Projection</h3>
                <p className="text-sm text-gray-400">$2.6M → $62.7M (+2,311% growth)</p>
              </div>
              <BarChart3 className="text-primary" size={24} />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={tvlData}>
                <defs>
                  <linearGradient id="colorTVL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9A55C" stopOpacity={0.4}/>
                    <stop offset="50%" stopColor="#4DB6AC" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#C9A55C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" opacity={0.3} />
                <XAxis dataKey="month" stroke="#999" style={{ fontSize: '12px' }} />
                <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                  labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#C9A55C" strokeWidth={3} fillOpacity={1} fill="url(#colorTVL)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Production & APY Chart */}
          <div className="energy-card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Market Grade Progression</h3>
                <p className="text-sm text-gray-400">Price per ton vs profit margin by grade</p>
              </div>
              <Mountain className="text-secondary" size={24} />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" opacity={0.3} />
                <XAxis dataKey="site" stroke="#999" style={{ fontSize: '12px' }} />
                <YAxis yAxisId="left" stroke="#C9A55C" style={{ fontSize: '12px' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#4DB6AC" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                  labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ paddingTop: '10px' }} />
                <Bar yAxisId="left" dataKey="production" fill="#C9A55C" name="Price ($/ton)" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="right" dataKey="apy" fill="#4DB6AC" name="Margin (%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Stakers Growth Chart */}
          <div className="energy-card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">CAPEX Deployment</h3>
                <p className="text-sm text-gray-400">Cumulative capital deployed ($M)</p>
              </div>
              <Users className="text-accent" size={24} />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stakersGrowth}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#C9A55C" />
                    <stop offset="50%" stopColor="#4DB6AC" />
                    <stop offset="100%" stopColor="#C9A55C" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" opacity={0.3} />
                <XAxis dataKey="week" stroke="#999" style={{ fontSize: '12px' }} />
                <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                  labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="stakers" stroke="url(#lineGradient)" strokeWidth={4} dot={{ fill: '#4DB6AC', stroke: '#C9A55C', strokeWidth: 2, r: 5 }} activeDot={{ r: 7 }} name="CAPEX ($M)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Portfolio Distribution Chart */}
          <div className="energy-card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Token Distribution</h3>
                <p className="text-sm text-gray-400">2.5B SILIKA allocation (%)</p>
              </div>
              <Target className="text-success" size={24} />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={portfolioDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percent }) => `${name}: ${value}%`}
                  outerRadius={85}
                  innerRadius={40}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={3}
                >
                  {portfolioDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#141419" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                  labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                  formatter={(value: any) => [`${value}%`, 'Allocation']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional detailed stats row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">Treasury Health</h4>
              <span className="badge-info">Pre-Launch</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Buyback Mechanism</span>
                <span className="font-semibold">15% of revenue</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Revenue Share</span>
                <span className="font-semibold">30% to holders</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Insurance Budget</span>
                <span className="font-semibold">~$245K/yr</span>
              </div>
              <div className="flex justify-between text-sm mt-4 pt-3 border-t border-boil-border">
                <span className="text-gray-400 text-xs">Public Sale Cap</span>
                <span className="font-semibold text-primary text-xs">$7.5M (500M tokens)</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">Production Status</h4>
              <span className="badge-warning">Pre-Launch</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Operating Entities</span>
                <span className="font-semibold">CV. MTS + PT. MPS</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Market Grades</span>
                <span className="font-semibold">5 (Const → Semicon)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Reserve Life</span>
                <span className="font-semibold text-primary">159 Years</span>
              </div>
              <div className="flex justify-between text-sm mt-4 pt-3 border-t border-boil-border">
                <span className="text-gray-400 text-xs">Compliance</span>
                <span className="font-semibold text-secondary text-xs">IUP-OPK + OJK</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">Network Security</h4>
              <span className="badge-success">Secured</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Oracle Nodes</span>
                <span className="font-semibold">5/5 Active</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Smart Contract</span>
                <span className="font-semibold text-boil-success">Audited</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Multi-sig Status</span>
                <span className="font-semibold">3/5 Required</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
