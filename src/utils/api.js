export const fetchUsers = async (page = 1, limit = 10) => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`,
    );
    if (!response.ok) throw new Error('Network error');
    const data = await response.json();
    console.log(`✅ API loaded page ${page} → ${data.length} users`);
    return data;
  } catch (err) {
    console.error('❌ API Error:', err);
    throw err;
  }
};
