import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Star } from "lucide-react";

export default function ProductCard({
  product,
  href,
}: {
  product: any;
  href?: string;
}) {
  return (
    <Link
      href={href || `/products/${product.slug?.current}`}

      className="premium-card group overflow-hidden flex flex-col h-full bg-white dark:bg-card"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-muted">
        {product.image ? (
          <Image
            src={urlFor(product.image).width(500).url()}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        )}
        
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.stock > 0 ? (
            <span className="bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded-md text-green-600 dark:text-green-400 shadow-sm border border-green-100 dark:border-green-900/50">
              IN STOCK
            </span>
          ) : (
            <span className="bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded-md text-red-600 dark:text-red-400 shadow-sm border border-red-100 dark:border-red-900/50">
              OUT OF STOCK
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
            {product.title}
          </h2>
        </div>
        
        <p className="text-xs text-muted-foreground line-clamp-2 mb-4 h-8">
          {product.description}
        </p>

        <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
          <div>
            <span className="text-lg font-black text-foreground">
              ₹{product.price}
            </span>
            {product.category?.title && (
              <p className="text-[10px] font-bold text-primary uppercase tracking-wider">
                {product.category.title}
              </p>
            )}
          </div>
          
          <div className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg border border-green-100 dark:border-green-900/50">
            <Star size={12} className="fill-green-600 text-green-600 dark:text-green-400 dark:fill-green-400" />
            <span className="text-xs font-bold text-green-700 dark:text-green-400">4.2</span>
          </div>
        </div>
      </div>
    </Link>
  );
}