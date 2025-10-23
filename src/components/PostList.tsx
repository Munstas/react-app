import React, { useState } from "react";
import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";
import ReportButton from "./ReportButton";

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

interface PostListProps {
  user: User | null;
  posts: Post[];
  onEditPost: (post: Post) => void;
  requireLogin: (action: () => void) => void;
}

const PostList: React.FC<PostListProps> = ({
  user,
  posts,
  onEditPost,
  requireLogin,
}) => {
  const [showCommentBox, setShowCommentBox] = useState<{ [postId: string]: boolean }>({});

  return (
    <div className="posts-area">
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-user">
            <span className="post-username">{post.username || "Autor"}</span>
          </div>
          <h3 className="post-title">{post.title}</h3>
          <p className="post-content">{post.content}</p>
          <div className="post-actions">
            <LikeButton
              postId={post.id}
              username={user ? user.username : ""}
              requireLogin={requireLogin}
            />
            {user && user.username === post.username && (
              <button
                className="edit-btn"
                onClick={() => onEditPost(post)}
              >
                Editar
              </button>
            )}
            {user && (
              <ReportButton
                postId={post.id}
                reportedUser={post.username}
                reportedBy={user.username}
              />
            )}
          </div>
          <button
            onClick={() =>
              user
                ? setShowCommentBox((prev) => ({
                    ...prev,
                    [post.id]: !prev[post.id],
                  }))
                : requireLogin(() =>
                    setShowCommentBox((prev) => ({
                      ...prev,
                      [post.id]: !prev[post.id],
                    }))
                  )
            }
            className="comment-toggle-btn"
          >
            Comentar (
            <CommentSection
              postId={post.id}
              user={user || { username: "", role: "" }}
              onlyCount
            />
            )
          </button>
          {showCommentBox[post.id] && user && (
            <CommentSection postId={post.id} user={user} />
          )}
        </div>
      ))}
    </div>
  );
};

export default PostList;
