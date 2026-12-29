/** Окремо від схеми: потрібні на сторінці, а схема з Zod лише в тестах. */
export const roles = ['fighter', 'multirole', 'attack', 'bomber'] as const
export type Role = (typeof roles)[number]
