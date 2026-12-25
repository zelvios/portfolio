<script lang="ts">
	let {
		items,
		speed = 2,
		class: klass = ''
	}: { items: string[]; speed?: number; class?: string } = $props();

	const rows = $derived(items.length < 5 ? [...items, ...items] : items);
</script>

<span aria-hidden="true" class={['marquee', klass]} style="--n: {rows.length}; --speed: {speed}s">
	{#each rows as item, i (i)}
		<span class="item" style="--i: {i}">{item}</span>
	{/each}
</span>

<style>
	@keyframes slide {
		from {
			translate: 0 calc((var(--n) - 1 - var(--i)) * 100%);
		}
		to {
			translate: 0 calc((var(--i) + 1) * -100%);
		}
	}

	.marquee {
		display: block;
		height: 4.8em;
		overflow: hidden;
		text-align: left;
		line-height: 1.6;
		mask-image: linear-gradient(transparent, black 50%, transparent);
	}

	.item {
		display: block;
		height: 1.6em;
		white-space: nowrap;
	}

	@media (prefers-reduced-motion: no-preference) {
		.item {
			animation: slide calc(var(--n) * var(--speed)) linear
				calc((var(--i) - var(--n)) * var(--speed)) infinite;
		}
	}
</style>
