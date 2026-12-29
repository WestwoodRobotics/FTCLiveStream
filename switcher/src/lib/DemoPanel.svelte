<script lang="ts">
	let {
		screens,
		send
	}: {
		screens: string[];
		/** Hands a fake FTC Live message to the switcher */
		send: (type: string, field: number) => void;
	} = $props();

	const messages = [
		{ type: 'SHOW_RESULTS', label: 'Results' },
		{ type: 'SHOW_PREVIEW', label: 'Preview' },
		{ type: 'SHOW_MATCH', label: 'Show match' },
		{ type: 'START_MATCH', label: 'Start match' }
	];
</script>

<div class="demo-panel">
	<b>Demo: FTC Live messages</b>
	{#each screens as screen, i (screen)}
		<div class="screen">
			<span>{screen}</span>
			{#each messages as message (message.type)}
				<button onclick={() => send(message.type, i + 1)}>{message.label}</button>
			{/each}
		</div>
	{/each}
	<hr />
	<button
		onclick={() => {
			send('SHOW_RESULTS', 1);
			send('SHOW_PREVIEW', 2);
		}}>Results on 1, then preview on 2</button
	>
	<p>A preview waits until 20 s after results. Showing or starting a match switches right away.</p>
</div>

<style>
	.demo-panel {
		background: white;
		border: 1px solid #ccc;
		padding: 10px;
	}

	.screen {
		margin-top: 6px;
	}

	.screen span {
		display: block;
		font-weight: bold;
	}

	button {
		margin: 2px;
	}

	p {
		margin: 6px 0 0;
		color: #666;
	}
</style>
