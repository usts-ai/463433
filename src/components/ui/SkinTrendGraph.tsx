import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SkinAnalysisResult } from '../../data/mockData';

interface SkinTrendGraphProps {
  historyData: SkinAnalysisResult[];
  metricKey: 'hydration' | 'sebum' | 'elasticity' | 'pigmentation' | 'texture' | 'sensitivity' | 'overall';
  color?: string;
}

const SkinTrendGraph: React.FC<SkinTrendGraphProps> = ({
  historyData,
  metricKey,
  color = '#007BFF'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Formatter les dates pour l'affichage
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  // Récupérer les valeurs et les dates formatées
  const dates = historyData.map((item) => formatDate(item.timestamp)).reverse();
  const values = historyData.map((item) => item[metricKey] as number).reverse();
  
  const maxValue = Math.max(...values) + 5; // 5 de marge pour l'affichage
  const minValue = Math.max(0, Math.min(...values) - 5); // Au moins 0, avec marge

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const parentWidth = canvas.parentElement?.clientWidth || 500;
    const parentHeight = canvas.parentElement?.clientHeight || 200;
    
    // Set canvas size to match parent
    canvas.width = parentWidth;
    canvas.height = parentHeight;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Scale values to canvas height
    const scaleY = (value: number) => {
      const range = maxValue - minValue;
      const heightRatio = (value - minValue) / range;
      return canvas.height - (heightRatio * (canvas.height - 40)) - 20; // 20px margin top/bottom
    };
    
    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    const gridStep = Math.ceil((maxValue - minValue) / 5);
    for (let i = minValue; i <= maxValue; i += gridStep) {
      const y = scaleY(i);
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(canvas.width - 20, y);
      ctx.stroke();
      
      // Draw value labels
      ctx.fillStyle = '#888888';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(i.toString(), 35, y + 4);
    }
    
    // Draw line
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    
    // Calculate spacing between points
    const spacing = (canvas.width - 60) / (values.length - 1);
    
    values.forEach((value, index) => {
      const x = 40 + (spacing * index);
      const y = scaleY(value);
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      
      // Draw date labels
      ctx.fillStyle = '#888888';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(dates[index], x, canvas.height - 5);
    });
    
    ctx.stroke();
    
    // Draw points
    values.forEach((value, index) => {
      const x = 40 + (spacing * index);
      const y = scaleY(value);
      
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.stroke();
    });
  }, [historyData, metricKey, color, maxValue, minValue]);
  
  return (
    <motion.div 
      className="relative w-full h-64 bg-white rounded-lg p-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 capitalize">
          {metricKey === 'overall' ? 'Score global' : metricKey}
        </h3>
        <p className="text-sm text-gray-500">Évolution sur les {historyData.length} dernières analyses</p>
      </div>
      <div className="w-full h-44 relative">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
    </motion.div>
  );
};

export default SkinTrendGraph;
