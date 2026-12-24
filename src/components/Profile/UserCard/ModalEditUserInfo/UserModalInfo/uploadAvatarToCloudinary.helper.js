import { handleApiRequest } from '@/helpers/handleApiRequest';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function validateAvatarFile(file) {
  if (!file) {
    return 'Please select an image file';
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Only JPG, PNG, or WEBP images are allowed';
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'File size must be less than 5 MB';
  }

  return null;
}

export function uploadAvatarToCloudinary(file) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    return {
      success: false,
      error: 'Cloudinary env variables are missing',
    };
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);

  const fetchPromise = fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );
  return handleApiRequest(fetchPromise);
}
