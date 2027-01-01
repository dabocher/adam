import { mutation, query } from './_generated/server';
import { v } from 'convex/values';
import { requireAdmin, requireUser } from './lib/auth';
import { resend } from './resend';
import { env } from './_generated/server';
import type { Id } from './_generated/dataModel';

/**
 * Envía una invitación por email. Solo admins.
 */
export const sendInvitation = mutation({
  args: {
    email: v.string(),
    role: v.union(v.literal('admin'), v.literal('volunteer')),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('No autenticado');
    }

    // Verificar que no haya una invitación pendiente ya
    const existing = await ctx.db
      .query('invitations')
      .withIndex('by_email_status', (q) =>
        q.eq('email', args.email).eq('status', 'pending'),
      )
      .first();

    if (existing) {
      throw new Error('Ya hay una invitación pendiente para este email');
    }

    // Verificar que el usuario no exista ya
    const existingUser = await ctx.db
      .query('users')
      .withIndex('by_email', (q) => q.eq('email', args.email))
      .first();

    if (existingUser && existingUser.active) {
      throw new Error('Este usuario ya está registrado');
    }

    // Crear invitación
    await ctx.db.insert('invitations', {
      email: args.email,
      role: args.role,
      invitedBy: identity.subject as Id<'users'>,
      status: 'pending',
      createdAt: Date.now(),
    });

    // Construir URL de invitación
    const SITE_URL = env.SITE_URL ?? 'http://localhost:3000';
    const inviteUrl = `${SITE_URL}/sign-in-with-link`;

    // Enviar email
    await resend.sendEmail(ctx, {
      from: `${env.SENDER_NAME ?? 'Adam Gestión'} <${env.SENDER_EMAIL}>`,
      to: args.email,
      subject: `Invitación a Adam Gestión`,
      text: `Te han invitado a unirte a Adam Gestión como ${args.role === 'admin' ? 'administrador' : 'voluntario'}. Haz clic en el siguiente enlace para aceptar la invitación: ${inviteUrl}\n\nEl enlace expira en 10 minutos.`,
      html: `<p>Te han invitado a unirte a <strong>Adam Gestión</strong> como <strong>${args.role === 'admin' ? 'administrador' : 'voluntario'}</strong>.</p><p>Haz clic en el siguiente enlace para aceptar la invitación:</p><p><a href="${inviteUrl}">Unirme a Adam Gestión</a></p><p>El enlace expira en 10 minutos.</p>`,
    });

    return { success: true };
  },
});

/**
 * Lista todas las invitaciones pendientes (solo admins).
 */
export const listInvitations = query({
  args: {},
  handler: async (ctx) => {
    await requireUser(ctx);
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('No autenticado');
    }

    const user = await ctx.db
      .query('users')
      .withIndex('by_email', (q: any) => q.eq('email', identity.email!))
      .first();

    if (!user || user.role !== 'admin') {
      throw new Error('No autorizado');
    }

    return await ctx.db
      .query('invitations')
      .withIndex('by_email_status', (q: any) => q.eq('status', 'pending'))
      .collect();
  },
});

/**
 * Revoca una invitación (solo admins).
 */
export const revokeInvitation = mutation({
  args: {
    invitationId: v.id('invitations'),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const invitation = await ctx.db.get(args.invitationId);
    if (!invitation || invitation.status !== 'pending') {
      throw new Error('Invitación no encontrada o ya procesada');
    }

    await ctx.db.patch(args.invitationId, { status: 'revoked' });
    return { success: true };
  },
});
