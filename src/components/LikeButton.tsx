import React, { useEffect, useState } from "react";

// Interface do botão de like persistente, com proteção de login
interface LikeButtonProps {
  postId: string;
  username: string;
  requireLogin: (action: () => void) => void;
}

// Funções para likes persistentes (ajuste o caminho se separar em api/likes.ts)
const API_URL = "http://localhost:3001";

async function fetchLikes(postId: string) {
  const res = await fetch(`${API_URL}/likes?postId=${postId}`);
  return res.json();
}

async function addLike(postId: string, username: string) {
  const res = await fetch(`${API_URL}/likes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ postId, username })
  });
  return res.json();
}

async function removeLike(postId: string, username: string) {
  const res = await fetch(`${API_URL}/likes?postId=${postId}&username=${username}`);
  const likes = await res.json();
  if (likes.length > 0) {
    await fetch(`${API_URL}/likes/${likes[0].id}`, { method: "DELETE" });
  }
}

const LikeButton: React.FC<LikeButtonProps> = ({ postId, username, requireLogin }) => {
  const [likes, setLikes] = useState<string[]>([]);
  const [hasLiked, setHasLiked] = useState(false);

  // Carrega os likes ao montar/mudar de post/user
  useEffect(() => {
    fetchLikes(postId).then(data => {
      setLikes(data.map((l: any) => l.username));
      setHasLiked(data.some((l: any) => l.username === username));
    });
  }, [postId, username]);

  const handleLike = async () => {
    if (hasLiked) {
      await removeLike(postId, username);
    } else {
      await addLike(postId, username);
    }
    const data = await fetchLikes(postId);
    setLikes(data.map((l: any) => l.username));
    setHasLiked(data.some((l: any) => l.username === username));
  };

  const handleClick = () => {
    if (!username) {
      requireLogin(() => handleLike());
    } else {
      handleLike();
    }
  };

  return (
    <button onClick={handleClick} className={`like-button ${hasLiked ? "liked" : ""}`}>
      {hasLiked ? <span aria-hidden="true">❤️</span> : <span aria-hidden="true">🤍</span>}
      <span className="like-count">{likes.length}</span>
    </button>
  );
};

export default LikeButton;
