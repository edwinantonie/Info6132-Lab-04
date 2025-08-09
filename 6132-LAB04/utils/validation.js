// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation
export const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Event form validation
export const validateEventForm = (eventData) => {
  const errors = {};

  if (!eventData.title || eventData.title.trim() === '') {
    errors.title = 'Title is required';
  }

  if (!eventData.description || eventData.description.trim() === '') {
    errors.description = 'Description is required';
  }

  if (!eventData.location || eventData.location.trim() === '') {
    errors.location = 'Location is required';
  }

  if (!eventData.date) {
    errors.date = 'Date is required';
  }

  if (!eventData.time) {
    errors.time = 'Time is required';
  }

  return errors;
};