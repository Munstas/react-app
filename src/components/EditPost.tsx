import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBar";
import "./EditPost.css";

interface EditPostProps {
  post: { id: string; title: string; content: string; username: string };
  onSave: (updatedPost: { id: string; title: string; content: string; username: string }) => void;
  onCancel: () => void;
  onLogout: () => void;
  user: { username: string; role: string };
  onDelete: (postId: string) => void;
  onLoginClick: () => void;
  onModerate: () => void;
}

const EditPost: React.FC<EditPostProps> = ({
  post,
  onSave,
  onCancel,
  onLogout,
  user,
  onDelete,
  onLoginClick,
  onModerate,
}) => {
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onSave({
        id: post.id,
        title,
        content,
        username: post.username,
      });
      setSuccess("Post atualizado com sucesso!");
      setError(null);
      setTimeout(() => setSuccess(null), 2000);
    } else {
      setError("Preencha todos os campos.");
      setSuccess(null);
    }
  };

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja apagar este post?")) {
      onDelete(post.id);
    }
  };

  return (
    <div className="editpost-section">
      <div className="editpost-container">
        <HeaderBar
          username={user.username}
          role={user.role}
          isLoggedIn={true}
          onLogout={onLogout}
          onLoginClick={onLoginClick}
          onModerate={onModerate}
        />
        <span className="logo">LOGO</span>
        <form className="editpost-form" onSubmit={handleSubmit}>
          <div className="editpost-title">Editar Post</div>
          <input
            className="editpost-input"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Editar título"
            required
          />
          <textarea
            className="editpost-textarea"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Editar conteúdo do post"
            required
          />
          <div className="editpost-actions">
            <button className="salvar-btn" type="submit">SALVAR</button>
            <button className="cancelar-btn" type="button" onClick={onCancel}>CANCELAR</button>
            <button
              className="apagar-btn"
              type="button"
              onClick={handleDelete}
            >
              APAGAR POST
            </button>
          </div>
          {success && <div className="success-message">{success}</div>}
          {error && <div className="error-message">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default EditPost;
