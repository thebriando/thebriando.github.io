import { describe, expect, it } from 'vitest';
import { OG_HEIGHT, OG_WIDTH, renderOg } from '@/lib/og';

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

describe('renderOg', () => {
  it('renders a 1200x630 PNG', async () => {
    const png = await renderOg({ title: 'Shipping Parcel to every Jira and Bitbucket customer' });
    expect(Array.from(png.subarray(0, 8))).toEqual(PNG_SIGNATURE);
    const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
    // IHDR: width at byte 16, height at byte 20 (big-endian)
    expect(view.getUint32(16)).toBe(OG_WIDTH);
    expect(view.getUint32(20)).toBe(OG_HEIGHT);
  });

  it('handles long titles without throwing', async () => {
    const png = await renderOg({
      title: 'A deliberately long title that should wrap onto several lines at a smaller size',
      kicker: 'Test',
    });
    expect(png.byteLength).toBeGreaterThan(1000);
  });
});
