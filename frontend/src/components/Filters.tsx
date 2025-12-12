import React from 'react';

interface FiltersProps {
  onSearchChange: (value: string) => void;
  onClassChange: (value: string) => void;
  onSectionChange: (value: string) => void;
  searchValue: string;
  classValue: string;
  sectionValue: string;
}

const Filters: React.FC<FiltersProps> = ({ 
  onSearchChange, 
  onClassChange, 
  onSectionChange,
  searchValue,
  classValue,
  sectionValue
}) => {
  return (
    <div className="filters">
      <input 
        type="text" 
        placeholder="Search students..." 
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select 
        value={classValue}
        onChange={(e) => onClassChange(e.target.value)}
      >
        <option value="">All Classes</option>
        <option value="Grade 8">Grade 8</option>
        <option value="Grade 9">Grade 9</option>
        <option value="Grade 10">Grade 10</option>
        <option value="Grade 11">Grade 11</option>
        <option value="Grade 12">Grade 12</option>
      </select>
      <select 
        value={sectionValue}
        onChange={(e) => onSectionChange(e.target.value)}
      >
        <option value="">All Sections</option>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
      </select>
    </div>
  );
};

export default Filters;