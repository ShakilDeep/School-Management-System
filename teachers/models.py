import uuid
from django.db import models
from users.models import User


class Department(models.Model):
    """Department model"""
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        db_table = 'departments'


class Teacher(models.Model):
    """Teacher model containing all teacher information"""
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE, unique=True)
    employee_id = models.CharField(max_length=50, unique=True)
    first_name = models.CharField(max_length=100)
    middle_name = models.CharField(max_length=100, blank=True)
    last_name = models.CharField(max_length=100)
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    qualification = models.JSONField(default=list, blank=True)  # Array of qualifications
    specialization = models.JSONField(default=list, blank=True)  # Array of specializations
    experience_years = models.IntegerField(default=0)
    joining_date = models.DateField()
    designation = models.CharField(max_length=100)
    department = models.ForeignKey(Department, on_delete=models.CASCADE)
    salary = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    postal_code = models.CharField(max_length=20)
    country = models.CharField(max_length=100)
    emergency_contact = models.JSONField(default=dict, blank=True)
    is_class_teacher = models.BooleanField(default=False)
    class_teacher_of = models.ForeignKey('students.Class', on_delete=models.SET_NULL, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    profile_photo_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.employee_id})"
    
    class Meta:
        db_table = 'teachers'
