<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import Logo from '#lib/components/ui/Logo.svelte';
	import ScrollProgress from '#lib/components/ui/ScrollProgress.svelte';
	import MobileMenu from '#lib/components/ui/MobileMenu.svelte';
	import ThemeToggle from '#lib/components/ui/ThemeToggle.svelte';
	import LanguageMenu from '#lib/components/ui/LanguageMenu.svelte';

	let { hero = false }: { hero?: boolean } = $props();

	const home = $derived(resolve(href('/') as Path));

	const links = $derived([
		{ route: '/about', href: resolve(href('/about') as Path), label: m.nav_about() },
		{ route: '/work', href: resolve(href('/work') as Path), label: m.nav_work() },
		{ route: '/contact', href: resolve(href('/contact') as Path), label: m.nav_contact() }
	]);

	const pill =
		'group/pill relative inline-flex h-9 items-center border border-surface0 bg-mantle px-3.5 text-xs font-bold transition-all duration-300 ' +
		'group-data-stuck:h-auto group-data-stuck:border-transparent group-data-stuck:bg-transparent group-data-stuck:px-2 group-data-stuck:py-1 group-data-stuck:text-sm group-data-stuck:font-medium group-data-stuck:aria-[current=page]:font-bold';

	const corner =
		'pointer-events-none absolute size-1.5 border-surface1 transition-[border-color,opacity] duration-300';

	const pillCorner = 'group-hover/pill:border-accent group-data-stuck:opacity-0';
	const boxCorner = 'group-hover/box:border-accent';
</script>

{#snippet corners(extra: string)}
	<span aria-hidden="true" class="{corner} {extra} -top-px -left-px border-t-2 border-l-2"></span>
	<span aria-hidden="true" class="{corner} {extra} -top-px -right-px border-t-2 border-r-2"></span>
	<span aria-hidden="true" class="{corner} {extra} -bottom-px -left-px border-b-2 border-l-2"
	></span>
	<span aria-hidden="true" class="{corner} {extra} -right-px -bottom-px border-r-2 border-b-2"
	></span>
{/snippet}

{#snippet navLinks(itemClass: string, bracketed = false)}
	{#each links as link (link.href)}
		<li>
			<a
				href={link.href}
				aria-current={page.route.id === link.route || page.route.id?.startsWith(link.route + '/')
					? 'page'
					: undefined}
				class="transition-colors hover:text-accent aria-[current=page]:font-bold aria-[current=page]:text-accent {itemClass}"
			>
				{link.label}
				{#if bracketed}
					{@render corners(pillCorner)}
				{/if}
			</a>
		</li>
	{/each}
{/snippet}

<header
	class="group sticky top-0 isolate z-40
	before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2
	before:border-b before:border-transparent before:transition-colors before:duration-300
	data-stuck:before:border-surface0 data-stuck:before:bg-crust/80 data-stuck:before:backdrop-blur"
	data-stuck={!hero || undefined}
>
	<nav
		aria-label={m.nav_label()}
		class="mx-auto flex min-h-14 w-full max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-6 py-2
		group-data-stuck:grid group-data-stuck:h-14 group-data-stuck:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] group-data-stuck:gap-0 group-data-stuck:py-0
		sm:grid sm:h-14 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-0 sm:py-0
		{hero ? '' : 'px-4 sm:px-8'}"
	>
		<!-- logo -->
		<a
			aria-label={m.nav_home()}
			class="invisible hidden items-center gap-2 justify-self-start font-bold opacity-0 transition-opacity duration-300 group-data-stuck:visible group-data-stuck:flex group-data-stuck:opacity-100 hover:text-accent sm:flex"
			href={home}
		>
			<Logo class="size-6" />
			<span class="hidden sm:inline">jacob-j</span>
		</a>

		<!-- links -->
		<ul
			class="flex items-center gap-3 text-sm text-text group-data-stuck:gap-2 group-data-stuck:text-subtext0 max-sm:group-data-stuck:hidden"
		>
			{@render navLinks(pill, true)}
		</ul>

		<span aria-hidden="true" class="basis-full group-data-stuck:hidden sm:hidden"></span>

		<!-- language and theme -->
		<div
			class="group/box relative justify-self-end border border-surface0 bg-mantle text-xs text-text transition-colors group-data-stuck:text-subtext0 max-sm:group-data-stuck:hidden"
		>
			<ul class="flex items-center divide-x divide-surface0">
				<li>
					<LanguageMenu />
				</li>
				<li>
					<ThemeToggle class="flex h-7 items-center px-2" label={m.theme_toggle()} />
				</li>
			</ul>
			{@render corners(boxCorner)}
		</div>

		<!-- mobile burger -->
		<MobileMenu
			class="hidden justify-self-end max-sm:group-data-stuck:block sm:hidden"
			id="mobile-menu"
			label={m.nav_menu()}
		>
			<ul class="flex flex-col">
				{@render navLinks('block rounded px-3 py-2 hover:bg-surface0')}
				<li>
					<LanguageMenu variant="list" />
				</li>
				<li>
					<ThemeToggle class="block rounded px-3 py-2 hover:bg-surface0" label={m.theme_toggle()} />
				</li>
			</ul>
		</MobileMenu>
	</nav>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-4xl {hero
			? ''
			: 'px-4 sm:px-8'}"
	>
		<div class="relative">
			<ScrollProgress />
		</div>
	</div>
</header>
