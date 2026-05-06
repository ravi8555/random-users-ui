import React from 'react';

export const DetailItem = ({ icon, label, value, className = '' }) => {
  if (!value && value !== 0) return null;
  
  return (
    <div className={`flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition ${className}`}>
      <div className="text-indigo-500 mt-0.5">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-sm text-gray-800 break-words">{value}</p>
      </div>
    </div>
  );
};

export default DetailItem;