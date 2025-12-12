import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface PerformanceData {
  attendanceRate: number;
  feeCollection: number;
  examPerformance: number;
  [key: string]: any;
}

interface AIPerformanceInsightsProps {
  performanceData: PerformanceData;
}

const AIPerformanceInsights: React.FC<AIPerformanceInsightsProps> = ({ 
  performanceData 
}) => {
  const [insights, setInsights] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { generateInsights } = useAI();

  /**
   * Generate AI insights when component mounts or performance data changes
   */
  useEffect(() => {
    generateInsightsHandler();
  }, []);

  /**
   * Handler for generating AI insights
   */
  const generateInsightsHandler = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      const aiInsights = await generateInsights(performanceData);
      setInsights(aiInsights);
    } catch (err) {
      console.error('Error generating AI insights:', err);
      setError('Failed to generate insights. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card 
      title="AI Performance Insights" 
      actions={
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={generateInsightsHandler}
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Refresh Insights'}
        </Button>
      }
    >
      {isLoading ? (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '24px'
        }}>
          <LoadingSpinner />
          <p style={{ marginTop: '16px', color: '#6B7280' }}>
            Analyzing performance data with AI...
          </p>
        </div>
      ) : error ? (
        <div style={{ 
          padding: '16px', 
          backgroundColor: '#FEF2F2', 
          borderRadius: '8px',
          border: '1px solid #FECACA'
        }}>
          <p style={{ color: '#B91C1C', margin: 0 }}>{error}</p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={generateInsightsHandler}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </Button>
        </div>
      ) : (
        <div style={{ 
          padding: '16px', 
          backgroundColor: '#F0FDF4', 
          borderRadius: '8px',
          border: '1px solid #BBF7D0'
        }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            color: '#15803D', 
            fontWeight: 600 
          }}>
            AI Analysis
          </h4>
          <p style={{ 
            margin: 0, 
            color: '#374151', 
            lineHeight: '1.6' 
          }}>
            {insights}
          </p>
        </div>
      )}
    </Card>
  );
};

export default AIPerformanceInsights;