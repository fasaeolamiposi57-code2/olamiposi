import type { ChannelPlatform } from '../data/portfolioData';

export type RouteState =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'case-study'; studyId: string }
  | { page: 'web-design' }
  | { page: 'guides'; guideId?: string }
  | { page: 'channels'; platform: ChannelPlatform }
  | { page: 'media-kit' }
  | { page: 'about' }
  | { page: 'book'; scope?: string; packageId?: string; addons?: string[] };

export function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#fasae';
    case 'work':
      return '#fasae/work';
    case 'case-study':
      return `#fasae/work/${route.studyId}`;
    case 'web-design':
      return '#fasae/web-design';
    case 'guides':
      return route.guideId ? `#fasae/guides/${route.guideId}` : '#fasae/guides';
    case 'channels':
      return `#fasae/channels/${route.platform}`;
    case 'media-kit':
      return '#fasae/media-kit';
    case 'about':
      return '#fasae/about';
    case 'book':
      return '#fasae/book';
  }
}

export function hashToRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'fasae') {
    return { page: 'home' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const sub = parts[0] === 'fasae' ? parts.slice(1) : parts;

  if (sub.length === 0) {
    return { page: 'home' };
  }

  const [head, second] = sub;

  if (head === 'work') {
    return second ? { page: 'case-study', studyId: second } : { page: 'work' };
  }
  if (head === 'web-design') {
    return { page: 'web-design' };
  }
  if (head === 'guides') {
    return { page: 'guides', guideId: second };
  }
  if (head === 'channels') {
    const platform: ChannelPlatform =
      second === 'tiktok' || second === 'x' || second === 'youtube'
        ? second
        : 'youtube';
    return { page: 'channels', platform };
  }
  if (head === 'media-kit') {
    return { page: 'media-kit' };
  }
  if (head === 'about') {
    return { page: 'about' };
  }
  if (head === 'book') {
    return { page: 'book' };
  }

  return { page: 'home' };
}
