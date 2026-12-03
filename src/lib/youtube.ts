export function youTubeEmbed(url: string) {
	const id = url.match(
		/(?:youtu\.be\/|youtube\.com\/(?:[^#]*[?&]v=|embed\/|shorts\/|live\/))([\w-]{11})/
	)?.[1];
	return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
