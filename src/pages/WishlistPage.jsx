import React from 'react';
import { Helmet } from 'react-helmet';
import { ExternalLink } from 'lucide-react';
import { WISHLIST } from '@/lib/wishlistData';

function hostOf(link) {
  try {
    return new URL(link).hostname.replace(/^www\./, '');
  } catch {
    return 'link';
  }
}

function Item({ item }) {
  const body = (
    <>
      <span className="flex-1 min-w-0">
        <span className="block text-lg font-bold leading-snug">{item.name}</span>
        {item.note && <span className="block mt-1 text-[#6F655A] leading-snug">{item.note}</span>}
      </span>
      {item.link ? (
        <span className="band-pill shrink-0 self-center">
          {hostOf(item.link)} <ExternalLink className="h-4 w-4" />
        </span>
      ) : (
        <span className="shrink-0 self-center rounded-full bg-[#EEE4D2] px-3 py-1.5 text-sm font-semibold text-[#6F655A]">
          {item.exact ? 'This exact one' : 'Any decent one'}
        </span>
      )}
    </>
  );

  const box = 'flex flex-col sm:flex-row gap-3 p-5 pt-6';

  return item.link ? (
    <li>
      <a href={item.link} target="_blank" rel="noopener noreferrer" className={`band-card ${box} active:scale-[0.99]`}>
        {body}
      </a>
    </li>
  ) : (
    <li className={`rounded-2xl border border-[#E2D7C3] bg-[#FFFBF3] ${box}`}>{body}</li>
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
          Tap anything with a link to see it. If there's no link, any decent one is great.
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
