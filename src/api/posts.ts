// src/api/posts.ts
export interface Post {
  id: string;
  title: string;
  content: string;
  username: string;
}

const API_URL = "http://localhost:3001";

// Função para buscar posts
export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`);
  return res.json();
}

// Função para adicionar post
export async function addPost(post: Omit<Post, "id">): Promise<Post> {
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
}

// Função para atualizar post
export async function updatePost(post: Post): Promise<Post> {
  const res = await fetch(`${API_URL}/posts/${post.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
}


// Remover um post
export async function deletePost(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE"
  } as RequestInit);
  if (!res.ok) throw new Error("Erro ao remover post");
}
