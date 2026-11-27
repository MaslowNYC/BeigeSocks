// Patrick's wish list. To change it, edit this file and push.
// Each item: name, note (optional), link (optional), usedOk (optional),
// exact (optional: no link yet, but it has to be this one),
// options (optional: "one of these" choices, each { label, link }).
// No link and no options means "pick any decent one".

export const WISHLIST = [
  {
    section: 'My side: office, electronics, bike',
    items: [
      {
        name: 'NANKADF 30V 10A bench power supply',
        note: 'No link yet. Search for this exact name.',
        exact: true,
      },
      {
        name: 'Soldering iron',
        note: 'One of these, not both.',
        options: [
          { label: 'Hakko FX-888DX station', link: 'https://www.amazon.com/dp/B0HS3H89GJ' },
          { label: 'Pinecil V2 (cheaper, buy direct)', link: 'https://pine64.com/?p=158078' },
        ],
      },
      {
        name: 'Hakko FA-400 fume extractor',
        link: 'https://www.amazon.com/dp/B08155XS95',
      },
      {
        name: 'LED magnifier lamp (PHIVE)',
        note: '5-diopter, 5" lens, clamp mount.',
        link: 'https://www.amazon.com/dp/B07MYXSW5V',
      },
      {
        name: 'Helping hands (QuadHands)',
        note: '4 magnetic arms.',
        link: 'https://www.amazon.com/dp/B01MTWLF2Q',
      },
      {
        name: 'Silicone soldering mat',
        note: 'Heat resistant, magnetic.',
        link: 'https://www.amazon.com/dp/B075SXRXTL',
      },
      {
        name: 'Bike repair stand: Park Tool PCS-10.3',
        link: 'https://www.amazon.com/dp/B097DZ9XRG',
        usedOk: true,
      },
      {
        name: 'Oscilloscope: Rigol DHO804',
        note: 'Big wish.',
        link: 'https://www.amazon.com/dp/B0CGHQHQN7',
        usedOk: true,
      },
    ],
  },
  {
    section: 'Cheez side: woodworking, welding, casting',
    items: [
      {
        name: 'SKIL router table + 10A router combo',
        note: 'Model RT1323-01.',
        link: 'https://www.amazon.com/dp/B09FPBFQSX',
      },
      {
        name: 'Bandsaw: WEN BA3962 10"',
        note: 'An older cast iron Delta or Craftsman is even better.',
        link: 'https://www.amazon.com/dp/B09X1ZD8MH',
        usedOk: true,
      },
      {
        name: 'ARCCAPTAIN MIG135 welder',
        note: 'On the page, pick the “MIG Welder 135A” option.',
        link: 'https://www.amazon.com/dp/B0B1TGB5NW',
      },
      {
        name: 'Lincoln auto-darkening helmet starter kit',
        note: 'Helmet + gloves.',
        link: 'https://www.amazon.com/dp/B07C5ZNVZ3',
      },
      {
        name: 'Welding blanket, 4×6',
        link: 'https://www.amazon.com/dp/B07TYHX7GS',
      },
      {
        name: 'Magnetic welding squares',
        note: '50 lb, 4-pack.',
        link: 'https://www.amazon.com/dp/B073Y525D2',
      },
      {
        name: 'Clamps',
        note: 'Can’t have too many. Either pack is great.',
        options: [
          { label: 'Bessey 4-pack, 2×6" + 2×12"', link: 'https://www.amazon.com/dp/B09RRT6PXG' },
          { label: 'Bessey 24" 4-pack', link: 'https://www.amazon.com/dp/B07LBMHDYV' },
        ],
      },
      {
        name: 'Dust Deputy Low-Pro Plus cyclone separator',
        note: 'Fits a 5-gallon bucket and a 2.5" shop vac hose.',
        link: 'https://www.amazon.com/dp/B0CYN6KGVQ',
      },
    ],
  },
  {
    section: 'Terrazzo and molds',
    items: [
      {
        name: 'Diamond hand polishing pads',
        note: 'STADEA 7-piece, 50 to 3000 grit.',
        link: 'https://www.amazon.com/dp/B017CQ85IS',
      },
      {
        name: 'Digital scale',
        note: '5 kg, reads to 0.1 g.',
        link: 'https://www.amazon.com/dp/B0GT4BZR2N',
      },
      {
        name: 'Drill mixing paddle',
        note: 'For 1 to 3 gallons.',
        link: 'https://www.amazon.com/dp/B01N6U1M8Y',
      },
      {
        name: 'Silicone mold rubber',
        note: 'One of these, not both.',
        options: [
          { label: 'Mold Star 30 + Ease Release 200 combo', link: 'https://www.amazon.com/dp/B0F642N3RJ' },
          { label: 'OOMOO 30 trial size (cheaper, easier)', link: 'https://shop.smooth-on.com/oomoo-30' },
        ],
      },
    ],
  },
];
