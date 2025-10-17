export interface User {
  id: string;
  username: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  user_id: string;
  created_at: string;
}

export interface NoteCreate {
  title: string;
  content: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface LoginForm {
  username: string;
  password: string;
}

export interface RegisterForm extends LoginForm {}