<script lang="ts">
	import {
		advancementMessage,
		allianceScores,
		awardMessage,
		emptyAlliance,
		matchMessage,
		randomScores,
		scoreMessage,
		selectionMessage,
		type DemoMessage,
		type DemoScores
	} from './messages';

	let {
		show,
		update
	}: {
		/** Switches to a new screen */
		show: (messages: DemoMessage[]) => void;
		/** Changes data on the current screen */
		update: (messages: DemoMessage[]) => void;
	} = $props();

	let open = $state(false);
	let opened = $state(false);
	let screen = $state<'live' | 'results' | 'up-next'>('live');
	let highScore = $state(false);
	let scores = $state<DemoScores>(randomScores());

	const sides = ['red', 'blue'] as const;

	const counts = [
		{ key: 'autoTips', label: 'Auto tips' },
		{ key: 'teleopTips', label: 'Teleop tips' },
		{ key: 'flowers', label: 'Flowers', max: 4 },
		{ key: 'cell', label: 'Cell' },
		{ key: 'garden', label: 'Garden' },
		{ key: 'minorFouls', label: 'Minor fouls' },
		{ key: 'majorFouls', label: 'Major fouls' }
	] as const;

	const robots = [
		{ key: 'leave', label: 'Leave' },
		{ key: 'autoPark', label: 'Auto park' },
		{ key: 'teleopPark', label: 'Teleop park' }
	] as const;

	// Seconds since match start, two seconds before each change so its sound and animation play
	const jumps = [
		{ label: 'Auto end', at: 18 },
		{ label: 'Transition', at: 28 },
		{ label: 'Teleop', at: 36 },
		{ label: 'Flowers (1:00)', at: 96 },
		{ label: 'Endgame (0:20)', at: 136 },
		{ label: 'Match end', at: 156 }
	];

	function total(side: 'red' | 'blue') {
		const other = side === 'red' ? 'blue' : 'red';
		return (
			allianceScores(scores[side]).preFoulTotal + allianceScores(scores[other]).foulPointsCommitted
		);
	}

	function showMatch(type: string, ago = 0) {
		screen = 'live';
		show([scoreMessage('SCORE_UPDATE', scores), matchMessage(type, scores, ago)]);
	}

	function resultsMessages() {
		// Old enough to skip the win video
		const messages = [scoreMessage('SHOW_RESULTS', scores, highScore, 5000)];
		if (screen === 'up-next') messages.push(matchMessage('SHOW_PREVIEW', scores));
		return messages;
	}

	function showResults(next: 'results' | 'up-next') {
		screen = next;
		show(resultsMessages());
	}

	function showWinVideo() {
		screen = 'results';
		show([scoreMessage('SHOW_RESULTS', scores, highScore)]);
	}

	function showBanner(message: DemoMessage) {
		screen = 'live';
		show([message]);
	}

	function scoresChanged() {
		update(screen === 'live' ? [scoreMessage('SCORE_UPDATE', scores)] : resultsMessages());
	}

	function step(side: 'red' | 'blue', key: (typeof counts)[number]['key'], by: number, max = 99) {
		scores[side][key] = Math.min(max, Math.max(0, scores[side][key] + by));
		scoresChanged();
	}

	function setScores(next: DemoScores) {
		scores = next;
		scoresChanged();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== '.') return;
		event.preventDefault();
		open = !open;
		opened = true;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if !opened}
	<div class="hint">Demo: press <b>.</b> for controls</div>
{/if}

