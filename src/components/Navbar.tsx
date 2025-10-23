import React from "react";

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => (
  <nav>
    <span>Bem-vindo, {user.username} ({user.role})</span>
    <button onClick={onLogout}>Logout</button>
  </nav>
);

export default Navbar;
