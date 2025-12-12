import React, { useState } from 'react';
import { useAI } from '../services/aiService';

const AITestComponent: React.FC = () => {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { generateInsights } = useAI();

  const testData = {
    attendanceRate: 92,
    feeCollection: 95,
    examPerformance: 88,
    timestamp: new Date().toISOString(),
    analysisType: 'test'
  };

  const handleTest = async () => {
    setLoading(true);
    setResult('');
    
    try {
      console.log('Sending test data to AI service:', testData);
      const insights = await generateInsights(testData);
      console.log('Received insights:', insights);
      setResult(insights);
    } catch (error) {
      console.error('Error in AI test:', error);
      setResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h3>AI Test Component</h3>
      <button onClick={handleTest} disabled={loading}>
        {loading ? 'Testing...' : 'Test AI Service'}
      </button>
      <div style={{ marginTop: '20px' }}>
        <h4>Result:</h4>
        <pre style={{ 
          backgroundColor: '#f5f5f5', 
          padding: '10px', 
          whiteSpace: 'pre-wrap',
          maxHeight: '300px',
          overflow: 'auto'
        }}>
          {result || 'No result yet'}
        </pre>
      </div>
    </div>
  );
};

export default AITestComponent;