import uuid
from django.db import models
from students.models import Class, Section, AcademicYear
from teachers.models import Teacher


class Subject(models.Model):
    """Subject model"""
    id = models.AutoField(primary_key=True)
    subject_name = models.CharField(max_length=100)
    subject_code = models.CharField(max_length=20)
    class_field = models.ForeignKey(Class, on_delete=models.CASCADE)
    is_elective = models.BooleanField(default=False)
    credit_hours = models.IntegerField(default=0)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.subject_name} ({self.subject_code})"
    
    class Meta:
        db_table = 'subjects'


class SubjectTeacher(models.Model):
    """Mapping between subjects and teachers"""
    id = models.AutoField(primary_key=True)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    academic_year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.teacher} - {self.subject} ({self.section})"
    
    class Meta:
        db_table = 'subject_teacher_mapping'
        unique_together = ('subject', 'teacher', 'section', 'academic_year')
