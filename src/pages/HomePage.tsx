import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollAnimation from '../components/animation/ScrollAnimation';
import ProgressCircle from '../components/ui/ProgressCircle';
import ProductCard from '../components/ui/ProductCard';
import SkinTipCard from '../components/ui/SkinTipCard';
import SkinAnalysisResults from '../components/ui/SkinAnalysisResults';
import SkinTrendGraph from '../components/ui/SkinTrendGraph';
import { userSkinAnalysis, recommendedProducts, skinTips, skinHistory } from '../data/mockData';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 100]);

  const [isAppActive, setIsAppActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppActive(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      {/* Section Hero */}
      <motion.section 
        id="accueil"
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          opacity: heroOpacity,
          scale: heroScale,
          y: heroY
        }}
      >
        <div className="absolute inset-0 z-0">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <motion.div 
            className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-cover bg-center"
            style={{ filter: 'brightness(0.85)' }}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: [0.6, 0.05, 0.01, 0.9] }}
          />
        </div>

        <div className="container mx-auto px-4 z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Découvrez votre <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#007BFF] to-[#40E0D0]">peau</span> comme jamais auparavant
            </motion.h1>
            
            <motion.p 
              className="text-xl text-white/90 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Notre technologie d'intelligence artificielle analyse votre peau en profondeur et vous propose des recommandations sur mesure pour une peau éclatante de santé.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button 
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0px 0px 15px rgba(64, 224, 208, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                Analyser ma peau maintenant
              </motion.button>
              
              <motion.button 
                className="bg-white/20 backdrop-blur-sm text-white border border-white/30 font-medium py-3 px-8 rounded-full shadow-md hover:bg-white/30 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Découvrir comment ça marche
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ 
            y: [0, 10, 0],
          }}
          transition={{ 
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut" 
          }}
        >
          <svg 
            className="w-8 h-8 text-white"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.section>

      {/* Section Comment ça marche */}
      <section className="py-20 bg-white" id="analyse">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Comment fonctionne <span className="text-[#007BFF]">SkinAI</span> ?
            </h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Notre technologie d'analyse de la peau utilise l'intelligence artificielle de pointe pour vous offrir une évaluation précise et personnalisée.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "1. Prenez une photo",
                description: "Capturez simplement une photo claire de votre visage avec votre smartphone.",
                icon: (
                  <svg className="w-12 h-12 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )
              },
              {
                title: "2. L'IA analyse votre peau",
                description: "Notre algorithme avancé évalue avec précision 7 paramètres clés de votre peau.",
                icon: (
                  <svg className="w-12 h-12 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                )
              },
              {
                title: "3. Recevez des recommandations",
                description: "Obtenez des conseils personnalisés et des produits adaptés à vos besoins spécifiques.",
                icon: (
                  <svg className="w-12 h-12 text-[#007BFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              }
            ].map((step, index) => (
              <ScrollAnimation key={index} direction="up" delay={index * 0.2}>
                <div className="bg-gray-50 p-8 rounded-xl flex flex-col items-center text-center">
                  <motion.div 
                    className="bg-blue-50 p-4 rounded-full mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {step.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Section de Résultats d'Analyse */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50" id="recommandations">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Vos résultats d'analyse
            </h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Découvrez comment se porte votre peau et ce que vous pouvez faire pour l'améliorer.
            </p>
          </ScrollAnimation>

          <div className="max-w-5xl mx-auto">
            <SkinAnalysisResults analysisData={userSkinAnalysis} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <ScrollAnimation direction="left">
                <SkinTrendGraph 
                  historyData={skinHistory} 
                  metricKey="overall" 
                  color="#007BFF" 
                />
              </ScrollAnimation>
              
              <ScrollAnimation direction="right">
                <SkinTrendGraph 
                  historyData={skinHistory} 
                  metricKey="hydration" 
                  color="#40E0D0" 
                />
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* Section de Produits Recommandés */}
      <section className="py-20 bg-white" id="produits">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Produits recommandés pour vous
            </h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Découvrez notre sélection de produits parfaitement adaptés à votre type de peau et à ses besoins spécifiques.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-10">
            {recommendedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section de Conseils pour la peau */}
      <section className="py-20 bg-gray-50" id="suivi">
        <div className="container mx-auto px-4">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Conseils pour votre routine quotidienne
            </h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Pour des résultats optimaux, suivez ces conseils personnalisés basés sur l'analyse de votre peau.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {skinTips.map((tip, index) => (
              <SkinTipCard key={tip.id} tip={tip} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 bg-white" id="apropos">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <motion.div 
              className="absolute -right-20 -bottom-20 w-64 h-64 bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{
                repeat: Infinity,
                duration: 8,
                ease: "easeInOut"
              }}
            />

            <motion.div 
              className="absolute -left-20 -top-20 w-64 h-64 bg-gradient-to-r from-[#40E0D0]/20 to-[#007BFF]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.7, 0.5]
              }}
              transition={{
                repeat: Infinity,
                duration: 10,
                ease: "easeInOut"
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <ScrollAnimation>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Commencez votre voyage vers une peau plus saine aujourd'hui
                </h2>
                <p className="text-lg text-gray-700 mb-8">
                  Rejoignez des milliers d'utilisateurs qui ont transformé leur routine de soins grâce à SkinAI. Votre première analyse est offerte !
                </p>
                <motion.button
                  className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05, boxShadow: '0px 0px 15px rgba(64, 224, 208, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Essayer gratuitement
                </motion.button>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
