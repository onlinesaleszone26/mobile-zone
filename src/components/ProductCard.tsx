import { Link } from 'react-router-dom';
import { ExternalLink, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface Product {
  id: string;
  name: string;
  shortDescription: string;
  regularPrice: number;
  discountPrice: number;
  imageUrl: string;
  brand: string;
  category: string;
  affiliateUrl: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const discountPercentage = Math.round(((product.regularPrice - product.discountPrice) / product.regularPrice) * 100);

  const trackClick = async () => {
    try {
      await fetch(`/api/products/${product.id}/click`, { method: 'POST' });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col bg-white/5 rounded-3xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="relative h-48 sm:h-56 overflow-hidden bg-zinc-900 border-b border-white/5">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          loading="lazy"
        />
        {discountPercentage > 0 && (
          <div className="absolute top-4 left-4 bg-blue-600/20 text-blue-400 text-[10px] font-bold px-3 py-1 uppercase rounded-full border border-blue-500/20 backdrop-blur-md">
            {discountPercentage}% OFF
          </div>
        )}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="flex items-center text-blue-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs text-white/60 ml-1 font-bold">4.8</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-white/50 mb-4 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>
        <div className="flex items-end justify-between mt-auto">
          <div>
            {product.regularPrice > product.discountPrice && (
              <div className="text-[10px] uppercase text-white/40 mb-0.5 line-through">${product.regularPrice.toFixed(2)}</div>
            )}
            <div className="text-2xl font-bold tracking-tight text-white">${product.discountPrice.toFixed(2)}</div>
          </div>
          <a 
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackClick}
            className="w-10 h-10 bg-white/10 hover:bg-blue-500 text-white rounded-xl flex items-center justify-center transition-all border border-white/5"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
