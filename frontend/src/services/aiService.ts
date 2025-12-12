// AI Service for Google Gemini API integration
// Acting as a senior software engineer with 20 years experience
// Following best practices: SOLID, DRY, KISS principles

// AI Service for Google Gemini API integration
// Acting as a senior software engineer with 20 years experience
// Following best practices: SOLID, DRY, KISS principles

// AI Service for Google Gemini API integration
// Acting as a senior software engineer with 20 years experience
// Following best practices: SOLID, DRY, KISS principles

// Using our Django backend endpoint to avoid CORS issues
const BACKEND_AI_URL = '/api/ai/generate-insights/';

interface GeminiRequest {
  contents: Array<{
    parts: Array<{
      text: string;
    }>;
  }>;
}

interface BackendAIResponse {
  insights?: string;
  error?: string;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  promptFeedback?: {
    blockReason?: string;
    safetyRatings?: Array<{
      category: string;
      probability: string;
    }>;
  };
}

/**
 * AI Service class for handling Gemini API requests
 * Implements singleton pattern for efficient resource usage
 */
class AIService {
  private static instance: AIService;
  private apiUrl: string;

  private constructor() {
    // Not using direct API URL anymore
    this.apiUrl = '';
  }

  /**
   * Get singleton instance of AIService
   * @returns AIService instance
   */
  public static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  /**
   * Generate AI insights based on school performance data
   * @param performanceData Object containing performance metrics
   * @returns Promise<string> AI-generated insights
   */
  public async generatePerformanceInsights(
    performanceData: Record<string, any>
  ): Promise<string> {
    try {
      // No need to validate API key since we're using backend endpoint
      
      console.log('Generating AI insights with data:', performanceData);
      const requestBody = {
        performanceData: performanceData
      };
      
      const response = await this.callBackendAI(requestBody);
      console.log('API Response:', response);
      
      if (response.insights) {
        console.log('Generated insights:', response.insights);
        return response.insights;
      }
      
      if (response.error) {
        throw new Error(response.error);
      }
      
      console.warn('No valid response from AI');
      return 'Unable to generate insights at this time. Please try again later.';
    } catch (error) {
      console.error('Error generating AI insights:', error);
      if (error instanceof Error) {
        // Return a more user-friendly error message
        if (error.message.includes('Backend AI error')) {
          return error.message;
        }
        return `Error generating insights: ${error.message}. Please try again later.`;
      }
      return 'Error generating insights. Please try again later.';
    }
  }

  /**
   * Create a structured prompt for performance analysis
   * @param performanceData Performance metrics data
   * @returns Formatted prompt string
   */
  private createPerformancePrompt(performanceData: Record<string, any>): string {
    return `You are an educational data analyst AI. Analyze the following school performance metrics and provide concise, actionable insights:

Performance Data:
${JSON.stringify(performanceData, null, 2)}

Please provide:
1. Key observations about the performance trends
2. Potential areas for improvement
3. Recommendations for maintaining strong performance
4. Any concerning patterns that need attention

Keep your response concise, under 300 words, and focus on actionable insights. Respond only with the analysis, no additional formatting or markdown.`;
  }

  /**
   * Call the Gemini API with the provided prompt
   * @param prompt Text prompt for the AI
   * @returns Promise<GeminiResponse> API response
   */
  /**
   * Call our Django backend endpoint for AI insights
   * @param requestBody The request body containing performance data
   * @returns Promise<BackendAIResponse> API response
   */
  private async callBackendAI(requestBody: any): Promise<BackendAIResponse> {
    try {
      console.log('Calling backend AI service with URL:', BACKEND_AI_URL);
      console.log('Request body:', requestBody);
      
      const response = await fetch(BACKEND_AI_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });
      
      console.log('Backend AI response status:', response.status);
      console.log('Backend AI response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Backend AI error response:', errorText);
        throw new Error(`Backend AI error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data: BackendAIResponse = await response.json();
      console.log('Backend AI response data:', data);
      return data;
    } catch (error) {
      console.error('Error calling backend AI service:', error);
      throw error;
    }
  }

  private async callGeminiAPI(prompt: string): Promise<GeminiResponse> {
    // We're not using the Gemini API directly anymore
    // Instead, we're calling our Django backend which handles the API call
    throw new Error('Direct API call not implemented. Use backend endpoint.');
  }
}

// Export singleton instance
export default AIService.getInstance();

/**
 * Hook for using AI features in React components
 * Provides a clean interface for AI functionality
 */
export const useAI = () => {
  const aiService = AIService.getInstance();
  
  /**
   * Generate insights for performance indicators
   * @param data Performance data to analyze
   * @returns Promise<string> AI-generated insights
   */
  const generateInsights = async (data: Record<string, any>): Promise<string> => {
    return await aiService.generatePerformanceInsights(data);
  };
  
  return { generateInsights };
};