import React from 'react';
import { MapPin, Mail, Phone, Calendar, Users } from 'lucide-react';
import { calculateAge, truncateText } from '../utils/formatters';

export const UserCard = ({ user, onClick }) => {
  if (!user) return null;

  const fullName = `${user.name?.title || ''} ${user.name?.first || ''} ${user.name?.last || ''}`.trim();
  const location = `${user.location?.city || ''}, ${user.location?.country || ''}`;
  const age = user.dob?.age || calculateAge(user.dob?.date);
  const genderClass = user.gender === 'male' 
    ? 'bg-blue-100 text-blue-700' 
    : 'bg-pink-100 text-pink-700';

  return (
    <div 
      onClick={() => onClick(user)}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group border border-gray-100 hover:border-indigo-200 card-hover"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(user)}
    >
      <div className="relative overflow-hidden">
        <img 
          src={user.picture?.large} 
          alt={fullName}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=6366f1&color=fff`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold shadow-md ${genderClass}`}>
            {user.gender === 'male' ? '♂ Male' : '♀ Female'}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
          {fullName}
        </h3>
        
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Mail size={14} className="text-indigo-500 flex-shrink-0" />
            <span className="truncate">{truncateText(user.email, 35)}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin size={14} className="text-indigo-500 flex-shrink-0" />
            <span className="truncate">{truncateText(location, 30)}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Phone size={12} /> 
            <span className="hidden sm:inline">{truncateText(user.phone, 12)}</span>
            <span className="sm:hidden">Call</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={12} /> 
            Age: {age}
          </span>
          <span className="flex items-center gap-1">
            <Users size={12} /> 
            {user.nat}
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;