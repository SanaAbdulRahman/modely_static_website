
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const whatsappNumber = "+1234567890";
  const message = encodeURIComponent(`Hi, I'm interested in the ${product.name}. Please share more details.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.div
      className="bg-brand-secondary rounded-lg overflow-hidden shadow-lg shadow-black/30 flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, y:-5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.2)" }}
    >
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-text mb-2">{product.name}</h3>
        <p className="text-brand-text-secondary text-sm flex-grow mb-4">{product.description}</p>
        <div className="mt-auto flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300"
          >
            Enquire Now
          </a>
          <button
            onClick={() => onViewDetails(product)}
            className="flex-1 bg-brand-accent hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
