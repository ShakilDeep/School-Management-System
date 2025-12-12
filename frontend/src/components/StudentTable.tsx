import React, { useState } from 'react';
import Button from './Button';
import ConfirmationModal from './ConfirmationModal';

interface Student {
  id: string;
  name: string;
  class: string;
  section: string;
}

interface StudentTableProps {
  students: Student[];
  onDelete: (id: string) => void;
}

const StudentTable: React.FC<StudentTableProps> = ({ students, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (studentToDelete) {
      onDelete(studentToDelete.id);
      setShowDeleteModal(false);
    }
  };

  const handleEditClick = (student: Student) => {
    console.log('Edit student:', student);
    // Implement edit functionality
  };

  return (
    <>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Class</th>
              <th>Section</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td className="student-id">{student.id}</td>
                <td className="student-name">{student.name}</td>
                <td className="student-class">{student.class}</td>
                <td className="student-section">{student.section}</td>
                <td className="actions-cell">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleEditClick(student)}
                    aria-label={`Edit ${student.name}`}
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="danger" 
                    size="sm" 
                    onClick={() => handleDeleteClick(student)}
                    aria-label={`Delete ${student.name}`}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Student"
        message={`Are you sure you want to delete ${studentToDelete?.name}? This action cannot be undone.`}
        confirmText="Delete"
        isDanger={true}
      />
    </>
  );
};

export default StudentTable;