<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ArrowRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import { work } from '#lib/work/index.js';
	import Logo from '#lib/components/ui/Logo.svelte';
	import ScrollProgress from '#lib/components/ui/ScrollProgress.svelte';
	import MobileMenu from '#lib/components/ui/MobileMenu.svelte';
	import ThemeToggle from '#lib/components/ui/ThemeToggle.svelte';
	import LanguageMenu from '#lib/components/ui/LanguageMenu.svelte';
	import Shot from '#lib/components/ui/Shot.svelte';

	const home = $derived(resolve(href('/') as Path));

	const links = $derived([
		{ route: '/about', href: resolve(href('/about') as Path), label: m.nav_about() },
		{ route: '/work', href: resolve(href('/work') as Path), label: m.nav_work() },
		{ route: '/contact', href: resolve(href('/contact') as Path), label: m.nav_contact() }
	]);

	const projects = work.filter((w) => w.kind === 'project').slice(0, 3);

	const corner =
		'pointer-events-none absolute size-1.5 border-surface1 transition-colors duration-300 group-hover/box:border-accent';
</script>

{#snippet navLinks(itemClass: string, menu: boolean)}
	{#each links as link (link.href)}
		<li class="group/menu relative">
			<a
				href={link.href}
				aria-current={page.route.id === link.route || page.route.id?.startsWith(link.route + '/')
					? 'page'
					: undefined}
				class="transition-colors hover:text-accent aria-[current=page]:font-bold aria-[current=page]:text-accent {itemClass}"
			>
				{link.label}
			</a>

			{#if menu && link.route === '/work'}
				<div
					class="invisible absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100"
				>
					<div class="rounded-lg border border-surface0 bg-mantle p-3 shadow-lg shadow-crust/60">
						<ul class="grid auto-cols-[18rem] grid-flow-col gap-4">
							{#each projects as item (item.slug)}
								<li>
									<a
										href={resolve(href(`/work/${item.slug}`) as Path)}
										class="group/card relative block overflow-hidden rounded-md border border-surface0"
									>
										<div class="aspect-[16/10] overflow-hidden bg-surface0">
											{#if item.image}
												<Shot
													src={item.image}
													fit="cover"
													sizes="288px"
													alt=""
													class="object-top transition-transform duration-300 motion-safe:group-hover/card:scale-110"
												/>
											{/if}
										</div>
										<span
											class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-linear-to-t from-crust to-transparent px-3 pt-10 pb-2 text-[1rem] font-bold text-text"
										>
											<span class="truncate">{item.name}</span>
											<ArrowRight
												class="size-5 shrink-0 text-subtext0 transition-colors group-hover/card:text-accent"
												aria-hidden="true"
											/>
										</span>
									</a>
								</li>
							{/each}
						</ul>

						<a
							href={link.href}
							class="mt-3 flex items-center justify-between border-t border-surface0 px-1 pt-3 text-[1rem] text-subtext0 transition-colors hover:text-accent"
						>
							{m.about_more_work()}
							<ArrowRight class="size-4" aria-hidden="true" />
						</a>
					</div>
				</div>
			{/if}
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
		<ul class="flex items-center gap-2 text-[1rem] text-subtext0 max-sm:hidden">
			{@render navLinks('px-2 py-1', true)}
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
				{@render navLinks('block rounded px-3 py-2 hover:bg-surface0', false)}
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
