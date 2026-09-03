import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Metric from '@/components/Metric.astro';

describe('Metric', () => {
  it('renders the value and label', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Metric, {
      props: { label: 'Monthly active users', value: '+126k' },
    });
    expect(html).toContain('+126k');
    expect(html).toContain('Monthly active users');
  });
});
