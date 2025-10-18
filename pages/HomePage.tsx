import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import productsData from '../data/products.json';
import { ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const featured = productsData.filter(p => p.featured).slice(0, 6);
    setFeaturedProducts(featured);
  }, []);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <motion.section
        className="text-center py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-extrabold text-brand-text mb-4"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Crafting Worlds in Miniature
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-brand-text-secondary max-w-3xl mx-auto mb-8"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Precision, passion, and perfection in every model we create.
        </motion.p>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-accent text-white font-bold text-lg py-3 px-8 rounded-full shadow-lg hover:bg-blue-600 transition-transform transform hover:scale-105"
          >
            Explore Our Models <ArrowRight />
          </Link>
        </motion.div>
      </motion.section>

      {/* About Us Section */}
      <section className="text-center max-w-4xl mx-auto">
         <h2 className="text-4xl font-bold text-brand-text mb-6">About Modely</h2>
         <p className="text-brand-text-secondary leading-relaxed">
           At Modely, we believe that a model is more than just a miniature representation; it's a story captured in three dimensions. With decades of combined experience, our team of master craftsmen uses a blend of traditional techniques and cutting-edge technology to bring intricate designs to life. From architectural marvels to fantasy creations, each project is a testament to our dedication to quality and detail.
         </p>
      </section>

      {/* Featured Products Section */}
      <section>
        <h2 className="text-4xl font-bold text-brand-text text-center mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} />
          ))}
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={handleCloseModal} />
    </div>
  );
};

export default HomePage;