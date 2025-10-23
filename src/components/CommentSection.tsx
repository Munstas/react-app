import React, { useEffect, useState } from "react";
import { fetchComments, addComment, Comment } from "../api/comments";

interface User {
  username: string;
}

interface CommentSectionProps {
  postId: string;
  user?: User | null; // Agora pode ser nulo ou indefinido
  onlyCount?: boolean;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId, user, onlyCount }) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchComments(postId).then(setComments);
  }, [postId]);

  if (onlyCount) {
    return <>{comments.length}</>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError("É necessário iniciar sessão para comentar.");
      return;
    }
    if (comment.trim()) {
      try {
        const newComment = await addComment({
          postId,
          text: comment,
          username: user.username
        });
        setComments((prev) => [...prev, newComment]);
        setComment('');
        setSuccess("Comentário enviado!");
        setError(null);
        setTimeout(() => setSuccess(null), 2000);
      } catch {
        setError("Erro ao enviar comentário.");
        setSuccess(null);
      }
    } else {
      setError("O comentário não pode estar vazio.");
      setSuccess(null);
    }
  };

  return (
    <div className="comment-section">
      <h4>Comentários ({comments.length})</h4>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <span className="comment-username">{c.username || "Utilizador"}</span>: {c.text}
          </li>
        ))}
      </ul>
      {user ? (
        <form onSubmit={handleSubmit}>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Adicione um comentário..."
            required
          />
          <button type="submit">Enviar</button>
        </form>
      ) : (
        <div className="comment-login-message">
          Inicie sessão para enviar comentários.
        </div>
      )}
      {success && <div className="success-message">{success}</div>}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default CommentSection;
