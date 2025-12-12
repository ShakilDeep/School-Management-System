import uuid
from django.db import models
from students.models import AcademicYear, Class, Section
from teachers.models import Teacher


class ExamType(models.Model):
    """Exam type model (Midterm, Final, Quiz, etc.)"""
    id = models.AutoField(primary_key=True)
    type_name = models.CharField(max_length=50)  # Midterm, Final, Quiz, etc.
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.type_name
    
    class Meta:
        db_table = 'exam_types'


class Exam(models.Model):
    """Exam model"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    exam_name = models.CharField(max_length=200)
    exam_type = models.ForeignKey(ExamType, on_delete=models.CASCADE)
    academic_year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE)
    class_field = models.ForeignKey(Class, on_delete=models.CASCADE)
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.exam_name} ({self.exam_type.type_name})"
    
    class Meta:
        db_table = 'exams'


class ExamSchedule(models.Model):
    """Exam schedule model"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    subject = models.ForeignKey('academics.Subject', on_delete=models.CASCADE)
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    exam_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    room_number = models.CharField(max_length=20, blank=True)
    max_marks = models.DecimalField(max_digits=5, decimal_places=2)
    min_passing_marks = models.DecimalField(max_digits=5, decimal_places=2)
    weightage_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=100)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.exam.exam_name} - {self.subject.subject_name}"
    
    class Meta:
        db_table = 'exam_schedule'


class GradingSystem(models.Model):
    """Grading system model"""
    id = models.AutoField(primary_key=True)
    class_field = models.ForeignKey(Class, on_delete=models.CASCADE)
    min_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    max_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    grade = models.CharField(max_length=5)
    grade_point = models.DecimalField(max_digits=3, decimal_places=2)
    remarks = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.class_field.class_name} - {self.grade} ({self.min_percentage}% - {self.max_percentage}%)"
    
    class Meta:
        db_table = 'grading_system'
        unique_together = ('class_field', 'grade')


class ExamResult(models.Model):
    """Exam result model"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    exam_schedule = models.ForeignKey(ExamSchedule, on_delete=models.CASCADE)
    student = models.ForeignKey('students.Student', on_delete=models.CASCADE)
    marks_obtained = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    grade = models.CharField(max_length=5, blank=True)
    remarks = models.CharField(max_length=200, blank=True)
    is_absent = models.BooleanField(default=False)
    entered_by = models.ForeignKey('users.User', on_delete=models.SET_NULL, null=True)
    entered_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        if self.is_absent:
            return f"{self.student} - {self.exam_schedule} (Absent)"
        return f"{self.student} - {self.exam_schedule} ({self.marks_obtained}/{self.exam_schedule.max_marks})"
    
    class Meta:
        db_table = 'exam_results'
        unique_together = ('exam_schedule', 'student')
