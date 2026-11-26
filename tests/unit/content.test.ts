import { describe, expect, it } from 'vitest';
import {
  formatMonth,
  formatPeriod,
  formatRange,
  getExperience,
  getLatestNow,
  getPublishedWork,
  getTools,
} from '@/lib/collections';

describe('work collection', () => {
  it('publishes at least four work entries, none marked draft', async () => {
    const work = await getPublishedWork();
    expect(work.length).toBeGreaterThanOrEqual(4);
    expect(work.every((entry) => entry.data.draft === false)).toBe(true);
  });

  it('has unique, ascending order values', async () => {
    const orders = (await getPublishedWork()).map((entry) => entry.data.order);
    expect(new Set(orders).size).toBe(orders.length);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it('gives every work entry a headline metric and a stack', async () => {
    for (const entry of await getPublishedWork()) {
      expect(entry.data.metrics.length).toBeGreaterThanOrEqual(1);
      expect(entry.data.stack.length).toBeGreaterThanOrEqual(1);
      expect(entry.data.summary.length).toBeLessThanOrEqual(200);
    }
  });
});

describe('experience collection', () => {
  it('is sorted most recent first and dates parse', async () => {
    const items = await getExperience();
    expect(items.length).toBeGreaterThanOrEqual(4);
    const orders = items.map((item) => item.data.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
    for (const item of items) {
      expect(item.data.start).toMatch(/^\d{4}-\d{2}$/);
      if (item.data.end) expect(item.data.end >= item.data.start).toBe(true);
    }
  });

  it('has exactly one current role', async () => {
    const current = (await getExperience()).filter((item) => !item.data.end);
    expect(current).toHaveLength(1);
  });
});

describe('now and tools', () => {
  it('resolves the latest now entry', async () => {
    const now = await getLatestNow();
    expect(now?.data.updated).toBeInstanceOf(Date);
  });

  it('orders tool categories', async () => {
    const orders = (await getTools()).map((entry) => entry.data.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });
});

describe('date formatting', () => {
  it('formats months and ranges', () => {
    expect(formatMonth('2024-10')).toBe('Oct 2024');
    expect(formatRange('2020-07', '2024-10')).toBe('Jul 2020 – Oct 2024');
    expect(formatRange('2024-10')).toBe('Oct 2024 – Present');
    expect(formatPeriod({ start: '2020', end: '2024' })).toBe('2020–2024');
    expect(formatPeriod({ start: '2024' })).toBe('2024–Present');
  });
});
