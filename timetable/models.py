import uuid
from django.db import models
from students.models import Section, AcademicYear
from teachers.models import Teacher
from academics.models import Subject
from attendance.models import Period


class Timetable(models.Model):
    """Timetable model"""
    DAY_OF_WEEK_CHOICES = [
        (1, 'Monday'),
        (2, 'Tuesday'),
        (3, 'Wednesday'),
        (4, 'Thursday'),
        (5, 'Friday'),
        (6, 'Saturday'),
        (7, 'Sunday'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    period = models.ForeignKey(Period, on_delete=models.CASCADE)
    day_of_week = models.IntegerField(choices=DAY_OF_WEEK_CHOICES)
    room_number = models.CharField(max_length=20, blank=True)
    academic_year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.section} - {self.subject} - {self.get_day_of_week_display()} Period {self.period.period_number}"
    
    class Meta:
        db_table = 'timetable'
        unique_together = ('section', 'day_of_week', 'period', 'academic_year')
