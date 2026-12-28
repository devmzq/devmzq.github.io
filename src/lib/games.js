/**
 * Add a game by adding an object to this list. Put icons in static/games/.
 * Leave playStoreUrl empty until the game is live; the card shows "Coming soon".
 *
 * @type {{ title: string, description: string, icon: string, playStoreUrl: string, privacyUrl: string, termsUrl: string, screenshots: { src: string, alt: string }[] }[]}
 */
export const games = [
  {
    title: 'Coming Through',
    description: 'A one-button flying game: dodge snowmen, grab coins and unlock 30 characters.',
    icon: '/games/coming-through.png',
    playStoreUrl: '',
    privacyUrl: '/privacy/coming-through',
    termsUrl: '/terms/coming-through',
    screenshots: [
      { src: '/games/coming-through-screenshots/1-santa.png', alt: 'Flying towards Santa’s sleigh and a trail of coins' },
      { src: '/games/coming-through-screenshots/2-classic-gates.png', alt: 'Flying between ice and chimney gates' },
      { src: '/games/coming-through-screenshots/3-copter.png', alt: 'A helicopter flying over stacked presents' },
      { src: '/games/coming-through-screenshots/4-coin-rush.png', alt: 'Collecting a block of coins during a timed coin rush' },
      { src: '/games/coming-through-screenshots/5-night-obstacles.png', alt: 'Dodging a snowman and presents at night' },
      { src: '/games/coming-through-screenshots/6-swarm-close-call.png', alt: 'A close call among a swarm of ducks' },
      { src: '/games/coming-through-screenshots/7-character-shop.png', alt: 'Character shop with Christmas characters' },
      { src: '/games/coming-through-screenshots/8-main-menu.png', alt: 'Main menu showing Adventure mode' }
    ]
  }
];
