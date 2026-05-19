export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

export const validateBloodType = (bloodType: string): boolean => {
  const validTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  return validTypes.includes(bloodType);
};

export const validateUrgency = (urgency: string): boolean => {
  const validUrgencies = ['critical', 'urgent', 'normal'];
  return validUrgencies.includes(urgency);
};

export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 500);
};

export const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return phone;
};

export const validateCity = (city: string): boolean => {
  return city.trim().length >= 2 && city.trim().length <= 100;
};

export const validateArea = (area: string): boolean => {
  return area.trim().length >= 2 && area.trim().length <= 100;
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= 2 && name.trim().length <= 100;
};