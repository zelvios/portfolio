<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import Seo from '#lib/components/ui/Seo.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';
	import DenmarkDots from '#lib/components/ui/DenmarkDots.svelte';
	import BrowserTabs from '#lib/components/ui/BrowserTabs.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import { ArrowRight } from '@lucide/svelte';

	const facts = $derived([
		{ key: m.about_fact_based(), value: m.about_fact_based_value() },
		{ key: m.about_fact_born(), value: '2002' },
		{ key: m.about_fact_languages(), value: m.about_fact_languages_value() },
		{ key: m.about_tl_kind_edu(), value: 'TECHCOLLEGE' }
	]);

	const tech = [
		'Rust',
		'C#',
		'PostgreSQL',
		'ESP32',
		'SvelteKit',
		'TypeScript',
		'Tailwind CSS',
		'SQL Server',
		'Blazor'
	];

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

	const tabs = $derived([
		{ label: m.about_title(), url: 'jacob-j.com/about' },
		{
			label: m.about_tech_label(),
			url: 'jacob-j.com/work',
			href: resolve(href('/work') as Path)
		}
	]);
</script>

<Seo title={m.about_meta_title()} description={m.about_description()} />

<section
	class="relative isolate -mt-16 flex min-h-[34dvh] flex-col justify-end px-6 pt-24 pb-10 sm:px-8 sm:pb-12"
>
	<div
		class="pointer-events-none absolute top-0 left-1/2 -z-10 h-full w-screen -translate-x-1/2 overflow-hidden border-b border-surface0"
	>
		<div class="absolute top-0 left-1/2 w-[min(38rem,120vw)] -translate-x-[20%] -translate-y-[4%]">
			<DenmarkDots
				class="w-full mask-[linear-gradient(to_bottom,black_32%,transparent_62%)] text-surface0"
			/>
			<span class="ring" style="left: 25.9%; top: 23.875%"></span>
			<span class="ring" style="left: 25.9%; top: 23.875%; --wait: 0.7s"></span>
			<span class="ring" style="left: 25.9%; top: 23.875%; --wait: 1.4s"></span>
			<span
				class="absolute aspect-square w-[1.6%] -translate-1/2 rounded-full bg-accent shadow-[0_0_0.6rem_var(--color-accent)]"
				style="left: 25.9%; top: 23.875%"
			></span>
		</div>
	</div>

	<h1 class="text-4xl leading-tight font-bold tracking-tight text-text sm:text-5xl">
		{m.about_title()}.
	</h1>
	<p class="mt-2 max-w-sm text-lg leading-snug font-bold tracking-tight text-overlay1 sm:text-xl">
		{m.about_description()}
	</p>
</section>

<section class="px-6 py-16 sm:px-8 sm:py-24">
	<div class="article max-w-3xl sm:text-[1rem] [&>p+p]:mt-8">
		<p>{m.about_bio_1()}</p>
		<p>
			{m.about_bio_2_pre()}
			<a
				href="https://github.com/zelvios/dotfiles"
				target="_blank"
				rel="noopener noreferrer"
				class="underline">{m.about_bio_2_link()}</a
			>{m.about_bio_2_post()}
		</p>
	</div>

	<div class="mt-8 flex max-w-3xl flex-wrap gap-3 border-b border-surface0 pb-10">
		<ButtonLink href={resolve(href('/work') as Path)}>
			{m.about_more_work()}
		</ButtonLink>
		<ButtonLink href={resolve(href('/contact') as Path)}>
			{m.nav_contact()}
		</ButtonLink>
	</div>

	<BrowserTabs {tabs} name="about-tabs" class="mt-10 max-w-3xl">
		{#snippet panel(i)}
			{#if i === 0}
				<div class="flex items-center gap-4">
					<span
						class="flex size-14 shrink-0 items-center justify-center rounded-xl border border-surface0 bg-mantle"
					>
						<Logo class="size-8" />
					</span>
					<div class="min-w-0">
						<p class="truncate text-[1rem] font-bold tracking-tight text-text">Jacob Jørgensen</p>
						<p class="text-xs text-overlay1">zelvios</p>
					</div>
				</div>
				<dl class="mt-5 divide-y divide-surface0 border-y border-surface0 text-sm">
					{#each facts as fact (fact.key)}
						<div class="flex items-baseline justify-between gap-4 py-2.5">
							<dt class="text-xs text-subtext0">{fact.key}</dt>
							<dd class="text-right font-bold text-text">{fact.value}</dd>
						</div>
					{/each}
				</dl>
				<label
					for="about-tabs-1"
					class="-mx-2 mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm font-bold text-text underline decoration-overlay0 underline-offset-4 transition-colors hover:bg-surface0 hover:text-accent hover:decoration-accent"
				>
					{m.about_tech_label()}
					<ArrowRight class="size-4" />
				</label>
			{:else}
				<ul
					class="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-surface0 bg-surface0"
				>
					{#each tech as name (name)}
						<li
							class="group/tech flex flex-col items-center gap-2 bg-base px-2 py-4 text-center transition-colors hover:bg-mantle"
						>
							<span
								class="flex size-8 items-center justify-center text-subtext1 transition-colors group-hover/tech:text-accent"
							>
								{#if icon(name)}
									<span
										class="size-7 bg-current"
										style:mask={`url("${icon(name)}") center / contain no-repeat`}
									></span>
								{:else}
									<span class="text-xs font-bold">{name.slice(0, 3)}</span>
								{/if}
							</span>
							<span
								class="text-[0.7rem] leading-tight font-bold text-overlay1 transition-colors group-hover/tech:text-text"
							>
								{name}
							</span>
						</li>
					{/each}
				</ul>
				<a
					href={resolve(href('/work') as Path)}
					class="-mx-2 mt-4 inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-bold text-text underline decoration-overlay0 underline-offset-4 transition-colors hover:bg-surface0 hover:text-accent hover:decoration-accent"
				>
					{m.about_more_work()}
					<ArrowRight class="size-4" />
				</a>
			{/if}
		{/snippet}
	</BrowserTabs>
</section>

<style>
	@keyframes radar {
		0% {
			scale: 0;
			opacity: 0;
		}
		8% {
			opacity: 0.9;
		}
		60%,
		100% {
			scale: 1;
			opacity: 0;
		}
	}

	.ring {
		position: absolute;
		width: 18%;
		aspect-ratio: 1;
		translate: -50% -50%;
		border: 1.5px solid var(--color-accent);
		border-radius: 50%;
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		.ring {
			animation: radar 6s linear var(--wait, 0s) infinite;
		}
	}
</style>
