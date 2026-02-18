const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5173';
const RES_API_BASE = import.meta.env.VITE_RES_API_BASE || 'http://localhost:5001';

export async function login({ username, password }) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  
  const data = await res.json();
  return {token: data.token};
}

export async function fetchRecipes(auth) {
    const res = await fetch(`${RES_API_BASE}/api/recipes`, {
    headers: { Authorization: `Bearer ${auth.token}` },
    });
    if (!res.ok) throw new Error('Failed to fetch recipes');
    return res.json();
}

export async function logout(auth) {
}

