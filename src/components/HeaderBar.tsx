import React from "react";
import "./HeaderBar.css";

interface HeaderBarProps {
  username: string;
  role: string;
  isLoggedIn: boolean;
  onLogout: () => void;
  onLoginClick?: () => void;
  onModerate: () => void;
}


const HeaderBar: React.FC<HeaderBarProps> = ({
  username,
  role,
  isLoggedIn,
  onLogout,
  onLoginClick,
  onModerate,
}) => (
  <div className="header-bar">
    {isLoggedIn ? (
      <>
        <span className="header-username">{username}</span>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
        {role === "admin" && (
          <button className="moderate-btn" onClick={onModerate}>
            Denúncias
          </button>
        )}
      </>
    ) : (
      <button className="login-btn" onClick={onLoginClick}>Login</button>
    )}
  </div>
);



export default HeaderBar;
