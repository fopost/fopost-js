import { describe, expect, it } from 'vitest';
import type { Platform } from './index.js';

// Typed over the union, so `npm run lint` fails when either side misses a network.
const PLATFORMS: Record<Platform, true> = {
  bluesky: true,
  devto: true,
  discord: true,
  dribbble: true,
  facebook: true,
  'google-business': true,
  hashnode: true,
  instagram: true,
  'instagram-business': true,
  kick: true,
  lemmy: true,
  linkedin: true,
  'linkedin-page': true,
  listmonk: true,
  mastodon: true,
  medium: true,
  mewe: true,
  nostr: true,
  pinterest: true,
  reddit: true,
  skool: true,
  slack: true,
  snapchat: true,
  substack: true,
  telegram: true,
  threads: true,
  tiktok: true,
  tumblr: true,
  twitch: true,
  twitter: true,
  whatsapp: true,
  whop: true,
  wordpress: true,
  youtube: true,
};

describe('Platform', () => {
  it('covers every network the API connects', () => {
    expect(Object.keys(PLATFORMS)).toHaveLength(34);
  });
});
