import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";

import ProductCard from "@/components/ProductCard";
import { ArrowRight, Star, ShieldCheck, Zap, Mail, Phone, MapPin, Clock, Quote } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

import AnnouncementRibbon from "@/components/AnnouncementRibbon";

async function getProducts() {

  const query = `*[_type == "product"][0...4]{
    ...,
    category->{
      title,
      slug
    }
  }`;

  return await client.fetch(query, {}, { next: { revalidate: 0 } });
}


async function getHomeContent() {
  const query = `{
    "heroes": *[_type == "heroSection"] | order(order asc),
    "features": *[_type == "featuresSection"] | order(order asc),
    "testimonials": *[_type == "testimonialsSection"] | order(order asc),
    "contact": *[_type == "contactSection"] | order(order asc),
    "custom": *[_type == "customSection"] | order(order asc)
  }`;
  return await client.fetch(query, {}, { next: { revalidate: 0 } });
}



export default async function HomePage() {
  const products = await getProducts();
  const homeData = await getHomeContent();

  const heroes = homeData?.heroes || [];
  const featuresSections = homeData?.features || [];
  const testimonialsSections = homeData?.testimonials || [];
  const contactSections = homeData?.contact || [];
  const customSections = homeData?.custom || [];
  return (
    <div className="overflow-hidden space-y-0">
      {/* HERO SECTIONS */}


      {/* HERO SECTIONS */}

      {heroes.map((hero: any, idx: number) => (
        <section key={hero._id || idx} className="responsive-container pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-border/50 last:border-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            
            {/* LEFT: CONTENT */}
            <div className="space-y-6 sm:space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left duration-1000">
              {hero.announcement?.text && (
                <Link 
                  href={hero.announcement.link || "#"}
                  className="inline-flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-100 hover:bg-red-100 transition-all group"
                >
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <p className="text-[10px] sm:text-xs font-black tracking-widest text-red-600 uppercase">
                    {hero.announcement.text}
                  </p>
                  <ArrowRight size={12} className="text-red-500 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-foreground leading-[1.05] tracking-tight">
                {hero.heading}
              </h1>

              {hero.subtitles && hero.subtitles.length > 0 && (
                <div className="space-y-2">
                  {hero.subtitles.map((sub: string, i: number) => (
                    <p key={i} className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                      {sub}
                    </p>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/products"
                  className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group"
                >
                  Explore Shop
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/cart"
                  className="w-full sm:w-auto bg-secondary text-foreground px-10 py-5 rounded-2xl font-black hover:bg-muted transition-all border border-border"
                >
                  View Orders
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 opacity-70">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-green-500" />
                  <span className="text-xs font-bold uppercase tracking-wider">Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={18} className="text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider">Instant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-orange-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">Top Rated</span>
                </div>
              </div>
            </div>

            {/* RIGHT: DECORATIVE */}
            <div className="relative group lg:block">
              <div className="absolute -inset-10 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition duration-1000 animate-pulse"></div>
              <div className="relative glass-panel rounded-[3rem] p-4 sm:p-8 overflow-hidden border border-white/50 shadow-2xl">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 relative z-10">
                  {(hero.stats || []).map((stat: any, i: number) => (
                    <div key={i} className="bg-secondary p-6 sm:p-8 rounded-[2rem] shadow-sm border border-border hover:-translate-y-1 transition-transform">
                      <h3 className="text-3xl sm:text-4xl font-black text-primary">{stat.value}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground font-black mt-2 uppercase tracking-widest">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Decorative Floating Element */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float"></div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FEATURED PRODUCTS */}
      {products.length > 0 && (
        <section className="bg-muted/30 py-20 sm:py-32 border-y border-border">
          <div className="responsive-container">
            <div className="flex flex-col md:flex-row justify-between items-center lg:items-end gap-8 mb-16">
              <div className="text-center md:text-left">
                <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight mb-4">
                  Top <span className="text-primary">Picks</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground font-medium">
                  Our most popular business supplies and trending sellers.
                </p>
              </div>
              <Link
                href="/products"
                className="bg-secondary text-foreground px-8 py-4 rounded-2xl font-black hover:bg-muted transition-all border border-border shadow-sm flex items-center gap-2 group"
              >
                See All Products
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {products.map((product: any) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  href="/products"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY US / FEATURES SECTIONS */}
      {featuresSections.map((featuresData: any, idx: number) => (
        <section key={featuresData._id || `features-${idx}`} className="responsive-container py-20 sm:py-32 border-b border-border/50 last:border-0">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            {featuresData?.title && (
              <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tight mb-6">
                {featuresData.title}
              </h2>
            )}
            {featuresData?.subtitle && (
              <p className="text-lg sm:text-xl text-muted-foreground font-medium">
                {featuresData.subtitle}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(featuresData.features || []).map((feature: any, i: number) => (
              <div key={i} className="premium-card p-10 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="text-5xl bg-primary/10 w-24 h-24 flex items-center justify-center rounded-[2rem] group-hover:scale-110 group-hover:rotate-6 transition-all mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  {feature.description || feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}


      {/* TESTIMONIALS SECTIONS */}
      {testimonialsSections.map((testimonialsData: any, idx: number) => (
        <section key={testimonialsData._id || idx} className="bg-muted/50 py-20 sm:py-32 border-y border-border">
          <div className="responsive-container">
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
              {testimonialsData?.title && (
                <h2 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight mb-6">
                  {testimonialsData.title}
                </h2>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(testimonialsData.list || []).map((t: any, i: number) => (
                <div key={i} className="bg-background p-8 rounded-[2.5rem] border border-border shadow-sm flex flex-col relative">
                  <div className="absolute top-8 right-8 opacity-10">
                    <Quote size={48} className="text-primary fill-primary" />
                  </div>
                  <p className="text-lg text-foreground font-medium mb-8 italic flex-grow">
                    "{t.feedback}"
                  </p>
                  <div className="flex items-center gap-4">
                    {t.avatar ? (
                      <div className="w-14 h-14 rounded-2xl overflow-hidden relative border border-border">
                        <Image src={urlFor(t.avatar).width(100).url()} alt={t.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-xl">
                        {t.name?.[0] || 'U'}
                      </div>
                    )}
                    <div>
                      <h4 className="font-black text-foreground leading-none mb-1">{t.name}</h4>
                      <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CONTACT SECTIONS */}
      {contactSections.map((contact: any, idx: number) => (
        <section key={contact._id || idx} className="responsive-container py-20 sm:py-32 border-b border-border/50 last:border-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tight mb-8">
                {contact.title || "Get in Touch"}
              </h2>
              <div className="space-y-6">
                {contact.email && (
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-xl font-bold text-foreground">{contact.email}</p>
                    </div>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Call Anytime</p>
                      <p className="text-xl font-bold text-foreground">{contact.phone}</p>
                    </div>
                  </div>
                )}
                {contact.address && (
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Visit Us</p>
                      <p className="text-xl font-bold text-foreground">{contact.address}</p>
                    </div>
                  </div>
                )}
                {contact.workingHours && (
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Office Hours</p>
                      <p className="text-xl font-bold text-foreground">{contact.workingHours}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-secondary p-8 sm:p-12 rounded-[3rem] border border-border shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
              <h3 className="text-2xl font-black text-foreground mb-6 relative z-10">Send a Quick Message</h3>
              <div className="space-y-4 relative z-10">
                <input type="text" placeholder="Your Name" className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium" />
                <input type="email" placeholder="Your Email" className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium" />
                <textarea placeholder="Message" rows={4} className="w-full bg-background border border-border rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"></textarea>
                <button className="w-full bg-primary text-primary-foreground py-5 rounded-2xl font-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20">
                  Submit Now
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}
      {/* CUSTOM SECTIONS */}
      {customSections.map((section: any, i: number) => (
        <section key={section._id || i} className="responsive-container py-20 sm:py-32 border-t border-border">
          <div className={`flex flex-col gap-12 items-center ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <h2 className="text-4xl sm:text-6xl font-black text-foreground tracking-tight">
                {section.title}
              </h2>
              {section.subtitle && (
                <p className="text-xl font-bold text-primary uppercase tracking-widest">
                  {section.subtitle}
                </p>
              )}
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-medium">
                {section.content}
              </p>
            </div>
            {section.image && (
              <div className="flex-1 w-full aspect-video lg:aspect-square relative rounded-[3rem] overflow-hidden border border-border shadow-2xl">
                <Image
                  src={urlFor(section.image).width(800).url()}
                  alt={section.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}