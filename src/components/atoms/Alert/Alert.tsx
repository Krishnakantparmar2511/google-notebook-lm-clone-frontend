import { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types/index';

export interface AlertProps extends BaseComponentProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children: ReactNode;
  onClose?: () => void;
}

const variantClasses = {
  success: 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300 text-green-800 shadow-sm',
  error: 'bg-gradient-to-r from-red-50 to-pink-50 border-red-300 text-red-800 shadow-sm',
  warning: 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-300 text-yellow-800 shadow-sm',
  info: 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-blue-800 shadow-sm',
};

export const Alert = ({
  variant = 'info',
  title,
  children,
  onClose,
  className = '',
}: AlertProps) => {
  return (
    <div className={`p-3 sm:p-4 border-2 rounded-xl ${variantClasses[variant]} ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {title && <h4 className="font-semibold mb-1.5 text-sm sm:text-base">{title}</h4>}
          <div className="text-sm sm:text-base">{children}</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="shrink-0 text-current opacity-70 hover:opacity-100 transition-opacity text-lg sm:text-xl font-bold"
            aria-label="Close"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

