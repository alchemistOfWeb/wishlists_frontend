export interface AuthResponse {
  access_token: string
  token_type: string
}

export interface SignInDto {
  username: string
  password: string
}

export interface SignUpDto {
  email: string
  username: string
  password: string
}