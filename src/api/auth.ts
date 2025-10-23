const API_URL = "http://localhost:3001";

export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/users?username=${username}&password=${password}`);
  const users = await res.json();
  return users[0];
}
