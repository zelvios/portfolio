<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ArrowLeft, ArrowRight, EllipsisVertical, Minus, Square, Star, X } from '@lucide/svelte';

	interface Tab {
		label: string;
		url: string;
		href?: string;
	}

	interface Props {
		tabs: Tab[];
		name?: string;
		class?: string;
		panel: Snippet<[number]>;
	}

	let { tabs, name = 'browser-tabs', class: className = '', panel }: Props = $props();

	const icon =
		'col-start-1 row-start-1 flex size-6 shrink-0 items-center justify-center rounded-full text-subtext0';
	const hover = 'transition-colors hover:bg-surface0 hover:text-text';
	const control = 'flex h-8 w-9 items-center justify-center transition-colors';
	const pill =
		'col-start-1 row-start-1 flex h-7 min-w-0 items-center rounded-full border border-surface0 bg-mantle px-4 text-[11px] text-subtext0 transition-colors';
</script>

<div
	class="browser overflow-hidden rounded-lg border border-surface0 bg-base shadow-lg shadow-crust/60 {className}"
>
	<div class="flex h-10 items-end justify-between bg-mantle pl-4">
		<div class="flex min-w-0 items-end gap-1">
			{#each tabs as tab, i (i)}
				<label
					class="tab relative flex h-8 max-w-52 min-w-0 cursor-pointer items-center gap-2 rounded-t-lg px-3 text-xs text-subtext0 transition-colors hover:bg-surface0/60 hover:text-text has-focus-visible:outline-2 has-focus-visible:outline-accent"
				>
					<input
						type="radio"
						{name}
						id="{name}-{i}"
						aria-label={tab.label}
						checked={i === 0}
						class="sr-only"
					/>
					<span class="truncate">{tab.label}</span>
					<span
						aria-hidden="true"
						class="flex size-4 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface1"
					>
						<X class="size-3" />
					</span>
				</label>
			{/each}
		</div>
		<div class="flex shrink-0 self-start text-subtext0 max-sm:hidden" aria-hidden="true">
			<span class="{control} hover:bg-surface0 hover:text-text"><Minus class="size-3.5" /></span>
			<span class="{control} hover:bg-surface0 hover:text-text"><Square class="size-3" /></span>
			<span class="{control} hover:bg-red hover:text-crust"><X class="size-3.5" /></span>
		</div>
	</div>

	<div class="flex h-10 items-center gap-1.5 border-b border-surface0 px-2">
		<span class="grid shrink-0" aria-hidden="true">
			{#each tabs.keys() as i (i)}
				{#if i > 0}
					<label for="{name}-{i - 1}" class="pane {icon} {hover} cursor-pointer">
						<ArrowLeft class="size-3.5" />
					</label>
				{:else}
					<span class="pane {icon} opacity-40"><ArrowLeft class="size-3.5" /></span>
				{/if}
			{/each}
		</span>
		<span class="grid shrink-0" aria-hidden="true">
			{#each tabs.keys() as i (i)}
				{#if i < tabs.length - 1}
					<label for="{name}-{i + 1}" class="pane {icon} {hover} cursor-pointer">
						<ArrowRight class="size-3.5" />
					</label>
				{:else}
					<span class="pane {icon} opacity-40"><ArrowRight class="size-3.5" /></span>
				{/if}
			{/each}
		</span>
		<div class="grid min-w-0 flex-1">
			{#each tabs as tab, i (i)}
				{#if tab.href}
					<a
						href={tab.href}
						target={tab.href.startsWith('http') ? '_blank' : undefined}
						rel={tab.href.startsWith('http') ? 'noopener noreferrer' : undefined}
						class="pane {pill} hover:border-accent hover:text-accent"
					>
						<span class="truncate">{tab.url}</span>
					</a>
				{:else}
					<div class="pane {pill} hover:bg-surface0">
						<span class="truncate">{tab.url}</span>
					</div>
				{/if}
			{/each}
		</div>
		<span class="{icon} {hover}" aria-hidden="true"><Star class="size-3.5" /></span>
		<span class="{icon} {hover}" aria-hidden="true"><EllipsisVertical class="size-3.5" /></span>
	</div>

	<div class="grid px-4 py-4 sm:px-6 sm:py-5">
		{#each tabs.keys() as i (i)}
			<div class="pane col-start-1 row-start-1 min-w-0">
				{@render panel(i)}
			</div>
		{/each}
	</div>
</div>

<style>
	.tab:has(input:checked) {
		background: var(--ctp-base);
		color: var(--ctp-text);
	}

	.tab:has(input:checked)::before,
	.tab:has(input:checked)::after {
		content: '';
		position: absolute;
		bottom: 0;
		width: 0.5rem;
		height: 0.5rem;
	}

	.tab:has(input:checked)::before {
		right: 100%;
		background: radial-gradient(circle at 0 0, transparent 0.5rem, var(--ctp-base) 0.5rem);
	}

	.tab:has(input:checked)::after {
		left: 100%;
		background: radial-gradient(circle at 100% 0, transparent 0.5rem, var(--ctp-base) 0.5rem);
	}

	.browser:not(:has(.tab:nth-child(1) input:checked)) .pane:nth-child(1),
	.browser:not(:has(.tab:nth-child(2) input:checked)) .pane:nth-child(2),
	.browser:not(:has(.tab:nth-child(3) input:checked)) .pane:nth-child(3),
	.browser:not(:has(.tab:nth-child(4) input:checked)) .pane:nth-child(4) {
		visibility: hidden;
	}
</style>
