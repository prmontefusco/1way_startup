export type UserRole = 'admin' | 'staff' | 'customer'
export type UserStatus = 'active' | 'suspended'

export const USER_ROLES: readonly UserRole[] = ['admin', 'staff', 'customer']
export const USER_STATUSES: readonly UserStatus[] = ['active', 'suspended']

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrador',
  staff: 'Equipe 1way',
  customer: 'Cliente',
}

export const STATUS_LABELS: Record<UserStatus, string> = {
  active: 'Ativo',
  suspended: 'Suspenso',
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  role: UserRole
  status: UserStatus
  createdAt: Date | null
  updatedAt: Date | null
}

export interface UserAccess {
  role: UserRole
  status: UserStatus
}
