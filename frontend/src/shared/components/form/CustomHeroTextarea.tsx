import React from 'react';

interface CustomHeroTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const CustomHeroTextarea: React.FC<CustomHeroTextareaProps> = ({ label, ...props }) => {
  return (
    <div className="w-full">
      <label className="text-base font-medium text-gray-700 mb-2 block">
        {label}
      </label>
      <textarea
        {...props}
        className="w-full text-gray-900 text-base bg-gray-50 hover:bg-gray-100 border-0 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
      />
    </div>
  );
};

export default CustomHeroTextarea;
