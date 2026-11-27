import React from 'react';
import { Helmet } from 'react-helmet';
import { ExternalLink } from 'lucide-react';
import { WISHLIST } from '@/lib/wishlistData';

function hostOf(link) {
  try {
    return new URL(link).hostname.replace(/^www\./, '').replace(/^shop\./, '');
  } catch {
    return 'link';
  }
}

const tag = 'rounded-full px-3 py-1 text-sm font-semibold';

function Tags({ item }) {
  return (
    <span className="flex flex-wrap gap-2 mt-2">
      {item.usedOk && <span className={`${tag} bg-[#E2F0E7] text-[#2F7D4F]`}>Used is fine</span>}
      {!item.link && !item.options && (
        <span className={`${tag} bg-[#EEE4D2] text-[#6F655A]`}>
          {item.exact ? 'This exact one' : 'Any decent one'}
        </span>
      )}
    </span>
  );
}

function Photo({ item }) {
  if (!item.image) return null;
  return (
    <span className="block -mx-5 -mt-6 mb-4 bg-white border-b border-[#E2D7C3]">
      <img src={item.image} alt="" loading="lazy" className="mx-auto h-48 w-full object-contain p-3" />
    </span>
  );
}

function Title({ item }) {
  return (
    <>
      <span className="block text-lg font-bold leading-snug">{item.name}</span>
      {item.note && <span className="block mt-1 text-[#6F655A] leading-snug">{item.note}</span>}
      <Tags item={item} />
    </>
  );
}

function Item({ item }) {
  // One link: the whole card is the link.
  if (item.link) {
    return (
      <li>
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="band-card block p-5 pt-6 active:scale-[0.99]"
        >
          <Photo item={item} />
          <span className="flex flex-col sm:flex-row gap-3">
          <span className="flex-1 min-w-0"><Title item={item} /></span>
          <span className="band-pill shrink-0 self-start sm:self-center">
            {hostOf(item.link)} <ExternalLink className="h-4 w-4" />
          </span>
          </span>
        </a>
      </li>
    );
  }

  // "One of these": a big button for each choice.
  if (item.options) {
    return (
      <li className="rounded-2xl border border-[#E2D7C3] bg-[#FFFBF3] p-5">
        <Title item={item} />
        <span className="mt-3 flex flex-col gap-2">
          {item.options.map((o) => (
            <a
              key={o.link}
              href={o.link}
              target="_blank"
              rel="noopener noreferrer"
              className="band-pill justify-between !py-3 text-base active:scale-[0.99]"
            >
              <span>{o.label}</span>
              <span className="flex items-center gap-1 text-sm text-[#6F655A] shrink-0">
                {hostOf(o.link)} <ExternalLink className="h-4 w-4" />
              </span>
            </a>
          ))}
        </span>
      </li>
    );
  }

  return (
    <li className="rounded-2xl border border-[#E2D7C3] bg-[#FFFBF3] p-5">
      <Title item={item} />
    </li>
  );
}

function WishlistPage() {
  return (
    <>
      <Helmet>
        <title>Patrick's wish list | BeigeSocks</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <img src="/Socks1.JPG" alt="" className="h-12 w-12 rounded-full object-cover border-2 border-[#D8401F]" />
          <h1 className="text-3xl font-extrabold tracking-tight">Patrick's wish list</h1>
        </div>
        <p className="text-[#6F655A] text-lg mb-8">
          Tap anything to see it. Anything marked <strong className="text-[#2F7D4F]">Used is fine</strong> can
          be secondhand.
        </p>

        {WISHLIST.map((group) => (
          <section key={group.section} className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#B3321A] mb-3">{group.section}</h2>
            <ul className="flex flex-col gap-3">
              {group.items.map((item) => <Item key={item.name} item={item} />)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

export default WishlistPage;
