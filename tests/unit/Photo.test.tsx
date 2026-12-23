import { fireEvent, render } from '@testing-library/preact';
import { Photo } from '../../src/components/Photo';
import type { Place } from '../../src/trips/types';

const img = (src: string) => ({ src, author: 'a', license: 'l', sourceUrl: 's' });
const place = { id: 'x', name: 'X', kind: 'food', region: 'wanaka', images: [img('https://shop.example/a.jpg'), img('/b.webp')] } as unknown as Place;

test('a photo that will not load gives way to the next one, then to the tile', () => {
  const { container } = render(<Photo place={place} />);
  const src = () => container.querySelector('img')?.getAttribute('src');
  expect(src()).toBe('https://shop.example/a.jpg');
  fireEvent.error(container.querySelector('img')!);
  expect(src()).toBe('/b.webp');
  fireEvent.error(container.querySelector('img')!);
  expect(container.querySelector('.photo-empty')).toBeTruthy();
});
