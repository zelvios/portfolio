<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import {
		ArrowRight,
		Box,
		CircleCheck,
		CircleDot,
		Cloud,
		Code,
		Cog,
		Cpu,
		Database,
		FileText,
		Gauge,
		GitBranch,
		GitMerge,
		GitPullRequest,
		Globe,
		Layers,
		LoaderCircle,
		Lock,
		Mail,
		Server,
		Terminal,
		Wifi
	} from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import Logo from '#lib/components/ui/Logo.svelte';

	const steps = [
		{ icon: CircleDot, label: 'Issue' },
		{ icon: GitBranch, label: 'Branch' },
		{ icon: GitPullRequest, label: 'Pull request' },
		{ icon: GitMerge, label: 'Merge' }
	];

	const tile =
		'flex size-12 shrink-0 items-center justify-center rounded-xl border border-surface0 bg-mantle text-surface2';
	const top = [Mail, Cloud, Box, Cog, Database, Globe, Lock, Server, Cpu, Wifi, Layers];
	const middle = [Terminal, Code, Globe, Lock, Server, Cpu, Wifi, Layers, null, FileText, Box];
	const bottom = [Cog, Database, Mail, Terminal, Cloud, Code, FileText, Box, Layers, Wifi, Cpu];
	const sheets = [
		'-rotate-6 motion-safe:group-hover/panel:-translate-x-[14%] motion-safe:group-hover/panel:-rotate-9 motion-safe:group-data-run/panel:-translate-x-[14%] motion-safe:group-data-run/panel:-rotate-9',
		'items-end rotate-3 motion-safe:group-hover/panel:translate-x-[14%] motion-safe:group-hover/panel:rotate-9 motion-safe:group-data-run/panel:translate-x-[14%] motion-safe:group-data-run/panel:rotate-9'
	];
	const front =
		'motion-safe:group-hover/panel:-translate-y-2 motion-safe:group-hover/panel:scale-105 motion-safe:group-data-run/panel:-translate-y-2 motion-safe:group-data-run/panel:scale-105';
	const runs = [1100, 900, 2500];
	const bars = ['w-2/3', 'w-full', 'w-5/6', 'w-1/2', 'w-full', 'w-3/4'];
	const checks = [
		'Prerendered HTML',
		'Inlined critical CSS',
		'Self-hosted fonts',
		'No client framework'
	];

	const panels = $derived([
		{
			text: m.home_values_1(),
			href: resolve(href('/about') as Path),
			label: m.nav_about()
		},
		{
			text: m.home_values_2(),
			href: resolve(href('/work/sensecare') as Path),
			label: m.home_workmethod_more()
		},
		{
			text: m.home_values_3(),
			href: resolve(href('/work/portfolio') as Path),
			label: m.work_portfolio_title()
		}
	]);

	const line = 'absolute border-surface1';
</script>

