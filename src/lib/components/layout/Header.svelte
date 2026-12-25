<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import { work } from '#lib/work/index.js';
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

	const groups = $derived([
		{ label: m.work_experience_label(), items: work.filter((w) => w.kind === 'experience') },
		{ label: m.work_projects_label(), items: work.filter((w) => w.kind === 'project') }
	]);

	const current = (route: string) =>
		page.route.id === route || page.route.id?.startsWith(route + '/');

	const state =
		'transition-colors hover:text-accent aria-[current=page]:font-bold aria-[current=page]:text-accent';
	const heading = 'text-xs text-subtext0';
	const entry =
		'group/entry -mx-2 block rounded-md px-2 py-1.5 transition-colors hover:bg-surface0';
	const title = 'block text-sm font-bold text-text transition-colors group-hover/entry:text-accent';
	const detail = 'block text-xs text-subtext0';

	const corner =
		'pointer-events-none absolute size-1.5 border-surface1 transition-colors duration-300 group-hover/box:border-accent';
</script>

{#snippet navLinks(itemClass: string, menu: boolean)}
	{#each links as link (link.href)}
		<li class="group/work">
			{#if menu && link.route === '/work'}
				<button
					type="button"
					popovertarget="work-menu"
					popovertargetaction="show"
					data-hover-menu
					data-href={link.href}
					aria-current={current(link.route) ? 'page' : undefined}
					class="cursor-pointer transition-colors {current(link.route)
						? 'font-bold text-accent'
						: 'group-has-[:popover-open]/work:text-accent-dim hover:text-accent-dim'} {itemClass}"
				>
					{link.label}
				</button>

				<div
					id="work-menu"
					popover
					class="inset-auto top-16 left-1/2 m-0 w-[min(48rem,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-surface0 bg-crust p-1.5 text-left opacity-0 shadow-xl shadow-crust/60 transition-[opacity,display,overlay] transition-discrete duration-200 open:opacity-100 starting:open:opacity-0"
				>
					<div class="grid grid-cols-3 rounded-lg border border-surface0 bg-mantle">
						<div class="p-4">
							<p class={heading}>{link.label}</p>
							<a href={link.href} class="{entry} mt-2">
								<span class="{title} flex items-center gap-2">
									{m.about_more_work()}
									<ArrowRight class="size-3.5" aria-hidden="true" />
								</span>
								<span class={detail}>{m.work_all_short()}</span>
							</a>
						</div>

						{#each groups as group (group.label)}
							<div
								class="relative p-4 before:absolute before:inset-y-4 before:left-0 before:border-l before:border-surface0"
							>
								<p class={heading}>{group.label}</p>
								<ul class="mt-2 space-y-0.5">
									{#each group.items as item (item.slug)}
										<li>
											<a href={resolve(href(`/work/${item.slug}`) as Path)} class={entry}>
												<span class={title}>{item.name}</span>
												<span class={detail}>{item.short()}</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						{/each}
					</div>

					<a
						href="https://github.com/zelvios"
						target="_blank"
						rel="noopener noreferrer"
						class="group/gh flex items-center justify-between gap-4 px-4 pt-3 pb-2 text-sm"
					>
						<span>
							<span class="font-bold text-text">GitHub</span>
							<span class="ml-1 text-subtext0">zelvios</span>
						</span>
						<span
							class="flex items-center gap-1.5 text-subtext0 transition-colors group-hover/gh:text-accent"
						>
							github.com/zelvios
							<ArrowUpRight class="size-3.5" aria-hidden="true" />
						</span>
					</a>
				</div>
			{:else}
				<a
					href={link.href}
					aria-current={current(link.route) ? 'page' : undefined}
					class="{state} {itemClass}"
				>
					{link.label}
				</a>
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
