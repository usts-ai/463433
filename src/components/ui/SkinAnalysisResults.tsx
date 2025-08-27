import React from 'react';
import { motion } from 'framer-motion';
import ProgressCircle from './ProgressCircle';
import { SkinAnalysisResult } from '../../data/mockData';

interface SkinAnalysisResultsProps {
  analysisData: SkinAnalysisResult;
}

const SkinAnalysisResults: React.FC<SkinAnalysisResultsProps> = ({ analysisData }) => {
  const metrics = [
    { key: 'hydration', label: 'Hydratation', value: analysisData.hydration },
    { key: 'sebum', label: 'Sébum', value: analysisData.sebum },
    { key: 'elasticity', label: 'Élasticité', value: analysisData.elasticity },
    { key: 'pigmentation', label: 'Pigmentation', value: analysisData.pigmentation },
    { key: 'texture', label: 'Texture', value: analysisData.texture },
    { key: 'sensitivity', label: 'Sensibilité', value: analysisData.sensitivity },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6 md:p-8"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8 pb-6 border-b border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Résultats de votre analyse</h2>
            <p className="text-gray-500">Analysé le {formatDate(analysisData.timestamp)}</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
            <span className="font-medium">Type de peau: {analysisData.type}</span>
          </div>
        </div>

        <div className="flex justify-center mb-6">
          <ProgressCircle 
            percentage={analysisData.overall} 
            size={160} 
            label="Score global" 
            className="mx-auto"
          />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-gray-800 mb-6">Indicateurs détaillés</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <motion.div 
            key={metric.key}
            className="bg-gray-50 rounded-lg p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium text-gray-700">{metric.label}</h4>
              <span className={`px-2 py-1 rounded text-sm font-medium ${
                metric.value >= 80 ? 'bg-green-100 text-green-800' :
                metric.value >= 60 ? 'bg-blue-100 text-blue-800' :
                metric.value >= 40 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {
                  metric.value >= 80 ? 'Excellent' :
                  metric.value >= 60 ? 'Bon' :
                  metric.value >= 40 ? 'Moyen' : 'Faible'
                }
              </span>
            </div>
            
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block text-gray-600">
                    Score: {metric.value}/100
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                <motion.div 
                  style={{ width: `${metric.value}%` }}
                  className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                    metric.value >= 80 ? 'bg-green-500' :
                    metric.value >= 60 ? 'bg-blue-500' :
                    metric.value >= 40 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                />
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mt-2">
              {
                metric.value >= 80 ? 'État optimal. Continuez vos soins actuels.' :
                metric.value >= 60 ? 'Bon état, légère amélioration possible.' :
                metric.value >= 40 ? 'Amélioration modérée recommandée.' :
                'Attention particulière requise.'
              }
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkinAnalysisResults;
