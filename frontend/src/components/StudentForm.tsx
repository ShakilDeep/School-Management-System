import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';
import Select from './Select';

interface StudentFormProps {
  onSubmit: (student: any) => void; // In a real app, this would be more specific
  onCancel: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    section: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: `STU${Math.floor(Math.random() * 10000)}`, // In a real app, this would come from the server
      ...formData
    });
    setFormData({ name: '', class: '', section: '' });
  };

  return (
    <div className="form-container">
      <h3 className="form-title">Add New Student</h3>
      <form onSubmit={handleSubmit}>
        <Input
          label="Name"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter student name"
        />
        
        <Select
          label="Class"
          id="class"
          name="class"
          value={formData.class}
          onChange={handleChange}
          required
          options={[
            { value: '', label: 'Select Class' },
            { value: 'Grade 8', label: 'Grade 8' },
            { value: 'Grade 9', label: 'Grade 9' },
            { value: 'Grade 10', label: 'Grade 10' },
            { value: 'Grade 11', label: 'Grade 11' },
            { value: 'Grade 12', label: 'Grade 12' }
          ]}
        />
        
        <Select
          label="Section"
          id="section"
          name="section"
          value={formData.section}
          onChange={handleChange}
          required
          options={[
            { value: '', label: 'Select Section' },
            { value: 'A', label: 'A' },
            { value: 'B', label: 'B' },
            { value: 'C', label: 'C' }
          ]}
        />
        
        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="primary">Save Student</Button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;