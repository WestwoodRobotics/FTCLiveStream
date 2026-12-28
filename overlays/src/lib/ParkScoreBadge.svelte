<svelte:options customElement="park-score-badge-element" />

<script lang="ts">
	import { badges, icons } from './assets';
	import { MatchState } from './states';
	import { Alliance, type Scores } from './types';

	export let alliance: Alliance;
	export let matchState: MatchState;
	export let scores: Scores | null;

	const loc = icons.locations;

	$: allianceScores = alliance === Alliance.BLUE ? scores?.blue : scores?.red;
	$: park = matchState < MatchState.TELEOP ? allianceScores?.auto : allianceScores?.teleop;
</script>

<!-- svelte-ignore a11y_missing_attribute -->
<div class="park-score-badge-element zstack">
	<img src={alliance === Alliance.BLUE ? badges.game.blueParking : badges.game.redParking} />

	<div class="robots">
		<img src={park?.robot1Park ? loc.park : loc.noPark} />
		<img src={park?.robot2Park ? loc.park : loc.noPark} />
	</div>
</div>

<style>
	.park-score-badge-element {
		width: 288px;
		height: 96px;

		.robots {
			width: 288px;
			height: 96px;
			display: flex;
			align-items: center;
			justify-content: space-between;
		}
	}
</style>
