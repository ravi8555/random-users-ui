export const formatDate = (dateString) => {
  if (!dateString) return 'Not available';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const calculateAge = (dateString) => {
  if (!dateString) return null;
  const birthDate = new Date(dateString);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

export const formatLocation = (location) => {
  if (!location) return 'Not available';
  const { street, city, state, country, postcode } = location;
  const streetStr = street ? `${street.number} ${street.name}` : '';
  return [streetStr, city, state, country, postcode].filter(Boolean).join(', ');
};

export const getInitials = (name) => {
  if (!name) return '?';
  return `${name.first?.[0] || ''}${name.last?.[0] || ''}`.toUpperCase();
};

export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};