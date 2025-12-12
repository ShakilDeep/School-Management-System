import React, { useState, useEffect } from 'react';
import { useAI } from '../services/aiService';
import Card from './Card';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';

interface MaintenanceData {
  maintenanceIssues: Array<{
    roomId: string;
    issueType: string;
    severity: 'low' | 'medium' | 'high';
    reportedDate: string;
    estimatedResolution: string;
  }>;
  preventiveMaintenance: Array<{
    area: string;
    nextScheduledDate: string;
    recommendedActions: Array<string>;
  }>;
  resourceAllocation: {
    staffNeeded: number;
    budgetRequired: number;
    priorityTasks: number;
  };
  seasonalPatterns: {
    peakMaintenanceMonths: Array<string>;
    commonIssueTypes: Array<string>;
    resourcePlanning: string;
  };
  [key: string]: any;
}

interface AIHostelMaintenanceProps {
  maintenanceData: MaintenanceData;
}

const AIHostelMaintenance: React.FC<AIHostelMaintenanceProps> = ({ 
  maintenanceData 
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
      
      // Add maintenance context to the data
      const maintenanceRequest = {
        ...maintenanceData,
        analysisType: 'hostel_maintenance',
        requestType: 'facility_optimization'
      };
      
      const aiRecommendations = await generateInsights(maintenanceRequest);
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
      title="AI Maintenance Optimization" 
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
            Generating maintenance recommendations with AI...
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
            Maintenance Optimization Recommendations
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

export default AIHostelMaintenance;