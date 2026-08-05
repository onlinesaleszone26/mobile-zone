import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ExternalLink, Star, Check, Shield, Truck, Share2, Copy, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(console.error);
  }, [id]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>
  );

  if (!product) return <div className="text-center py-20 text-white/50 text-sm">Product not found.</div>;

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const trackClick = async () => {
    try {
      await fetch(`/api/products/${product.id}/click`, { method: 'POST' });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb Navigation - Bento style */}
      <nav className="flex items-center text-[10px] uppercase font-bold tracking-widest text-white/40 gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
        <Link to="/" className="hover:text-blue-400 transition-colors flex items-center gap-2">
          <ArrowLeft className="w-3 h-3" /> Back
        </Link>
        <span className="w-1 h-1 rounded-full bg-white/20"></span>
        <span className="hover:text-blue-400 cursor-pointer transition-colors">{product.category}</span>
        <span className="w-1 h-1 rounded-full bg-white/20"></span>
        <span className="text-white truncate max-w-[200px] sm:max-w-md">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Images Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-7 bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden relative aspect-square md:aspect-auto md:min-h-[600px] flex items-center justify-center"
        >
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent"></div>
        </motion.div>

        {/* Details Content */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Main Title Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-600/20 text-blue-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-500/20">
                {product.brand}
              </span>
              {product.trending && (
                <span className="bg-orange-500/20 text-orange-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-orange-500/20">
                  Trending
                </span>
              )}
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-blue-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">128 Reviews</span>
            </div>

            <div className="flex items-end gap-4">
              <span className="text-5xl font-black text-white tracking-tighter">
                ${product.discountPrice.toFixed(2)}
              </span>
              {product.regularPrice > product.discountPrice && (
                <span className="text-lg text-white/40 line-through mb-1 font-medium">
                  ${product.regularPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Action Card */}
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-600/20 border border-blue-500/30 rounded-3xl p-6 backdrop-blur-md flex flex-col gap-4">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/5">
                      <ExternalLink className="w-5 h-5 text-blue-400" />
                   </div>
                   <div>
                     <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Ships From</div>
                     <div className="text-sm font-bold text-white">{product.affiliateStoreName}</div>
                   </div>
                </div>
                <div className="text-right">
                   <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Network</div>
                   <div className="text-sm font-bold text-white">{product.affiliateNetwork}</div>
                </div>
             </div>
             
             <div className="flex gap-3 mt-2">
              <a 
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackClick}
                className="flex-1 bg-white hover:bg-blue-500 hover:text-white text-black flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-sm transition-all"
              >
                BUY NOW ON {product.affiliateStoreName.toUpperCase()}
              </a>
              <button 
                onClick={handleCopy}
                className="w-14 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-2xl transition flex items-center justify-center"
                title="Copy Link"
              >
                {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex-1">
             <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Overview</h3>
             <p className="text-sm text-white/70 leading-relaxed">
               {product.longDescription}
             </p>

             <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/20">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-white/70">Verified Partner</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center border border-green-500/20">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-white/70">Fast Shipping</span>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
