import React, { useState } from 'react';
import './App.css';
import Button from './components/Button';
import DashboardWidget from './components/DashboardWidget';
import StudentTable from './components/StudentTable';
import Header from './components/Header';
import Footer from './components/Footer';
import ChartCard from './components/ChartCard';
import StudentForm from './components/StudentForm';
import Sidebar from './components/Sidebar';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import Breadcrumbs from './components/Breadcrumbs';
import PageTitle from './components/PageTitle';
import NotificationManager from './components/NotificationManager';
import DashboardStats from './components/DashboardStats';
import Card from './components/Card';
import Badge from './components/Badge';
import Alert from './components/Alert';
import ProgressBar from './components/ProgressBar';
import Visibility from './components/Visibility';
import AIPerformanceInsights from './components/AIPerformanceInsights';
import AIReportAnalytics from './components/AIReportAnalytics';
import AIPredictiveAnalytics from './components/AIPredictiveAnalytics';
import AIRecommendations from './components/AIRecommendations';
import AILearningAnalytics from './components/AILearningAnalytics';
import AIPersonalizedLearning from './components/AIPersonalizedLearning';
import AIStudentAnalytics from './components/AIStudentAnalytics';
import AIInterventionRecommendations from './components/AIInterventionRecommendations';
import AIEmployeeAnalytics from './components/AIEmployeeAnalytics';
import AIWorkforcePlanning from './components/AIWorkforcePlanning';
import AIHostelAnalytics from './components/AIHostelAnalytics';
import AIHostelMaintenance from './components/AIHostelMaintenance';
import AIInventoryAnalytics from './components/AIInventoryAnalytics';
import AIDemandForecasting from './components/AIDemandForecasting';

