<svelte:options customElement="match-base-ranking-points" />

<script lang="ts">
	import { icons } from '$lib/assets';
	import type { Scores } from './types';

	export let scores: Scores | null;

	const rp = icons.rankingPoints;
</script>

<!-- svelte-ignore a11y_missing_attribute -->
<div id="match-base-ranking-points-element">
	<img src={scores?.red.swarmRP ? rp.redSwarm : rp.redSwarmShaded} />
	<img src={scores?.red.pollinator1RP ? rp.pollinator1 : rp.pollinator1Shaded} />
	<img src={scores?.red.pollinator2RP ? rp.pollinator2 : rp.pollinator2Shaded} />

	<img src={scores?.blue.pollinator2RP ? rp.pollinator2 : rp.pollinator2Shaded} />
	<img src={scores?.blue.pollinator1RP ? rp.pollinator1 : rp.pollinator1Shaded} />
	<img src={scores?.blue.swarmRP ? rp.blueSwarm : rp.blueSwarmShaded} />
</div>

<style>
	#match-base-ranking-points-element {
		width: 656px;
		height: 96px;
		display: flex;
		gap: 16px;
	}
</style>
