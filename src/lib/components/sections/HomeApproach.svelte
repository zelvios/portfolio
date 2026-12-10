<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import GridFrame from '#lib/components/ui/GridFrame.svelte';
	import GridCell from '#lib/components/ui/GridCell.svelte';
	import SectionLabel from '#lib/components/ui/SectionLabel.svelte';
	import BrowserFrame from '#lib/components/ui/BrowserFrame.svelte';
	import GitFlow from '#lib/components/ui/GitFlow.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';

	const sensecare = $derived(resolve(href('/work/sensecare') as Path));
</script>

<section id="approach" class="mt-48 scroll-mt-[25dvh]">
	<GridFrame cols="sm:grid-cols-[1fr_2fr]">
		<GridCell>
			<SectionLabel text={m.home_values_label()} />
			<ul class="my-auto divide-y divide-surface0 text-sm text-text">
				<li class="py-2.5 first:pt-0">{m.home_values_1()}</li>
				<li class="py-2.5 first:pt-0">{m.home_values_2()}</li>
				<li class="py-2.5 last:pb-0">{m.home_values_3()}</li>
			</ul>
		</GridCell>

		<GridCell>
			<SectionLabel text={m.home_workmethod_label()} />
			<BrowserFrame
				class="mt-4"
				url="github.com/zelvios/sensecare"
				href="https://github.com/zelvios/sensecare"
			>
				<h3 class="mb-3 text-sm font-bold text-text">
					<a href={sensecare} class="hover:text-accent">SenseCare</a>
				</h3>
				<GitFlow />

				<div class="mt-6 grid gap-6 border-t border-surface0 pt-5 text-xs sm:grid-cols-2">
					<dl class="space-y-4">
						<div>
							<dt class="text-subtext0">{m.home_workmethod_process_label()}</dt>
							<dd class="mt-1.5 text-text">Agile - Kanban - Issues - Pull Requests</dd>
						</div>
						<div>
							<dt class="text-subtext0">{m.home_workmethod_arch_label()}</dt>
							<dd class="mt-1.5 text-text">Layered</dd>
						</div>
					</dl>

					<div class="flex flex-col justify-between gap-4">
						<dl>
							<div>
								<dt class="text-subtext0">{m.home_workmethod_thoughts_label()}</dt>
								<dd class="mt-1.5 text-text">Scrum - MQTT - Kubernetes - Onion Architecture</dd>
							</div>
						</dl>
						<ButtonLink href={sensecare} size="sm" class="self-end">
							{m.home_workmethod_more()}
							<ArrowRight class="size-3.5" aria-hidden="true" />
						</ButtonLink>
					</div>
				</div>
			</BrowserFrame>
		</GridCell>
	</GridFrame>
</section>
