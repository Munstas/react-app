import React, { useState, useEffect, useCallback } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Login from "./components/Login";
import HomePage from "./components/HomePage";
import NewPost from "./components/NewPost";
import EditPost from "./components/EditPost";
import ModerationPage from "./components/ModerationPage";
import { fetchPosts, addPost, updatePost, Post } from "./api/posts";
import "./App.css";
import { deletePost } from "./api/posts";

interface User {
  username: string;
  role: "admin" | "leitor";
}

const AppContent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  // Busca os posts sempre que a app abre ou o user muda
  const refreshPosts = useCallback(() => {
    fetchPosts()
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]));
  }, []);

  useEffect(() => {
    refreshPosts();
  }, [refreshPosts]);

  const handleAddPost = async (post: Omit<Post, "id">) => {
    const newPost = await addPost(post);
    setPosts((prev) => [...prev, newPost]);
  };

  const handleUpdatePost = async (updatedPost: Post) => {
    const savedPost = await updatePost(updatedPost);
    setPosts((prev) => prev.map((p) => (p.id === savedPost.id ? savedPost : p)));
    setEditingPost(null);
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  // Exigir login antes de ações protegidas
  const requireLogin = (action: () => void) => {
    if (!user) {
      setShowLoginModal(true);
    } else {
      action();
    }
  };

  // Ir para moderação
  const handleGoToModeration = () => {
    navigate("/moderacao");
  };

  const handleDeletePost = async (postId: string) => {
  await deletePost(postId);
  setPosts((prev) => prev.filter((p) => p.id !== postId));
  setEditingPost(null);
  navigate("/");
  };

  return (
    <>
      {/* Modal de Login */}
      {showLoginModal && (
        <Login
          onLogin={(u) => {
            setUser(u);
            setShowLoginModal(false);
            navigate("/");
          }}
          onClose={() => setShowLoginModal(false)}
        />
      )}

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              user={user}
              posts={posts}
              refreshPosts={refreshPosts}
              onEditPost={(post) => {
                setEditingPost(post);
                navigate("/editar-post");
              }}
              onNewPostClick={() => navigate("/novo-post")}
              onLogout={handleLogout}
              requireLogin={requireLogin}
              onLoginClick={() => setShowLoginModal(true)}
              onModerate={handleGoToModeration}
            />
          }
        />
        <Route
          path="/novo-post"
          element={
            user ? (
              <NewPost
                user={user}
                onPublish={async (post) => {
                  await handleAddPost(post);
                  refreshPosts();
                  navigate("/");
                }}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/editar-post"
          element={
            user && editingPost ? (
              <EditPost
                post={editingPost}
                onSave={async (updatedPost) => {
                  await handleUpdatePost(updatedPost);
                  refreshPosts();
                  navigate("/");
                }}
                onCancel={() => setEditingPost(null)}
                onLogout={handleLogout}
                user={user}
                onDelete={handleDeletePost}
                onLoginClick={() => {}}
                onModerate={() => {}}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        {/* Página de moderação (apenas para admin) */}
        <Route
          path="/moderacao"
          element={
            user && user.role === "admin" ? (
              <ModerationPage />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </>
  );
};

const App: React.FC = () => <AppContent />;

export default App;
