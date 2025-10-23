import React, { useState } from "react";

interface PostFormProps {
  user: { username: string; role: string };
  onPublish: (post: { title: string; content: string; username: string }) => Promise<void>;
}

const PostForm: React.FC<PostFormProps> = ({ user, onPublish }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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
    <form className="post-form" onSubmit={handleSubmit}>
      <h2 className="post-form-title">Novo Post</h2>
      <label htmlFor="titulo">Título</label>
      <input
        id="titulo"
        className="post-form-input"
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Escreve o título aqui"
        required
      />
      <label htmlFor="conteudo">Conteúdo</label>
      <textarea
        id="conteudo"
        className="post-form-textarea"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Escrever o Novo Post AQUI"
        required
      />
      <button type="submit" className="post-form-btn">PUBLICAR</button>
      {success && <div className="success-message">{success}</div>}
      {error && <div className="error-message">{error}</div>}
    </form>
  );
};

export default PostForm;
