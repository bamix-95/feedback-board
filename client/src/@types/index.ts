export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}

export interface Board {
  id: string;
  name: string;
  slug: string;
  description: string;
  ownerId: string;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  description: string;
  type: "bug" | "feature";
  status: "open" | "in_progress" | "shipped" | "closed";
  boardId: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Vote {
  count: number;
  hasVoted: boolean;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}
