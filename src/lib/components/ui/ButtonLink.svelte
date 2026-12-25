<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ArrowRight } from '@lucide/svelte';

	interface Props {
		href: string;
		size?: 'sm' | 'md';
		/** open in a new tab (for links leaving the site) */
		external?: boolean;
		arrow?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		href,
		size = 'md',
		external = false,
		arrow = true,
		class: className = '',
		children
	}: Props = $props();

	const base =
		'group/btn relative inline-flex items-center gap-2 border border-surface0 bg-mantle font-bold text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
	const sizes = {
		sm: 'h-7 px-2.5 text-xs',
		md: 'h-9 px-3.5 text-xs'
	};

	const corner =
		'pointer-events-none absolute size-1.5 border-surface1 transition-colors group-hover/btn:border-accent group-focus-visible/btn:border-accent';
</script>

<a
	{href}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	class="{base} {sizes[size]} {className}"
>
	{@render children()}
	{#if arrow}
		<ArrowRight class="size-3.5 shrink-0" aria-hidden="true" />
	{/if}

	<span aria-hidden="true" class="{corner} -top-px -left-px border-t-2 border-l-2"></span>
	<span aria-hidden="true" class="{corner} -top-px -right-px border-t-2 border-r-2"></span>
	<span aria-hidden="true" class="{corner} -bottom-px -left-px border-b-2 border-l-2"></span>
	<span aria-hidden="true" class="{corner} -right-px -bottom-px border-r-2 border-b-2"></span>
</a>
