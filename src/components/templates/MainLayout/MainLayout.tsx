import { ReactNode } from 'react';
import type { BaseComponentProps } from '../../../types/index';

export interface MainLayoutProps extends BaseComponentProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
}

export const MainLayout = ({ leftPanel, rightPanel, className = '' }: MainLayoutProps) => {
  return (
    <div className={`flex flex-col lg:flex-row h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 ${className}`}>
      <div className="w-full lg:w-1/2 xl:w-2/5 border-b lg:border-b-0 lg:border-r border-gray-200/50 flex flex-col shadow-lg lg:shadow-xl bg-white/80 backdrop-blur-sm">
        {leftPanel}
      </div>

      <div className="w-full lg:w-1/2 xl:w-3/5 flex flex-col bg-white/90 backdrop-blur-sm shadow-lg lg:shadow-xl">
        {rightPanel}
      </div>
    </div>
  );
};

