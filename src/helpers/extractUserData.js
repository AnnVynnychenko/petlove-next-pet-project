export function extractUserData(data = {}) {
  const { noticesViewed, noticesFavorites, pets, token, ...userData } = data;

  return {
    userData,
    noticesFavorites: noticesFavorites || [],
    noticesViewed: noticesViewed || [],
    pets: pets || [],
  };
}