interface Student {
  id: string;
  name: string;
  class: string;
  section: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>([
    { id: 'STU001', name: 'John Doe', class: 'Grade 10', section: 'A' },
    { id: 'STU002', name: 'Jane Smith', class: 'Grade 9', section: 'B' },
    { id: 'STU003', name: 'Robert Johnson', class: 'Grade 11', section: 'C' },
    { id: 'STU004', name: 'Emily Davis', class: 'Grade 8', section: 'A' },
  ]);
  
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Notification states
  const [notifications, setNotifications] = useState<Array<{id: string, message: string, type: 'success' | 'error' | 'warning' | 'info'}>>([]);
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  
  // AI Analysis states
  const [isAIAnalysisRunning, setIsAIAnalysisRunning] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string | null>(null);
  const [aiAnalysisError, setAiAnalysisError] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setStudents(students.filter(student => student.id !== id));
  };
  
  const handleAddStudent = (student: Student) => {
    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      setStudents([...students, student]);
      setShowStudentForm(false);
      setIsLoading(false);
      // Add success notification
      const newNotification = {
        id: Date.now().toString(),
        message: 'Student added successfully!',
        type: 'success' as const
      };
      setNotifications(prev => [...prev, newNotification]);
      // Auto-remove notification after 3 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
      }, 3000);
    }, 1000);
  };
  
  const handleCancelForm = () => {
    setShowStudentForm(false);
  };

  const handleRemoveNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleRunAIAnalysis = async () => {
    try {
      setIsAIAnalysisRunning(true);
      setAiAnalysisError(null);
      
      // Import the AI service
      const { default: aiService } = await import('./services/aiService');
      
      // Prepare comprehensive data for analysis
      const analysisData = {
        analysisType: 'comprehensive',
        timestamp: new Date().toISOString(),
        institutionOverview: {
          totalStudents: 1245,
          totalTeachers: 85,
          totalEmployees: 120,
          attendanceRate: 92,
          feeCollection: 95,
          examPerformance: 88
        },
        academicInsights: {
          activeCourses: 24,
          enrolledStudents: 845,
          completedCourses: 1205,
          avgCompletionRate: 87
        },
        facilityManagement: {
          hostelOccupancy: 84,
          totalRooms: 50,
          occupiedRooms: 42
        },
        inventoryStatus: {
          totalItems: 1250,
          lowStockItems: 24,
          assetValue: 45200
        }
      };
      
      const result = await aiService.generatePerformanceInsights(analysisData);
      setAiAnalysisResult(result);
    } catch (error) {
      console.error('Error running AI analysis:', error);
      setAiAnalysisError('Failed to run AI analysis. Please try again.');
    } finally {
      setIsAIAnalysisRunning(false);
    }
  };

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <button 
        className="menu-toggle" 
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰ Menu
      </button>
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar />
      </div>
      <div className="app-content">
        <Header />
        <NotificationManager 
          notifications={notifications} 
          onRemove={handleRemoveNotification} 
        />
        {/* <LoadingOverlay isLoading={isLoading} message="Saving student..." /> */}
        <main id="main-content">
          <section id="dashboard">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Dashboard' }]} />
            <PageTitle title="Dashboard" />
            <DashboardStats 
              stats={[
                {
                  title: "Total Students",
                  value: "1,245",
                  trend: { value: '↑ 3%', positive: true },
                  icon: "👥",
                                  color: "#2563EB"
                },
                {
                  title: "Total Teachers",
                  value: "85",
                  trend: { value: '↑ 2', positive: true },
                  icon: "👨‍🏫",
                                  color: "#7C3AED"
                },
                {
                  title: "Attendance Rate",
                  value: "92%",
                  trend: { value: '↑ 1%', positive: true },
                  icon: "📋",
                                  color: "#10B981"
                },
                {
                  title: "Fee Collection",
                  value: "95%",
                  trend: { value: '↓ 2%', positive: false },
                  icon: "💰",
                                  color: "#F59E0B"
                }
              ]}
            />
            
            <div className="charts-container">
              <ChartCard title="Student Enrollment Trend">
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                      <h4>Enrollment Trend</h4>
                      <p style={{ color: '#6c757d' }}>Steady growth over 6 months</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100px', gap: '8px', padding: '0 20px' }}>
                      {[1100, 1150, 1180, 1200, 1220, 1245].map((value, index) => (
                        <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ width: '30px', height: `${(value - 1000) / 3}px`, backgroundColor: '#4f46e5', borderRadius: '4px' }}></div>
                          <span style={{ fontSize: '12px', marginTop: '4px' }}>M{index + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ChartCard>
              <ChartCard title="Fee Collection">
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                      <h4>Collection Rate: 95%</h4>
                      <p style={{ color: '#6c757d' }}>↑ 2% from last month</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ position: 'relative', width: '150px', height: '150px' }}>
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          border: '10px solid #e5e7eb',
                          borderTopColor: '#10b981',
                          transform: 'rotate(45deg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'rotate(-45deg)'
                          }}>
                            <span style={{ fontSize: '24px', fontWeight: 'bold' }}>95%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ChartCard>
            </div>
            
            <div className="dashboard-widgets">
              <Card title="Performance Indicators" actions={<Button variant="ghost" size="sm">View Report</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <ProgressBar value={92} label="Attendance Rate" variant="success" />
                  <ProgressBar value={95} label="Fee Collection" variant="primary" />
                  <ProgressBar value={88} label="Exam Performance" variant="warning" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                    <Badge variant="success">Excellent</Badge>
                    <Badge variant="primary">On Track</Badge>
                    <Badge variant="warning">Needs Attention</Badge>
                  </div>
                </div>
              </Card>
              
              <AIPerformanceInsights 
                performanceData={{
                  attendanceRate: 92,
                  feeCollection: 95,
                  examPerformance: 88,
                  timestamp: new Date().toISOString(),
                  analysisType: 'dashboard'
                }} 
              />
              
              <AIPredictiveAnalytics 
                predictiveData={{
                  currentAttendance: 92,
                  currentFeeCollection: 95,
                  currentExamPerformance: 88,
                  historicalData: [
                    { month: 'Jan', attendance: 89, fees: 92, performance: 85 },
                    { month: 'Feb', attendance: 90, fees: 93, performance: 86 },
                    { month: 'Mar', attendance: 91, fees: 94, performance: 87 },
                    { month: 'Apr', attendance: 92, fees: 95, performance: 88 }
                  ],
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIRecommendations 
                recommendationData={{
                  studentCount: 1245,
                  teacherCount: 85,
                  attendanceRate: 92,
                  feeCollection: 95,
                  examPerformance: 88,
                  facilities: ['Library', 'Science Lab', 'Computer Lab', 'Sports Ground'],
                  challenges: ['Limited parking', 'Old furniture', 'Internet bandwidth'],
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <Card title="Recent Alerts">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Alert variant="warning" title="Low Attendance">
                    Several students in Grade 10A have below 75% attendance
                  </Alert>
                  <Alert variant="info" title="Upcoming Event">
                    Parent-Teacher meeting scheduled for tomorrow
                  </Alert>
                </div>
              </Card>
            </div>

          </section>
          
          <section id="students">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Students' }]} />
            <PageTitle 
              title="Students" 
              actions={
                <Button variant="primary" onClick={() => setShowStudentForm(true)}>
                  Add New Student
                </Button>
              }
            />
            
            {/* Student Statistics */}
            <div className="dashboard-widgets">
              <DashboardWidget title="Total Students" value="1,245" icon="👥" />
              <DashboardWidget title="Average Attendance" value="92%" icon="📋" />
              <DashboardWidget title="Avg. Performance" value="85%" icon="📈" />
              <DashboardWidget title="At-Risk Students" value="12" icon="⚠️" />
            </div>
            
            {/* AI-Powered Student Analytics */}
            <div className="dashboard-widgets">
              <AIStudentAnalytics 
                studentData={{
                  totalStudents: 1245,
                  averageAttendance: 92,
                  averagePerformance: 85,
                  gradeDistribution: [
                    { grade: 'Grade 6', count: 210, averageScore: 78 },
                    { grade: 'Grade 7', count: 230, averageScore: 76 },
                    { grade: 'Grade 8', count: 220, averageScore: 82 },
                    { grade: 'Grade 9', count: 240, averageScore: 91 },
                    { grade: 'Grade 10', count: 215, averageScore: 88 },
                    { grade: 'Grade 11', count: 130, averageScore: 85 }
                  ],
                  atRiskStudents: 12,
                  highAchievers: 85,
                  genderDistribution: {
                    male: 52,
                    female: 48,
                    other: 0
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIInterventionRecommendations 
                interventionData={{
                  atRiskStudents: [
                    { studentId: 'STU001', studentName: 'John Smith', grade: 'Grade 7', currentAttendance: 75, currentPerformance: 68, riskFactors: ['Attendance', 'Performance Decline'] },
                    { studentId: 'STU002', studentName: 'Emma Johnson', grade: 'Grade 9', currentAttendance: 80, currentPerformance: 72, riskFactors: ['Performance Decline'] },
                    { studentId: 'STU003', studentName: 'Michael Brown', grade: 'Grade 8', currentAttendance: 78, currentPerformance: 70, riskFactors: ['Behavioral Concerns', 'Attendance'] }
                  ],
                  overallRiskLevel: 'medium',
                  commonRiskFactors: ['Attendance Issues', 'Performance Decline', 'Parental Engagement'],
                  interventionSuccessRates: {
                    tutoring: 85,
                    counseling: 78,
                    parentalEngagement: 72,
                    peerSupport: 82
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
            </div>
            
            <Filters 
              onSearchChange={setSearchTerm}
              onClassChange={setSelectedClass}
              onSectionChange={setSelectedSection}
              searchValue={searchTerm}
              classValue={selectedClass}
              sectionValue={selectedSection}
            />
            
            {showStudentForm ? (
              <StudentForm onSubmit={handleAddStudent} onCancel={handleCancelForm} />
            ) : (
              <>
                <StudentTable students={students} onDelete={handleDelete} />
                <Pagination 
                  currentPage={currentPage}
                  totalPages={Math.ceil(students.length / itemsPerPage)}
                  totalItems={students.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </section>
          
          <section id="teachers">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Teachers' }]} />
            <PageTitle 
              title="Teachers" 
              actions={
                <Button variant="primary">Add New Teacher</Button>
              }
            />
            <div className="dashboard-widgets">
              <DashboardWidget title="Total Teachers" value="85" icon="👨‍🏫" />
              <DashboardWidget title="Classes Taught" value="120" icon="📚" />
              <DashboardWidget title="Avg. Experience" value="8.5 years" icon="📅" />
            </div>
          </section>
          
          <section id="hr">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'HR' }]} />
            <PageTitle 
              title="Human Resources" 
              actions={
                <Button variant="primary">Add New Employee</Button>
              }
            />
            
            {/* HR Statistics */}
            <div className="dashboard-widgets">
              <DashboardWidget title="Total Employees" value="120" icon="👥" />
              <DashboardWidget title="Departments" value="8" icon="🏢" />
              <DashboardWidget title="Pending Leaves" value="5" icon="📅" />
              <DashboardWidget title="Avg. Tenure" value="4.2 years" icon="⏳" />
            </div>
            
            {/* AI-Powered HR Analytics */}
            <div className="dashboard-widgets">
              <AIEmployeeAnalytics 
                employeeData={{
                  totalEmployees: 120,
                  departments: 8,
                  averageTenure: 4.2,
                  turnoverRate: 12,
                  departmentMetrics: [
                    { department: 'Teaching', employeeCount: 85, averageTenure: 5.1, satisfactionIndex: 8.2 },
                    { department: 'Administration', employeeCount: 20, averageTenure: 3.2, satisfactionIndex: 6.5 },
                    { department: 'IT', employeeCount: 8, averageTenure: 2.8, satisfactionIndex: 7.8 },
                    { department: 'Facilities', employeeCount: 7, averageTenure: 4.5, satisfactionIndex: 7.5 }
                  ],
                  performanceDistribution: {
                    exceedsExpectations: 35,
                    meetsExpectations: 43,
                    needsImprovement: 18,
                    unsatisfactory: 4
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIWorkforcePlanning 
                workforceData={{
                  staffingNeeds: [
                    { department: 'Science', currentStaff: 12, recommendedStaff: 15, shortage: 3 },
                    { department: 'IT', currentStaff: 8, recommendedStaff: 10, shortage: 2 },
                    { department: 'Counseling', currentStaff: 3, recommendedStaff: 4, shortage: 1 }
                  ],
                  recruitmentPriorities: [
                    { role: 'Science Teacher', urgency: 'high', skillsRequired: ['STEM Education', 'Lab Experience'] },
                    { role: 'IT Specialist', urgency: 'medium', skillsRequired: ['Cloud Computing', 'Cybersecurity'] },
                    { role: 'Counselor', urgency: 'medium', skillsRequired: ['Behavioral Intervention', 'Student Support'] }
                  ],
                  trainingOpportunities: [
                    { skillArea: 'Leadership Development', employeesNeedingTraining: 15, recommendedPrograms: ['Management Certification', 'Communication Skills'] },
                    { skillArea: 'Digital Literacy', employeesNeedingTraining: 25, recommendedPrograms: ['Software Training', 'Online Learning Platforms'] }
                  ],
                  retentionRisks: [
                    { department: 'Administration', riskLevel: 'high', contributingFactors: ['Workload', 'Compensation'] },
                    { department: 'Teaching', riskLevel: 'low', contributingFactors: ['Job Satisfaction', 'Growth Opportunities'] }
                  ],
                  budgetAllocation: {
                    recruitment: 45,
                    training: 30,
                    retention: 25
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
            </div>
            
            {/* Department Overview */}
            <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
              <Card title="Department Overview" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Teaching</span>
                    <span>85 employees</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Administration</span>
                    <span>20 employees</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>IT</span>
                    <span>8 employees</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Facilities</span>
                    <span>7 employees</span>
                  </div>
                </div>
              </Card>
              
              <Card title="Recent Activities" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>New employee onboarding scheduled</span>
                    <span>Today</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Performance reviews due next week</span>
                    <span>In 3 days</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Budget approval for training programs</span>
                    <span>Pending</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>
          
          <section id="hostel">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Hostel' }]} />
            <PageTitle 
              title="Hostel Management" 
              actions={
                <Button variant="primary">Add Room</Button>
              }
            />
            
            {/* Hostel Statistics */}
            <div className="dashboard-widgets">
              <DashboardWidget title="Total Rooms" value="50" icon="🏠" />
              <DashboardWidget title="Occupied" value="42" icon="🛏️" />
              <DashboardWidget title="Available" value="8" icon="✅" />
              <DashboardWidget title="Occupancy Rate" value="84%" icon="📈" />
            </div>
            
            {/* AI-Powered Hostel Analytics */}
            <div className="dashboard-widgets">
              <AIHostelAnalytics 
                hostelData={{
                  totalRooms: 50,
                  occupiedRooms: 42,
                  availableRooms: 8,
                  occupancyRate: 84,
                  roomTypes: [
                    { type: 'Single', total: 20, occupied: 15, occupancyRate: 75 },
                    { type: 'Double', total: 25, occupied: 23, occupancyRate: 90 },
                    { type: 'Suite', total: 5, occupied: 4, occupancyRate: 80 }
                  ],
                  maintenanceIssues: 25,
                  upcomingCheckouts: 7,
                  studentDemographics: {
                    byGrade: [
                      { grade: 'Grade 9', count: 12 },
                      { grade: 'Grade 10', count: 18 },
                      { grade: 'Grade 11', count: 10 },
                      { grade: 'Grade 12', count: 2 }
                    ],
                    byGender: {
                      male: 24,
                      female: 18,
                      other: 0
                    }
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIHostelMaintenance 
                maintenanceData={{
                  maintenanceIssues: [
                    { roomId: 'RM-101', issueType: 'Plumbing', severity: 'high', reportedDate: '2025-12-10', estimatedResolution: '2025-12-12' },
                    { roomId: 'RM-205', issueType: 'Electrical', severity: 'high', reportedDate: '2025-12-11', estimatedResolution: '2025-12-13' },
                    { roomId: 'RM-302', issueType: 'HVAC', severity: 'medium', reportedDate: '2025-12-09', estimatedResolution: '2025-12-15' }
                  ],
                  preventiveMaintenance: [
                    { area: 'Fire Safety Systems', nextScheduledDate: '2026-01-15', recommendedActions: ['Inspect extinguishers', 'Test alarms', 'Check sprinklers'] },
                    { area: 'HVAC Systems', nextScheduledDate: '2026-03-01', recommendedActions: ['Clean filters', 'Check refrigerant levels', 'Inspect ducts'] }
                  ],
                  resourceAllocation: {
                    staffNeeded: 2,
                    budgetRequired: 2500,
                    priorityTasks: 5
                  },
                  seasonalPatterns: {
                    peakMaintenanceMonths: ['June', 'July', 'December', 'January'],
                    commonIssueTypes: ['Plumbing', 'HVAC', 'Electrical'],
                    resourcePlanning: 'Increase staffing by 30% during peak months'
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
            </div>
            
            {/* Room Status Overview */}
            <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
              <Card title="Room Types" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Single Rooms</span>
                    <span>15/20 occupied</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Double Rooms</span>
                    <span>23/25 occupied</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Suites</span>
                    <span>4/5 occupied</span>
                  </div>
                </div>
              </Card>
              
              <Card title="Recent Activities" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>New resident check-in</span>
                    <span>Today</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Maintenance request submitted</span>
                    <span>2 hours ago</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Checkout scheduled</span>
                    <span>Tomorrow</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>
          
          <section id="inventory">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Inventory' }]} />
            <PageTitle 
              title="Inventory Management" 
              actions={
                <Button variant="primary">Add Item</Button>
              }
            />
            
            {/* Inventory Statistics */}
            <div className="dashboard-widgets">
              <DashboardWidget title="Total Items" value="1,250" icon="📦" />
              <DashboardWidget title="Low Stock" value="24" icon="⚠️" />
              <DashboardWidget title="Asset Value" value="$45,200" icon="💰" />
              <DashboardWidget title="Turnover Rate" value="3.2x" icon="🔄" />
            </div>
            
            {/* AI-Powered Inventory Analytics */}
            <div className="dashboard-widgets">
              <AIInventoryAnalytics 
                inventoryData={{
                  totalItems: 1250,
                  lowStockItems: 24,
                  assetValue: 45200,
                  categoryDistribution: [
                    { category: 'Laboratory Supplies', itemCount: 420, value: 15820, lowStockCount: 8 },
                    { category: 'Office Supplies', itemCount: 380, value: 8450, lowStockCount: 6 },
                    { category: 'Furniture', itemCount: 150, value: 12500, lowStockCount: 3 },
                    { category: 'Technology', itemCount: 120, value: 7200, lowStockCount: 4 },
                    { category: 'Sports Equipment', itemCount: 180, value: 1230, lowStockCount: 3 }
                  ],
                  turnoverRate: 3.2,
                  supplierPerformance: [
                    { supplier: 'ABC Scientific Supplies', reliabilityScore: 95, averageDeliveryTime: 3 },
                    { supplier: 'XYZ Office Goods', reliabilityScore: 78, averageDeliveryTime: 7 },
                    { supplier: 'Global Tech Solutions', reliabilityScore: 92, averageDeliveryTime: 4 }
                  ],
                  seasonalTrends: {
                    peakDemandPeriods: ['January-March', 'August-October'],
                    slowPeriods: ['April-July'],
                    recommendedStockLevels: 'Maintain 20% higher stock during peak periods'
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIDemandForecasting 
                demandData={{
                  forecastPeriod: 'Next Quarter',
                  predictedDemand: [
                    { item: 'Chemistry Lab Glassware', categoryId: 'LAB001', currentStock: 45, predictedDemand: 65, recommendedOrderQuantity: 25, confidenceLevel: 88 },
                    { item: 'Art Paper', categoryId: 'ART001', currentStock: 75, predictedDemand: 95, recommendedOrderQuantity: 25, confidenceLevel: 92 },
                    { item: 'Whiteboard Markers', categoryId: 'OFF001', currentStock: 30, predictedDemand: 50, recommendedOrderQuantity: 25, confidenceLevel: 95 }
                  ],
                  budgetAllocation: {
                    totalBudget: 15000,
                    allocatedAmount: 8500,
                    remainingBudget: 6500
                  },
                  reorderRecommendations: [
                    { item: 'Chemistry Lab Consumables', currentStock: 12, minimumThreshold: 20, recommendedAction: 'Immediate reorder', urgency: 'high' },
                    { item: 'Printer Toner', currentStock: 8, minimumThreshold: 5, recommendedAction: 'Reorder within 2 weeks', urgency: 'medium' },
                    { item: 'Notebooks', currentStock: 150, minimumThreshold: 50, recommendedAction: 'Reorder within month', urgency: 'low' }
                  ],
                  marketTrends: {
                    priceFluctuations: [
                      { item: 'Laboratory Chemicals', trend: 'increasing', projectedChange: 8 },
                      { item: 'Office Furniture', trend: 'decreasing', projectedChange: -5 },
                      { item: 'Computer Accessories', trend: 'stable', projectedChange: 2 }
                    ],
                    supplyChainRisks: ['Potential delays from XYZ Office Goods', 'Chemical supply restrictions in Q2']
                  },
                  timestamp: new Date().toISOString()
                }} 
              />
            </div>
            
            {/* Category Overview */}
            <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
              <Card title="Top Categories" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Laboratory Supplies</span>
                    <span>$15,820 (35%)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Office Supplies</span>
                    <span>$8,450 (19%)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Furniture</span>
                    <span>$12,500 (28%)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Technology</span>
                    <span>$7,200 (16%)</span>
                  </div>
                </div>
              </Card>
              
              <Card title="Recent Activities" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Inventory audit completed</span>
                    <span>Today</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Supplier delivery received</span>
                    <span>Yesterday</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Low stock alert triggered</span>
                    <span>2 days ago</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>
          
          <section id="reports">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Reports' }]} />
            <PageTitle 
              title="Reports & Analytics" 
              actions={
                <Button variant="primary">Generate Report</Button>
              }
            />
            
            {/* AI-Powered Analytics Section */}
            <div className="dashboard-widgets">
              <AIReportAnalytics 
                reportData={{
                  attendanceRate: 92,
                  feeCollection: 95,
                  examPerformance: 88,
                  studentCount: 1245,
                  teacherCount: 85,
                  timestamp: new Date().toISOString(),
                  analysisType: 'reports'
                }} 
              />
            </div>
            
            {/* Charts Section */}
            <div className="charts-container">
              <ChartCard title="Student Performance Trends">
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                      <h4>Attendance Rate: 92%</h4>
                      <p style={{ color: '#6c757d' }}>↑ 3% from last month</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', height: '100px', gap: '8px', padding: '0 20px' }}>
                      {[75, 80, 85, 82, 88, 90, 92].map((value, index) => (
                        <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ width: '30px', height: `${value}px`, backgroundColor: '#4f46e5', borderRadius: '4px' }}></div>
                          <span style={{ fontSize: '12px', marginTop: '4px' }}>W{index + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ChartCard>
              
              <ChartCard title="Financial Overview">
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <div>
                    <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                      <h4>Fee Collection: 95%</h4>
                      <p style={{ color: '#6c757d' }}>↑ 2% from last month</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ position: 'relative', width: '150px', height: '150px' }}>
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          border: '10px solid #e5e7eb',
                          borderTopColor: '#10b981',
                          transform: 'rotate(45deg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'rotate(-45deg)'
                          }}>
                            <span style={{ fontSize: '24px', fontWeight: 'bold' }}>95%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ChartCard>
            </div>
            
            {/* Detailed Reports Section */}
            <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
              <Card title="Detailed Reports" actions={<Button variant="ghost" size="sm">Export</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Student Attendance Report</span>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Fee Collection Summary</span>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Examination Results Analysis</span>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>Teacher Performance Metrics</span>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                </div>
              </Card>
            </div>
          </section>
          
          <section id="lms">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'LMS' }]} />
            <PageTitle 
              title="Learning Management System" 
              actions={
                <Button variant="primary">Create Course</Button>
              }
            />
            
            {/* Key Metrics */}
            <div className="dashboard-widgets">
              <DashboardWidget title="Active Courses" value="24" icon="📚" />
              <DashboardWidget title="Enrolled Students" value="845" icon="👨‍🎓" />
              <DashboardWidget title="Completed Courses" value="1,205" icon="✅" />
              <DashboardWidget title="Avg. Completion" value="87%" icon="📈" />
            </div>
            
            {/* AI-Powered Learning Analytics */}
            <div className="dashboard-widgets">
              <AILearningAnalytics 
                learningData={{
                  activeCourses: 24,
                  enrolledStudents: 845,
                  completedCourses: 1205,
                  avgCompletionRate: 87,
                  popularSubjects: [
                    { subject: 'Mathematics', enrollments: 240, completionRate: 92 },
                    { subject: 'Science', enrollments: 180, completionRate: 75 },
                    { subject: 'Language Arts', enrollments: 210, completionRate: 88 },
                    { subject: 'History', enrollments: 120, completionRate: 82 },
                    { subject: 'Art', enrollments: 95, completionRate: 95 }
                  ],
                  studentPerformance: [
                    { courseId: 'MATH101', courseName: 'Algebra Basics', avgScore: 85, engagementLevel: 92 },
                    { courseId: 'SCI101', courseName: 'Introduction to Biology', avgScore: 78, engagementLevel: 75 },
                    { courseId: 'LANG101', courseName: 'English Grammar', avgScore: 88, engagementLevel: 88 }
                  ],
                  timestamp: new Date().toISOString()
                }} 
              />
              
              <AIPersonalizedLearning 
                personalizedData={{
                  currentCourses: [
                    { courseId: 'MATH101', courseName: 'Algebra Basics', currentScore: 85, engagementLevel: 92 },
                    { courseId: 'SCI101', courseName: 'Introduction to Biology', currentScore: 78, engagementLevel: 75 },
                    { courseId: 'LANG101', courseName: 'English Grammar', currentScore: 88, engagementLevel: 88 }
                  ],
                  completedCourses: [
                    { courseId: 'MATH099', courseName: 'Pre-Algebra', finalScore: 82, completionDate: '2025-10-15' },
                    { courseId: 'LANG099', courseName: 'Basic English', finalScore: 90, completionDate: '2025-11-20' }
                  ],
                  learningPreferences: ['Visual', 'Interactive', 'Self-paced'],
                  strengths: ['Mathematical Reasoning', 'Language Comprehension'],
                  areasForImprovement: ['Scientific Analysis', 'Critical Thinking'],
                  timestamp: new Date().toISOString()
                }} 
              />
            </div>
            
            {/* Course Categories */}
            <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
              <Card title="Course Categories" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Mathematics</span>
                    <span>240 students</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Science</span>
                    <span>180 students</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Language Arts</span>
                    <span>210 students</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>History & Social Studies</span>
                    <span>120 students</span>
                  </div>
                </div>
              </Card>
              
              <Card title="Recent Activity" actions={<Button variant="ghost" size="sm">View All</Button>}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>New assignment posted in Algebra Basics</span>
                    <span>2 hours ago</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                    <span>Student completed Biology quiz</span>
                    <span>5 hours ago</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px' }}>
                    <span>New course material uploaded</span>
                    <span>1 day ago</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>
          
          <section id="ai-features">
            <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'AI Features' }]} />
            <PageTitle 
              title="AI-Powered Features" 
              actions={
                <Button variant="primary" onClick={handleRunAIAnalysis} disabled={isAIAnalysisRunning}>
                  {isAIAnalysisRunning ? 'Running Analysis...' : 'Run Analysis'}
                </Button>
              }
            />
            <div className="dashboard-widgets">
              <DashboardWidget title="Predictions" value="8" icon="🔮" />
              <DashboardWidget title="Insights" value="12" icon="💡" />
              <DashboardWidget title="Accuracy" value="94%" icon="🎯" />
            </div>
            
            {/* AI Analysis Results */}
            {aiAnalysisResult && (
              <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
                <Card title="AI Analysis Results">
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
                      Comprehensive Institutional Analysis
                    </h4>
                    <div style={{ 
                      margin: 0, 
                      color: '#374151', 
                      lineHeight: '1.6',
                      fontSize: '14px'
                    }}>
                      {aiAnalysisResult.split('\n').map((paragraph: string, index: number) => (
                        <p key={index} style={{ margin: '8px 0' }}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            )}
            
            {aiAnalysisError && (
              <div className="dashboard-widgets" style={{ marginTop: '24px' }}>
                <Card title="AI Analysis Error">
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#FEF2F2', 
                    borderRadius: '8px',
                    border: '1px solid #FECACA'
                  }}>
                    <p style={{ color: '#B91C1C', margin: 0, fontSize: '14px' }}>{aiAnalysisError}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleRunAIAnalysis}
                      style={{ marginTop: '12px' }}
                    >
                      Try Again
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;