'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle, Shield, Coins, BarChart3, Lock, Zap, Globe } from 'lucide-react'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      category: 'General',
      icon: HelpCircle,
      questions: [
        {
          q: 'What is SILIKA and how does it work?',
          a: 'SILIKA is a Real World Asset (RWA) tokenization platform that connects silica sand mining operations with blockchain technology. By staking SILIKA tokens, you earn real yield generated from verified mineral production revenue. SILIKA is backed by 137.77M m³ of verified silica sand reserves with a 159-year reserve life, operating through CV. MTS (Phase 1) and PT. MPS (Phase 3 expansion) entities in Indonesia.'
        },
        {
          q: 'How is SILIKA different from other DeFi protocols?',
          a: 'SILIKA offers Real Yield — returns generated from actual revenue-producing mining assets, not token emissions. With 5-year revenue projections from $2.6M to $62.7M (+2,311% growth), an IRR of 17.4%, and EBITDA of $24.9M by Year 5, SILIKA creates sustainable value backed by the $27.77B global silica sand market (projected >$43B by 2030). Real-time on-chain verification via PoP Oracle + DRTR ensures full transparency.'
        },
        {
          q: 'Is SILIKA regulated and compliant?',
          a: 'Yes. SILIKA holds IUP-OPK Production Licenses and AMDAL Environmental Impact Assessments (75–105 day compliance timeline). Digital assets are registered with OJK (Indonesia\'s Financial Services Authority) and aligned with SEC Howey Test evaluations. Smart contract insurance budget is ~$245K/year covering property, cyber, and contract risks. Third-party geological assessments verify the 137.77M m³ reserve-to-token ratio.'
        }
      ]
    },
    {
      category: 'Staking',
      icon: Lock,
      questions: [
        {
          q: 'How do I start staking SILIKA tokens?',
          a: 'Simply connect your Web3 wallet (MetaMask, WalletConnect, etc.), select a Mining Yield Pool, choose your lock duration, and stake your SILIKA tokens. You\'ll receive stSILIKA tokens representing your staked position, which automatically accrue yield over time.'
        },
        {
          q: 'What are lock duration multipliers?',
          a: 'SILIKA offers tiered staking: Flexible (8–12% APY), 30 days (15% APY), 90 days (22% APY + 15% quarterly revenue share from silica sales), 180 days (35% APY), and 365 days (53% APY — maximum rate). The 90-day tier uniquely combines yield with revenue share, providing both staking returns and direct profit participation.'
        },
        {
          q: 'Can I unstake before my lock period ends?',
          a: 'Flexible pools allow immediate withdrawal. For locked pools, early withdrawal incurs a penalty fee (typically 5-10% of rewards) which is redistributed to remaining stakers. After the lock period, you can unstake anytime without penalties.'
        },
        {
          q: 'How are staking rewards calculated?',
          a: 'Rewards are proportional to your stake amount and lock multiplier. Formula: Your Share = (Your Stake / Total Staked) × Pool Revenue × Yield Ratio × Lock Multiplier × NFT Boost. All calculations are transparent and verifiable on-chain.'
        }
      ]
    },
    {
      category: 'NFT Boost',
      icon: Zap,
      questions: [
        {
          q: 'How do NFT boosts work?',
          a: 'Mining NFTs provide additional yield multipliers when held in your wallet. Standard NFTs give +10%, Pro +25%, Elite +50%, and Legendary +100% boost. NFT boosts stack with lock duration multipliers for maximum APY.'
        },
        {
          q: 'Where can I get Mining NFTs?',
          a: 'Mining NFTs can be minted during special events, earned through community quests, purchased from our marketplace, or received as rewards for early stakers and ambassadors. Some NFTs are also awarded to top performers and long-term holders.'
        },
        {
          q: 'Can I stack multiple NFTs?',
          a: 'Yes, but with a cap. You can stack up to 2 Mining NFTs to maximize your boost, with a total limit of 2.5× combined multiplier. This prevents whale manipulation while rewarding active community members.'
        }
      ]
    },
    {
      category: 'Security & Transparency',
      icon: Shield,
      questions: [
        {
          q: 'How is production data verified?',
          a: 'We use a multi-layer verification system: (1) Licensed mining operators submit production reports, (2) Independent Oracle nodes validate data, (3) Multi-signature consensus (3/5 validators) required, (4) On-chain data posting. All data is cryptographically signed and publicly auditable.'
        },
        {
          q: 'What security measures protect my funds?',
          a: 'SILIKA employs multiple security layers: audited smart contracts, multi-sig wallet controls, time-locked upgrades, bug bounty programs, insurance fund reserves, and continuous monitoring.'
        },
        {
          q: 'Can I see real-time production data?',
          a: 'Yes! Our dashboard shows live metrics: daily SiO₂ output (tpd), revenue per cycle, distribution schedules, and pool performance. All data is sourced from oracle feeds and cross-verified with mining operation records.'
        }
      ]
    },
    {
      category: 'Tokenomics',
      icon: Coins,
      questions: [
        {
          q: 'What is the SILIKA token supply?',
          a: 'SILIKA is a BEP-20 token on BSC with a fixed supply of 2,500,000,000 (2.5B) tokens at $0.015 each. Token distribution: Public Sale 20% (500M), Private & Seed 20% (500M), Reserve Backing Pool 20% (500M), Ecosystem & DeFi 15% (375M), Team 10% (250M), Buyback Reserve 6% (150M), Advisors 5% (125M), Community 4% (100M). All allocations have structured vesting schedules.'
        },
        {
          q: 'How does the buyback mechanism work?',
          a: '15% of silica production revenue is allocated to buyback, and 30% goes to revenue share for token holders. Combined with staking yields (8–53% APY), this three-pillar model — Yield + Discount + Governance — ensures continuous token demand backed by real operating revenue from CV. MTS and PT. MPS mining operations.'
        },
        {
          q: 'What determines SILIKA token price?',
          a: 'SILIKA price is determined by market forces on decentralized exchanges. Key factors include: production revenue growth, staking demand, buyback volume, overall DeFi market conditions, and adoption rates. Real yield from mining provides fundamental value support.'
        }
      ]
    },
    {
      category: 'Mining Pools',
      icon: BarChart3,
      questions: [
        {
          q: 'What are Mining Yield Pools?',
          a: 'Each pool represents a real silica sand mining entity. CV. MTS Extraction Pool covers Phase 1 construction & industrial grade SiO₂ ($15–$28/ton). PT. MPS Industrial Pool handles Phase 3 glass & optical/PV grade ($50–$220/ton). The Semiconductor Grade Pool targets ultra-high purity at $5K–$17K/ton. Market grades progress from 6.7% to 83.4%+ margins.'
        },
        {
          q: 'How do I choose the best pool?',
          a: 'Consider: APY (higher = better returns), TVL (higher = more stable), production stage (exploration = higher risk/reward, established = stable), your risk tolerance, and lock duration preferences. Diversifying across multiple pools is recommended.'
        },
        {
          q: 'Can new pools be added?',
          a: 'Yes! SILIKA\'s modular architecture allows new Mining Yield Pools to be deployed as new mining concessions are tokenized. Community governance (DAO) votes on adding new pools to ensure quality and sustainability.'
        }
      ]
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-boil-dark via-boil-darker to-boil-dark"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="badge-info">HELP CENTER</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-audiowide mb-4">
            <span className="gradient-text-premium">Frequently Asked Questions</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about SILIKA staking and mining yield pools
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {faqs.map((category, categoryIndex) => {
            const CategoryIcon = category.icon
            return (
              <div key={categoryIndex} className="mb-12">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-xl bg-boil-primary/10 flex items-center justify-center mr-4">
                    <CategoryIcon className="text-boil-primary" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold gradient-text">{category.category}</h3>
                </div>

                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = categoryIndex * 100 + faqIndex
                    const isOpen = openIndex === globalIndex

                    return (
                      <div
                        key={faqIndex}
                        className="energy-card-premium cursor-pointer"
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-semibold pr-8">{faq.q}</h4>
                          <ChevronDown
                            className={`text-boil-primary flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                            size={24}
                          />
                        </div>

                        {isOpen && (
                          <div className="mt-4 pt-4 border-t border-boil-border">
                            <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Contact Support */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="glass-card p-8 text-center">
            <Globe className="w-16 h-16 text-boil-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-400 mb-6">
              Our support team is available 24/7 to help you with any questions or issues
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary px-8 py-3">
                Contact Support
              </button>
              <button className="btn-outline px-8 py-3">
                Join Discord
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
