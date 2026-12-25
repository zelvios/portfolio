<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, X } from '@lucide/svelte';
	import { href } from '#lib/i18n.js';
	import * as m from '#lib/paraglide/messages.js';
	import { work } from '#lib/work/index.js';
	import GridFrame from '#lib/components/ui/GridFrame.svelte';
	import GridCell from '#lib/components/ui/GridCell.svelte';
	import Shot from '#lib/components/ui/Shot.svelte';
	import OutLink from '#lib/components/ui/OutLink.svelte';

	const thumbs = import.meta.glob<Picture>('/src/lib/assets/highlights/*.png', {
		eager: true,
		import: 'default',
		query: { enhanced: true, w: '1100;700;400' }
	});
	const originals = import.meta.glob<string>('/src/lib/assets/highlights/*.png', {
		eager: true,
		import: 'default',
		query: '?url'
	});

	const shot = (name: string) => {
		const key = `/src/lib/assets/highlights/${name}.png`;
		const src = thumbs[key];
		const full = originals[key];
		if (!src || !full) throw new Error(`Missing highlight image: ${name}`);
		return { src, full };
	};

	const extras: Record<string, { text: () => string; images: ReturnType<typeof shot>[] }> = {
		sensecare: {
			text: m.hl_1_text,
			images: [shot('sensecare-1'), shot('sensecare-2')]
		},
		portfolio: {
			text: m.hl_2_text,
			images: [shot('portfolio-1'), shot('portfolio-2')]
		}
	};

	const items = work.filter((entry) => entry.slug in extras);
	const total = items.length;
</script>