{#if open}
	<div class="dashboard">
		<b>Overlay demo</b> <small>(press . to hide)</small>

		<h5>Match</h5>
		<div class="buttons">
			<button onclick={() => showMatch('SHOW_PREVIEW')}>Preview</button>
			<button onclick={() => showMatch('SHOW_MATCH')}>Show match</button>
			<button onclick={() => showMatch('START_MATCH')}>Start match</button>
			<button onclick={() => showMatch('ABORT_MATCH')}>Abort</button>
		</div>

		<h5>Jump to 2 seconds before</h5>
		<div class="buttons">
			{#each jumps as jump (jump.at)}
				<button onclick={() => showMatch('START_MATCH', jump.at * 1000)}>{jump.label}</button>
			{/each}
		</div>

		<h5>Results</h5>
		<div class="buttons">
			<button onclick={showWinVideo}>Win video</button>
			<button onclick={() => showResults('results')}>Results</button>
			<button onclick={() => showResults('up-next')}>Results + up next</button>
			<label>
				<input type="checkbox" bind:checked={highScore} onchange={scoresChanged} /> High score
			</label>
		</div>

		<h5>Banners</h5>
		<div class="buttons">
			<button onclick={() => showBanner(selectionMessage())}>Alliance selection</button>
			<button onclick={() => showBanner(awardMessage(-1))}>Award title</button>
			<button onclick={() => showBanner(awardMessage(0))}>Award winner</button>
			<button onclick={() => showBanner(advancementMessage(-1))}>Advancement title</button>
			<button onclick={() => showBanner(advancementMessage(0))}>Advancing team</button>
		</div>

		<h5>Scores</h5>
		<div class="buttons">
			<button onclick={() => setScores(randomScores())}>Randomize</button>
			<button onclick={() => setScores({ red: emptyAlliance(), blue: emptyAlliance() })}>
				Clear
			</button>
		</div>

		<table>
			<thead>
				<tr>
					<th></th>
					<th class="red">Red {total('red')}</th>
					<th class="blue">Blue {total('blue')}</th>
				</tr>
			</thead>
			<tbody>
				{#each counts as row (row.key)}
					{@const max = 'max' in row ? row.max : undefined}
					<tr>
						<td>{row.label}</td>
						{#each sides as side (side)}
							<td>
								<button
									aria-label="{side} {row.label} minus"
									onclick={() => step(side, row.key, -1, max)}>−</button
								>
								<span class="count">{scores[side][row.key]}</span>
								<button
									aria-label="{side} {row.label} plus"
									onclick={() => step(side, row.key, 1, max)}>+</button
								>
							</td>
						{/each}
					</tr>
				{/each}

				{#each robots as row (row.key)}
					<tr>
						<td>{row.label}</td>
						{#each sides as side (side)}
							<td>
								{#each [0, 1] as robot (robot)}
									<input
										type="checkbox"
										aria-label="{side} robot {robot + 1} {row.label}"
										bind:checked={scores[side][row.key][robot]}
										onchange={scoresChanged}
									/>
								{/each}
							</td>
						{/each}
					</tr>
				{/each}

				{#each [0, 1] as team (team)}
					<tr>
						<td>Team {team + 1} card</td>
						{#each sides as side (side)}
							<td>
								<select
									aria-label="{side} team {team + 1} card"
									bind:value={scores[side].cards[team]}
									onchange={scoresChanged}
								>
									<option value={0}>None</option>
									<option value={1}>Yellow</option>
									<option value={2}>Red</option>
								</select>
							</td>
						{/each}
					</tr>
				{/each}

				<tr>
					<td>Violations</td>
					{#each sides as side (side)}
						<td>
							<input
								type="checkbox"
								aria-label="{side} violations"
								bind:checked={scores[side].violations}
								onchange={scoresChanged}
							/>
						</td>
					{/each}
				</tr>
			</tbody>
		</table>
		<small>Violations show on results. Cards show on results and the next match screen.</small>
	</div>
{/if}

<style>
	/* The overlays are transparent, so give them something to sit on */
	:global(html) {
		background: #55605a;
	}

	.hint {
		position: fixed;
		left: 10px;
		bottom: 10px;
		padding: 6px 10px;
		background: #fff;
		color: #000;
		font: 12px sans-serif;
		z-index: 9999;
	}

	.dashboard {
		position: fixed;
		top: 10px;
		right: 10px;
		width: 330px;
		max-height: calc(100vh - 20px);
		box-sizing: border-box;
		overflow-y: auto;
		padding: 10px;
		background: #fff;
		color: #000;
		border: 1px solid #ccc;
		font: 12px sans-serif;
		z-index: 9999;
	}

	h5 {
		margin: 12px 0 4px;
		font: bold 12px sans-serif;
	}

	small {
		color: #666;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px;
	}

	table {
		width: 100%;
		margin: 6px 0;
		border-collapse: collapse;
	}

	th {
		padding: 4px;
		color: #fff;
	}

	td {
		padding: 2px 4px;
	}

	td:not(:first-child) {
		text-align: center;
	}

	.red {
		background: #ed1c24;
	}

	.blue {
		background: #0066b3;
	}

	.count {
		display: inline-block;
		min-width: 20px;
	}
</style>
