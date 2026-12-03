import { expect, test } from 'vitest';
import { youTubeEmbed } from './youtube';

test('youTubeEmbed extracts the id from common YouTube links', () => {
	const embed = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ';
	expect(youTubeEmbed('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(embed);
	expect(youTubeEmbed('https://youtu.be/dQw4w9WgXcQ?si=abc')).toBe(embed);
	expect(youTubeEmbed('https://www.youtube.com/shorts/dQw4w9WgXcQ')).toBe(embed);
	expect(youTubeEmbed('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe(embed);
	expect(youTubeEmbed('https://example.com/photo.jpeg')).toBeNull();
});
