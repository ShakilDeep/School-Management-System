from rest_framework import serializers
from .models import ExamType, Exam, ExamSchedule, GradingSystem, ExamResult


class ExamTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamType
        fields = '__all__'


class ExamSerializer(serializers.ModelSerializer):
    exam_type_name = serializers.CharField(source='exam_type.type_name', read_only=True)
    class_name = serializers.CharField(source='class_field.class_name', read_only=True)
    academic_year_name = serializers.CharField(source='academic_year.year_name', read_only=True)
    
    class Meta:
        model = Exam
        fields = '__all__'
        read_only_fields = ('exam_type_name', 'class_name', 'academic_year_name')


class ExamScheduleSerializer(serializers.ModelSerializer):
    exam_name = serializers.CharField(source='exam.exam_name', read_only=True)
    subject_name = serializers.CharField(source='subject.subject_name', read_only=True)
    section_name = serializers.CharField(source='section.section_name', read_only=True)
    
    class Meta:
        model = ExamSchedule
        fields = '__all__'
        read_only_fields = ('exam_name', 'subject_name', 'section_name')


class GradingSystemSerializer(serializers.ModelSerializer):
    class_name = serializers.CharField(source='class_field.class_name', read_only=True)
    
    class Meta:
        model = GradingSystem
        fields = '__all__'
        read_only_fields = ('class_name',)


class ExamResultSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.first_name', read_only=True)
    exam_schedule_name = serializers.CharField(source='exam_schedule.exam.exam_name', read_only=True)
    subject_name = serializers.CharField(source='exam_schedule.subject.subject_name', read_only=True)
    entered_by_name = serializers.CharField(source='entered_by.username', read_only=True)
    
    class Meta:
        model = ExamResult
        fields = '__all__'
        read_only_fields = ('student_name', 'exam_schedule_name', 'subject_name', 'entered_by_name')