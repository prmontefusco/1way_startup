/** Sai da conta carregando o SDK do Firebase só no momento do clique. */
export function signOut(): Promise<void> {
  return import('./authService').then((service) => service.signOutUser())
}
