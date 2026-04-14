/**
 * Validators
 * Strict validation logic for all auth form fields
 * Used on frontend for real-time validation
 */

// ========================
// Regex Patterns
// ========================

/** Email: lowercase only, standard email format */
export const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

/** Name: alphabets and spaces only, minimum 3 characters */
export const NAME_REGEX = /^[a-zA-Z ]{3,}$/;

/** Password: min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char */
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// ========================
// Validation Functions
// ========================

/**
 * Validate email address
 * Must be lowercase, valid format
 */
export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return 'Email is required';
  }

  // Check for uppercase characters
  if (email !== email.toLowerCase()) {
    return 'Email must be lowercase only';
  }

  if (!EMAIL_REGEX.test(email)) {
    return 'Please enter a valid email address';
  }

  return undefined;
};

/**
 * Validate name
 * Only alphabets + spaces, min 3 characters
 */
export const validateName = (name: string): string | undefined => {
  if (!name.trim()) {
    return 'Name is required';
  }

  if (name.trim().length < 3) {
    return 'Name must be at least 3 characters';
  }

  if (!NAME_REGEX.test(name.trim())) {
    return 'Name can only contain alphabets and spaces';
  }

  return undefined;
};

/**
 * Validate password
 * Min 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char
 */
export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return 'Password is required';
  }

  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }

  if (!/(?=.*[a-z])/.test(password)) {
    return 'Password must contain at least 1 lowercase letter';
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    return 'Password must contain at least 1 uppercase letter';
  }

  if (!/(?=.*\d)/.test(password)) {
    return 'Password must contain at least 1 number';
  }

  if (!/(?=.*[@$!%*?&])/.test(password)) {
    return 'Password must contain at least 1 special character (@$!%*?&)';
  }

  return undefined;
};

/**
 * Validate confirm password
 * Must match the original password
 */
export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): string | undefined => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }

  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }

  return undefined;
};

/**
 * Check if the entire register form is valid
 */
export const isRegisterFormValid = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
): boolean => {
  return (
    !validateName(name) &&
    !validateEmail(email) &&
    !validatePassword(password) &&
    !validateConfirmPassword(password, confirmPassword)
  );
};

/**
 * Check if the entire login form is valid
 */
export const isLoginFormValid = (email: string, password: string): boolean => {
  return !validateEmail(email) && !validatePassword(password);
};
