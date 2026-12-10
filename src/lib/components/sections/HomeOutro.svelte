<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import GridFrame from '#lib/components/ui/GridFrame.svelte';
	import GridCell from '#lib/components/ui/GridCell.svelte';
	import ButtonLink from '#lib/components/ui/ButtonLink.svelte';
	import DotPattern from '#lib/components/ui/DotPattern.svelte';
</script>

<section id="outro">
	<GridFrame cols="grid-cols-1" top={false}>
		<GridCell class="isolate items-center py-20 text-center sm:py-24">
			<div
				class="pointer-events-none absolute inset-0 -z-10 mask-[radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]"
				aria-hidden="true"
			>
				<DotPattern dotClass="text-overlay0/40" />
			</div>
			<p class="max-w-md font-bold tracking-tight text-text">{m.outro_text()}</p>
			<div class="mt-8 flex flex-wrap justify-center gap-3">
				<ButtonLink href={resolve(href('/about') as Path)}>
					{m.nav_about()}
				</ButtonLink>
				<ButtonLink href={resolve(href('/work') as Path)}>
					{m.nav_work()}
					<ArrowRight class="size-3.5" aria-hidden="true" />
				</ButtonLink>
			</div>
		</GridCell>
	</GridFrame>
</section>
