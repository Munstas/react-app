import React, { useEffect, useState } from "react";
import { fetchReports, deleteReport, Report } from "../api/reports";
import { fetchPosts, deletePost } from "../api/posts";
import "./ModerationPage.css"; // Novo arquivo de estilos

const API_URL = "http://localhost:3001";

async function deleteUserAndPosts(username: string) {
  const posts = await fetchPosts();
  for (const post of posts.filter(p => p.username === username)) {
    await deletePost(post.id);
  }
  // Remove user
  const users = await fetch(`${API_URL}/users?username=${username}`).then(r => r.json());
  if (users.length > 0) {
    await fetch(`${API_URL}/users/${users[0].id}`, { method: "DELETE" });
  }
}

const ModerationPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReports().then(setReports);
  }, []);

  const handleDeletePost = async (postId: string, reportId: string) => {
    try {
      await deletePost(postId);
      await deleteReport(reportId);
      setReports(reports.filter(r => r.id !== reportId));
      setSuccess("Post removido com sucesso.");
    } catch {
      setError("Erro ao remover post.");
    }
    setTimeout(() => setSuccess(null), 2000);
  };

  const handleBan = async (reportedUser: string, reportId: string) => {
    try {
      await deleteUserAndPosts(reportedUser);
      await deleteReport(reportId);
      setReports(reports.filter(r => r.id !== reportId));
      setSuccess("Usuário banido e posts removidos.");
    } catch {
      setError("Erro ao banir usuário.");
    }
    setTimeout(() => setSuccess(null), 2000);
  };

  const handleIgnore = async (reportId: string) => {
    try {
      await deleteReport(reportId);
      setReports(reports.filter(r => r.id !== reportId));
      setSuccess("Denúncia ignorada.");
    } catch {
      setError("Erro ao ignorar denúncia.");
    }
    setTimeout(() => setSuccess(null), 2000);
  };

  return (
    <div className="moderation-section">
      <div className="moderation-container">
        <h2 className="moderation-title">Gestão de Denúncias</h2>
        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}
        <table className="moderation-table">
          <thead>
            <tr>
              <th>Denunciado</th>
              <th>Post</th>
              <th>Por</th>
              <th>Razão</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(r => (
              <tr key={r.id}>
                <td>{r.reportedUser}</td>
                <td>{r.postId}</td>
                <td>{r.reportedBy}</td>
                <td>{r.reason}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDeletePost(r.postId, r.id)}>
                    Apagar Post
                  </button>
                  <button className="ban-btn" onClick={() => handleBan(r.reportedUser, r.id)}>
                    Banir Usuário
                  </button>
                  <button className="ignore-btn" onClick={() => handleIgnore(r.id)}>
                    Ignorar
                  </button>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center" }}>
                  Nenhuma denúncia pendente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModerationPage;
