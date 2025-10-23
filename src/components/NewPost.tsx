import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBar";
import "./NewPost.css";



interface User {
  username: string;
  role: string;
}

interface NewPostProps {
  user: User;
  onPublish: (post: { title: string; content: string; username: string }) => Promise<void>;
  onLogout: () => void;
}

const NewPost: React.FC<NewPostProps> = ({ user, onPublish, onLogout }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      try {
        await onPublish({
          title,
          content,
          username: user.username
        });
        setTitle('');
        setContent('');
        setSuccess("Post publicado com sucesso!");
        setError(null);
        setTimeout(() => setSuccess(null), 2000);
      } catch {
        setError("Erro ao publicar o post. Tente novamente.");
        setSuccess(null);
      }
    } else {
      setError("Preencha todos os campos.");
      setSuccess(null);
    }
  };

  return (
    <>
      <HeaderBar 
        isLoggedIn={!!user}
        username={user?.username ?? ""}
        role={user?.role ?? ""}
        onLogout={onLogout}
        onModerate={() => navigate("/moderacao")} />
      <div className="newpost-section">
        <div className="newpost-container">
          <div className="logo">LOGO</div>
          <form className="newpost-form" onSubmit={handleSubmit}>
            <h2 className="newpost-title">Novo Post</h2>
            <label htmlFor="titulo">Título</label>
            <input
              id="titulo"
              className="newpost-input"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Escreve o título aqui"
              required
            />
            <label htmlFor="conteudo">Conteúdo</label>
            <textarea
              id="conteudo"
              className="newpost-textarea"
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Escrever o Novo Post AQUI"
              required
            />
            <button type="submit" className="newpost-btn">PUBLICAR</button>
            {success && <div className="success-message">{success}</div>}
            {error && <div className="error-message">{error}</div>}
          </form>
        </div>
        <aside className="newpost-trends">
          <h3>TRENDS</h3>
          <ul>
            <li>#tecnologia</li>
            <li>#web</li>
            <li>#react</li>
          </ul>
        </aside>
      </div>
    </>
  );
};

export default NewPost;
