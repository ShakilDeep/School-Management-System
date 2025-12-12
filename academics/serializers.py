from rest_framework import serializers
from .models import Subject, SubjectTeacher


class SubjectSerializer(serializers.ModelSerializer):
    class_field_name = serializers.CharField(source='class_field.class_name', read_only=True)
    
    class Meta:
        model = Subject
        fields = '__all__'
        read_only_fields = ('class_field_name',)


class SubjectTeacherSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source='subject.subject_name', read_only=True)
    teacher_name = serializers.CharField(source='teacher.first_name', read_only=True)
    section_name = serializers.CharField(source='section.section_name', read_only=True)
    academic_year_name = serializers.CharField(source='academic_year.year_name', read_only=True)
    
    class Meta:
        model = SubjectTeacher
        fields = '__all__'
        read_only_fields = ('subject_name', 'teacher_name', 'section_name', 'academic_year_name')