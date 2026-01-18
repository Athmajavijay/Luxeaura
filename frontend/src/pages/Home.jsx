import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import { Search, Filter, X, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";

const CATEGORIES = [
  { label: "Apparel", value: "apparel" },
  { label: "Bottoms", value: "bottoms" },
  { label: "Outerwear", value: "outerwear" },
  { label: "Footwear", value: "footwear" },
  { label: "Accessories", value: "accessories" },
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  const [page, setPage] = useState(1);
  const limit = 20;

  /* Debounced search */
  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchTerm);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  /* Fetch products */
  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await fetchProducts({
          keyword,
          category,
          page,
          limit,
        });

        setProducts(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [keyword, category, page, limit]);

  const clearFilters = () => {
    setSearchTerm("");
    setKeyword("");
    setCategory("");
    setPage(1);
  };

  const handleRetry = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data } = await fetchProducts({
        keyword,
        category,
        page,
        limit,
      });

      setProducts(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Fashion Hero Section - Split Layout */}
      <div className="relative overflow-hidden bg-slate-950">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-800 text-indigo-300 text-sm font-medium mb-6">
                <Sparkles size={14} />
                <span>New Collection 2026</span>
              </div>
              
              <h1 className="text-5xl sm:text-7xl font-black text-white leading-tight tracking-tight mb-6">
                Redefine <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                  Your Aesthetic
                </span>
              </h1>
              
              <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
                Curated streetwear and luxury essentials for the modern individual. 
                Experience fashion that speaks before you do.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => {
                    document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/50 hover:scale-105"
                >
                  <ShoppingBag size={20} />
                  Shop Now
                </button>
                <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-slate-300 border border-slate-700 hover:bg-slate-800 transition-all">
                  View Lookbook
                </button>
              </div>
            </div>

            {/* Right Content - Masonry/Collage */}
            <div className="relative hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-8">
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] group shadow-2xl shadow-black/50">
                    <img 
                      src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Fashion Model 1" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-square group shadow-2xl shadow-black/50">
                    <img 
                      src="https://images.unsplash.com/photo-1617137968427-85924c800a22?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Men's Fashion" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-square group shadow-2xl shadow-black/50">
                    <img 
                      src="https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Fashion Bag" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] group shadow-2xl shadow-black/50">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Fashion Model 2" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Section with Distinct Separation */}
      <div id="shop-section" className="bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-16">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Find Your Look</h2>
              <p className="text-slate-400">Explore our latest arrivals and timeless classics.</p>
            </div>

            {/* Search & Filter Container */}
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              {/* Search */}
              <div className="relative w-full md:w-80">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500 shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Filter */}
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 shadow-sm min-w-[180px]">
                <Filter size={16} className="text-slate-400" />
                <select
                  className="bg-transparent outline-none cursor-pointer text-slate-300 w-full"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {(searchTerm || category) && (
                <button
                  onClick={clearFilters}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-950/30 rounded-xl border border-transparent hover:border-red-900/50 transition-all"
                >
                  <X size={16} />
                  <span className="md:hidden lg:inline">Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          <main>
            {error ? (
              <div className="bg-red-950/30 border border-red-900/50 rounded-xl p-8 text-center max-w-md mx-auto">
                <p className="text-red-400 font-medium mb-4">{error}</p>
                <button
                  onClick={handleRetry}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            ) : loading ? (
              <div className="flex flex-col justify-center items-center h-64 gap-4">
                <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
                <p className="text-slate-500 animate-pulse">Loading amazing products...</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {products.length > 0 ? (
                    products.map((product) => (
                      <ProductCard key={product._id} product={product} />
                    ))
                  ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
                      <Search size={48} className="mb-4 opacity-20" />
                      <p className="text-lg">No products found matching your criteria.</p>
                      <button 
                        onClick={clearFilters}
                        className="mt-4 text-indigo-400 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Pagination */}
                {products.length >= limit && (
                  <div className="flex justify-center gap-4 mt-16">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-6 py-3 border border-slate-800 rounded-xl bg-slate-950 text-slate-300 hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    <span className="flex items-center px-4 font-bold text-slate-400">
                      Page {page}
                    </span>
                    <button
                      onClick={() => setPage((p) => p + 1)}
                      className="px-6 py-3 border border-slate-800 rounded-xl bg-slate-950 text-slate-300 hover:bg-slate-900 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
