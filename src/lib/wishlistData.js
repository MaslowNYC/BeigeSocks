// Patrick's wish list. To change it, edit this file and push.
// Each item: name, note (optional), link (optional), image (optional, a file
// in public/wishlist/), usedOk (optional), exact (optional: no link yet, but it
// has to be this one), options (optional: "one of these" choices, each
// { label, link }). No link and no options means "pick any decent one".

export const WISHLIST = [
  {
    section: 'Electronics',
    items: [
      {
        name: 'NANKADF 30V 10A bench power supply',
        link: 'https://www.amazon.com/dp/B0C1SHSPPJ',
        image: '/wishlist/nankadf-psu.jpg',
      },
    ],
  },
  {
    section: 'Shop',
    items: [
      {
        name: 'Dust Deputy Low-Pro Plus cyclone separator',
        note: 'Fits a 5-gallon bucket and a 2.5" shop vac hose.',
        link: 'https://www.amazon.com/dp/B0CYN6KGVQ',
        image: '/wishlist/dust-deputy.jpg',
      },
      {
        name: 'Mold Star 30 silicone + Ease Release 200',
        note: 'Mold rubber and the release spray, as a combo.',
        link: 'https://www.amazon.com/dp/B0F642N3RJ',
        image: '/wishlist/mold-star.jpg',
      },
    ],
  },
  {
    section: 'Bike',
    items: [
      {
        name: 'Zwift yearly membership',
        note: 'The indoor cycling app. Ask Patrick how to put it on his account.',
        exact: true,
      },
    ],
  },
];