<section id="highlights">
	<GridFrame
		cols="grid-cols-1"
		bottom={false}
		class="isolate before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-mantle"
	>
		<GridCell fadeSides>
			<h2 class="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
				<span class="block text-text">{m.hl_label()}.</span>
				<span class="block text-overlay1">{m.hl_scroll_hint()}.</span>
			</h2>

			<div data-reveal class="stack relative mt-6 [--card:74dvh] sm:[--card:32rem]">
				<span
					aria-hidden="true"
					class="pointer-events-none absolute top-0 left-0 w-0"
					style="height: {total * 20}dvh"
				></span>

				<div class="pointer-events-none absolute inset-0" aria-hidden="true">
					<div class="sticky top-0 h-dvh">
						<p
							class="absolute right-0 flex items-start gap-[0.06em] text-[clamp(5rem,18dvh,13rem)] leading-none font-medium tracking-tighter italic opacity-60 select-none"
							style="top: calc(50dvh - var(--card) / 2 - {((total - 1) / 2) * 1.25}rem - 0.72em)"
						>
							<span class="text-transparent [-webkit-text-stroke:3px_var(--ctp-surface2)]">
								{#each items as item, i (item.slug)}
									<span
										data-slide
										data-active={i === 0 ? '' : undefined}
										class="hidden data-active:inline">{String(i + 1).padStart(2, '0')}</span
									>
								{/each}
							</span>
							<span class="mt-[0.6em] text-[0.18em] font-bold tracking-normal text-surface2">
								/ {String(total).padStart(2, '0')}
							</span>
						</p>
					</div>
				</div>

				{#each items as item, i (item.slug)}
					{@const link = resolve(href(`/work/${item.slug}`) as Path)}
					{@const extra = extras[item.slug]}
					<div class="pointer-events-none sticky top-0 flex h-dvh items-center">
						<article
							class="card pointer-events-auto relative grid w-full origin-top items-center gap-6 border border-surface0 bg-crust p-5 shadow-xl shadow-crust/60 max-sm:min-h-(--card) sm:h-(--card) sm:grid-cols-2 sm:gap-10 sm:p-8"
							style="top: {(i - (total - 1) / 2) * 1.25}rem; --to: {1 -
								(total - i) * 0.03}; animation-range: contain {(i / total) * 100}% contain 100%"
						>
							<div class="flex flex-col self-stretch">
								<h3 class="text-xl leading-tight font-bold tracking-tight text-accent sm:text-2xl">
									{item.name}
								</h3>
								<p
									class="mt-1 text-lg leading-tight font-bold tracking-tight text-overlay1 sm:text-xl"
								>
									{item.summary()}
								</p>

								<p class="my-auto py-4 text-sm leading-relaxed text-subtext1">
									{extra.text()}
								</p>

								<ul class="flex flex-wrap gap-1.5 border-t border-surface0 pt-4">
									{#each item.tag.split(' - ') as tech (tech)}
										<li class="border border-surface0 px-2 py-0.5 text-[11px] text-subtext0">
											{tech}
										</li>
									{/each}
								</ul>

								<div class="mt-4 grid gap-3 {item.repo ? 'sm:grid-cols-2' : ''}">
									<a
										href={link}
										class="group/in flex items-center gap-3 border border-surface0 bg-mantle p-2 transition-colors hover:border-surface2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
									>
										<span
											class="flex size-8 shrink-0 items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors group-hover/in:text-accent"
										>
											<BookOpen class="size-4" aria-hidden="true" />
										</span>
										<span class="min-w-0 flex-1">
											<span class="block text-xs leading-tight font-bold text-text">
												{m.about_read_more()}
											</span>
											<span class="block truncate text-[11px] text-subtext0">
												/work/{item.slug}
											</span>
										</span>
										<ArrowRight
											class="size-3.5 shrink-0 text-surface2 transition-colors group-hover/in:text-accent"
											aria-hidden="true"
										/>
									</a>
									{#if item.repo}
										<OutLink
											href={item.repo}
											brand="github"
											name="GitHub"
											detail={item.repo.replace('https://github.com/', '')}
											size="sm"
											tone="mantle"
										/>
									{/if}
								</div>
							</div>

							<figure data-figure data-carousel class="flex min-w-0 flex-col gap-3">
								<div
									class="relative aspect-[16/10] w-full overflow-hidden border border-surface0 bg-mantle max-sm:max-h-[22dvh]"
								>
									{#each extra.images as image, k (k)}
										{@const id = `shot-${i}-${k}`}
										<div
											data-shot
											data-current={k === 0 ? '' : undefined}
											class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 data-current:pointer-events-auto data-current:opacity-100"
										>
											<button
												type="button"
												popovertarget={id}
												aria-label={m.hl_zoom()}
												class="h-full w-full cursor-zoom-in"
											>
												<Shot
													src={image.src}
													fit="cover"
													sizes="(min-width: 640px) 352px, calc(100vw - 7rem)"
													alt="{item.name} {k + 1}"
													class="object-top"
												/>
											</button>

											<div
												{id}
												popover
												data-lightbox
												class="group/lb pointer-events-auto m-auto max-h-[90dvh] max-w-[90vw] overflow-auto border border-surface0 bg-crust p-2 backdrop:bg-crust/80 backdrop:backdrop-blur-sm"
											>
												{#if extra.images.length > 1}
													{@const n = extra.images.length}
													<button
														type="button"
														data-show="shot-{i}-{(k - 1 + n) % n}"
														data-check="goto-{i}-{(k - 1 + n) % n}"
														aria-label={m.hl_prev()}
														class="group/side fixed top-1/2 left-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors hover:bg-surface0 sm:left-5 sm:size-12"
													>
														<ChevronLeft
															class="size-5 transition-colors group-hover/side:text-accent"
															aria-hidden="true"
														/>
													</button>
													<button
														type="button"
														data-show="shot-{i}-{(k + 1) % n}"
														data-check="goto-{i}-{(k + 1) % n}"
														aria-label={m.hl_next()}
														class="group/side fixed top-1/2 right-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors hover:bg-surface0 sm:right-5 sm:size-12"
													>
														<ChevronRight
															class="size-5 transition-colors group-hover/side:text-accent"
															aria-hidden="true"
														/>
													</button>
												{/if}
												<button
													type="button"
													popovertarget={id}
													popovertargetaction="hide"
													aria-label={m.close()}
													class="group/side fixed top-2 right-2 flex size-11 cursor-pointer items-center justify-center border border-surface0 bg-crust text-subtext0 transition-colors hover:bg-surface0 sm:top-5 sm:right-5 sm:size-12"
												>
													<X
														class="size-6 transition-colors group-hover/side:text-accent"
														aria-hidden="true"
													/>
												</button>
												<button
													type="button"
													data-zoom
													aria-label={m.hl_zoom_toggle()}
													class="block cursor-zoom-in group-data-zoomed/lb:cursor-zoom-out"
												>
													<img
														src={image.full}
														alt="{item.name} {k + 1}"
														loading="lazy"
														decoding="async"
														class="max-h-[calc(90dvh-1rem)] w-auto object-contain group-data-zoomed/lb:max-h-none group-data-zoomed/lb:w-[160vw] group-data-zoomed/lb:max-w-none"
													/>
												</button>
											</div>
										</div>
									{/each}
								</div>

								<div class="flex h-7 items-center justify-center gap-2">
									<button
										type="button"
										data-step="-1"
										aria-label={m.hl_prev()}
										class="flex size-7 cursor-pointer items-center justify-center border border-surface0 text-subtext0 transition-colors hover:border-surface2 hover:text-accent"
									>
										<ChevronLeft class="size-4" aria-hidden="true" />
									</button>
									{#each extra.images.keys() as k (k)}
										<button
											type="button"
											id="goto-{i}-{k}"
											data-goto={k}
											aria-label={m.hl_image({ n: k + 1 })}
											class="group/bar flex h-6 w-12 cursor-pointer items-center"
										>
											<span
												class="h-1 w-full overflow-hidden bg-surface1 transition-colors group-hover/bar:bg-surface2"
											>
												<span data-bar class="block h-full w-full origin-left scale-x-0 bg-accent"
												></span>
											</span>
										</button>
									{/each}
									<button
										type="button"
										data-step="1"
										aria-label={m.hl_next()}
										class="flex size-7 cursor-pointer items-center justify-center border border-surface0 text-subtext0 transition-colors hover:border-surface2 hover:text-accent"
									>
										<ChevronRight class="size-4" aria-hidden="true" />
									</button>
								</div>
							</figure>
						</article>
					</div>
				{/each}
			</div>
		</GridCell>
	</GridFrame>
</section>

<style>
	@keyframes shrink {
		to {
			scale: var(--to);
		}
	}

	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.stack {
				view-timeline: --stack block;
			}

			.card {
				animation: shrink linear both;
				animation-timeline: --stack;
			}
		}
	}
</style>
