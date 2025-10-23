const API_URL = "http://localhost:3001";

export interface Comment {
  id: string;         // era number
  postId: string;     // era number
  text: string;
  username: string;
}

export async function fetchComments(postId: string): Promise<Comment[]> {
  const res = await fetch(`${API_URL}/comments?postId=${postId}`);
  return res.json();
}

export async function addComment(comment: Omit<Comment, "id">): Promise<Comment> {
  const res = await fetch(`${API_URL}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment)
  });
  return res.json();
}

