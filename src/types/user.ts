export type UserRole = 'super_admin' | 'agent' | 'content_manager' | 'viewer' | 'public_user'

export interface Profile {
    id: string
    email: string
    full_name?: string
    phone?: string
    avatar_url?: string
    role: UserRole
    is_active: boolean
    created_at: string
    updated_at: string
    last_login_at?: string
    metadata?: Record<string, any>
}

export interface Session {
    user: Profile
    access_token: string
    refresh_token?: string
    expires_at?: number
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterInput {
    email: string
    password: string
    full_name?: string
    phone?: string
}

export interface UpdateProfileInput {
    full_name?: string
    phone?: string
    avatar_url?: string
}
