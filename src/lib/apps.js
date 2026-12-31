/**
 * Every game and app on the site. See docs/common-tasks.md.
 *
 * - The first entry is the big one at the top of the home page.
 * - Leave `playStoreUrl` out until the title is live; it then shows "Coming soon".
 * - A game with `screenshots` gets its own page at /games/<slug>.
 * - A `video` of gameplay plays behind the title; `cast` characters float in front of it.
 *   Put six: the first three go on the left, the others on the right.
 * - An entry with `privacyUrl` is listed on /privacy.
 *
 * @typedef {object} App
 * @property {string} slug Lower-case name used in web addresses.
 * @property {string} title
 * @property {'game' | 'app'} kind
 * @property {string} description One sentence.
 * @property {string} icon Path inside static/.
 * @property {string} [playStoreUrl]
 * @property {string} [logo] Title image, inside static/.
 * @property {string} [preview] Picture for shared links to the game's page, 1200×630.
 * @property {string[]} [features]
 * @property {boolean} [ads] Shows ads. It is then listed on /ads.
 * @property {string} [privacyUrl]
 * @property {string} [termsUrl]
 * @property {{ src: string, alt: string }[]} [screenshots] Portrait, 9:16.
 * @property {{ mp4: string, webm: string, poster: string,
 *   wide?: { mp4: string, webm: string, poster: string } }} [video] No sound. Portrait, plus an optional
 *   landscape version for wide screens.
 * @property {string[]} [cast] Character pictures, inside static/. Enlarge small pixel art first
 *   (about 256 pixels high), so it stays sharp and can move smoothly.
 * @property {{ title: string, shots: { src: string, alt: string, width: number,
 *   height: number }[] }[]} [galleries] More screenshots, such as landscape and tablet.
 */

const shot = (file, alt) => ({ src: `/games/coming-through-screenshots/${file}.png`, alt });

const wide = (file, alt, width, height) => ({
  src: `/games/coming-through-wide-shots/${file}.png`,
  alt,
  width,
  height
});
const phone = (file, alt) => wide(`phone-${file}`, alt, 912, 512);
const tablet = (file, alt) => wide(`tablet-${file}`, alt, 1280, 768);
const upright = (file, alt) => wide(`tablet-${file}`, alt, 768, 1152);

/** @type {App[]} */
export const apps = [
  {
    slug: 'coming-through',
    title: 'Coming Through',
    kind: 'game',
    description: 'A one-button flying game: dodge snowmen, grab coins and unlock over 30 characters.',
    icon: '/games/coming-through.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.devmzq.comingthrough',
    logo: '/games/coming-through-logo.png',
    preview: '/games/coming-through-preview.png',
    features: [
      'One button: tap to fly, or hold in Copter',
      'Three modes: Adventure, Classic and Copter',
      'Over 30 characters to unlock with coins',
      'Daily missions',
      'Play in portrait or landscape on your phone'
    ],
    video: {
      mp4: '/games/coming-through-gameplay.mp4',
      webm: '/games/coming-through-gameplay.webm',
      poster: '/games/coming-through-gameplay.jpg',
      wide: {
        mp4: '/games/coming-through-wide.mp4',
        webm: '/games/coming-through-wide.webm',
        poster: '/games/coming-through-wide.jpg'
      }
    },
    cast: ['santa-sleigh', 'dog', 'gingerbread', 'helicopter', 'dragon', 'snowman'].map(
      (name) => `/games/coming-through-art/${name}.png`
    ),
    galleries: [
      {
        title: 'Landscape',
        shots: [
          phone('02-santa-gifts', 'Santa flying over a snowman on stacked presents'),
          phone('03-coin-trail', 'A long trail of coins behind Santa’s sleigh'),
          phone('05-night-coin-rush', 'A coin rush at night'),
          phone('06-classic-gates', 'Flying between chimneys and ice in Classic'),
          phone('07-copter', 'Copter mode, with ice above and presents below'),
          phone('08-character-shop', 'The character shop')
        ]
      },
      {
        title: 'On a tablet',
        shots: [
          tablet('landscape-02-snowman-gifts', 'Ducks, coins and a snowman on a tablet'),
          tablet('landscape-03-night-gifts', 'Night flight with presents on a tablet'),
          upright('portrait-02-tree-gifts', 'A Christmas tree on stacked presents, tablet upright'),
          upright('portrait-03-santa', 'Santa and a gift, tablet upright')
        ]
      }
    ],
    ads: true,
    privacyUrl: '/privacy/coming-through',
    termsUrl: '/terms/coming-through',
    screenshots: [
      shot('1-santa', 'Flying towards Santa’s sleigh and a trail of coins'),
      shot('2-classic-gates', 'Flying between ice and chimney gates'),
      shot('3-copter', 'A helicopter flying over stacked presents'),
      shot('4-coin-rush', 'Collecting a block of coins during a timed coin rush'),
      shot('5-night-obstacles', 'Dodging a snowman and presents at night'),
      shot('6-swarm-close-call', 'A close call among a swarm of ducks'),
      shot('7-character-shop', 'Character shop with Christmas characters'),
      shot('8-main-menu', 'Main menu showing Adventure mode')
    ]
  },
  {
    slug: 'gold-miner',
    title: 'Gold Miner',
    kind: 'game',
    description: 'Swing the claw, grab the gold and reach each level’s goal.',
    icon: '/games/gold-miner.png',
    ads: true,
    privacyUrl: '/privacy/gold-miner'
  },
  {
    slug: 'document-scanner',
    title: 'Document Scanner',
    kind: 'app',
    description: 'Scan pages with your camera and save them as PDF, PNG or WebP.',
    icon: '/apps/document-scanner.svg'
  },
  {
    slug: 'ar-measure',
    title: 'AR Measure',
    kind: 'app',
    description: 'Measure objects in a photo, using a bank card, sheet of paper or floor tile for scale.',
    icon: '/apps/ar-measure.svg'
  },
  {
    slug: 't9-pad',
    title: 'T9 Pad',
    kind: 'app',
    description: 'A classic phone-keypad keyboard with T9 prediction and multitap typing.',
    icon: '/apps/t9-pad.svg'
  }
];
