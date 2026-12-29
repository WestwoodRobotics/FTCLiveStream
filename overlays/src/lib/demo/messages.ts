// Builds fake FTC Live display messages, so the demo runs through the same code as a real event.

export type DemoMessage = {
	type: string;
	params: Record<string, unknown>;
	/** How long ago FTC Live sent the message, in ms; decides how far into a match we are */
	ago?: number;
};

export type Side = 'red' | 'blue';

export type DemoAlliance = {
	autoTips: number;
	teleopTips: number;
	flowers: number;
	cell: number;
	garden: number;
	leave: [boolean, boolean];
	autoPark: [boolean, boolean];
	teleopPark: [boolean, boolean];
	minorFouls: number;
	majorFouls: number;
	cards: [number, number];
	violations: boolean;
};

export type DemoScores = Record<Side, DemoAlliance>;

export function emptyAlliance(): DemoAlliance {
	return {
		autoTips: 0,
		teleopTips: 0,
		flowers: 0,
		cell: 0,
		garden: 0,
		leave: [false, false],
		autoPark: [false, false],
		teleopPark: [false, false],
		minorFouls: 0,
		majorFouls: 0,
		cards: [0, 0],
		violations: false
	};
}

const random = (max: number) => Math.floor(Math.random() * (max + 1));
const flip = () => Math.random() < 0.5;

export function randomScores(): DemoScores {
	const redFlowers = random(4);
	const alliance = (flowers: number): DemoAlliance => ({
		...emptyAlliance(),
		autoTips: random(2),
		teleopTips: random(7),
		flowers,
		cell: random(9),
		garden: random(12),
		leave: [flip(), flip()],
		autoPark: [flip(), flip()],
		teleopPark: [flip(), flip()],
		minorFouls: random(2),
		majorFouls: random(1)
	});

	// Both alliances share the same four FLOWERS
	return { red: alliance(redFlowers), blue: alliance(random(4 - redFlowers)) };
}

const TEAMS = {
	red: [
		{ number: '17113', name: 'Hunga Munga', ranking: 2 },
		{ number: '32612', name: 'A Team With A Long Scrolling Name', ranking: 11 }
	],
	blue: [
		{ number: '20240', name: 'Slingshot', ranking: 1 },
		{ number: '18886', name: 'Atlatl', ranking: 4 }
	]
};

const count = (values: boolean[]) => values.filter(Boolean).length;

/** Points and RPs from the BIOBUZZ manual, section 10.5 */
export function allianceScores(a: DemoAlliance) {
	const swarmPoints = 3 * count(a.leave) + 5 * count(a.autoPark) + 5 * count(a.teleopPark);
	const tips = a.autoTips + a.teleopTips;

	return {
		autoHiveTips: a.autoTips,
		teleopHiveTips: a.teleopTips,
		flowersOwned: a.flowers,
		teleopHivePollenNectar: a.cell,
		teleopGardenPollenNectar: a.garden,
		autoRobot1Leave: a.leave[0],
		autoRobot2Leave: a.leave[1],
		autoRobot1Park: a.autoPark[0],
		autoRobot2Park: a.autoPark[1],
		teleopRobot1Park: a.teleopPark[0],
		teleopRobot2Park: a.teleopPark[1],
		minorFouls: a.minorFouls,
		majorFouls: a.majorFouls,
		foulPointsCommitted: 5 * a.minorFouls + 20 * a.majorFouls,
		// Each owned FLOWER counts as one bottom NECTAR: 2 points plus the 5 point bonus
		preFoulTotal: swarmPoints + 20 * tips + 7 * a.flowers + 2 * a.cell + a.garden,
		swarmRP: swarmPoints >= 16,
		pollinator1RP: tips >= 4,
		pollinator2RP: tips >= 7,
		violations: a.violations ? ['G410', 'G417'] : []
	};
}

function matchParams(scores: DemoScores) {
	const alliance = (side: Side) => ({
		teams: TEAMS[side].map((team, i) => ({
			...team,
			leagueRanking: team.ranking,
			card: scores[side].cards[i],
			carriesCard: scores[side].cards[i] > 0,
			location: 'Austin, TX, USA'
		}))
	});

	return {
		matchName: 'Qualification 1 of 23',
		number: 1,
		tournamentLevel: 'QUALIFICATION',
		red: alliance('red'),
		blue: alliance('blue')
	};
}

export function matchMessage(type: string, scores: DemoScores, ago = 0): DemoMessage {
	return { type, params: matchParams(scores), ago };
}

export function scoreMessage(
	type: 'SCORE_UPDATE' | 'SHOW_RESULTS',
	scores: DemoScores,
	highScore = false,
	ago = 0
): DemoMessage {
	return {
		type,
		params: {
			...matchParams(scores),
			redScores: allianceScores(scores.red),
			blueScores: allianceScores(scores.blue),
			redHighScore: highScore,
			blueHighScore: false
		},
		ago
	};
}

export function selectionMessage(): DemoMessage {
	const teams = [...TEAMS.blue, ...TEAMS.red].map((team) => ({
		number: Number(team.number),
		displayNumber: team.number,
		name: team.name,
		rank: team.ranking
	}));

	return {
		type: 'SHOW_SELECTION',
		params: {
			state: { alliances: [[20240, 17113], [18886]], teams, teamsPerAlliance: 2, nextSlot: 1 }
		}
	};
}

/** place is the winner to show, or -1 for the award's title */
export function awardMessage(place: number): DemoMessage {
	const winners = [TEAMS.red[0], TEAMS.blue[0], TEAMS.red[1]];

	return {
		type: 'SHOW_AWARD',
		params: {
			award: { isTeamAward: true, name: 'Inspire Award' },
			assignments: winners.map((team, i) => ({
				place: i + 1,
				teamNumber: team.number,
				teamName: team.name,
				teamLocation: 'Austin, TX, USA'
			})),
			place
		}
	};
}

/** index is the team to show, or -1 for the title */
export function advancementMessage(index: number): DemoMessage {
	const list = [...TEAMS.blue, ...TEAMS.red].map((team) => ({
		points: {
			teamData: {
				displayNumber: team.number,
				name: team.name,
				city: 'Austin',
				state: 'TX',
				country: 'USA'
			}
		}
	}));

	return {
		type: 'SHOW_ADVANCEMENT',
		params: { list, config: { advancementCount: 4, advancesTo: 'Regional' }, index }
	};
}
