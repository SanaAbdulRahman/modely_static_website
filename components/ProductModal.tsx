import React from 'react';
// FIX: Import `Variants` type to correctly type the animation variants.
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { X } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const whatsappNumber = "+1234567890";
  const message = encodeURIComponent(`Hi, I'm interested in the ${product.name}. Please share more details.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2, ease: "easeIn" } },
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
          onClick={onClose}
        >
          <motion.div
            className="bg-brand-secondary rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden"
            variants={modalVariants}
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={product.imageUrl} alt={product.name} className="w-full md:w-1/2 h-64 md:h-auto object-cover" />
            <div className="relative p-8 flex flex-col flex-grow overflow-y-auto">
              <button onClick={onClose} className="absolute top-4 right-4 text-brand-text-secondary hover:text-brand-text">
                <X size={28} />
              </button>
              <h2 className="text-3xl font-bold text-brand-text mb-4">{product.name}</h2>
              <p className="text-brand-text-secondary mb-2"><strong>Category:</strong> {product.category}</p>
              <p className="text-brand-text-secondary mb-4"><strong>Price:</strong> ${product.price.toLocaleString()}</p>
              <p className="text-brand-text flex-grow mb-6">{product.fullDescription}</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full text-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors duration-300"
              >
                Contact via WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
