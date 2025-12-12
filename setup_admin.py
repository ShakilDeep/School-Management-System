import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'school_management.settings')
django.setup()

from django.contrib.auth import get_user_model
from users.models import Role

User = get_user_model()

def create_admin_user():
    # Create roles first
    roles = [
        'student', 'teacher', 'parent', 'admin', 'super_admin', 'principal',
        'vice_principal', 'office_admin', 'department_head', 'senior_teacher',
        'finance_manager', 'accountant', 'librarian', 'lab_assistant', 'transport_manager'
    ]
    
    for role_name in roles:
        role, created = Role.objects.get_or_create(role_name=role_name)
        if created:
            print(f"Created role: {role_name}")
    
    # Check if admin user already exists
    if User.objects.filter(email='admin@example.com').exists():
        print("Admin user already exists")
        return
    
    # Create admin user
    admin_user = User.objects.create_superuser(
        email='admin@example.com',
        username='admin',
        password='admin123'
    )
    
    # Assign super_admin role
    super_admin_role = Role.objects.get(role_name='super_admin')
    admin_user.role = super_admin_role
    admin_user.save()
    
    print("Admin user created successfully!")
    print("Email: admin@example.com")
    print("Password: admin123")

if __name__ == "__main__":
    create_admin_user()