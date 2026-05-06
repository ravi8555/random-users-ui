import React from 'react';
import { 
  X, Mail, Phone, MapPin, Calendar, Users, Globe, 
  UserCheck, Clock, Award, Sparkles, Hash, Flag 
} from 'lucide-react';
import { DetailItem } from './DetailItem';
import { formatDate, calculateAge, formatLocation } from '../utils/formatters';

export const UserDetailModal = ({ user, onClose }) => {
  if (!user) return null;

  const fullName = `${user.name?.title || ''} ${user.name?.first || ''} ${user.name?.last || ''}`.trim();
  const age = user.dob?.age || calculateAge(user.dob?.date);
  const genderClass = user.gender === 'male' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700';
  const genderIcon = user.gender === 'male' ? '👨' : '👩';

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-container animate-fade-in-up">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Sparkles size={24} className="text-indigo-500" />
            User Profile
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Column - Avatar & Basic Info */}
            <div className="md:w-1/3">
              <div className="relative">
                <img 
                  src={user.picture?.large} 
                  alt={fullName}
                  className="w-full rounded-2xl shadow-lg"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=6366f1&color=fff&size=400`;
                  }}
                />
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                  <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold shadow-md ${genderClass}`}>
                    {genderIcon} {user.gender === 'male' ? 'Male' : 'Female'}
                  </span>
                </div>
              </div>
              
              <div className="mt-8 text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <Hash size="14" />
                  <span>User ID: {user.id}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <Flag size="14" />
                  <span>Nationality: {user.nat}</span>
                </div>
              </div>
            </div>

            {/* Right Column - Detailed Information */}
            <div className="md:w-2/3 space-y-5">
              {/* Name Section */}
              <div>
                <h3 className="text-3xl font-bold text-gray-800">
                  {fullName}
                </h3>
                <p className="text-indigo-600 text-sm mt-1 flex items-center gap-1">
                  <Award size={14} /> Verified User
                </p>
              </div>

              {/* Contact Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <DetailItem 
                  icon={<Mail size={18} />} 
                  label="Email" 
                  value={user.email} 
                />
                <DetailItem 
                  icon={<Phone size={18} />} 
                  label="Phone" 
                  value={user.phone} 
                />
                <DetailItem 
                  icon={<Phone size={18} />} 
                  label="Cell" 
                  value={user.cell} 
                />
                <DetailItem 
                  icon={<MapPin size={18} />} 
                  label="Location" 
                  value={formatLocation(user.location)} 
                />
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <DetailItem 
                  icon={<Calendar size={18} />} 
                  label="Date of Birth" 
                  value={formatDate(user.dob?.date)} 
                />
                <DetailItem 
                  icon={<Users size={18} />} 
                  label="Age" 
                  value={`${age} years old`} 
                />
                <DetailItem 
                  icon={<UserCheck size={18} />} 
                  label="Registered Since" 
                  value={formatDate(user.registered?.date)} 
                />
                <DetailItem 
                  icon={<Clock size={18} />} 
                  label="Timezone" 
                  value={`${user.location?.timezone?.offset} - ${user.location?.timezone?.description}`} 
                />
                <DetailItem 
                  icon={<Globe size={18} />} 
                  label="Coordinates" 
                  value={`${user.location?.coordinates?.latitude}, ${user.location?.coordinates?.longitude}`} 
                />
                <DetailItem 
                  icon={<MapPin size={18} />} 
                  label="Street Address" 
                  value={`${user.location?.street?.number} ${user.location?.street?.name}`} 
                />
              </div>

              {/* Login Information Card */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-indigo-900 mb-3 flex items-center gap-2">
                  <Sparkles size={16} />
                  Login Credentials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/60 rounded-lg p-2">
                    <span className="text-gray-500 block text-xs">Username</span>
                    <span className="font-mono text-indigo-700">@{user.login?.username}</span>
                  </div>
                  <div className="bg-white/60 rounded-lg p-2">
                    <span className="text-gray-500 block text-xs">UUID</span>
                    <span className="font-mono text-xs break-all">{user.login?.uuid}</span>
                  </div>
                </div>
              </div>

              {/* Fun Fact / Quote (Optional) */}
              <div className="text-center text-xs text-gray-400 pt-2">
                <i>“Random user from {user.location?.country} • Member since {new Date(user.registered?.date).getFullYear()}”</i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailModal;