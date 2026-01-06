export const RolesVariants = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  MANAGER: 'MANAGER',
} as const;

export type RolesVariants = keyof typeof RolesVariants;