<section id="approach" class="scroll-mt-[15dvh] px-6 py-24 sm:px-8 sm:py-32">
	<h2 class="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
		<span class="block text-text">{m.home_workmethod_label()}.</span>
		<span class="block text-overlay1">{m.home_values_label()}.</span>
	</h2>

	<ol
		class="mt-14 grid grid-cols-2 gap-3 text-sm text-text lg:grid-cols-[1fr_6rem_1fr_6rem_1fr_6rem_1fr] lg:gap-0"
	>
		{#each steps as step, k (step.label)}
			<li class="flex h-16 items-center gap-3 rounded-lg border border-surface0 bg-mantle/50 px-6">
				<step.icon class="size-5 shrink-0 text-overlay1" aria-hidden="true" />
				{step.label}
			</li>
			{#if k < steps.length - 1}
				<li aria-hidden="true" class="flex items-center justify-center max-lg:hidden">
					<span class="h-px w-7 bg-surface2"></span>
					<span class="size-0 border-y-4 border-l-[6px] border-y-transparent border-l-surface2"
					></span>
				</li>
			{/if}
		{/each}
	</ol>

	<div
		aria-hidden="true"
		class="mt-3 grid grid-cols-[1fr_6rem_1fr_6rem_1fr_6rem_1fr] max-lg:hidden"
	>
		{#each steps as step, k (step.label)}
			<div class="relative h-28">
				<span
					class="absolute top-0 left-8 size-0 -translate-x-1/2 border-x-4 border-b-[6px] border-x-transparent border-b-surface2"
				></span>
				{#if k === 0}
					<span class="{line} inset-y-1 left-8 border-l"></span>
					<span class="{line} top-14 right-0 left-8 border-t"></span>
					<span
						class="absolute bottom-0 left-8 size-0 -translate-x-1/2 border-x-4 border-t-[6px] border-x-transparent border-t-surface2"
					></span>
				{:else if k < steps.length - 1}
					<span class="{line} top-1 left-8 h-13 border-l"></span>
					<span class="{line} inset-x-0 top-14 border-t"></span>
				{:else}
					<span class="{line} top-1 left-0 h-13 w-8 rounded-br-xl border-r border-b"></span>
				{/if}
			</div>
			{#if k < steps.length - 1}
				<div class="relative h-28"><span class="{line} inset-x-0 top-14 border-t"></span></div>
			{/if}
		{/each}
	</div>

	<ul
		class="grid divide-surface0 rounded-lg border border-surface0 max-lg:mt-6 max-lg:divide-y lg:grid-cols-3 lg:divide-x"
	>
		{#each panels as panel, k (panel.href)}
			<li
				data-once={runs[k]}
				class="panel group/panel relative flex min-h-80 min-w-0 flex-col lg:min-h-[26rem]"
			>
				<div
					aria-hidden="true"
					class="relative grid flex-1 place-items-center overflow-hidden p-4 sm:p-8"
				>
					{#if k === 0}
						<div
							class="flex w-72 flex-col gap-3 mask-[radial-gradient(ellipse_at_center,black_35%,transparent_78%)]"
						>
							<div class="relative h-12">
								<div class="back absolute top-0 left-0 flex gap-3">
									{#each top as Tile, t (t)}
										<span class={tile}><Tile class="size-5" /></span>
									{/each}
								</div>
							</div>
							<div class="relative h-12">
								<div class="strip absolute top-0 right-0 flex gap-3">
									{#each middle as Tile, t (t)}
										{#if Tile}
											<span class={tile}><Tile class="size-5" /></span>
										{:else}
											<span class="relative size-12 shrink-0">
												<span
													class="logo absolute top-1/2 left-1/2 z-10 flex size-20 -translate-1/2 items-center justify-center rounded-2xl border border-surface1 bg-base text-text shadow-xl shadow-crust"
												>
													<Logo class="size-9" />
												</span>
											</span>
										{/if}
									{/each}
								</div>
							</div>
							<div class="relative h-12">
								<div class="back absolute top-0 left-0 flex gap-3">
									{#each bottom as Tile, t (t)}
										<span class={tile}><Tile class="size-5" /></span>
									{/each}
								</div>
							</div>
						</div>
					{:else if k === 1}
						<div class="relative w-56">
							{#each sheets as sheet, n (n)}
								<div
									class="absolute inset-0 flex flex-col rounded-xl border border-surface0 bg-mantle p-5 transition-transform duration-500 {sheet}"
								>
									<FileText class="size-5 text-mint" />
									<p class="mt-4 text-sm text-subtext0">README.md</p>
									<div class="mt-4 w-full space-y-2.5 {n === 1 ? '*:ml-auto' : ''}">
										{#each bars as bar, b (b)}
											<span class="block h-2 rounded-full bg-surface0 {bar}"></span>
										{/each}
									</div>
								</div>
							{/each}
							<div
								class="relative rounded-xl border border-surface0 bg-mantle p-5 shadow-lg shadow-crust/60 transition-transform duration-500 {front}"
							>
								<FileText class="size-5 text-mint" />
								<p class="mt-4 text-sm text-text">README.md</p>
								<div class="mt-4 space-y-2.5">
									{#each bars as bar, b (b)}
										<span class="block h-2 rounded-full bg-surface0 {bar}"></span>
									{/each}
								</div>
							</div>
						</div>
					{:else}
						<div class="text-sm text-subtext1">
							<p class="flex items-center gap-3 text-text">
								<span
									class="flex size-7 items-center justify-center rounded-full border border-surface1 text-overlay1"
								>
									<Gauge class="size-4" />
								</span>
								jacob-j.com
							</p>
							<ul class="mt-3 ml-3.5 space-y-3 border-l border-surface0 pl-6">
								{#each checks as check, c (check)}
									<li
										class="flex items-center gap-2.5 {c === checks.length - 1 ? 'opacity-40' : ''}"
										style="--c: {c}"
									>
										<span class="relative size-4 shrink-0">
											<span class="load absolute inset-0 text-yellow">
												<LoaderCircle class="size-4" />
											</span>
											<span class="tick absolute inset-0 text-green">
												<CircleCheck class="size-4" />
											</span>
										</span>
										{check}
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>

				<div class="flex items-center justify-between gap-4 p-6 sm:p-8">
					<p class="text-lg leading-snug font-bold text-text">{panel.text}</p>
					<a
						href={panel.href}
						aria-label={panel.label}
						class="flex size-10 shrink-0 items-center justify-center border border-surface1 text-subtext0 transition-colors group-hover/panel:border-accent group-hover/panel:text-accent after:absolute after:inset-0"
					>
						<ArrowRight class="size-4" aria-hidden="true" />
					</a>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	@keyframes rush {
		from {
			translate: 22.5rem 0;
		}
	}

	@keyframes back {
		from {
			translate: -22.5rem 0;
		}
	}

	@keyframes pop {
		0%,
		55% {
			scale: 0.6;
		}
		80% {
			scale: 1.08;
		}
		100% {
			scale: 1;
		}
	}

	@keyframes turn {
		to {
			rotate: 360deg;
		}
	}

	@keyframes vanish {
		to {
			opacity: 0;
		}
	}

	@keyframes tick {
		from {
			opacity: 0;
			scale: 0.4;
		}
	}

	.load {
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		:global(.panel[data-run]) .strip {
			animation: rush 0.55s cubic-bezier(0.16, 1, 0.3, 1);
		}

		:global(.panel[data-run]) .back {
			animation: back 0.55s cubic-bezier(0.16, 1, 0.3, 1);
		}

		:global(.panel[data-run]) .logo {
			animation: pop 1s ease-out;
		}

		:global(.panel[data-run]) .load {
			opacity: 1;
			animation:
				turn 0.8s linear infinite,
				vanish 0.15s linear calc(0.7s + var(--c) * 0.45s) forwards;
		}

		:global(.panel[data-run]) .tick {
			animation: tick 0.25s ease-out calc(0.7s + var(--c) * 0.45s) backwards;
		}
	}
</style>
