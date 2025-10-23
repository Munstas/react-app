import React, { useState } from "react";
import './Login.css';

interface LoginProps {
  onLogin: (user: any) => void;
  onClose: () => void;
}

const API_URL = "http://localhost:3001/users"; // Ajuste se necessário

const Login: React.FC<LoginProps> = ({ onLogin, onClose }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [error, setError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_URL}?username=${username}&password=${password}`);
      const users = await res.json();
      if (users.length > 0) {
        onLogin(users[0]);
      } else {
        setError("Credenciais inválidas.");
      }
    } catch {
      setError("Erro de ligação à API.");
    }
  };

  // Register handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRegisterSuccess('');
    if (registerUsername.trim().length < 3 || registerPassword.trim().length < 3) {
      setError("Utilizador e senha devem ter pelo menos 3 caracteres.");
      return;
    }
    try {
      // Verifica se já existe
      const check = await fetch(`${API_URL}?username=${registerUsername}`);
      const existing = await check.json();
      if (existing.length > 0) {
        setError("Nome de utilizador já existe.");
        return;
      }
      // Adiciona novo user
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: registerUsername,
          password: registerPassword,
          role: "leitor"
        })
      });
      if (res.ok) {
        setRegisterSuccess("Conta criada com sucesso! Agora pode iniciar sessão.");
        setRegisterUsername('');
        setRegisterPassword('');
        setIsRegistering(false);
      } else {
        setError("Erro ao criar conta. Tente outro nome de utilizador.");
      }
    } catch {
      setError("Erro de ligação à API.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-modal-btn" onClick={onClose} title="Fechar modal">&times;</button>
        <div className="login-modal-inner">
          <div className="loginpage-header">
            <span className="logo">LOGO</span>
          </div>
          {!isRegistering ? (
            <form className="loginpage-form" onSubmit={handleLogin}>
              <div className="loginpage-title">Login</div>
              <input
                className="loginpage-input"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Insere o nome de utilizador"
                required
                autoFocus
              />
              <input
                className="loginpage-input"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Insere a senha"
                required
              />
              <button className="loginpage-btn" type="submit">ENTRAR</button>
              <button
                className="register-btn"
                type="button"
                onClick={() => {
                  setError('');
                  setRegisterSuccess('');
                  setIsRegistering(true);
                }}
              >
                Registar
              </button>
              {error && <div className="loginpage-error">{error}</div>}
              {registerSuccess && <div className="success-message">{registerSuccess}</div>}
            </form>
          ) : (
            <form className="loginpage-form" onSubmit={handleRegister}>
              <div className="loginpage-title">Registar</div>
              <input
                className="loginpage-input"
                type="text"
                value={registerUsername}
                onChange={e => setRegisterUsername(e.target.value)}
                placeholder="Escolha um nome de utilizador"
                required
              />
              <input
                className="loginpage-input"
                type="password"
                value={registerPassword}
                onChange={e => setRegisterPassword(e.target.value)}
                placeholder="Escolha uma senha"
                required
              />
              <button className="loginpage-btn" type="submit">CRIAR CONTA</button>
              <button
                className="register-btn"
                type="button"
                onClick={() => {
                  setError('');
                  setRegisterSuccess('');
                  setIsRegistering(false);
                }}
              >
                Voltar ao Login
              </button>
              {error && <div className="loginpage-error">{error}</div>}
              {registerSuccess && <div className="success-message">{registerSuccess}</div>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
