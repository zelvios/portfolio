<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';

	const name = 'Jacob Jørgensen';
	const step = 40;
	const write = 500;
	const back = 20;
	const erase = 300;
	const hold = 1000;
	const gather = 1100;

	// # timeline ---
	const at = $derived.by(() => {
		let t = 600;
		const lines = [m.hero_line_1(), m.hero_line_2()].map((text) => {
			const n = [...text].length;
			const start = t;
			const out = start + n * step + write + hold;
			t = out + n * back + erase + 200;
			return { text, start, out };
		});
		const point = t - 200;
		return { lines, grid: lines[0].out - 200, point, release: point + gather };
	});
</script>

<section
	data-hero
	data-grid={at.grid}
	data-point={at.point}
	data-release={at.release}
	class="relative -mt-16 flex min-h-[calc(100dvh-3.5rem)] flex-col justify-center text-center select-none"
	style="--step: {step}ms; --write: {write}ms; --back: {back}ms; --erase: {erase}ms"
>
	<!-- # dots --- -->
	<canvas
		aria-hidden="true"
		class="pointer-events-none absolute top-0 left-1/2 -z-10 h-full w-screen -translate-x-1/2 mask-[linear-gradient(to_bottom,black_70%,transparent)] text-overlay0 opacity-80"
	></canvas>

	<div class="grid place-items-center">
		{#each at.lines as line (line.start)}
			<p
				aria-hidden="true"
				data-hero-clear
				class="line col-start-1 row-start-1 max-w-4xl text-4xl font-extrabold tracking-tight whitespace-pre-line text-transparent sm:text-6xl"
				style="--t0: {line.start}ms; --out: {line.out}ms"
			>
				{#each [...line.text] as ch, i (i)}<span class="ch" style="--i: {i}">{ch}</span>{/each}
			</p>
		{/each}

		<!-- # name and role --- -->
		<h1 aria-label="{name} - {m.hero_role()}" class="col-start-1 row-start-1">
			<span
				data-hero-anchor
				class="name block text-5xl leading-[0.95] font-extrabold tracking-tighter text-text sm:text-7xl md:text-8xl"
				style="--t0: {at.release + 300}ms"
			>
				{#each [...name] as ch, i (i)}<span class="ch" style="--i: {i}">{ch}</span>{/each}
			</span>
			<span
				class="role mt-6 block text-xl font-medium text-subtext0 sm:text-2xl"
				style="--t0: {at.release + 1300}ms"
			>
				{m.hero_role()}
			</span>
		</h1>
	</div>

	<!-- # glow after animation --- -->
	<div
		aria-hidden="true"
		class="glow pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[90dvh] w-screen -translate-x-1/2"
		style="--t0: {at.release + 2700}ms"
	></div>

	<!-- # scroll symbol --- -->
	<a
		href="#intro"
		aria-label={m.intro_more()}
		class="scroll absolute bottom-8 left-1/2 flex h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-subtext0 pt-2 text-subtext0 transition-colors hover:border-accent hover:text-accent"
		style="--t0: {at.release + 2700}ms"
	>
		<span class="wheel size-1.5 rounded-full bg-current"></span>
	</a>
</section>

<style>
	/* # keyframes --- */
	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	@keyframes draw {
		from {
			clip-path: circle(0.075em at 0.435em 0.365em);
		}
		to {
			clip-path: circle(0.85em at 0.435em 0.365em);
		}
	}

	@keyframes glow {
		from {
			scale: 1 0;
			opacity: 0;
		}
		to {
			scale: 1 1;
			opacity: 1;
		}
	}

	@keyframes wheel {
		0% {
			translate: 0 0;
			opacity: 0;
		}
		15% {
			translate: 0 0;
			opacity: 1;
		}
		60% {
			translate: 0 0.9rem;
			opacity: 1;
		}
		85% {
			translate: 0 0.9rem;
			opacity: 0;
		}
		100% {
			translate: 0 0;
			opacity: 0;
		}
	}

	/* # written lines --- */
	:global([data-play]) .line {
		color: var(--ctp-text);
	}

	:global([data-play]) .ch {
		animation: write var(--write) calc(var(--t0) + var(--i) * var(--step)) both;
	}

	:global([data-play]) .line .ch {
		animation:
			write var(--write) calc(var(--t0) + var(--i) * var(--step)) both,
			unwrite var(--erase) calc(var(--out) + var(--i) * var(--back)) forwards;
	}

	/* # name, role and scroll symbol --- */
	:global([data-play]) .name .ch:first-child {
		animation:
			write var(--write) calc(var(--t0) - 300ms) both,
			draw 600ms ease-out calc(var(--t0) - 300ms) backwards;
	}

	:global([data-play]) .role,
	:global([data-play]) .scroll {
		animation: appear 600ms var(--t0) both;
	}

	@media (prefers-reduced-motion: no-preference) {
		.wheel {
			animation: wheel 1.8s ease-in-out infinite;
		}
	}

	/* # glow after animation --- */
	.glow {
		transform-origin: bottom;
		scale: 1 0.7;
		opacity: 0.6;
		background: radial-gradient(
			ellipse 110% 100% at 50% 100%,
			color-mix(in oklab, var(--ctp-red) 32%, transparent),
			color-mix(in oklab, var(--ctp-red) 18%, transparent) 20%,
			color-mix(in oklab, var(--ctp-red) 8%, transparent) 42%,
			color-mix(in oklab, var(--ctp-red) 2.5%, transparent) 64%,
			transparent 85%
		);
	}

	:global([data-play]) .glow {
		opacity: 1;
		animation: glow 3.5s ease-in-out var(--t0) infinite alternate backwards;
	}
</style>
