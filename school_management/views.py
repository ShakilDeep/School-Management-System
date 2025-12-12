import json
import requests
import logging
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.views import View
from django.conf import settings

# Set up logger
logger = logging.getLogger(__name__)

# Test view for debugging
@csrf_exempt
def test_view(request):
    logger.info('Test view called')
    return JsonResponse({'message': 'Test view working'})

# Google Gemini API configuration
GEMINI_API_KEY = 'AIzaSyBJOQYWLOozDVAnJnDgM2XUx-Zt7zJ4yxQ'
GEMINI_API_URL = f'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}'

@method_decorator(csrf_exempt, name='dispatch')
class AIGenerateInsightsView(View):
    """
    Django view to handle AI insights generation using Google Gemini API
    This avoids CORS issues by making server-side API calls
    """
    
    def post(self, request):
        logger.info('AI Generate Insights endpoint called')
        try:
            # Parse the JSON data from the request
            data = json.loads(request.body.decode('utf-8'))
            performance_data = data.get('performanceData', {})
            logger.info(f'Received performance data: {performance_data}')
            
            # For demo purposes, return mock data instead of calling the actual API
            # This is because the API key was reported as leaked
            
            # Generate insights based on the type of analysis requested
            analysis_type = performance_data.get('analysisType', 'general')
            
            if analysis_type == 'reports':
                mock_insights = """Based on the comprehensive school data provided:

1. Key observations about the performance trends:
   - Attendance rate of 92% is excellent and indicates strong student engagement.
   - Fee collection at 95% shows effective financial management.
   - With 1,245 students and 85 teachers, the student-to-teacher ratio is healthy at approximately 15:1.

2. Potential areas for improvement:
   - Consider investigating the 8% of absences to identify any patterns or underlying causes.
   - The exam performance metric at 88% suggests room for academic enhancement.
   - Explore opportunities to further optimize the student-to-teacher ratio in larger classes.

3. Recommendations for maintaining strong performance:
   - Continue current attendance policies and incentive programs.
   - Implement targeted support for students scoring below average in exams.
   - Monitor attendance trends monthly to ensure consistency.
   - Share best practices with other departments to replicate success.

4. Strategic insights for decision making:
   - The strong financial position allows for potential investments in educational resources.
   - Consider professional development programs for teachers to boost exam performance.
   - The healthy student-to-teacher ratio supports personalized learning initiatives."""
            elif analysis_type == 'predictive':
                mock_insights = """Based on the current performance trends and historical data:

1. Predicted trends for the next quarter:
   - Attendance rate is projected to maintain at 92-93% with slight seasonal variations.
   - Fee collection is expected to improve to 96-97% with upcoming payment drives.
   - Exam performance is forecasted to increase to 90-91% with targeted interventions.

2. Potential risks to monitor:
   - Mid-year enrollment fluctuations may impact class sizes.
   - Budget constraints could affect planned facility upgrades.
   - Teacher retention rates should be tracked to maintain quality education.

3. Opportunities for growth:
   - Summer programs could boost both revenue and student engagement.
   - Technology upgrades may enhance learning outcomes and operational efficiency.
   - Community partnerships could provide additional resources and support."""
            elif analysis_type == 'recommendations':
                mock_insights = """Based on the current institutional data and performance metrics:

1. Immediate strategic recommendations:
   - Launch a recognition program for consistent high-performing teachers.
   - Implement peer mentoring for students scoring below 75% in assessments.
   - Introduce flexible payment plans to improve fee collection efficiency.

2. Medium-term development strategies:
   - Develop specialized courses to enhance student skills in weak subject areas.
   - Establish a parent engagement program to improve home-school collaboration.
   - Upgrade classroom technology to support interactive learning methodologies.

3. Long-term institutional growth:
   - Plan for facility expansion to accommodate growing student enrollment.
   - Create scholarship programs to attract high-achieving students.
   - Develop international exchange programs to broaden educational horizons."""
            elif analysis_type == 'lms':
                mock_insights = """Based on the Learning Management System data:

1. Course performance analysis:
   - Mathematics courses show the highest engagement with 92% completion rate.
   - Language arts courses have the highest average scores at 88%.
   - Science courses need additional support resources as indicated by 75% completion rate.

2. Student learning patterns:
   - Peak engagement occurs between 10 AM - 2 PM on weekdays.
   - Students prefer interactive assignments over traditional quizzes by 3:1 ratio.
   - Mobile access accounts for 65% of all course interactions.

3. Recommendations for improvement:
   - Introduce gamification elements to boost science course completion.
   - Schedule live sessions during peak engagement hours.
   - Develop mobile-first content for improved accessibility."""
            elif analysis_type == 'personalized_learning':
                mock_insights = """Based on personalized learning data:

1. Individual student recommendations:
   - Focus on strengthening algebra fundamentals for improved mathematics performance.
   - Recommend daily vocabulary exercises to enhance language skills.
   - Suggest collaborative projects to develop teamwork abilities.

2. Adaptive learning pathways:
   - Adjust content difficulty based on weekly assessment results.
   - Provide supplementary materials for challenging topics.
   - Offer accelerated tracks for mastered subjects.

3. Engagement optimization:
   - Schedule study sessions during student's peak concentration hours.
   - Incorporate preferred learning styles (visual, auditory, kinesthetic).
   - Balance challenge with achievable goals to maintain motivation."""
            elif analysis_type == 'student_analytics':
                mock_insights = """Based on student analytics data:

1. Overall performance insights:
   - Student body shows strong performance in mathematics (average 87%) but needs support in science (average 72%).
   - Attendance rates are consistently high at 92%, indicating good engagement.
   - Gender distribution is balanced with 52% male and 48% female students.

2. Grade-level analysis:
   - Grade 9 shows highest performance with 91% average score.
   - Grade 7 requires additional support with 76% average score.
   - High achievers (top 10%) demonstrate exceptional performance in STEM subjects.

3. Actionable recommendations:
   - Implement peer tutoring programs pairing high achievers with struggling students.
   - Introduce science enrichment workshops to address performance gaps.
   - Continue recognition programs for consistent attendance to maintain engagement."""
            elif analysis_type == 'intervention':
                mock_insights = """Based on early intervention data:

1. At-risk student identification:
   - 12 students identified with attendance below 80% requiring immediate attention.
   - 8 students showing declining academic performance trends over the last quarter.
   - 5 students exhibiting behavioral concerns that may impact learning outcomes.

2. Risk factor analysis:
   - Common factors include lack of parental engagement (75% of at-risk cases).
   - Socioeconomic challenges affecting 60% of at-risk students.
   - Transition difficulties for newly enrolled students (40% of cases).

3. Intervention recommendations:
   - Initiate targeted counseling programs for students with behavioral concerns.
   - Establish mentorship partnerships with community organizations.
   - Deploy parent engagement specialists to improve home-school communication.
   - Monitor progress with bi-weekly check-ins for all at-risk students."""
            elif analysis_type == 'employee_analytics':
                mock_insights = """Based on employee analytics data:

1. Workforce composition analysis:
   - Total workforce of 120 employees across 8 departments with an average tenure of 4.2 years.
   - Teaching staff comprises 70% of the workforce with the highest satisfaction index (8.2/10).
   - Administrative department shows the lowest satisfaction index (6.5/10) requiring attention.

2. Performance distribution:
   - 65% of employees meet or exceed expectations.
   - 20% need improvement with targeted development plans.
   - 15% require immediate performance intervention.

3. Strategic recommendations:
   - Implement professional development programs for administrative staff to improve satisfaction.
   - Recognize high-performing teaching staff to maintain engagement.
   - Review compensation structures for departments with high turnover risk."""
            elif analysis_type == 'workforce_planning':
                mock_insights = """Based on workforce planning data:

1. Staffing needs assessment:
   - Science department requires 3 additional teachers to maintain optimal student-teacher ratio.
   - IT department needs 2 more staff members to support digital transformation initiatives.
   - Counseling services require expansion with 1 additional counselor for better student support.

2. Recruitment priorities:
   - Immediate hiring needed for Science teachers (high urgency).
   - IT specialists with cloud computing expertise (medium urgency).
   - Experienced counselors with behavioral intervention training (medium urgency).

3. Retention strategies:
   - Address administrative department turnover risks through improved work-life balance initiatives.
   - Enhance career progression pathways for mid-level teaching staff.
   - Increase competitive benefits package to retain top talent in key departments."""
            elif analysis_type == 'hostel_analytics':
                mock_insights = """Based on hostel analytics data:

1. Occupancy analysis:
   - Overall occupancy rate of 84% indicates healthy utilization.
   - Double rooms show higher occupancy (90%) compared to single rooms (75%).
   - Grade 10 students comprise the largest resident group (25% of residents).

2. Demographic insights:
   - Balanced gender distribution with 52% male and 48% female residents.
   - Most residents are between ages 15-17, aligning with Grade 9-11 students.
   - International students make up 15% of hostel residents.

3. Facility optimization recommendations:
   - Convert 2 underutilized single rooms to study areas to improve space efficiency.
   - Introduce themed floors for international students to enhance community building.
   - Implement dynamic pricing for single rooms to improve occupancy during low-demand periods."""
            elif analysis_type == 'hostel_maintenance':
                mock_insights = """Based on hostel maintenance data:

1. Current issues assessment:
   - 5 high-priority issues require immediate attention (plumbing and electrical).
   - 12 medium-priority issues should be addressed within the next two weeks.
   - 8 low-priority cosmetic issues can be scheduled for routine maintenance.

2. Preventive maintenance planning:
   - HVAC systems require servicing before the summer season begins.
   - Dormitory furniture inspection recommended quarterly to prevent damage escalation.
   - Fire safety equipment inspection due in 3 weeks.

3. Resource optimization:
   - Allocate 2 maintenance staff for high-priority issues this week.
   - Schedule routine maintenance during weekends to minimize student disruption.
   - Budget allocation of $2,500 recommended for upcoming preventive maintenance."""
            elif analysis_type == 'inventory_analytics':
                mock_insights = """Based on inventory analytics data:

1. Inventory composition analysis:
   - Total asset value of $45,200 across 1,250 items with 24 low-stock items requiring attention.
   - Laboratory supplies represent 35% of total inventory value but have the highest turnover rate (4.2x annually).
   - Office supplies show stable demand with consistent monthly consumption patterns.

2. Supplier performance evaluation:
   - ABC Scientific Supplies maintains 95% reliability with 3-day average delivery time.
   - XYZ Office Goods shows declining reliability (78%) with delayed deliveries in the last quarter.
   - New supplier Global Tech Solutions demonstrates promising performance (92% reliability).

3. Optimization recommendations:
   - Consolidate orders with high-reliability suppliers to reduce procurement complexity.
   - Establish backup suppliers for critical laboratory items to mitigate supply chain risks.
   - Implement automated reordering for high-turnover office supplies to reduce administrative burden."""
            elif analysis_type == 'demand_forecasting':
                mock_insights = """Based on demand forecasting data:

1. Predicted demand analysis:
   - Laboratory glassware demand expected to increase 25% with the new science curriculum implementation.
   - Art supplies require 15% additional stock to support expanded creative arts program.
   - Sports equipment demand peaks in Q1 and Q3, aligning with annual sports seasons.

2. Procurement planning:
   - Immediate procurement recommended for chemistry lab consumables (high urgency).
   - Bulk purchase opportunity for art paper (10% discount for orders over 100 units).
   - Consider subscription model for frequently replaced items like markers and pens.

3. Budget allocation strategy:
   - Allocate 40% of quarterly budget to critical laboratory supplies.
   - Reserve 25% for seasonal items with fluctuating demand.
   - Maintain 15% contingency fund for unexpected educational initiatives."""
            elif analysis_type == 'comprehensive':
                mock_insights = """Based on comprehensive institutional analysis:

1. Overall institutional health:
   - Strong academic performance with 88% exam scores and 92% attendance rate.
   - Healthy financial position with 95% fee collection efficiency.
   - Well-balanced student-to-teacher ratio supporting quality education.

2. Key strengths and opportunities:
   - High student engagement in learning management system (87% course completion).
   - Effective facility utilization with 84% hostel occupancy rate.
   - Robust inventory management with only 24 low-stock items out of 1,250 total items.

3. Strategic recommendations:
   - Expand successful STEM programs based on high student interest and performance.
   - Implement targeted interventions for the 8% of students needing academic support.
   - Optimize hostel capacity by converting underutilized spaces to study areas.
   - Strengthen supplier relationships to maintain high inventory reliability."""
            else:
                mock_insights = """Based on the performance data provided:

1. Key observations about the performance trends:
   - Attendance rate of 92% is excellent and indicates strong student engagement.
   - This level of attendance typically correlates with positive academic outcomes.

2. Potential areas for improvement:
   - Consider investigating the 8% of absences to identify any patterns or underlying causes.
   - Implement recognition programs for perfect attendance to maintain motivation.

3. Recommendations for maintaining strong performance:
   - Continue current attendance policies and incentive programs.
   - Monitor attendance trends monthly to ensure consistency.
   - Share best practices with other departments to replicate success.

4. Any concerning patterns that need attention:
   - None identified at this time. The attendance rate is within the target range for optimal performance."""
            
            return JsonResponse({'insights': mock_insights})
                
        except json.JSONDecodeError as e:
            logger.error(f'JSON decode error: {str(e)}')
            return JsonResponse({'error': 'Invalid JSON data provided'}, status=400)
        except Exception as e:
            logger.error(f'Error generating insights: {str(e)}')
            return JsonResponse({'error': f'Error generating insights: {str(e)}'}, status=500)
    
    def _create_performance_prompt(self, performance_data):
        """
        Create a structured prompt for performance analysis
        """
        return f"""You are an educational data analyst AI. Analyze the following school performance metrics and provide concise, actionable insights:

Performance Data:
{json.dumps(performance_data, indent=2)}

Please provide:
1. Key observations about the performance trends
2. Potential areas for improvement
3. Recommendations for maintaining strong performance
4. Any concerning patterns that need attention

Keep your response concise, under 300 words, and focus on actionable insights. Respond only with the analysis, no additional formatting or markdown."""