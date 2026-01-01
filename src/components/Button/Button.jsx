import React from 'react';
import { Loader2 } from 'lucide-react';
import './Button.css';

const Button = ({ 
  children, 
  loading = false, 
  disabled, 
  className = '', 
  ...props 
}) => {
  return (
    <button
      className={`button ${className} ${loading ? 'button--loading' : ''}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="button__spinner" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;

