import React from 'react';
import { motion } from 'framer-motion';
import { RecommendedProduct } from '../../data/mockData';

interface ProductCardProps {
  product: RecommendedProduct;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      <div className="relative overflow-hidden h-56">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform transition duration-500"
          whileHover={{ scale: 1.05 }}
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm py-1 px-3 rounded-full">
          <span className="text-sm font-medium text-gray-900">{product.price.toFixed(2)} €</span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center mb-2">
          <span className="text-xs bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10 text-[#007BFF] px-2 py-1 rounded-full">
            {product.category}
          </span>
          <span className="ml-2 text-xs text-gray-500">
            {product.brand}
          </span>
        </div>
        
        <h3 className="font-semibold text-lg text-gray-800 mb-1">{product.name}</h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {product.benefits.map((benefit, idx) => (
            <span 
              key={idx} 
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
            >
              {benefit}
            </span>
          ))}
        </div>
        
        <motion.button 
          className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-2 px-4 rounded-lg font-medium"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Ajouter au panier
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
