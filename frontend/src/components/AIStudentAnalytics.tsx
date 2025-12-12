import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface StudentData {
  totalStudents: number;
  averageAttendance: number;
  averagePerformance: number;
  gradeDistribution: Array<{
    grade: string;
    count: number;
    averageScore: number;
  }>;
  atRiskStudents: number;
  highAchievers: number;
  genderDistribution: {
    male: number;
    female: number;
    other: number;
  };
  [key: string]: any;
}

interface AIStudentAnalyticsProps {
  studentData: StudentData;
}

const AIStudentAnalytics: React.FC<AIStudentAnalyticsProps> = ({ 
  studentData 
}) => {
  const [insights, setInsights] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const { generateInsights } = useAI();

  /**
   * Generate AI insights when component mounts or student data changes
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
      
      // Add student analytics context to the data
      const analyticsData = {
        ...studentData,
        analysisType: 'student_analytics',
        requestType: 'student_performance'
      };
      
      const aiInsights = await generateInsights(analyticsData);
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
      title="AI Student Analytics" 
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
          padding: '32px'
        }}>
          <LoadingSpinner size="md" color="#4f46e5" />
          <p style={{ marginTop: '16px', color: '#6B7280', fontSize: '14px' }}>
            Analyzing student data with AI...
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
            onClick={generateInsightsHandler}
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
            Student Performance Insights
          </h4>
          <div style={{ 
            margin: 0, 
            color: '#374151', 
            lineHeight: '1.6',
            fontSize: '14px'
          }}>
            {insights.split('\n').map((paragraph, index) => (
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

export default AIStudentAnalytics;