export type PopularAnimeItem = {
  title: string;
  slug: string;
  thumb: string;
  rank: number;
  views: string;
  bannerImage?: string;
};

export const YLNIME_POPULAR_URL = 'https://ylnime-api.vercel.app/api/v1/popular?period=week';

export const fallbackPopular: PopularAnimeItem[] = [
  {
    title: 'One Piece',
    slug: '1piece-sub-indo',
    thumb: 'https://myanimelist.net/images/anime/1244/138851.jpg',
    rank: 1,
    views: '28,593 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/21-wf37VakJmZqs.jpg',
  },
  {
    title: 'Naruto: Shippuuden',
    slug: 'naruto-shippuuden-all-fixed',
    thumb: 'https://cdn.myanimelist.net/images/anime/1565/111305.jpg',
    rank: 2,
    views: '17,944 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/1735.jpg',
  },
  {
    title: 'Bleach',
    slug: 'bleach',
    thumb: 'https://ylnime.com/sampul/cover/2026/04/11/series-148878-anilist-269-190943-3e48efa3.png',
    rank: 3,
    views: '12,573 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/269-08ar2HJOUAuL.jpg',
  },
  {
    title: 'Boruto: Naruto Next Generations',
    slug: 'boruto-naruto-next-generations-fixed',
    thumb: 'https://cdn.myanimelist.net/images/anime/1091/99847l.jpg',
    rank: 4,
    views: '10,377 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/97938-cT6wkSRifTEC.jpg',
  },
  {
    title: 'Black Clover',
    slug: 'black-clover',
    thumb: 'https://myanimelist.net/images/anime/2/88336l.jpg',
    rank: 5,
    views: '9,363 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/97940-1URQdQ4U1a0b.jpg',
  },
  {
    title: 'Black Clover Season 2 Subtitle Indonesia',
    slug: 'blk-clver-s2-sub-indo',
    thumb: 'https://i.pinimg.com/1200x/ec/d8/5e/ecd85e172eb192765051a777efd7f3a1.jpg',
    rank: 6,
    views: '7,516 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/195604-lQpCzTziSA17.jpg',
  },
  {
    title: 'Dragon Ball',
    slug: 'dragon-ball',
    thumb: 'https://cdn.myanimelist.net/images/anime/1887/92364.jpg',
    rank: 7,
    views: '7,356 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/223-vyRuUBBYfcUb.jpg',
  },
  {
    title: 'Solo Leveling Season 2',
    slug: 'ore-dake-level-up-na-ken-season-2-arise-from-the-shadow',
    thumb: 'https://cdn.myanimelist.net/images/anime/1448/147351.jpg',
    rank: 8,
    views: '6,707 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/176496-5oY4k2NRqlYs.jpg',
  },
  {
    title: 'Gintama (Fix)',
    slug: 'gintama/',
    thumb: 'https://ylnime.com/sampul/cover/2026/04/10/series-1581-anilist-918-111510-4bcd8599.jpg',
    rank: 9,
    views: '6,362 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/918-bljqHE1PFArH.jpg',
  },
  {
    title: 'Yu Gi Oh! Duel Monsters',
    slug: 'yu-gi-oh-duel-monsters',
    thumb: 'https://cdn.myanimelist.net/images/anime/3/77055.jpg',
    rank: 10,
    views: '4,082 Views',
    bannerImage: 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/481-Myzi3sutiRyp.jpg',
  },
];

let cachedPopular: Promise<PopularAnimeItem[]> | null = null;

export function cleanAnimeTitle(raw: string): string {
  return raw
    .replace(/\s*\(fix\)\s*/gi, ' ')
    .replace(/\s*subtitle\s+indonesia\s*/gi, ' ')
    .replace(/\s*sub\s+indo\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatIndonesianViews(raw: string): string {
  const num = raw.replace(/[^\d.,]/g, '').replace(/,/g, '.');
  return num ? `${num} tayangan` : raw;
}

/** Fetches popular anime ordered by viewer count from the YLnime REST API with a static fallback. */
export function fetchPopularAnime(): Promise<PopularAnimeItem[]> {
  if (cachedPopular) return cachedPopular;
  cachedPopular = (async () => {
    try {
      const res = await fetch(YLNIME_POPULAR_URL, { signal: AbortSignal.timeout(5000) });
      if (!res.ok) return fallbackPopular.map((a) => ({ ...a, title: cleanAnimeTitle(a.title), views: formatIndonesianViews(a.views) }));
      const json = (await res.json()) as { data?: PopularAnimeItem[] };
      const list = Array.isArray(json?.data)
        ? json.data
            .filter((a) => a && a.title && a.thumb)
            .map((a) => ({ ...a, title: cleanAnimeTitle(a.title), views: formatIndonesianViews(a.views ?? '') }))
        : [];
      return list.length > 0
        ? list
        : fallbackPopular.map((a) => ({ ...a, title: cleanAnimeTitle(a.title), views: formatIndonesianViews(a.views) }));
    } catch {
      return fallbackPopular.map((a) => ({ ...a, title: cleanAnimeTitle(a.title), views: formatIndonesianViews(a.views) }));
    }
  })();
  return cachedPopular;
}
