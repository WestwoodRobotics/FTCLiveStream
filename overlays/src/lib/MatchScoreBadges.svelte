<svelte:options customElement="match-score-badges" />

<script lang="ts">
	import { fade } from 'svelte/transition';

	import { MatchState } from './states';
	import { Alliance, NumericScoreBadgeType, type Scores } from './types';
	import NumericScoreBadge from './NumericScoreBadge.svelte';
	import ParkScoreBadge from './ParkScoreBadge.svelte';

	export let matchState: MatchState;
	export let scores: Scores | null;

	// Distances from the left edge for red, and from the right edge for blue
	let positions = {
		hiveTips: { x: 928, y: 532 },
		flowers: { x: 704, y: 532 },
		cell: { x: 816, y: 764 },
		garden: { x: 704, y: 996 },
		park: { x: 1186, y: 1824 }
	};
</script>

<div
	id="match-score-badges"
	class="full-frame"
	in:fade={{ duration: 500 }}
	out:fade={{ duration: 500 }}
>
	{#if matchState >= MatchState.SHOW_MATCH}
		<pos-block
			top={positions.hiveTips.y}
			left={positions.hiveTips.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge
				alliance={Alliance.RED}
				type={NumericScoreBadgeType.HIVE_TIPS}
				bind:scores
			/>
		</pos-block>

		<pos-block
			top={positions.hiveTips.y}
			right={positions.hiveTips.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge
				alliance={Alliance.BLUE}
				type={NumericScoreBadgeType.HIVE_TIPS}
				bind:scores
			/>
		</pos-block>
	{/if}

	{#if matchState >= MatchState.FLOWERS}
		<pos-block
			top={positions.flowers.y}
			left={positions.flowers.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge alliance={Alliance.RED} type={NumericScoreBadgeType.FLOWERS} bind:scores />
		</pos-block>

		<pos-block
			top={positions.flowers.y}
			right={positions.flowers.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge
				alliance={Alliance.BLUE}
				type={NumericScoreBadgeType.FLOWERS}
				bind:scores
			/>
		</pos-block>
	{/if}

	{#if matchState >= MatchState.ENDGAME}
		<pos-block
			top={positions.cell.y}
			left={positions.cell.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge alliance={Alliance.RED} type={NumericScoreBadgeType.CELL} bind:scores />
		</pos-block>

		<pos-block
			top={positions.cell.y}
			right={positions.cell.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge alliance={Alliance.BLUE} type={NumericScoreBadgeType.CELL} bind:scores />
		</pos-block>

		<pos-block
			top={positions.garden.y}
			left={positions.garden.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge alliance={Alliance.RED} type={NumericScoreBadgeType.GARDEN} bind:scores />
		</pos-block>

		<pos-block
			top={positions.garden.y}
			right={positions.garden.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<NumericScoreBadge alliance={Alliance.BLUE} type={NumericScoreBadgeType.GARDEN} bind:scores />
		</pos-block>
	{/if}

	{#if [MatchState.AUTO_END, MatchState.TRANSITION, MatchState.ENDGAME, MatchState.FINISHED].includes(matchState)}
		<pos-block
			top={positions.park.y}
			left={positions.park.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<ParkScoreBadge alliance={Alliance.RED} bind:matchState bind:scores />
		</pos-block>

		<pos-block
			top={positions.park.y}
			right={positions.park.x}
			in:fade={{ duration: 500 }}
			out:fade={{ duration: 500 }}
		>
			<ParkScoreBadge alliance={Alliance.BLUE} bind:matchState bind:scores />
		</pos-block>
	{/if}
</div>

<style>
	#match-score-badges {
		filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25));
	}
</style>
