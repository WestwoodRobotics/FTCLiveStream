<svelte:options customElement="numeric-score-badge-element" />

<script lang="ts">
	import { badges } from './assets';
	import { Alliance, NumericScoreBadgeType, type AllianceScores, type Scores } from './types';

	export let alliance: Alliance;
	export let type: NumericScoreBadgeType;
	export let scores: Scores | null;

	const { game } = badges;

	const images = {
		[NumericScoreBadgeType.HIVE_TIPS]: { blue: game.blueHiveTips, red: game.redHiveTips },
		[NumericScoreBadgeType.FLOWERS]: { blue: game.blueFlowers, red: game.redFlowers },
		[NumericScoreBadgeType.CELL]: { blue: game.blueCell, red: game.redCell },
		[NumericScoreBadgeType.GARDEN]: { blue: game.blueGarden, red: game.redGarden }
	};

	let color: 'blue' | 'red';
	let score: number;

	$: color = alliance === Alliance.BLUE ? 'blue' : 'red';
	$: score = scores ? getScore(scores[color]) : 0;

	function getScore({ auto, teleop }: AllianceScores): number {
		switch (type) {
			case NumericScoreBadgeType.HIVE_TIPS:
				// The POLLINATOR RPs count every TIP in the MATCH, so AUTO TIPS stay in the total
				return auto.hiveTips + teleop.hiveTips;
			case NumericScoreBadgeType.FLOWERS:
				return teleop.flowers;
			case NumericScoreBadgeType.CELL:
				return teleop.cell;
			case NumericScoreBadgeType.GARDEN:
				return teleop.garden;
		}
	}
</script>

<!-- svelte-ignore a11y_missing_attribute -->
<div class="numeric-score-badge-element zstack">
	<img src={images[type][color]} />

	<div class="score {color}">
		<h2>{score}</h2>
	</div>
</div>

<style>
	.numeric-score-badge-element {
		width: 192px;
		height: 96px;

		.score {
			width: 96px;
			height: 96px;
			display: flex;
			align-items: center;
			justify-content: center;

			&.red {
				margin-left: 96px;
			}

			&.blue {
				margin-right: 96px;
			}

			h2 {
				color: #fff;
				font-size: 52px;
				font-weight: 600;
			}
		}
	}
</style>
