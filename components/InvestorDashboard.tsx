'use client'

import { useState } from 'react'
import { TrendingUp, DollarSign, Clock, Award, ArrowUpRight, ArrowDownRight, Calendar, Droplet, Target, Activity, Users, Shield, Crown, Star, Zap, ShoppingCart, Mountain, Landmark, Building2, Globe, Lock, BarChart3, Gem, Percent, Coins, Vote, BadgeCheck } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function InvestorDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'dividend' | 'analytics' | 'nfts'>('overview')

  // NFT Holdings
  const nftHoldings = [
    {
      id: 1,
      name: 'SILIKA Mining NFT #89',
      tier: 'Epic',
      boost: 50,
      image: '⛏️',
      rarity: 'epic',
      acquired: '2025-02-15',
      value: 2500,
      boostActive: true
    },
    {
      id: 2,
      name: 'SILIKA Refinery NFT #456',
      tier: 'Rare',
      boost: 25,
      image: '💎',
      rarity: 'rare',
      acquired: '2025-01-20',
      value: 750,
      boostActive: true
    }
  ]

  // Investor overview stats
  const investorStats = {
    tokenPrice: 0.015,
    totalSupply: 2500000000,
    reserves: '137.77M m³',
    reserveLife: 159,
    roi: 0,
    avgApy: 22,
    publicSaleCap: 7500000,
    totalCapex: 30000000
  }

  // 5-Year Revenue Projection (from whitepaper)
  const revenueProjection = [
    { year: 'Year 1', revenue: 2.6, ebitda: 0.4, dividendPool: 0.78 },
    { year: 'Year 2', revenue: 5.5, ebitda: 1.2, dividendPool: 1.65 },
    { year: 'Year 3', revenue: 13.6, ebitda: 4.1, dividendPool: 4.08 },
    { year: 'Year 4', revenue: 38.2, ebitda: 12.8, dividendPool: 11.46 },
    { year: 'Year 5', revenue: 62.7, ebitda: 24.9, dividendPool: 18.81 }
  ]

  // Quarterly dividend estimation (Year 1 Q1-Q4)
  const quarterlyDividends = [
    { quarter: 'Q1 Y1', revenue: 0.5, holderShare: 0.15, buyback: 0.075, perToken: 0.00006 },
    { quarter: 'Q2 Y1', revenue: 0.6, holderShare: 0.18, buyback: 0.09, perToken: 0.000072 },
    { quarter: 'Q3 Y1', revenue: 0.7, holderShare: 0.21, buyback: 0.105, perToken: 0.000084 },
    { quarter: 'Q4 Y1', revenue: 0.8, holderShare: 0.24, buyback: 0.12, perToken: 0.000096 },
    { quarter: 'Q1 Y2', revenue: 1.1, holderShare: 0.33, buyback: 0.165, perToken: 0.000132 },
    { quarter: 'Q2 Y2', revenue: 1.4, holderShare: 0.42, buyback: 0.21, perToken: 0.000168 }
  ]

  // Token distribution (from whitepaper)
  const tokenDistribution = [
    { name: 'Public Sale', value: 20, tokens: 500, color: '#C9A55C' },
    { name: 'Private & Seed', value: 20, tokens: 500, color: '#4DB6AC' },
    { name: 'Reserve Pool', value: 20, tokens: 500, color: '#1E6A9E' },
    { name: 'Ecosystem & DeFi', value: 15, tokens: 375, color: '#7C6FFF' },
    { name: 'Team & Founders', value: 10, tokens: 250, color: '#59C3D1' },
    { name: 'Buyback Reserve', value: 6, tokens: 150, color: '#0D2F4F' },
    { name: 'Advisors', value: 5, tokens: 125, color: '#9FB4BB' },
    { name: 'Community', value: 4, tokens: 100, color: '#3D8AB5' }
  ]

  // Market grade progression
  const marketGrades = [
    { grade: 'Construction', price: 15, margin: 6.7, phase: 'Phase 1', entity: 'CV. MTS' },
    { grade: 'Industrial', price: 28, margin: 36.4, phase: 'Phase 1-2', entity: 'CV. MTS' },
    { grade: 'Glass', price: 50, margin: 53.8, phase: 'Phase 3', entity: 'PT. MPS' },
    { grade: 'Optical/PV', price: 220, margin: 83.4, phase: 'Phase 3', entity: 'PT. MPS' },
    { grade: 'Semiconductor', price: 11000, margin: 99, phase: 'Phase 3+', entity: 'PT. MPS' }
  ]

  // B2B Discount Tiers
  const discountTiers = [
    { holding: '10K SILIKA', discount: '5%', benefit: 'Basic B2B discount on construction grade' },
    { holding: '50K SILIKA', discount: '10%', benefit: 'Industrial grade discount + priority orders' },
    { holding: '100K SILIKA', discount: '15%', benefit: 'Glass grade access + DAO voting rights' },
    { holding: '500K SILIKA', discount: '20%', benefit: 'Optical/PV grade + quarterly board reports' },
    { holding: '1M+ SILIKA', discount: '25%', benefit: 'All grades + advisory board invitation' }
  ]

  // Pool distribution (updated from whitepaper entities)
  const poolDistribution = [
    { name: 'CV. MTS Extraction', value: 3.14, percentage: 52.3 },
    { name: 'PT. MPS Industrial', value: 2.0, percentage: 33.3 },
    { name: 'Semiconductor R&D', value: 0.86, percentage: 14.4 }
  ]

  // RWA Backing comparison
  const rwaComparison = [
    { metric: 'Accessibility', silika: 'Global 24/7, entry from $0.015', traditional: 'Broker-dependent, $10K+ min' },
    { metric: 'Liquidity', silika: 'DEX/CEX (PancakeSwap, Venus)', traditional: 'Market hours only, low volume' },
    { metric: 'Transparency', silika: 'PoP Oracle + DRTR on-chain', traditional: 'Quarterly reporting only' },
    { metric: 'Value Accrual', silika: '15% buyback + 30% revenue share', traditional: 'Board discretion dividends' },
    { metric: 'Settlement', silika: '~3s finality on BSC', traditional: 'T+2 settlement window' },
    { metric: 'Governance', silika: 'DAO voting at 100K SILIKA', traditional: 'Proxy voting, AGM only' }
  ]

  return (
    <section className="py-20 bg-boil-darker/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="badge-success mb-3 inline-block">INVESTOR PORTAL</span>
              <h1 className="text-4xl md:text-5xl font-heading mb-2">
                <span className="gradient-text">Staking Dashboard</span>
              </h1>
              <p className="text-gray-400">SILIKA RWA Tokenization · Dividend & Revenue Share Portal</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Last Updated</div>
              <div className="text-lg font-semibold">Just now</div>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="stat-card-premium group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mountain className="text-primary" size={24} />
                </div>
                <span className="badge-info text-xs">Verified</span>
              </div>
              <div className="text-2xl font-bold mb-1 gradient-text">{investorStats.reserves}</div>
              <div className="text-sm text-gray-400">Proven Reserves ({investorStats.reserveLife}yr life)</div>
            </div>

            <div className="stat-card-premium group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Gem className="text-success" size={24} />
                </div>
                <span className="badge-success text-xs">BEP-20</span>
              </div>
              <div className="text-2xl font-bold mb-1 gradient-text">${investorStats.tokenPrice}</div>
              <div className="text-sm text-gray-400">Token Price · 2.5B Supply</div>
            </div>

            <div className="stat-card-premium group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Coins className="text-secondary" size={24} />
                </div>
                <span className="badge-secondary text-xs">30% Share</span>
              </div>
              <div className="text-2xl font-bold mb-1 gradient-text">$18.81M</div>
              <div className="text-sm text-gray-400">Year 5 Dividend Pool (projected)</div>
            </div>

            <div className="stat-card-premium group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TrendingUp className="text-accent" size={24} />
                </div>
                <span className="badge-accent text-xs">8–53% APY</span>
              </div>
              <div className="text-2xl font-bold mb-1 gradient-text">17.4%</div>
              <div className="text-sm text-gray-400">IRR · 4.2yr Payback</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 md:space-x-4 mb-8 border-b border-boil-border overflow-x-auto">
          {(['overview', 'dividend', 'analytics', 'nfts'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-6 py-3 font-semibold transition-colors border-b-2 whitespace-nowrap text-sm md:text-base ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'overview' && 'Overview'}
              {tab === 'dividend' && 'Dividend & RWA'}
              {tab === 'analytics' && 'Analytics'}
              {tab === 'nfts' && 'My NFTs'}
            </button>
          ))}
        </div>

        {/* ============ OVERVIEW TAB ============ */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* 5-Year Revenue & Dividend Projection Chart */}
            <div className="energy-card-premium p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">5-Year Revenue & Dividend Projection</h3>
                  <p className="text-sm text-gray-400">Revenue, EBITDA, and 30% holder dividend pool ($M)</p>
                </div>
                <TrendingUp className="text-success" size={24} />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueProjection}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" opacity={0.3} />
                  <XAxis dataKey="year" stroke="#999" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                    labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Bar dataKey="revenue" fill="#C9A55C" name="Revenue ($M)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ebitda" fill="#4DB6AC" name="EBITDA ($M)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="dividendPool" fill="#7C6FFF" name="Dividend Pool ($M)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pool Distribution */}
              <div className="energy-card-premium p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Target className="text-secondary mr-2" size={20} />
                  CAPEX Pool Distribution
                </h3>
                <div className="space-y-4 mb-6">
                  {poolDistribution.map((pool, index) => (
                    <div key={index} className="bg-boil-darker rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{pool.name}</span>
                        <span className="text-sm text-gray-400">{pool.percentage}%</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-bold text-primary">${pool.value}M</span>
                      </div>
                      <div className="h-2 bg-boil-dark rounded-full overflow-hidden">
                        <div
                          className={`h-full ${index === 0 ? 'bg-primary' : index === 1 ? 'bg-secondary' : 'bg-accent'}`}
                          style={{ width: `${pool.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Total 5yr CAPEX</div>
                      <div className="text-2xl font-bold text-primary">~$30M</div>
                    </div>
                    <Building2 className="text-primary" size={32} />
                  </div>
                </div>
              </div>

              {/* Token Distribution Pie */}
              <div className="energy-card-premium p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Coins className="text-primary mr-2" size={20} />
                  Token Distribution (2.5B SILIKA)
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={tokenDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={85}
                      innerRadius={40}
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {tokenDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#141419" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                      formatter={(value: any, name: any, props: any) => [`${value}% (${props.payload.tokens}M tokens)`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ============ DIVIDEND & RWA TAB ============ */}
        {activeTab === 'dividend' && (
          <div className="space-y-8">
            {/* Revenue Share Model Hero */}
            <div className="bg-gradient-to-r from-primary/20 via-secondary/10 to-accent/20 rounded-xl p-8 border-2 border-primary/30">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <DollarSign className="text-primary mx-auto mb-3" size={40} />
                  <div className="text-3xl font-bold gradient-text mb-1">30%</div>
                  <div className="text-sm text-gray-300">Revenue Share to Holders</div>
                  <div className="text-xs text-gray-500 mt-1">Quarterly distribution from SiO&#8322; sales</div>
                </div>
                <div>
                  <ArrowDownRight className="text-secondary mx-auto mb-3" size={40} />
                  <div className="text-3xl font-bold gradient-text mb-1">15%</div>
                  <div className="text-sm text-gray-300">Buyback & Burn</div>
                  <div className="text-xs text-gray-500 mt-1">Deflationary pressure from operations</div>
                </div>
                <div>
                  <TrendingUp className="text-accent mx-auto mb-3" size={40} />
                  <div className="text-3xl font-bold gradient-text mb-1">8-53%</div>
                  <div className="text-sm text-gray-300">Staking APY</div>
                  <div className="text-xs text-gray-500 mt-1">Flexible to 365-day lock tiers</div>
                </div>
              </div>
            </div>

            {/* Quarterly Dividend Schedule */}
            <div className="energy-card-premium p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">Quarterly Dividend Schedule</h3>
                  <p className="text-sm text-gray-400">Projected revenue share distribution per quarter</p>
                </div>
                <Calendar className="text-primary" size={24} />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-boil-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Quarter</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Revenue ($M)</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">30% Holder Share</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">15% Buyback</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Per Token</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quarterlyDividends.map((q, i) => (
                      <tr key={i} className="border-b border-boil-border/50 hover:bg-boil-card transition-colors">
                        <td className="py-3 px-4 font-semibold">{q.quarter}</td>
                        <td className="py-3 px-4 text-primary font-semibold">${q.revenue}M</td>
                        <td className="py-3 px-4 text-success font-semibold">${q.holderShare}M</td>
                        <td className="py-3 px-4 text-secondary font-semibold">${q.buyback}M</td>
                        <td className="py-3 px-4"><span className="badge-success text-xs">${q.perToken}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-boil-darker rounded-lg border border-boil-border">
                <p className="text-xs text-gray-500">Dividend calculation: Revenue &times; 30% = Holder Share Pool. Per-token dividend = Pool / Circulating Supply. 90-day stakers receive 15% of quarterly profits as bonus. All distributions are on-chain via BSC smart contract.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Market Grade Revenue Breakdown */}
              <div className="energy-card-premium p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Mountain className="text-primary mr-2" size={20} />
                  SiO&#8322; Market Grade Revenue
                </h3>
                <div className="space-y-3">
                  {marketGrades.map((grade, i) => (
                    <div key={i} className="bg-boil-darker rounded-lg p-4 border border-boil-border hover:border-primary transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-semibold">{grade.grade}</span>
                          <span className="text-xs text-gray-500 ml-2">{grade.entity} \u00b7 {grade.phase}</span>
                        </div>
                        <span className="text-primary font-bold">${grade.price >= 1000 ? `${(grade.price/1000).toFixed(0)}K` : grade.price}/ton</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                        <span>Profit Margin</span>
                        <span className="text-success font-semibold">{grade.margin}%</span>
                      </div>
                      <div className="h-2 bg-boil-dark rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${grade.margin}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* B2B Discount Tiers */}
              <div className="energy-card-premium p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Gem className="text-secondary mr-2" size={20} />
                  B2B Discount Tiers for Holders
                </h3>
                <div className="space-y-3">
                  {discountTiers.map((tier, i) => (
                    <div key={i} className="bg-boil-darker rounded-lg p-4 border border-boil-border hover:border-secondary transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-primary">{tier.holding}</span>
                        <span className="badge-success text-xs">{tier.discount} OFF</span>
                      </div>
                      <p className="text-sm text-gray-400">{tier.benefit}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-lg border border-secondary/20">
                  <div className="flex items-center space-x-3">
                    <BadgeCheck className="text-secondary flex-shrink-0" size={24} />
                    <p className="text-sm text-gray-300">Token holders get <strong>direct B2B purchase discounts</strong> on physical SiO&#8322; across all market grades</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RWA Backing: SILIKA vs Traditional */}
            <div className="energy-card-premium p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Globe className="text-accent mr-2" size={20} />
                SILIKA RWA vs Traditional Mining Investment
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-boil-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Metric</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-primary">SILIKA (RWA)</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-500">Traditional</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rwaComparison.map((row, i) => (
                      <tr key={i} className="border-b border-boil-border/50 hover:bg-boil-card transition-colors">
                        <td className="py-3 px-4 font-semibold">{row.metric}</td>
                        <td className="py-3 px-4 text-sm text-primary">{row.silika}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">{row.traditional}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Compliance & Governance */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="energy-card-premium p-6 text-center">
                <Shield className="text-primary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">IUP-OPK Licensed</h4>
                <p className="text-sm text-gray-400">Mining production license + AMDAL environmental assessment (75-105 day compliance)</p>
              </div>
              <div className="energy-card-premium p-6 text-center">
                <Landmark className="text-secondary mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">OJK Registered</h4>
                <p className="text-sm text-gray-400">Indonesian Financial Authority digital asset registration + SEC Howey alignment</p>
              </div>
              <div className="energy-card-premium p-6 text-center">
                <Lock className="text-accent mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">~$245K/yr Insurance</h4>
                <p className="text-sm text-gray-400">Smart contract insurance covering property, cyber risk, and contract liability</p>
              </div>
            </div>
          </div>
        )}

        {/* ============ ANALYTICS TAB ============ */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quarterly Dividend Chart */}
              <div className="energy-card-premium p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold mb-1">Quarterly Dividends</h3>
                    <p className="text-sm text-gray-400">30% revenue share per quarter ($M)</p>
                  </div>
                  <Award className="text-secondary" size={24} />
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={quarterlyDividends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2A2A35" opacity={0.3} />
                    <XAxis dataKey="quarter" stroke="#999" style={{ fontSize: '11px' }} />
                    <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#141419', border: '2px solid #C9A55C', borderRadius: '12px', padding: '12px' }}
                      labelStyle={{ color: '#C9A55C', fontWeight: 'bold' }}
                    />
                    <Legend />
                    <Bar dataKey="holderShare" fill="#C9A55C" radius={[4, 4, 0, 0]} name="Holder Share ($M)" />
                    <Bar dataKey="buyback" fill="#4DB6AC" radius={[4, 4, 0, 0]} name="Buyback ($M)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Key Financial Metrics */}
              <div className="energy-card-premium p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <Activity className="text-accent mr-2" size={20} />
                  Key Financial Metrics
                </h3>
                <div className="space-y-4">
                  <div className="bg-boil-darker rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">EBITDA Year 5</span>
                      <ArrowUpRight className="text-success" size={16} />
                    </div>
                    <div className="text-3xl font-bold text-success mb-1">$24.9M</div>
                    <div className="text-xs text-gray-500">Operating earnings before depreciation</div>
                  </div>
                  <div className="bg-boil-darker rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Internal Rate of Return</span>
                      <TrendingUp className="text-primary" size={16} />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">17.4%</div>
                    <div className="text-xs text-gray-500">Exceeds 12-15% institutional hurdle rate</div>
                  </div>
                  <div className="bg-boil-darker rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">NPV @ 12% Discount</span>
                      <DollarSign className="text-secondary" size={16} />
                    </div>
                    <div className="text-3xl font-bold text-secondary mb-1">$1.185M</div>
                    <div className="text-xs text-gray-500">Net present value of project</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Investment Summary */}
            <div className="energy-card-premium p-6">
              <h3 className="text-xl font-bold mb-6">Investment Snapshot</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Mountain className="text-primary mx-auto mb-3" size={32} />
                  <div className="text-2xl font-bold mb-1">137.77M m\u00b3</div>
                  <div className="text-sm text-gray-400">Proven Reserves</div>
                </div>
                <div className="text-center">
                  <Clock className="text-secondary mx-auto mb-3" size={32} />
                  <div className="text-2xl font-bold mb-1">4.2 Years</div>
                  <div className="text-sm text-gray-400">Payback Period</div>
                </div>
                <div className="text-center">
                  <Target className="text-accent mx-auto mb-3" size={32} />
                  <div className="text-2xl font-bold mb-1">+2,311%</div>
                  <div className="text-sm text-gray-400">5yr Revenue Growth</div>
                </div>
                <div className="text-center">
                  <Shield className="text-success mx-auto mb-3" size={32} />
                  <div className="text-2xl font-bold mb-1">159 Years</div>
                  <div className="text-sm text-gray-400">Reserve Life</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ NFTs TAB ============ */}
        {activeTab === 'nfts' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="energy-card-premium p-6 text-center">
                <Crown className="text-primary mx-auto mb-3" size={32} />
                <div className="text-3xl font-bold text-primary mb-1">{nftHoldings.length}</div>
                <div className="text-sm text-gray-400">NFTs Owned</div>
              </div>
              <div className="energy-card-premium p-6 text-center">
                <Zap className="text-secondary mx-auto mb-3" size={32} />
                <div className="text-3xl font-bold text-secondary mb-1">+{nftHoldings.reduce((sum, nft) => sum + nft.boost, 0)}%</div>
                <div className="text-sm text-gray-400">Total APY Boost</div>
              </div>
              <div className="energy-card-premium p-6 text-center">
                <DollarSign className="text-success mx-auto mb-3" size={32} />
                <div className="text-3xl font-bold text-success mb-1">${nftHoldings.reduce((sum, nft) => sum + nft.value, 0).toLocaleString()}</div>
                <div className="text-sm text-gray-400">Portfolio Value</div>
              </div>
            </div>

            <div className="energy-card-premium p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center">
                  <Crown className="text-primary mr-2" size={20} />
                  My Mining NFT Collection
                </h3>
                <a href="/marketplace" className="btn-secondary px-4 py-2 text-sm inline-flex items-center">
                  <ShoppingCart size={16} className="mr-2" />
                  Browse More
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nftHoldings.map((nft) => (
                  <div key={nft.id} className="bg-boil-darker rounded-xl p-4 border border-boil-border hover:border-primary transition-colors">
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-4 relative">
                      <div className="text-6xl">{nft.image}</div>
                      {nft.boostActive && (
                        <div className="absolute top-2 right-2">
                          <span className="badge-success text-xs flex items-center">
                            <Zap size={12} className="mr-1" />
                            Active
                          </span>
                        </div>
                      )}
                    </div>
                    <h4 className="font-bold mb-2">{nft.name}</h4>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Boost</div>
                        <div className="text-lg font-bold text-primary">+{nft.boost}%</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500 mb-1">Value</div>
                        <div className="text-lg font-bold text-secondary">${nft.value}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 mb-3">
                      <span className="font-semibold">{nft.tier}</span> &bull; Acquired {nft.acquired}
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-boil-card hover:bg-boil-darker py-2 rounded-lg text-sm transition-colors">Details</button>
                      <button className="flex-1 bg-boil-card hover:bg-boil-darker py-2 rounded-lg text-sm transition-colors">Sell</button>
                    </div>
                  </div>
                ))}
                <a href="/marketplace" className="bg-boil-darker rounded-xl p-4 border-2 border-dashed border-boil-border hover:border-primary transition-colors flex flex-col items-center justify-center min-h-[300px] group">
                  <ShoppingCart className="text-gray-500 group-hover:text-primary mb-3 transition-colors" size={48} />
                  <div className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">Buy More NFTs</div>
                  <div className="text-sm text-gray-400 text-center">Boost your staking APY &amp; revenue share</div>
                </a>
              </div>
            </div>

            {/* Boost Calculator with real SILIKA APY */}
            <div className="energy-card-premium p-6">
              <h3 className="text-xl font-bold mb-6">Boost Impact Calculator</h3>
              <div className="bg-boil-darker rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Base APY (90d lock)</div>
                    <div className="text-3xl font-bold mb-1">22%</div>
                    <div className="text-xs text-gray-400">Without NFT</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="text-4xl text-primary">&rarr;</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Boosted APY</div>
                    <div className="text-3xl font-bold text-primary mb-1">
                      {(22 + (22 * nftHoldings.reduce((sum, nft) => sum + nft.boost, 0) / 100)).toFixed(1)}%
                    </div>
                    <div className="text-xs text-success">+{nftHoldings.reduce((sum, nft) => sum + nft.boost, 0)}% from NFTs</div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-boil-border">
                  <div className="text-center">
                    <div className="text-sm text-gray-400 mb-2">Extra annual earnings on 100K SILIKA ($1,500 value):</div>
                    <div className="text-2xl font-bold text-success">
                      +${((1500 * (22 * nftHoldings.reduce((sum, nft) => sum + nft.boost, 0) / 100) / 100)).toFixed(2)} per year
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
