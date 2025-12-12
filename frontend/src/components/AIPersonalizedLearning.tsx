import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface PersonalizedLearningData {
  studentId?: string;
  studentName?: string;
  currentCourses: Array<{
    courseId: string;
    courseName: string;
    currentScore: number;
    engagementLevel: number;
  }>;
  completedCourses: Array<{
    courseId: string;
    courseName: string;
    finalScore: number;
    completionDate: string;
  }>;
  learningPreferences: Array<string>;
  strengths: Array<string>;
  areasForImprovement: Array<string>;
  [key: string]: any;
}

interface AIPersonalizedLearningProps {
  personalizedData: PersonalizedLearningData;
}

const AIPersonalizedLearning: React.FC<AIPersonalizedLearningProps> = ({ 
  personalizedData 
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
      
      // Add personalized learning context to the data
      const personalizationData = {
        ...personalizedData,
        analysisType: 'personalized_learning',
        requestType: 'learning_recommendations'
      };
      
      const aiRecommendations = await generateInsights(personalizationData);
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
      title="AI Personalized Learning" 
      actions={
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={generateRecommendationsHandler}
          disabled={isLoading}
        >
          {isLoading ? 'Generating...' : 'Refresh Recommendations'}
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
            Generating personalized learning recommendations with AI...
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
            Personalized Recommendations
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

export default AIPersonalizedLearning;