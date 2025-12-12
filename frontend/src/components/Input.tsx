import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  helperText, 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'form-input';
  const errorClasses = error ? 'form-input-error' : '';
  const fullWidthClasses = fullWidth ? 'form-input-full-width' : '';
  
  const combinedClasses = `${baseClasses} ${errorClasses} ${fullWidthClasses} ${className}`.trim();
  
  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={props.id}>
          {label}
          {props.required && <span className="form-required">*</span>}
        </label>
      )}
      <input 
        className={combinedClasses} 
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : props.id ? `${props.id}-helper` : undefined}
        {...props}
      />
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

export default Input;