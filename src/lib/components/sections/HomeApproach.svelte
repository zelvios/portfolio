<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import SectionLabel from '#lib/components/ui/SectionLabel.svelte';
	import BrowserFrame from '#lib/components/ui/BrowserFrame.svelte';
	import GitFlow from '#lib/components/ui/GitFlow.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';

	const sensecare = $derived(resolve(href('/work/sensecare') as Path));

	const card =
		'relative flex min-h-20 items-center border border-text/10 bg-[linear-gradient(110deg,var(--ctp-crust),45%,var(--ctp-surface0),55%,var(--ctp-crust))] bg-[length:200%_100%] [background-position:-50%_0] px-5 py-4 motion-safe:animate-shine before:absolute before:top-1/2 before:-left-px before:h-1/2 before:w-0.5 before:-translate-y-1/2 before:bg-surface2';
</script>

<section id="approach" class="scroll-mt-[25dvh] px-6 py-16 sm:px-8">
	<SectionLabel text={m.home_values_label()} />
	<ul class="mt-4 grid gap-3 text-sm text-text sm:grid-cols-3">
		<li class={card}>{m.home_values_1()}</li>
		<li class="{card} [--shine-delay:1s]">{m.home_values_2()}</li>
		<li class="{card} [--shine-delay:2s]">{m.home_values_3()}</li>
	</ul>

	<div class="mt-14">
		<SectionLabel text={m.home_workmethod_label()} />
		<BrowserFrame
			class="mt-4"
			url="github.com/zelvios/sensecare"
			href="https://github.com/zelvios/sensecare"
		>
			<h3 class="mb-3 text-sm font-bold text-text">
				<a href={sensecare} class="hover:text-accent">SenseCare</a>
			</h3>

			<div class="grid gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
				<GitFlow class="self-center" />

				<div
					class="flex flex-col gap-4 border-t border-surface0 pt-5 text-xs sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6"
				>
					<dl class="space-y-4">
						<div>
							<dt class="text-subtext0">{m.home_workmethod_process_label()}</dt>
							<dd class="mt-1.5 text-text">Agile - Kanban - Issues - Pull Requests</dd>
						</div>
						<div>
							<dt class="text-subtext0">{m.home_workmethod_arch_label()}</dt>
							<dd class="mt-1.5 text-text">Layered</dd>
						</div>
						<div>
							<dt class="text-subtext0">{m.home_workmethod_thoughts_label()}</dt>
							<dd class="mt-1.5 text-text">Scrum - MQTT - Kubernetes - Onion Architecture</dd>
						</div>
					</dl>
					<ButtonLink href={sensecare} size="sm" class="mt-auto self-end">
						{m.home_workmethod_more()}
						<ArrowRight class="size-3.5" aria-hidden="true" />
					</ButtonLink>
				</div>
			</div>
		</BrowserFrame>
	</div>
</section>
