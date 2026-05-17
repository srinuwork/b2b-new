import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Globe,
  Layers,
  ShieldCheck,
  Truck,
  Users,
  Search,
  ShoppingCart,
  Menu
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
            <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-secondary/20 blur-[100px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                  <Layers className="w-3 h-3" />
                  Next Generation B2B Commerce
                </div>

                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                  Revolutionize Your <br />
                  <span className="gradient-text">Supply Chain</span>
                </h1>

                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                  NexusB2B provides a state-of-the-art marketplace for manufacturers, wholesalers, and distributors to scale globally with enterprise-grade tools.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="group px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-xl shadow-primary/25 hover:-translate-y-1">
                    Start Selling
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="px-8 py-4 glass-panel rounded-2xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all">
                    Explore Marketplace
                  </button>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm font-medium">
                    <span className="font-bold">500+</span> global enterprises <br />
                    <span className="text-zinc-500">already onboarded</span>
                  </div>
                </div>
              </div>

              <div className="relative lg:h-[600px] flex items-center justify-center">
                <div className="relative w-full max-w-[500px] aspect-square rounded-[40px] overflow-hidden shadow-2xl animate-float">
                  <Image
                    src="/hero-b2b.png"
                    alt="B2B Supply Chain"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent pointer-events-none" />
                </div>

                {/* Floating Cards */}
                <div className="absolute -top-4 -right-4 md:-right-8 glass-panel p-4 rounded-2xl shadow-xl animate-float [animation-delay:1s]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500/20 rounded-lg text-green-500">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500">Total Volume</div>
                      <div className="text-lg font-bold">$2.4M+</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 -left-4 md:-left-12 glass-panel p-5 rounded-2xl shadow-xl animate-float [animation-delay:2s]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-500">
                      <Globe className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500">Global Partners</div>
                      <div className="text-lg font-bold">140+ Countries</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold">Everything you need to <span className="gradient-text">scale</span></h2>
              <p className="text-zinc-600 dark:text-zinc-400">Streamline your operations with our suite of enterprise-grade tools designed for B2B excellence.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <ShoppingCart className="w-6 h-6" />,
                  title: "Bulk Ordering",
                  desc: "Simplified multi-unit purchasing with dynamic tier pricing and automated volume discounts."
                },
                {
                  icon: <ShieldCheck className="w-6 h-6" />,
                  title: "Secure Transactions",
                  desc: "Enterprise-level security for every invoice, payment, and financial transaction."
                },
                {
                  icon: <Truck className="w-6 h-6" />,
                  title: "Logistics Tracking",
                  desc: "Real-time visibility into your global supply chain from warehouse to final delivery."
                }
              ].map((feature, idx) => (
                <div key={idx} className="glass-panel p-8 rounded-3xl hover:border-primary/50 transition-all hover:-translate-y-1 group">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-panel rounded-[40px] p-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10">
                {[
                  { label: "Active Suppliers", val: "15k+" },
                  { label: "Products Listed", val: "2M+" },
                  { label: "Annual Volume", val: "$4.8B" },
                  { label: "Support Centers", val: "24/7" }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="text-4xl lg:text-5xl font-black gradient-text">{stat.val}</div>
                    <div className="text-sm font-medium text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
            <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
              Ready to grow your <br />
              <span className="gradient-text">business network?</span>
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Join thousands of businesses already optimizing their commerce experience with NexusB2B.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold text-xl hover:bg-primary-dark transition-all shadow-2xl shadow-primary/30">
                Create Free Account
              </button>
              <button className="px-10 py-5 glass-panel rounded-2xl font-bold text-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-auto py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                N
              </div>
              <span className="text-xl font-bold tracking-tight">NexusB2B</span>
            </div>

            <div className="flex gap-8 text-sm text-zinc-500 font-medium">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>

            <div className="text-sm text-zinc-400">
              © 2026 NexusB2B Inc. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
