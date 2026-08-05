import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Trophy, Activity, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const heroProduct = products.length > 0 ? products[0] : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 min-h-[800px]">
        
        {/* Hero Featured Product (Bento Large) */}
        <div className="md:col-span-8 md:row-span-4 relative group bg-gradient-to-tr from-zinc-900 to-black rounded-3xl border border-white/10 overflow-hidden flex flex-col min-h-[400px]">
          <div className="p-8 md:p-10 flex-1 z-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-6">
              <span className="px-3 py-1 bg-blue-600/20 text-blue-400 text-[10px] font-bold uppercase rounded-full border border-blue-500/20">Editor's Pick</span>
              <span className="text-xs text-white/40">{heroProduct ? heroProduct.brand : 'Featured'}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-light leading-none mb-6 text-white">
              {heroProduct ? (
                <>
                  {heroProduct.name.split(' ').slice(0, 3).join(' ')} <br/>
                  <span className="font-black text-blue-500">{heroProduct.name.split(' ').slice(3).join(' ')}</span>
                </>
              ) : (
                <>Next Gen <br/><span className="font-black text-blue-500">Tech Deals</span></>
              )}
            </h1>
            <p className="max-w-md text-white/60 text-base md:text-lg mb-8">
              {heroProduct ? heroProduct.shortDescription : 'Experience the next evolution of mobile performance with the best tech deals online.'}
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-auto">
              {heroProduct && (
                <div>
                  <div className="text-xs uppercase text-white/40 mb-1">Starting at</div>
                  <div className="text-3xl font-bold">${heroProduct.discountPrice.toFixed(2)}</div>
                </div>
              )}
              <Link to={heroProduct ? `/product/${heroProduct.id}` : '#'} className="h-14 md:h-16 px-8 md:px-10 bg-white text-black font-bold rounded-2xl flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all text-sm md:text-base">
                BUY NOW <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-gradient-to-l from-blue-500/10 to-transparent flex items-center justify-end pointer-events-none">
            <div className="w-full h-[120%] rotate-12 bg-white/5 blur-3xl"></div>
          </div>
          {heroProduct && (
            <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:block opacity-80 group-hover:opacity-100 transition-opacity">
               <div className="w-64 h-96 bg-zinc-800 rounded-[2rem] border-[8px] border-zinc-700 shadow-2xl overflow-hidden relative flex items-center justify-center">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-20"></div>
                  <img src={heroProduct.imageUrl} className="w-full h-full object-cover absolute inset-0" alt="Hero" />
               </div>
            </div>
          )}
        </div>

        {/* Quick Stats & Analytics */}
        <div className="md:col-span-4 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold uppercase text-blue-400">Daily Activity</span>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4 mb-6">
            <div>
              <div className="text-3xl font-bold tracking-tight text-white">1,402</div>
              <div className="text-[10px] uppercase text-white/40 tracking-wider mt-1">Clicks Today</div>
            </div>
            <div>
              <div className="text-3xl font-bold tracking-tight text-white">84%</div>
              <div className="text-[10px] uppercase text-white/40 tracking-wider mt-1">Conversion</div>
            </div>
          </div>
          <div className="h-16 w-full flex items-end gap-1 overflow-hidden mt-auto">
            <div className="bg-white/10 w-full h-[40%] rounded-t-sm"></div>
            <div className="bg-white/10 w-full h-[60%] rounded-t-sm"></div>
            <div className="bg-blue-500/40 w-full h-[90%] rounded-t-sm"></div>
            <div className="bg-white/10 w-full h-[50%] rounded-t-sm"></div>
            <div className="bg-white/10 w-full h-[70%] rounded-t-sm"></div>
            <div className="bg-blue-500 w-full h-[100%] rounded-t-sm relative"><div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"></div></div>
            <div className="bg-white/10 w-full h-[30%] rounded-t-sm"></div>
            <div className="bg-white/10 w-full h-[80%] rounded-t-sm"></div>
          </div>
        </div>

        {/* Trending Networks */}
        <div className="md:col-span-4 md:row-span-2 bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 flex flex-col">
          <span className="text-xs font-bold uppercase text-white/40 mb-4 block">Partner Networks</span>
          <div className="grid grid-cols-2 gap-3 flex-1 content-start">
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer">
               <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white text-xs">AMZ</div>
               <span className="text-xs font-medium text-white/80">Amazon</span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer">
               <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">ALI</div>
               <span className="text-xs font-medium text-white/80">AliExpress</span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer">
               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">DRZ</div>
               <span className="text-xs font-medium text-white/80">Daraz</span>
            </div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-pointer">
               <div className="w-8 h-8 bg-zinc-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">CJ</div>
               <span className="text-xs font-medium text-white/80">CJ Affiliate</span>
            </div>
          </div>
        </div>

        {/* Trending Product Small */}
        <div className="md:col-span-3 md:row-span-2 bg-white/5 border border-white/10 rounded-3xl p-5 flex flex-col">
          <div className="w-full h-28 bg-zinc-900 rounded-2xl mb-4 flex items-center justify-center border border-white/5 overflow-hidden relative">
             {products.length > 1 ? (
                <img src={products[1].imageUrl} alt="Trending" className="w-full h-full object-cover opacity-70" />
             ) : (
                <div className="w-12 h-16 bg-white/10 rounded border border-white/10"></div>
             )}
          </div>
          <div className="text-sm font-bold mb-1 text-white truncate">{products.length > 1 ? products[1].name : 'Samsung Galaxy S24'}</div>
          <div className="text-[10px] text-white/40 mb-4 uppercase tracking-wider">{products.length > 1 ? products[1].brand : 'AI-Powered Mobile'}</div>
          <div className="mt-auto flex justify-between items-center">
            <span className="font-bold text-lg text-white">${products.length > 1 ? products[1].discountPrice.toFixed(2) : '849'}</span>
            <Link to={products.length > 1 ? `/product/${products[1].id}` : '#'} className="p-2.5 bg-white/10 rounded-xl hover:bg-blue-500 text-white transition-colors border border-white/5">
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Best Offer Small */}
        <div className="md:col-span-3 md:row-span-2 bg-blue-600 rounded-3xl p-6 relative overflow-hidden flex flex-col">
          <div className="relative z-10">
            <div className="text-[10px] uppercase font-bold text-white/70 mb-2 tracking-widest">Flash Deal</div>
            <h3 className="text-3xl font-black text-white leading-tight mb-1">40% OFF</h3>
            <p className="text-xs text-white/80 font-medium">Bose QuietComfort Headphones</p>
          </div>
          <div className="mt-auto relative z-10">
            <button className="px-5 py-2.5 bg-white text-blue-600 font-bold rounded-xl text-xs hover:bg-white/90 transition-colors shadow-lg">CLAIM DEAL</button>
          </div>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/20 blur-3xl rounded-full"></div>
        </div>

        {/* Category Grid */}
        <div className="md:col-span-6 md:row-span-2 bg-white text-black rounded-3xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <h4 className="text-2xl font-black uppercase italic">Latest Blog</h4>
            <span className="text-[10px] font-bold text-black/40 hover:text-blue-600 cursor-pointer transition-colors">SEE ALL POSTS</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1 flex flex-col group cursor-pointer">
              <div className="h-1.5 bg-blue-500 w-12 mb-4 group-hover:w-full transition-all duration-500 rounded-full"></div>
              <h5 className="font-bold text-sm leading-tight text-gray-900 group-hover:text-blue-600 transition-colors">Best Budget Phones for Students in Bangladesh (2024)</h5>
              <p className="text-[10px] text-black/50 mt-auto pt-4 font-semibold uppercase tracking-wider">Read 4 min • Aug 24</p>
            </div>
            <div className="hidden sm:block w-px bg-black/10"></div>
            <div className="flex-1 flex flex-col group cursor-pointer">
              <div className="h-1.5 bg-zinc-300 w-12 mb-4 group-hover:bg-blue-500 group-hover:w-full transition-all duration-500 rounded-full"></div>
              <h5 className="font-bold text-sm leading-tight text-gray-900 group-hover:text-blue-600 transition-colors">Top 5 Camera Smartphones Under $500: A Comparison</h5>
              <p className="text-[10px] text-black/50 mt-auto pt-4 font-semibold uppercase tracking-wider">Read 6 min • Aug 22</p>
            </div>
          </div>
        </div>

      </div>

      {/* Featured Products Grid */}
      <section className="mt-8">
        <div className="flex justify-between items-end mb-6 px-2">
          <div>
            <h2 className="text-xl font-bold text-white mb-1 uppercase tracking-wider">Latest Deals</h2>
            <p className="text-xs text-white/40">Handpicked selections from our experts</p>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-white/40 hover:text-blue-400 uppercase tracking-widest transition-colors">
            View all <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
