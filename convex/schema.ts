import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  // Tabla requerida por Convex Auth (vacía, auth añade sus propios campos internos)
  users: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    role: v.union(v.literal('admin'), v.literal('volunteer')),
    active: v.boolean(),
    avatarStorageId: v.optional(v.id('_storage')),
    consentAcceptedAt: v.optional(v.float64()),
  })
    .index('by_email', ['email'])
    .index('by_role', ['role']),

  // Invitaciones
  invitations: defineTable({
    email: v.string(),
    role: v.union(v.literal('admin'), v.literal('volunteer')),
    invitedBy: v.id('users'),
    status: v.union(
      v.literal('pending'),
      v.literal('accepted'),
      v.literal('revoked'),
    ),
    createdAt: v.number(),
  })
    .index('by_email_status', ['email', 'status'])
    .index('by_invited_by', ['invitedBy']),
});
