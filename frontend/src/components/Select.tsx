import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  fullWidth?: boolean;
}

const Select: React.FC<SelectProps> = ({ 
  label, 
  error, 
  helperText, 
  options,
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'form-select';
  const errorClasses = error ? 'form-select-error' : '';
  const fullWidthClasses = fullWidth ? 'form-select-full-width' : '';
  
  const combinedClasses = `${baseClasses} ${errorClasses} ${fullWidthClasses} ${className}`.trim();
  
  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={props.id}>
          {label}
          {props.required && <span className="form-required">*</span>}
        </label>
      )}
      <select 
        className={combinedClasses} 
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : props.id ? `${props.id}-helper` : undefined}
        {...props}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <div className="form-error" id={`${props.id}-error`}>
          {error}
        </div>
      )}
      {helperText && !error && (
        <div className="form-helper" id={`${props.id}-helper`}>
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Select;