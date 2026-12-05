import type { Language, Page } from '../data/site';

export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function pagePath(language: Language, page?: Page, id?: string) {
  const directory = page ? `${language}/${page}/` : `${language}/`;
  return sitePath(id ? `${directory}${id}/` : directory);
}

// The contribution form (e.g. a Google Form). Paste its link here, or set the
// PUBLIC_CONTRIBUTION_URL variable in the repository's GitHub settings, which takes priority.
const contributionFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSekY9wO2ZXcqGCEnmgY29uz64-RekswOhdvwK49qpzMLGQ0jw/viewform';

export function publicFormUrl() {
  const value = import.meta.env.PUBLIC_CONTRIBUTION_URL || contributionFormUrl;
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('PUBLIC_CONTRIBUTION_URL must use HTTPS.');
  return url.href;
}
