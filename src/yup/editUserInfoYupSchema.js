import { object } from 'yup';
import { emailField, trimString } from '@/yup/authSchema/baseAuthSchema';

const avatarRegexp = /^https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp|webp)$/;
const phoneRegexp = /^\+38\d{10}$/;

export const avatarField = trimString
  .default('')
  .test(
    'avatar-url-or-empty',
    'Invalid avatar URL format (example: https://example.com/avatar.webp)',
    value => !value || avatarRegexp.test(value)
  );
export const phoneField = trimString
  .required('Phone number is required')
  .matches(phoneRegexp, 'Invalid phone number format (example: +380501234567)');

export const editUserInfoYupSchema = object().shape({
  avatar: avatarField,
  name: trimString.required('Name is required'),
  email: emailField,
  phone: phoneField,
});
