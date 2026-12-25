<script lang="ts">
	let {
		text,
		delay = 0,
		step = 40,
		scroll = false,
		class: klass = ''
	}: { text: string; delay?: number; step?: number; scroll?: boolean; class?: string } = $props();

	const chars = $derived([...text]);
</script>

<span class="sr-only">{text}</span>
<span
	aria-hidden="true"
	class={[scroll ? 'write-scroll' : 'write', klass]}
	style="--t0: {delay}ms; --step: {step}ms; --n: {chars.length}"
>
	{#each chars as ch, i (i)}<span style="--i: {i}">{ch}</span>{/each}
</span>
