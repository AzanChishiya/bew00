import React, { useState } from 'react';
import { motion } from 'framer-motion';

const InteriorWebsite = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, name: 'Modern Sofa', category: 'sofas', price: '$2,499', color: 'bg-gradient-to-br from-slate-200 to-slate-300', image: '🛋️' },
    { id: 2, name: 'Velvet Curtains', category: 'curtains', price: '$599', color: 'bg-gradient-to-br from-purple-200 to-purple-300', image: '🪟' },
    { id: 3, name: 'Oak Dining Table', category: 'tables', price: '$1,899', color: 'bg-gradient-to-br from-amber-200 to-amber-300', image: '🪑' },
    { id: 4, name: 'Minimalist Chair', category: 'chairs', price: '$799', color: 'bg-gradient-to-br from-gray-200 to-gray-300', image: '🪑' },
    { id: 5, name: 'Linen Sofa', category: 'sofas', price: '$2,199', color: 'bg-gradient-to-br from-stone-200 to-stone-300', image: '🛋️' },
    { id: 6, name: 'Sheer Curtains', category: 'curtains', price: '$449', color: 'bg-gradient-to-br from-sky-200 to-sky-300', image: '🪟' },
    { id: 7, name: 'Glass Coffee Table', category: 'tables', price: '$899', color: 'bg-gradient-to-br from-cyan-200 to-cyan-300', image: '📦' },
    { id: 8, name: 'Designer Lounger', category: 'sofas', price: '$3,299', color: 'bg-gradient-to-br from-rose-200 to-rose-300', image: '🛋️' },
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'sofas', label: 'Sofas' },
    { id: 'curtains', label: 'Curtains' },
    { id: 'tables', label: 'Tables' },
    { id: 'chairs', label: 'Chairs' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-md bg-opacity-90"
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <motion.h1 
            className="text-2xl font-light tracking-wide"
            whileHover={{ scale: 1.05 }}
          >
            INTERIOR
          </motion.h1>
          <div className="flex gap-8 text-sm font-light">
            <motion.a whileHover={{ color: '#666' }} className="cursor-pointer transition">Shop</motion.a>
            <motion.a whileHover={{ color: '#666' }} className="cursor-pointer transition">About</motion.a>
            <motion.a whileHover={{ color: '#666' }} className="cursor-pointer transition">Contact</motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 to-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center z-10"
        >
          <h2 className="text-7xl md:text-8xl font-light mb-6 tracking-tight">
            Curated
            <br />
            <motion.span 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-gray-400"
            >
              Minimalism
            </motion.span>
          </h2>
          <p className="text-lg font-light text-gray-600 max-w-xl mx-auto mb-8">
            Transform your space with thoughtfully designed furniture pieces
          </p>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#000' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-black rounded-full text-sm font-light transition"
          >
            Explore Collection
          </motion.button>
        </motion.div>

        {/* Floating Shapes */}
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-200 to-transparent rounded-full opacity-30"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-purple-200 to-transparent rounded-full opacity-30"
        />
      </section>

      {/* Category Filter */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="flex gap-4 justify-center mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map(cat => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full text-sm font-light transition-all ${
                  activeCategory === cat.id
                    ? 'bg-black text-white'
                    : 'border border-gray-300 text-gray-700 hover:border-black'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProduct(product)}
                className="cursor-pointer group"
              >
                <motion.div
                  className={`${product.color} h-64 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-8xl">
                    {product.image}
                  </span>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center"
                  >
                    <p className="text-white font-light">View Details</p>
                  </motion.div>
                </motion.div>
                <h3 className="text-lg font-light mb-2">{product.name}</h3>
                <p className="text-gray-500 font-light">{product.price}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-light mb-6">Why Choose Us</h2>
            <p className="text-gray-600 font-light max-w-2xl mx-auto">
              Premium furniture designed for modern living. Sustainable, timeless, and elegant.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: '✨', title: 'Premium Quality', desc: 'Hand-selected materials and craftsmanship' },
              { icon: '🌱', title: 'Sustainable', desc: 'Eco-friendly and ethically sourced' },
              { icon: '🎨', title: 'Timeless Design', desc: 'Minimalist aesthetics that never fade' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-5xl mb-4"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-light mb-3">{item.title}</h3>
                <p className="text-gray-600 font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="bg-black text-white py-12 px-6"
      >
        <div className="max-w-7xl mx-auto text-center font-light">
          <p>© 2026 INTERIOR. All rights reserved.</p>
        </div>
      </motion.footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-lg p-8 max-w-md w-full"
          >
            <div className={`${selectedProduct.color} h-48 rounded-lg mb-6 flex items-center justify-center text-6xl`}>
              {selectedProduct.image}
            </div>
            <h2 className="text-2xl font-light mb-2">{selectedProduct.name}</h2>
            <p className="text-gray-600 mb-6">Beautifully crafted minimalist piece for modern interiors</p>
            <p className="text-xl font-light mb-6">{selectedProduct.price}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-black text-white py-3 rounded-lg font-light"
            >
              Add to Cart
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default InteriorWebsite;
