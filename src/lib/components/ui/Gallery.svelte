<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import { ChevronLeft, ChevronRight, X } from '@lucide/svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Shot from '#lib/components/ui/Shot.svelte';

	let {
		images,
		alt,
		name = 'gallery',
		class: klass = ''
	}: {
		images: { src: Picture; full: string }[];
		alt: string;
		name?: string;
		class?: string;
	} = $props();

	const count = $derived(images.length);
	const total = $derived(count < 2 ? count : count * Math.ceil(5 / count));
	const slides = $derived(
		Array.from({ length: total }, (_, i) => ({ ...images[i % count], number: (i % count) + 1 }))
	);
	const pad = (value: number) => String(value).padStart(2, '0');
	const box = 'absolute top-0 left-1/2 aspect-[16/10] h-full';
	const side = 'relative w-10 shrink-0 overflow-hidden text-subtext0 sm:w-16';
	const pick =
		'at slot group/side absolute inset-0 flex cursor-pointer items-center justify-center transition-colors hover:bg-surface0';
	const chevron = 'size-5 transition-colors group-hover/side:text-accent';
	const jump =
		'group/side fixed top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors hover:bg-surface0 sm:size-12';
</script>

<div class="wheel {count < 2 ? 'solo' : ''} {klass}" style="--total: {total}" data-swipe>
	{#each slides as slide, i (i)}
		<input
			type="radio"
			{name}
			id="{name}-{i}"
			checked={i === 0}
			aria-label="{slide.number} / {count}"
			class="pick sr-only"
		/>
	{/each}

	<div class="card flex overflow-hidden rounded-lg border border-surface0 bg-crust">
		{#if count > 1}
			<div class={side}>
				{#each slides.keys() as i (i)}
					<label for="{name}-{(i - 1 + total) % total}" class={pick} style="--i: {i}">
						<ChevronLeft class={chevron} aria-hidden="true" />
						<span class="sr-only">{m.hl_prev()}</span>
					</label>
				{/each}
			</div>
		{/if}

		<div class="min-w-0 flex-1 py-3 sm:py-5">
			<div data-stage class="stage relative touch-pan-y overflow-hidden select-none">
				<div class="mx-auto aspect-[16/10] max-h-[26rem] w-[86%] sm:w-[68%]"></div>
				{#each slides as slide, i (i)}
					<div class="at slide {box} overflow-hidden rounded-md" style="--i: {i}">
						<Shot
							src={slide.src}
							alt="{alt} {slide.number}"
							sizes="(min-width: 1152px) 704px, 100vw"
						/>
					</div>
				{/each}
				{#if count > 1}
					<div
						class="pointer-events-none absolute inset-y-0 left-0 z-[5] w-[30%] mask-[linear-gradient(to_right,black_35%,transparent)] backdrop-blur-[2px]"
					></div>
					<div
						class="pointer-events-none absolute inset-y-0 left-0 z-[5] w-[18%] mask-[linear-gradient(to_right,black_30%,transparent)] backdrop-blur-[5px]"
					></div>
					<div
						class="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[30%] mask-[linear-gradient(to_left,black_35%,transparent)] backdrop-blur-[2px]"
					></div>
					<div
						class="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[18%] mask-[linear-gradient(to_left,black_30%,transparent)] backdrop-blur-[5px]"
					></div>
				{/if}
				{#each slides.keys() as i (i)}
					<button
						type="button"
						popovertarget="{name}-full-{i}"
						aria-label={m.hl_zoom()}
						class="at zoom {box} cursor-zoom-in"
						style="--i: {i}"
					></button>
				{/each}
			</div>

			{#if count > 1}
				<p
					aria-hidden="true"
					class="grid pt-3 text-center text-sm font-bold tracking-widest text-overlay1 sm:pt-4"
				>
					{#each slides as slide, i (i)}
						<span class="at number col-start-1 row-start-1" style="--i: {i}">
							<span class="text-text">{pad(slide.number)}</span>/{pad(count)}
						</span>
					{/each}
				</p>
			{/if}
		</div>

		{#if count > 1}
			<div class={side}>
				{#each slides.keys() as i (i)}
					<label for="{name}-{(i + 1) % total}" class={pick} style="--i: {i}">
						<ChevronRight class={chevron} aria-hidden="true" />
						<span class="sr-only">{m.hl_next()}</span>
					</label>
				{/each}
			</div>
		{/if}
	</div>

	{#each slides as slide, i (i)}
		<div
			id="{name}-full-{i}"
			popover
			data-lightbox
			class="group/lb m-auto max-h-[90dvh] max-w-[90vw] overflow-auto border border-surface0 bg-crust p-2 backdrop:bg-crust/80 backdrop:backdrop-blur-sm"
		>
			{#if count > 1}
				<button
					type="button"
					data-show="{name}-full-{(i - 1 + total) % total}"
					data-check="{name}-{(i - 1 + total) % total}"
					aria-label={m.hl_prev()}
					class="{jump} left-2 sm:left-5"
				>
					<ChevronLeft class={chevron} aria-hidden="true" />
				</button>
				<button
					type="button"
					data-show="{name}-full-{(i + 1) % total}"
					data-check="{name}-{(i + 1) % total}"
					aria-label={m.hl_next()}
					class="{jump} right-2 sm:right-5"
				>
					<ChevronRight class={chevron} aria-hidden="true" />
				</button>
			{/if}
			<button
				type="button"
				popovertarget="{name}-full-{i}"
				popovertargetaction="hide"
				aria-label={m.close()}
				class="group/side fixed top-2 right-2 flex size-11 cursor-pointer items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors hover:bg-surface0 sm:top-5 sm:right-5 sm:size-12"
			>
				<X class="size-6 transition-colors group-hover/side:text-accent" aria-hidden="true" />
			</button>
			<button
				type="button"
				data-zoom
				aria-label={m.hl_zoom_toggle()}
				class="block cursor-zoom-in group-data-zoomed/lb:cursor-zoom-out"
			>
				<img
					src={slide.full}
					alt="{alt} {slide.number}"
					loading="lazy"
					decoding="async"
					class="max-h-[calc(90dvh-1rem)] w-auto object-contain group-data-zoomed/lb:max-h-none group-data-zoomed/lb:w-[160vw] group-data-zoomed/lb:max-w-none"
				/>
			</button>
		</div>
	{/each}
</div>

<style>
	.wheel {
		--cur: 0;
	}

	.wheel:has(.pick:nth-of-type(2):checked) {
		--cur: 1;
	}
	.wheel:has(.pick:nth-of-type(3):checked) {
		--cur: 2;
	}
	.wheel:has(.pick:nth-of-type(4):checked) {
		--cur: 3;
	}
	.wheel:has(.pick:nth-of-type(5):checked) {
		--cur: 4;
	}
	.wheel:has(.pick:nth-of-type(6):checked) {
		--cur: 5;
	}
	.wheel:has(.pick:nth-of-type(7):checked) {
		--cur: 6;
	}
	.wheel:has(.pick:nth-of-type(8):checked) {
		--cur: 7;
	}
	.wheel:has(.pick:nth-of-type(9):checked) {
		--cur: 8;
	}
	.wheel:has(.pick:nth-of-type(10):checked) {
		--cur: 9;
	}
	.wheel:has(.pick:nth-of-type(11):checked) {
		--cur: 10;
	}
	.wheel:has(.pick:nth-of-type(12):checked) {
		--cur: 11;
	}

	.at {
		--rest: calc(mod(var(--i) - var(--cur) + 2 + var(--total), var(--total)) - 2);
		--d: calc(var(--rest) + var(--drag, 0));
		--a: max(var(--d), var(--d) * -1);
		--away: max(var(--rest), var(--rest) * -1);
	}

	.solo .at {
		--rest: 0;
	}

	.stage {
		perspective: 1400px;
	}

	.slide {
		z-index: calc(5 - var(--a));
		opacity: calc(1 - var(--a) * 0.6);
		transform: translateX(calc(-50% + var(--d) * 74%)) translateZ(calc(var(--a) * -160px))
			rotateY(calc(var(--d) * -34deg));
		pointer-events: none;
	}

	.zoom {
		z-index: 6;
		transform: translateX(calc(-50% + var(--away) * 400%));
	}

	.slot {
		transform: translateY(calc(var(--away) * 100%));
	}

	.number {
		opacity: calc(1 - var(--away));
	}

	.wheel:has(.pick:focus-visible) .card {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: no-preference) {
		.slide {
			transition:
				transform 650ms cubic-bezier(0.22, 1, 0.36, 1),
				opacity 650ms ease;
		}

		:global([data-dragging]) .slide {
			transition: none;
		}
	}
</style>
