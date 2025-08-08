import { TextInput } from '@mantine/core';
import type { ReactNode } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: ReactNode;
  disabled?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  radius?: number | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  w?: string | number;
  mb?: number;
  styles?: any;
}

export function Input({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  error, 
  disabled = false,
  size = 'md',
  radius = 12,
  w = '100%',
  mb = 20,
  styles
}: InputProps) {
  const defaultStyles = {
    label: {
      marginBottom: 8,
      color: '#343a40',
      fontWeight: 500,
      fontSize: '15px',
    },
    input: {
      border: '1px solid #e9ecef',
      backgroundColor: '#ffffff',
      color: '#212529',
      fontSize: '15px',
      height: '44px',
      width: '100%',
      borderRadius: '12px',
      padding: '0 16px',
      '&:focus': {
        borderColor: '#228be6',
        boxShadow: '0 0 0 1px #228be6',
      },
      '&::placeholder': {
        color: '#adb5bd',
        opacity: 1,
      },
    },
  };

  return (
    <TextInput
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      error={error}
      disabled={disabled}
      size={size}
      radius={radius}
      w={w}
      mb={mb}
      styles={styles || defaultStyles}
    />
  );
}
