<script lang="ts">
	import { dev } from '$app/environment';
	import type { GalleryItem } from '$lib/gallary.svelte';
	import { assetBaseUrl } from '$lib/image';
	import { youTubeEmbed } from '$lib/youtube';
	import { onMount } from 'svelte';
	import { scale } from 'svelte/transition';
	let {
		images,
		link = false,
		cols = 3,
		controls = false
	}: { images: GalleryItem[]; link: boolean; cols: number; controls: boolean } = $props();
	let galleryWidth = $state(0);
	const effectiveCols = $derived(
		Math.max(1, Math.min(cols, Math.floor((galleryWidth + 8) / (275 + 8))))
	);
	const imagesDividedByCols = $derived(splitArrayIntoCols(images, effectiveCols));

	function splitArrayIntoCols(list: GalleryItem[], _cols: number) {
		_cols = Math.min(list.length, _cols);
		const length = Math.ceil(list.length / _cols);
		const result = [];
		for (let i = 0; i < _cols; i++) {
			result.push(list.slice(i * length, (i + 1) * length));
		}
		return result;
	}

	onMount(() => {
		cols = +(localStorage.getItem('cols') || 3);
	});

	$effect(() => {
		localStorage.setItem('cols', cols.toString());
	});

	const path = dev ? 'http://localhost:5173' : assetBaseUrl;
</script>

{#if controls}
	<div class="flex justify-center">
		<button class="btn btn-primary btn-sm" onclick={() => (cols = 3)}>3</button>
		<button class="btn btn-primary btn-sm" onclick={() => (cols = 4)}>4</button>
		<button class="btn btn-primary btn-sm" onclick={() => (cols = 5)}>5</button>
	</div>
{/if}

<div class="flex gap-2" bind:clientWidth={galleryWidth}>
	{#each imagesDividedByCols as col}
		<div class={'flex min-w-0 flex-1 flex-col gap-2'} transition:scale>
			{#each col as item}
				{@const video = item.url ? youTubeEmbed(item.url) : null}
				{#if video}
					<iframe
						class="aspect-video w-full"
						src={video}
						title={item.title ?? 'YouTube video'}
						loading="lazy"
						height="560"
						width="315"
						allowfullscreen
					></iframe>
				{:else if link}
					<a href="/gallery/full/{item.short}">
						<img src={item.url || path + '/' + item.category + '/' + item.path} alt="" />
					</a>
				{:else}
					<img src={item.url || path + '/' + item.category + '/' + item.path} alt="" />
				{/if}
			{/each}
		</div>
	{/each}
</div>

<style>
	img {
		border-radius: 10px;
	}

	iframe {
		border: 0;
		border-radius: 10px;
	}
</style>
