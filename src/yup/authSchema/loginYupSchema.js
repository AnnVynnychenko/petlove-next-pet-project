import { object } from 'yup';
import { emailField, passwordField } from '@/yup/authSchema/baseAuthSchema';

export const loginYupSchema = object().shape({
  email: emailField,
  password: passwordField,
});
