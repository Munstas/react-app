const API_URL = "http://localhost:3001";

export async function fetchLikes(postId: string) {
  const res = await fetch(`${API_URL}/likes?postId=${postId}`);
  return res.json();
}

export async function addLike(postId: string, username: string) {
  const res = await fetch(`${API_URL}/likes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ postId, username })
  });
  return res.json();
}

export async function removeLike(postId: string, username: string) {
  // Busca o like
  const res = await fetch(`${API_URL}/likes?postId=${postId}&username=${username}`);
  const likes = await res.json();
  if (likes.length > 0) {
    await fetch(`${API_URL}/likes/${likes[0].id}`, { method: "DELETE" });
  }
}
