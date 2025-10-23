export interface Post {
  id: number;
  title: string;
  content: string;
  likes: number;
  comments: Comment[];
}

export interface Comment {
  id: number;
  text: string;
  postId: number;
  createdAt: Date;
}

export interface LikeButtonProps {
  postId: number;
  initialLikes?: number;
}

export interface CommentSectionProps {
  postId: number;
  initialComments?: Comment[];
}