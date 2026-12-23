<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import SectionLabel from '#lib/components/ui/SectionLabel.svelte';
	import BrowserTabs from '#lib/components/ui/BrowserTabs.svelte';
	import GitFlow from '#lib/components/ui/GitFlow.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';

	const sensecare = $derived(resolve(href('/work/sensecare') as Path));

	const tabs = $derived([
		{ label: m.home_values_label(), url: 'jacob-j.com/#approach' },
		{
			label: 'SenseCare - Git flow',
			url: 'github.com/zelvios/sensecare',
			href: 'https://github.com/zelvios/sensecare'
		}
	]);

	const values = $derived([m.home_values_1(), m.home_values_2(), m.home_values_3()]);

	const facts = $derived([
		{ label: m.home_workmethod_process_label(), text: 'Agile - Kanban - Issues - Pull Requests' },
		{ label: m.home_workmethod_arch_label(), text: 'Layered' },
		{
			label: m.home_workmethod_thoughts_label(),
			text: 'Scrum - MQTT - Kubernetes - Onion Architecture'
		}
	]);

	const corner =
		'pointer-events-none absolute size-1.5 border-surface2 transition-colors duration-300 group-hover/next:border-accent';

	const card =
		'relative flex min-h-20 items-center border border-text/10 bg-[linear-gradient(110deg,var(--ctp-crust),45%,var(--ctp-surface0),55%,var(--ctp-crust))] bg-[length:200%_100%] [background-position:-50%_0] px-5 py-4 motion-safe:animate-shine before:absolute before:top-1/2 before:-left-px before:h-1/2 before:w-0.5 before:-translate-y-1/2 before:bg-surface2';
</script>

<section id="approach" class="scroll-mt-[25dvh] px-6 py-16 sm:px-8">
	<SectionLabel text={m.home_workmethod_label()} />
	<BrowserTabs class="mt-4" name="approach" {tabs}>
		{#snippet panel(i: number)}
			{#if i === 0}
				<div class="flex h-full flex-col gap-6">
					<ul class="grid gap-3 text-sm text-text sm:grid-cols-3">
						<li class={card}>{m.home_values_1()}</li>
						<li class="{card} [--shine-delay:1s]">{m.home_values_2()}</li>
						<li class="{card} [--shine-delay:2s]">{m.home_values_3()}</li>
					</ul>

					<label
						for="approach-1"
						class="group/next relative mt-auto inline-flex cursor-pointer items-center gap-2 self-center border border-surface0 bg-mantle px-5 py-2.5 text-sm text-text transition-colors hover:text-accent"
					>
						{m.home_values_more()}
						<ArrowRight class="size-4" aria-hidden="true" />
						<span aria-hidden="true" class="{corner} -top-px -left-px border-t-2 border-l-2"></span>
						<span aria-hidden="true" class="{corner} -top-px -right-px border-t-2 border-r-2"
						></span>
						<span aria-hidden="true" class="{corner} -bottom-px -left-px border-b-2 border-l-2"
						></span>
						<span aria-hidden="true" class="{corner} -right-px -bottom-px border-r-2 border-b-2"
						></span>
					</label>
				</div>
			{:else}
				<div class="flex h-full flex-col">
					<h3 class="mb-3 text-sm font-bold text-text">
						<a href={sensecare} class="hover:text-accent">SenseCare</a>
					</h3>

					<div class="grid flex-1 gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
						<GitFlow class="self-center" />

						<div
							class="flex flex-col gap-4 border-t border-surface0 pt-5 text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6"
						>
							<dl class="space-y-4">
								{#each facts as fact (fact.label)}
									<div>
										<dt class="text-subtext0">{fact.label}</dt>
										<dd class="mt-1.5 text-text">{fact.text}</dd>
									</div>
								{/each}
							</dl>
							<ButtonLink href={sensecare} size="sm" class="mt-auto self-end">
								{m.home_workmethod_more()}
								<ArrowRight class="size-3.5" aria-hidden="true" />
							</ButtonLink>
						</div>
					</div>
				</div>
			{/if}
		{/snippet}
	</BrowserTabs>
</section>
