<script lang="ts">
	let { text }: { text: string } = $props();
</script>

<h2 class="flex items-center gap-2.5 text-sm font-bold text-accent">
	<span class="h-px w-2 bg-accent" aria-hidden="true"></span>
	{text}
</h2>
