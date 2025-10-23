import React, { useState } from "react";
import { addReport } from "../api/reports";

const reasons = [
  "Discurso de ódio",
  "Abuso/Assédio",
  "Discurso violento",
  "Violação de Privacidade",
  "Spam"
];

interface ReportButtonProps {
  postId: string;
  reportedUser: string;
  reportedBy: string;
}

const ReportButton: React.FC<ReportButtonProps> = ({ postId, reportedUser, reportedBy }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleReport = async (reason: string) => {
    await addReport({ postId, reportedUser, reportedBy, reason });
    setSuccess("Denúncia enviada!");
    setShowMenu(false);
    setTimeout(() => setSuccess(null), 2000);
  };

  return (
    <div style={{ display: "inline-block", position: "relative" }}>
      <button onClick={() => setShowMenu(!showMenu)} className="report-btn">Denunciar</button>
      {showMenu && (
        <ul className="report-menu">
          {reasons.map(r => (
            <li key={r}>
              <button onClick={() => handleReport(r)}>{r}</button>
            </li>
          ))}
        </ul>
      )}
      {success && <div className="success-message">{success}</div>}
    </div>
  );
};

export default ReportButton;
