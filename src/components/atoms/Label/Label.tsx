import { LabelHTMLAttributes, ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types/index';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement>, BaseComponentProps {
  children: ReactNode;
  required?: boolean;
}

export const Label = ({
  children,
  required = false,
  className = '',
  ...props
}: LabelProps) => {
  return (
    <label
      className={`block text-sm font-medium text-gray-700 ${className}`}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
};

