from rest_framework import serializers
from .models import AcademicYear, Class, Section, Student, Parent, StudentParent


class AcademicYearSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicYear
        fields = '__all__'


class ClassSerializer(serializers.ModelSerializer):
    class Meta:
        model = Class
        fields = '__all__'


class SectionSerializer(serializers.ModelSerializer):
    class_field_name = serializers.CharField(source='class_field.class_name', read_only=True)
    
    class Meta:
        model = Section
        fields = '__all__'
        read_only_fields = ('class_field_name',)


class StudentParentSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.first_name', read_only=True)
    parent_name = serializers.CharField(source='parent.father_name', read_only=True)
    
    class Meta:
        model = StudentParent
        fields = '__all__'
        read_only_fields = ('student_name', 'parent_name')


class ParentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Parent
        fields = '__all__'


class StudentSerializer(serializers.ModelSerializer):
    class_field_name = serializers.CharField(source='class_field.class_name', read_only=True)
    section_name = serializers.CharField(source='section.section_name', read_only=True)
    academic_year_name = serializers.CharField(source='academic_year.year_name', read_only=True)
    
    class Meta:
        model = Student
        fields = '__all__'
        read_only_fields = ('class_field_name', 'section_name', 'academic_year_name')