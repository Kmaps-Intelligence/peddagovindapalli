import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { hiddenPages, pageKeys, type Language, type Page } from '../data/site';

export type RecordEntry = CollectionEntry<'records'>;

const dateInVillage = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

export function villageToday() {
  const parts = dateInVillage.formatToParts();
  const part = (key: string) => parts.find(item => item.type === key)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export async function publishedRecords() {
  const today = villageToday();
  const records = await getCollection('records', ({ data }) =>
    data.status !== 'draft' && (!data.publishedAt || data.publishedAt <= today)
  );
  const routes = new Set<string>();
  for (const { data } of records) {
    const key = `${data.language}/${data.page}/${data.slug}`;
    if (routes.has(key)) throw new Error(`Duplicate content route: ${key}`);
    routes.add(key);
  }
  const sortDate = ({ data }: RecordEntry) =>
    (data.page === 'gallery' ? data.photo?.takenOn : undefined) ?? data.publishedAt ?? data.verifiedOn ?? '';
  return records.sort((a, b) => sortDate(b).localeCompare(sortDate(a)) || a.data.title.localeCompare(b.data.title));

}

export function isArchived({ data }: RecordEntry) {
  const today = villageToday();
  const electedRepresentative = data.page === 'leadership' && ['sarpanch', 'upa-sarpanch', 'ward'].includes(data.section);
  return data.status === 'archived'
    || Boolean(data.expiresOn && data.expiresOn < today)
    || Boolean(electedRepresentative && data.termEnd && data.termEnd < today);
}

export async function recordsFor(language: Language, page?: Page) {
  return (await publishedRecords()).filter(({ data }) =>
    data.language === language && (!page || data.page === page)
  );
}

// Pages that are linked from the navigation, footer, home page and search: everything except
// hidden pages and content pages with nothing current to show. Search and Contribute always show.
export async function shownPages() {
  const records = await publishedRecords();
  return new Set(pageKeys.filter(page => !hiddenPages.includes(page) &&
    (page === 'search' || page === 'contribute' || records.some(entry => entry.data.page === page && !isArchived(entry)))));
}

// Pages that get built. Announcements is always built so its address keeps working between notices.
export async function builtPages() {
  const shown = await shownPages();
  return pageKeys.filter(page => shown.has(page) || (page === 'announcements' && !hiddenPages.includes(page)));
}

/** True when the entry shows a photo or video cover on its card. */
export function hasPicture({ data }: RecordEntry) {
  return Boolean(data.photo?.image ?? data.video?.thumbnail);
}

export function formatDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language === 'te' ? 'te-IN' : 'en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(date));
}
