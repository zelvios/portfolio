<script lang="ts">
	let {
		text,
		delay = 0,
		step = 40,
		class: klass = ''
	}: { text: string; delay?: number; step?: number; class?: string } = $props();
</script>

<span class="sr-only">{text}</span>
<span aria-hidden="true" class={['write', klass]} style="--t0: {delay}ms; --step: {step}ms">
	{#each [...text] as ch, i (i)}<span style="--i: {i}">{ch}</span>{/each}
</span>
