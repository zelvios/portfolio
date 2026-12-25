<script lang="ts">
	let {
		items,
		title,
		class: klass = ''
	}: { items: string[]; title: string; class?: string } = $props();

	const files = import.meta.glob<string>('/src/lib/assets/tech/*.svg', {
		eager: true,
		import: 'default',
		query: '?url'
	});
	const icon = (name: string) => {
		const slug = name
			.toLowerCase()
			.replaceAll('#', 'sharp')
			.replace(/[^a-z0-9]/g, '');
		return files[`/src/lib/assets/tech/${slug}.svg`];
	};

	const tiles = $derived(items.map((name) => ({ name, src: icon(name) })));
</script>

<div
	class="relative isolate overflow-hidden rounded-2xl border border-surface0 bg-mantle p-5 pb-0 select-none sm:max-w-xs sm:p-6 sm:pb-0 {klass}"
>
	<div
		class="absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_0%_0%,color-mix(in_oklab,var(--ctp-surface1)_55%,transparent),transparent_65%)]"
	></div>

	<h2 class="text-lg font-bold tracking-tight text-text">{title}</h2>

	<ul class="mt-6 grid grid-cols-3 gap-x-3 gap-y-7" style="--rows: {Math.ceil(tiles.length / 3)}">
		{#each tiles as item, i (item.name)}
			<li
				class="roll flex flex-col items-center text-center"
				style="--i: {i}; --row: {Math.floor(i / 3)}"
			>
				<span
					class="wobble flex size-12 items-center justify-center rounded-[24%] border border-surface1 bg-linear-to-b from-surface0 to-mantle text-text"
				>
					{#if item.src}
						<span
							class="size-6 bg-current"
							style:mask={`url("${item.src}") center / contain no-repeat`}
						></span>
					{:else}
						<span class="text-xs font-bold">{item.name.slice(0, 3)}</span>
					{/if}
				</span>
				<span class="mt-2 text-[0.7rem] leading-tight font-bold text-overlay1">
					{item.name}
				</span>
			</li>
		{/each}
		{#each [0, 1, 2] as ghost (ghost)}
			<li
				aria-hidden="true"
				class="roll flex h-5 justify-center"
				style="--i: {tiles.length + ghost}; --row: {Math.ceil(tiles.length / 3)}"
			>
				<span
					class="size-12 shrink-0 rounded-[24%] border border-surface1 bg-linear-to-b from-surface0 to-mantle"
				></span>
			</li>
		{/each}
	</ul>

	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 h-14 mask-[linear-gradient(to_bottom,transparent,black_55%)] backdrop-blur-[3px]"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-mantle to-transparent"
	></div>
</div>

<style>
	@keyframes roll {
		from {
			opacity: 0;
			filter: blur(6px);
			translate: 0 calc((var(--rows) - var(--row)) * 6.2rem + 1.5rem);
		}
	}

	@keyframes turn {
		from {
			rotate: -160deg;
		}
	}

	@keyframes wobble {
		25% {
			translate: 1px -2px;
			rotate: 1.5deg;
		}
		50% {
			translate: -1px 1.5px;
			rotate: -1.2deg;
		}
		75% {
			translate: 1.5px 1px;
			rotate: 0.8deg;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.roll {
			animation: roll 1100ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
			animation-delay: calc(200ms + var(--row) * 220ms);
		}

		.wobble {
			animation: wobble calc(6s + var(--i) * 0.5s) ease-in-out infinite;
			animation-delay: calc(1300ms + var(--row) * 220ms);
		}
	}
</style>
