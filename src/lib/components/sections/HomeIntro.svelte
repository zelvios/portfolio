<script lang="ts">
	import { MapPin } from '@lucide/svelte';
	import * as m from '#lib/paraglide/messages.js';
	import Section from '#lib/components/ui/Section.svelte';
	import DenmarkDots from '#lib/components/ui/DenmarkDots.svelte';
	import WriteText from '#lib/components/ui/WriteText.svelte';
	import OutLink from '#lib/components/ui/OutLink.svelte';
</script>

<Section
	id="intro"
	class="isolate -mt-16 before:absolute before:top-15.75 before:bottom-15.75 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-mantle"
>
	<div class="grid items-center gap-12 pt-24 pb-16 sm:grid-cols-2 sm:pt-36 sm:pb-24">
		<div>
			<p class="text-xl leading-relaxed text-text sm:text-2xl">
				<WriteText text={m.intro_text()} scroll />
			</p>

			<ul class="mt-8 grid gap-3 border-t border-surface0 pt-6 sm:grid-cols-2">
				<li>
					<OutLink
						href="https://github.com/zelvios"
						brand="github"
						name="GitHub"
						detail="zelvios"
					/>
				</li>
				<li>
					<OutLink
						href="https://www.linkedin.com/in/jacob-j-in/"
						brand="linkedin"
						name="LinkedIn"
						detail="Jacob Jørgensen"
					/>
				</li>
			</ul>
		</div>

		<figure class="flex flex-col items-center gap-4 justify-self-center sm:justify-self-end">
			<DenmarkDots class="w-64 text-subtext0 sm:w-72" />
			<figcaption
				class="inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.2em] text-subtext0 uppercase"
			>
				<MapPin class="size-4 text-accent" aria-hidden="true" />
				{m.intro_from()}
			</figcaption>
		</figure>
	</div>
</Section>
