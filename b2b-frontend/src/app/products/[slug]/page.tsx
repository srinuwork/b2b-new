import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import AddToCartButton from "@/components/AddToCartButton";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Package, Home, ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

async function getProduct(slug: string) {
    const query = `
    *[_type == "product" && slug.current == $slug][0]{
        ...,
        category->{
        title,
        slug
        }
    }
    `;

    return await client.fetch(query, { slug });
}

export default async function ProductDetails({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-8">
                    <Package size={48} />
                </div>
                <h1 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Product Not Found</h1>
                <p className="text-slate-500 mb-10 text-center max-w-xs">The product you are looking for might have been removed or the link is incorrect.</p>
                <Link
                    href="/products"
                    className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 inline-flex items-center gap-3 active:scale-95"
                >
                    <ArrowLeft size={20} />
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="responsive-container pt-28 pb-16">
            {/* BREADCRUMBS */}
            <nav className="flex items-center gap-2 text-sm font-bold mb-8 overflow-x-auto no-scrollbar whitespace-nowrap">
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                </Link>
                <span className="text-border">/</span>
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                    {product.category?.title || "Products"}
                </Link>
                <span className="text-border">/</span>
                <span className="text-primary truncate">
                    {product.title}
                </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                {/* IMAGE SECTION */}
                <div className="relative aspect-square sm:aspect-video lg:aspect-square w-full overflow-hidden rounded-[2.5rem] bg-muted border border-border shadow-2xl shadow-slate-200/50">
                    {product.image ? (
                        <Image
                            src={urlFor(product.image).width(1200).url()}
                            alt={product.title}
                            fill
                            priority
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xl font-bold">
                            No Image Available
                        </div>
                    )}
                    
                    {/* Floating category badge */}
                    <div className="absolute top-6 left-6">
                        <span className="bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-2xl text-xs font-black tracking-widest text-primary uppercase shadow-lg border border-white/50">
                            {product.category?.title}
                        </span>
                    </div>
                </div>

                {/* INFO SECTION */}
                <div className="flex flex-col">
                    <div className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg border border-green-100">
                                <Star size={14} className="fill-green-600 text-green-600" />
                                <span className="text-xs font-black text-green-700">4.5 (100+ Ratings)</span>
                            </div>
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-4 leading-tight">
                            {product.title}
                        </h1>
                        
                        <div className="flex items-center gap-4">
                            <span className="text-3xl font-black text-foreground">
                                ₹{product.price}
                            </span>
                            <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                                20% OFF
                            </span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="p-6 bg-muted/50 rounded-3xl border border-border">
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-3">
                                Description
                            </h3>
                            <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                                {product.description}
                            </p>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">
                                    Availability
                                </span>
                                <span className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-rose-500'}`}>
                                    {product.stock > 0 ? `${product.stock} Units in Stock` : 'Out of Stock'}
                                </span>
                            </div>
                        </div>

                        <div className="pt-4">
                            <AddToCartButton
                                _id={product._id}
                                title={product.title}
                                price={product.price}
                                image={product.image}
                            />
                        </div>
                        
                        <div className="pt-8 border-t border-border grid grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <Clock size={20} />
                                </div>
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">Fast Delivery</span>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <Package size={20} />
                                </div>
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">Quality Check</span>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <Home size={20} />
                                </div>
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">Direct Sourcing</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}