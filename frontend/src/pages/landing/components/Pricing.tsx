import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Magnetic } from "./CustomCursor";

export default function Pricing() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const tiers = [
    {
      name: "Plus",
      priceMonthly: 7,
      priceYearly: 70, // 2 months free
      description: "Ideal for freelancers and personal file organization.",
      features: [
        "1 GB Total Storage",
        "350 Monthly Uploads",
        "Image & PDF Previews",
        "Secure Downloads",
        "Folder Organization"
      ],
      cta: "Upgrade to Plus",
      popular: false,
      glowColor: "group-hover:border-violet-500/30"
    },
    {
      name: "Prime",
      priceMonthly: 15,
      priceYearly: 150,
      description: "Best for growing businesses and collaborative teams.",
      features: [
        "2 GB Total Storage",
        "1,000 Monthly Uploads",
        "Folder QR Code Sharing",
        "Premium Previews",
        "Bulk Delete Workflows",
        "Advanced Access Logs"
      ],
      cta: "Upgrade to Prime",
      popular: true,
      glowColor: "border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
    },
    {
      name: "Pro",
      priceMonthly: 35,
      priceYearly: 350,
      description: "For operations requiring high bandwidth and storage.",
      features: [
        "10 GB Total Storage",
        "5,000 Monthly Uploads",
        "Dedicated Server Speed",
        "Custom Branding Node",
        "Priority Customer Support",
        "Enterprise Access Rules"
      ],
      cta: "Upgrade to Pro",
      popular: false,
      glowColor: "group-hover:border-purple-500/30"
    }
  ];

  return (
    <section id="pricing" className="py-24 border-t border-zinc-200/60 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 mb-4 inline-block">
              Pricing Options
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Flexible, Low-Cost Plans
            </h2>
            <p className="mt-4 text-base text-zinc-500 leading-relaxed font-medium">
              Choose the storage and upload limits that match your folder requirements. All plans feature security encryption.
            </p>
          </motion.div>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex justify-center items-center gap-3 mb-16">
          <span className={`text-sm ${billingCycle === "monthly" ? "text-neutral-950 font-bold" : "text-zinc-500"}`}>Monthly</span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="w-12 h-6 rounded-full bg-zinc-200 p-0.5 transition-colors duration-300 focus:outline-none relative flex items-center cursor-pointer"
          >
            <motion.div
              layout
              className="w-5 h-5 rounded-full bg-amber-700 shadow-md"
              animate={{ x: billingCycle === "monthly" ? 0 : 24 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm ${billingCycle === "yearly" ? "text-neutral-950 font-bold" : "text-zinc-500"} flex items-center gap-1.5`}>
            Yearly 
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[9px] font-bold text-emerald-700 uppercase">Save 15%</span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {tiers.map((tier, idx) => {
            const price = billingCycle === "monthly" ? tier.priceMonthly : tier.priceYearly;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="h-full"
              >
                <div
                  className={`
                    p-8 rounded-3xl flex flex-col justify-between text-left transition-all duration-300 h-full relative overflow-hidden group border bg-white
                    ${tier.popular 
                      ? "border-amber-600 shadow-[0_8px_30px_rgba(217,119,6,0.06)] md:scale-[1.03] z-10 ring-1 ring-amber-600/10" 
                      : "border-zinc-200 hover:border-zinc-300 shadow-sm"
                    }
                  `}
                >
                  {tier.popular && (
                    <div className="absolute top-6 right-6 px-3 py-1 bg-amber-700 text-white rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                      <Sparkles size={8} /> Popular
                    </div>
                  )}

                  {/* Pricing Header */}
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-1 group-hover:text-amber-800 transition-colors">{tier.name}</h3>
                    <p className="text-xs text-zinc-500 mb-6 font-medium">{tier.description}</p>
                    
                    <div className="flex items-baseline gap-1 mt-4 mb-6">
                      <span className="text-sm font-bold text-zinc-500">₹</span>
                      <span className="text-5xl font-black text-neutral-900 tracking-tight">{price}</span>
                      <span className="text-xs text-zinc-500 font-medium">/ {billingCycle === "monthly" ? "month" : "year"}</span>
                    </div>
                    
                    <hr className="border-zinc-100 mb-6" />

                    {/* Features list */}
                    <ul className="space-y-4 mb-8">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-3 text-sm text-neutral-700 font-semibold">
                          <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="mt-auto pt-2">
                    <Magnetic strength={0.1} className="w-full block">
                      <button
                        onClick={() => navigate("/login")}
                        className={`
                          w-full py-4 rounded-2xl text-sm font-bold transition-all cursor-pointer text-center block
                          ${tier.popular
                            ? "bg-neutral-950 text-white hover:bg-neutral-900 shadow-sm"
                            : "border border-zinc-200 bg-white hover:bg-zinc-50 text-neutral-900 shadow-xs"
                          }
                        `}
                      >
                        {tier.cta}
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
