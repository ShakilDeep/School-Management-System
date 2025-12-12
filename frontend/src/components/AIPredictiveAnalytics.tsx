import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface PredictiveData {
  currentAttendance: number;
  currentFeeCollection: number;
  currentExamPerformance: number;
  historicalData: Array<{
    month: string;
    attendance: number;
    fees: number;
    performance: number;
  }>;
  [key: string]: any;
}

interface AIPredictiveAnalyticsProps {
  predictiveData: PredictiveData;
}

const AIPredictiveAnalytics: React.FC<AIPredictiveAnalyticsProps> = ({ 
  predictiveData 
}) => {
  const [predictions, setPredictions] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { generateInsights } = useAI();

  /**
   * Generate AI predictions when component mounts or data changes
   */
  useEffect(() => {
    generatePredictionsHandler();
  }, []);

  /**
   * Handler for generating AI predictions
   */
  const generatePredictionsHandler = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Add prediction context to the data
      const predictionData = {
        ...predictiveData,
        analysisType: 'predictive',
        requestType: 'predictions'
      };
      
      const aiPredictions = await generateInsights(predictionData);
      setPredictions(aiPredictions);
    } catch (err) {
      console.error('Error generating AI predictions:', err);
      setError('Failed to generate predictions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card 
      title="AI Predictive Analytics" 
      actions={
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={generatePredictionsHandler}
          disabled={isLoading}
        >
          {isLoading ? 'Predicting...' : 'Refresh Predictions'}
        </Button>
      }
    >
      {isLoading ? (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '32px'
        }}>
          <LoadingSpinner size="md" color="#4f46e5" />
          <p style={{ marginTop: '16px', color: '#6B7280', fontSize: '14px' }}>
            Generating predictions with AI...
          </p>
        </div>
      ) : error ? (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#FEF2F2', 
          borderRadius: '8px',
          border: '1px solid #FECACA'
        }}>
          <p style={{ color: '#B91C1C', margin: 0, fontSize: '14px' }}>{error}</p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={generatePredictionsHandler}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </Button>
        </div>
      ) : (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#EFF6FF', 
          borderRadius: '8px',
          border: '1px solid #BFDBFE'
        }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            color: '#1D4ED8', 
            fontWeight: 600,
            fontSize: '16px'
          }}>
            AI Predictions
          </h4>
          <div style={{ 
            margin: 0, 
            color: '#374151', 
            lineHeight: '1.6',
            fontSize: '14px'
          }}>
            {predictions.split('\n').map((paragraph, index) => (
              <p key={index} style={{ margin: '8px 0' }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default AIPredictiveAnalytics;