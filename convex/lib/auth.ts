/**
 * Devuelve el identity del usuario autenticado o lanza error.
 */
async function getUser(ctx: any) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error('No autenticado');
  }
  return identity;
}

/**
 * Devuelve el documento del usuario en la BD o lanza error.
 */
async function getUserDoc(ctx: any) {
  const identity = await getUser(ctx);
  const user = await ctx.db
    .query('users')
    .withIndex('by_email', (q: any) => q.eq('email', identity.email!))
    .first();

  if (!user) {
    throw new Error('Usuario no encontrado');
  }

  if (!user.active) {
    throw new Error('Usuario desactivado');
  }

  return user as any;
}

/**
 * Requiere que el usuario esté autenticado. Devuelve el documento del usuario.
 */
export async function requireUser(ctx: any) {
  return getUserDoc(ctx);
}

/**
 * Requiere que el usuario sea admin. Devuelve el documento del usuario.
 */
export async function requireAdmin(ctx: any) {
  const user = await getUserDoc(ctx);
  if (user.role !== 'admin') {
    throw new Error('No autorizado: se requiere rol de administrador');
  }
  return user;
}
