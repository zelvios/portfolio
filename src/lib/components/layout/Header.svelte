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

	const home = $derived(resolve(href('/') as Path));

	const links = $derived([
		{ route: '/about', href: resolve(href('/about') as Path), label: m.nav_about() },
		{ route: '/work', href: resolve(href('/work') as Path), label: m.nav_work() },
		{ route: '/contact', href: resolve(href('/contact') as Path), label: m.nav_contact() }
	]);

	const corner =
		'pointer-events-none absolute size-1.5 border-surface1 transition-colors duration-300 group-hover/box:border-accent';
</script>

{#snippet navLinks(itemClass: string)}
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
			</a>
		</li>
	{/each}
{/snippet}

<header
	class="sticky top-0 isolate z-40
	before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2
	before:border-b before:border-surface0 before:bg-crust/80 before:backdrop-blur"
>
	<nav
		aria-label={m.nav_label()}
		class="mx-auto grid h-14 w-full max-w-page grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-4 sm:px-8"
	>
		<!-- logo -->
		<a
			aria-label={m.nav_home()}
			class="flex items-center gap-2 justify-self-start font-bold transition-colors hover:text-accent"
			href={home}
		>
			<Logo class="size-6" />
			<span class="hidden text-[1rem] font-extrabold tracking-[0.2em] uppercase sm:inline"
				>jacob-j</span
			>
		</a>

		<!-- links -->
		<ul class="flex items-center gap-4 text-[1rem] text-subtext0 max-sm:hidden">
			{@render navLinks('px-2 py-1')}
		</ul>

		<!-- language and theme -->
		<div
			class="group/box relative justify-self-end border border-surface0 bg-mantle text-xs text-subtext0 max-sm:hidden"
		>
			<ul class="flex items-center divide-x divide-surface0">
				<li>
					<LanguageMenu />
				</li>
				<li>
					<ThemeToggle class="flex h-7 items-center px-2" label={m.theme_toggle()} />
				</li>
			</ul>
			<span aria-hidden="true" class="{corner} -top-px -left-px border-t-2 border-l-2"></span>
			<span aria-hidden="true" class="{corner} -top-px -right-px border-t-2 border-r-2"></span>
			<span aria-hidden="true" class="{corner} -bottom-px -left-px border-b-2 border-l-2"></span>
			<span aria-hidden="true" class="{corner} -right-px -bottom-px border-r-2 border-b-2"></span>
		</div>

		<!-- mobile burger -->
		<MobileMenu
			class="col-start-3 justify-self-end sm:hidden"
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
	<div class="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-page px-4 sm:px-8">
		<div class="relative">
			<ScrollProgress />
		</div>
	</div>
</header>
