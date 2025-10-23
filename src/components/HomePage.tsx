import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";
import HeaderBar from "./HeaderBar";
import ReportButton from "./ReportButton";
import "./HomePage.css";

interface User {
  username: string;
  role: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  username: string;
}

interface HomePageProps {
  user: User | null;
  posts: Post[];
  refreshPosts: () => void;
  onEditPost: (post: Post) => void;
  onNewPostClick: () => void;
  onLogout: () => void;
  requireLogin: (action: () => void) => void;
  onLoginClick: () => void;
  onModerate: () => void;
}

const trends = [
  "React",
  "TypeScript",
  "Node.js",
  "Next.js",
  "IA Generativa",
  "Web3",
  "CSS Moderno",
  "Open Source",
  "Frontend",
  "Dark Mode",
  "UX/UI",
];

const HomePage: React.FC<HomePageProps> = ({
  user,
  posts,
  refreshPosts,
  onEditPost,
  onNewPostClick,
  onLogout,
  requireLogin,
  onLoginClick,
  onModerate,
}) => {
  const navigate = useNavigate();
  const [showCommentBox, setShowCommentBox] = useState<{ [postId: string]: boolean }>({});

  return (
    <div className="homepage-section">
      <div className="homepage-container">
        <HeaderBar
          username={user?.username || ""}
          role={user?.role || ""}
          isLoggedIn={!!user}
          onLogout={onLogout}
          onLoginClick={onLoginClick}
          onModerate={onModerate}
        />
        <span className="logo">LOGO</span>
        <div className="homepage-toolbar">
          <input
            className="homepage-search"
            type="text"
            placeholder="Pesquisar posts..."
          />
          <button
            className="novo-post-btn"
            onClick={() => (user ? onNewPostClick() : requireLogin(onNewPostClick))}
          >
            NOVO POST
          </button>
        </div>
        <div className="posts-area">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <div className="post-user">
                <span className="post-username">{post.username || "Autor"}</span>
              </div>
              <div className="post-title">{post.title}</div>
              <div className="post-content">{post.content}</div>
              <div className="post-actions">
                <div className="post-actions-left">
                  <LikeButton
                    postId={post.id}
                    username={user ? user.username : ""}
                    requireLogin={requireLogin}
                  />
                  <button
                    className="comment-toggle-btn"
                    onClick={() =>
                      setShowCommentBox((prev) => ({
                        ...prev,
                        [post.id]: !prev[post.id],
                      }))
                    }
                  >
                    Comentar (
                      <CommentSection postId={post.id} user={user} onlyCount />
                    )
                  </button>
                  {user && user.username === post.username && (
                    <button
                      className="edit-btn"
                      onClick={() => onEditPost(post)}
                    >
                      Editar
                    </button>
                  )}
                </div>
                <div className="post-actions-right">
                  {user && (
                    <ReportButton
                      postId={post.id}
                      reportedUser={post.username}
                      reportedBy={user.username}
                    />
                  )}
                </div>
              </div>
              {showCommentBox[post.id] && (
                <CommentSection postId={post.id} user={user} />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="homepage-trends">
        <h3>Trends</h3>
        <ul>
          {trends.map((trend, idx) => (
            <li key={idx}>#{trend}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
