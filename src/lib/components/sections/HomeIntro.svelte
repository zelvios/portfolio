<script lang="ts">
	import { ExternalLink, MapPin } from '@lucide/svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Section from '#lib/components/ui/Section.svelte';
	import DenmarkDots from '#lib/components/ui/DenmarkDots.svelte';
	import WriteText from '#lib/components/ui/WriteText.svelte';
</script>

<Section
	id="intro"
	class="isolate -mt-16 before:absolute before:top-15.75 before:bottom-15.75 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-mantle"
>
	<div class="grid items-center gap-12 py-16 sm:grid-cols-2 sm:py-24">
		<div>
			<p class="text-lg leading-relaxed text-text sm:text-xl">
				<WriteText text={m.intro_text()} scroll />
			</p>

			<a
				href="https://github.com/zelvios"
				target="_blank"
				rel="noopener noreferrer"
				class="group mt-6 flex items-center justify-between gap-3 border-t border-surface0 pt-4 text-[1rem] transition-colors hover:text-accent"
			>
				<span>{m.intro_github()}</span>
				<span
					class="flex items-center gap-1.5 text-subtext0 transition-colors group-hover:text-accent"
				>
					github.com/zelvios
					<ExternalLink class="size-3.5" aria-hidden="true" />
				</span>
			</a>
		</div>

		<figure class="flex flex-col items-center gap-4 justify-self-center sm:justify-self-end">
			<DenmarkDots class="w-56 text-subtext0 sm:w-64" />
			<figcaption
				class="inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.2em] text-subtext0 uppercase"
			>
				<MapPin class="size-4 text-accent" aria-hidden="true" />
				{m.intro_from()}
			</figcaption>
		</figure>
	</div>
</Section>
