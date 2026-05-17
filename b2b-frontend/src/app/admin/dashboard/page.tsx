import { client } from "@/sanity/lib/client";

export default async function DashboardPage() {
  // Fetch real counts from Sanity
  const productCount = await client.fetch(`count(*[_type == "product"])`);
  const categoryCount = await client.fetch(`count(*[_type == "category"])`);
  const ordersCount = await client.fetch(`count(*[_type == "order"])`);

  const stats = [
    { 
      label: 'Total Products', 
      value: productCount.toString(), 
      icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', 
      color: 'blue' 
    },
    { 
      label: 'Total Categories', 
      value: categoryCount.toString(), 
      icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', 
      color: 'purple' 
    },
    { 
      label: 'Number of Orders', 
      value: ordersCount.toString(), 
      icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', 
      color: 'orange' 
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Dashboard <span className="text-orange-500">Overview</span></h1>
        <p className="text-slate-500 mt-1 font-medium">Real-time business performance and inventory tracking.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-50 hover:shadow-2xl transition-all group relative overflow-hidden cursor-default">
            {/* Background Blob Decoration */}
            <div className={`absolute top-0 right-0 w-40 h-40 -mr-10 -mt-10 rounded-full opacity-[0.05] transition-transform duration-700 group-hover:scale-150 group-hover:opacity-[0.08] ${
              stat.color === 'blue' ? 'bg-blue-600' :
              stat.color === 'purple' ? 'bg-purple-600' :
              'bg-orange-600'
            }`} />
            
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300 transform group-hover:rotate-6 ${
              stat.color === 'blue' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-200' :
              stat.color === 'purple' ? 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-200' :
              'bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-200'
            }`}>
              <svg className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={stat.icon} />
              </svg>
            </div>
            
            <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">{stat.label}</p>
            <h3 className="text-5xl font-black text-slate-900 mt-2 tracking-tighter">{stat.value}</h3>
            
            <div className="mt-6 flex items-center gap-2">
              <span className="flex w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Live Syncing</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-50">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Activity</h2>
            <button className="text-xs font-black uppercase tracking-widest text-orange-500 hover:text-orange-600 transition-colors">View All</button>
          </div>
          <div className="space-y-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between group cursor-default">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-black text-lg group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors">
                    #{i}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">New B2B order from Enterprise Client</p>
                    <p className="text-sm text-slate-400 font-medium">{i * 2} hours ago • Invoice Generated</p>
                  </div>
                </div>
                <div className="px-5 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm">
                  Paid
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-xl shadow-slate-900/20 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <h2 className="text-2xl font-black mb-8 relative z-10">System Status</h2>
          <div className="space-y-6 relative z-10">
            {[
              { label: 'Sanity CDN', status: 'Optimal', color: 'emerald' },
              { label: 'Frontend Edge', status: 'Active', color: 'emerald' },
              { label: 'API Gateway', status: 'Healthy', color: 'emerald' },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                <span className="font-bold text-slate-300">{item.label}</span>
                <span className={`text-xs font-black uppercase tracking-widest text-${item.color}-400 flex items-center gap-2`}>
                  <span className={`w-2 h-2 rounded-full bg-${item.color}-500 animate-ping`} />
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}