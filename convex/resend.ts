import { components } from './_generated/api';
import { Resend } from '@convex-dev/resend';
import { internalMutation } from './_generated/server';
import { v } from 'convex/values';
import { env } from './_generated/server';

// Instancia del componente Resend para enviar emails
export const resend = new Resend(components.resend, {
  testMode: false,
});

/**
 * Envía un email de invitación a un usuario.
 */
export const sendInvitationEmail = internalMutation({
  args: {
    to: v.string(),
    inviteUrl: v.string(),
    role: v.union(v.literal('admin'), v.literal('volunteer')),
  },
  handler: async (ctx, args) => {
    const roleLabel = args.role === 'admin' ? 'administrador' : 'voluntario';

    await resend.sendEmail(ctx, {
      from: `${env.SENDER_NAME ?? 'Adam Gestión'} <${env.SENDER_EMAIL}>`,
      to: args.to,
      subject: `Invitación a Adam Gestión`,
      text: `Te han invitado a unirte a Adam Gestión como ${roleLabel}. Haz clic en el siguiente enlace para aceptar la invitación: ${args.inviteUrl}\n\nEl enlace expira en 10 minutos.`,
      html: `<p>Te han invitado a unirte a <strong>Adam Gestión</strong> como <strong>${roleLabel}</strong>.</p><p>Haz clic en el siguiente enlace para aceptar la invitación:</p><p><a href="${args.inviteUrl}">Unirme a Adam Gestión</a></p><p>El enlace expira en 10 minutos.</p>`,
    });
  },
});
