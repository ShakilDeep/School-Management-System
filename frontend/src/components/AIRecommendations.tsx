import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface RecommendationData {
  studentCount: number;
  teacherCount: number;
  attendanceRate: number;
  feeCollection: number;
  examPerformance: number;
  facilities: Array<string>;
  challenges: Array<string>;
  [key: string]: any;
}

interface AIRecommendationsProps {
  recommendationData: RecommendationData;
}

const AIRecommendations: React.FC<AIRecommendationsProps> = ({ 
  recommendationData 
}) => {
  const [recommendations, setRecommendations] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { generateInsights } = useAI();

  /**
   * Generate AI recommendations when component mounts or data changes
   */
  useEffect(() => {
    generateRecommendationsHandler();
  }, []);

  /**
   * Handler for generating AI recommendations
   */
  const generateRecommendationsHandler = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Add recommendation context to the data
      const recommendationRequest = {
        ...recommendationData,
        analysisType: 'recommendations',
        requestType: 'strategic_recommendations'
      };
      
      const aiRecommendations = await generateInsights(recommendationRequest);
      setRecommendations(aiRecommendations);
    } catch (err) {
      console.error('Error generating AI recommendations:', err);
      setError('Failed to generate recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card 
      title="AI Strategic Recommendations" 
      actions={
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={generateRecommendationsHandler}
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Refresh Recommendations'}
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
            Generating strategic recommendations with AI...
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
            onClick={generateRecommendationsHandler}
            style={{ marginTop: '12px' }}
          >
            Try Again
          </Button>
        </div>
      ) : (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#F0FDF4', 
          borderRadius: '8px',
          border: '1px solid #BBF7D0'
        }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            color: '#15803D', 
            fontWeight: 600,
            fontSize: '16px'
          }}>
            Strategic Recommendations
          </h4>
          <div style={{ 
            margin: 0, 
            color: '#374151', 
            lineHeight: '1.6',
            fontSize: '14px'
          }}>
            {recommendations.split('\n').map((paragraph, index) => (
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

export default AIRecommendations;