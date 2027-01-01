import { internalMutation } from './_generated/server';
import { v } from 'convex/values';

/**
 * Crea un usuario cuando alguien abre un enlace de invitación por primera vez.
 * Se llama como callback desde convex/auth.ts.
 */
export const createUser = internalMutation({
  args: {
    method: v.object({
      name: v.literal('emailMagicLink'),
      profile: v.object({}),
    }),
  },
  returns: v.id('users'),
  handler: async (ctx) => {
    // El identity ya está disponible vía ctx.auth
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('No auth identity');
    }

    // Buscar invitación pending para este email
    const invitation = await ctx.db
      .query('invitations')
      .withIndex('by_email_status', (q) =>
        q.eq('email', identity.email!).eq('status', 'pending'),
      )
      .first();

    if (!invitation) {
      throw new Error('No tienes invitación para unirte a Adam Gestión');
    }

    // Marcar invitación como accepted
    await ctx.db.patch(invitation._id, { status: 'accepted' });

    // Crear usuario con el rol de la invitación
    const userId = await ctx.db.insert('users', {
      name: '', // vacío hasta que el usuario complete su perfil
      email: invitation.email,
      role: invitation.role,
      active: true,
      consentAcceptedAt: undefined,
    });

    return userId;
  },
});
