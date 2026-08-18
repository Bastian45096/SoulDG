export interface RegisterFormData {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface PasswordStatus {
  strength: 'weak' | 'medium' | 'strong' | '';
  text: string;
  requirements: {
    lengthMet: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}