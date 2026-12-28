/**
 * Add a game by adding an object to this list. Put icons in static/games/.
 * Leave playStoreUrl empty until the game is live; the card shows "Coming soon".
 *
 * @type {{ title: string, description: string, icon: string, playStoreUrl: string, privacyUrl: string, termsUrl: string }[]}
 */
export const games = [
  {
    title: 'Coming Through',
    description: 'A one-button flying game: dodge snowmen, grab coins and unlock 30 characters.',
    icon: '/games/coming-through.png',
    playStoreUrl: '',
    privacyUrl: '/privacy/coming-through',
    termsUrl: '/terms/coming-through'
  }
];
