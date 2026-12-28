/* eslint-disable @typescript-eslint/no-explicit-any */

// MARK: - INFO MESSAGE

export type Info = {
    index: number;
    ts: number;
    matchName: string;
    blueTeams: Team[];
    redTeams: Team[];
}

export function createInfoFromMessage(message: any): Info {
    return {
        index: message.index,
        ts: message.ts,
        matchName: message?.params?.matchName || '???',
        blueTeams: [
            {
                number: message?.params?.blue?.teams[0]?.number,
                name: message?.params?.blue?.teams[0]?.name || '???',
                rank: message?.params?.blue?.teams[0]?.ranking,
                leagueRank: message?.params?.blue?.teams[0]?.leagueRanking,
                card: message?.params?.blue?.teams[0]?.carriesCard ? Card.YELLOW : Card.NONE,
                location: message?.params?.blue?.teams[0]?.location || '???',
            },
            {
                number: message?.params?.blue?.teams[1]?.number,
                name: message?.params?.blue?.teams[1]?.name || '???',
                rank: message?.params?.blue?.teams[1]?.ranking,
                leagueRank: message?.params?.blue?.teams[1]?.leagueRanking,
                card: message?.params?.blue?.teams[1]?.carriesCard ? Card.YELLOW : Card.NONE,
                location: message?.params?.blue?.teams[1]?.location || '???',
            },
        ],
        redTeams: [
            {
                number: message?.params?.red?.teams[0]?.number,
                name: message?.params?.red?.teams[0]?.name || '???',
                rank: message?.params?.red?.teams[0]?.ranking,
                leagueRank: message?.params?.red?.teams[0]?.leagueRanking,
                card: message?.params?.red?.teams[0]?.carriesCard ? Card.YELLOW : Card.NONE,
                location: message?.params?.red?.teams[0]?.location || '???',
            },
            {
                number: message?.params?.red?.teams[1]?.number,
                name: message?.params?.red?.teams[1]?.name || '???',
                rank: message?.params?.red?.teams[1]?.ranking,
                leagueRank: message?.params?.red?.teams[1]?.leagueRanking,
                card: message?.params?.red?.teams[1]?.carriesCard ? Card.YELLOW : Card.NONE,
                location: message?.params?.red?.teams[1]?.location || '???',
            },
        ],
    }
}

// MARK: - SCORES/RESULTS MESSAGE

export type Scores = {
    index: number;
    ts: number;
    matchName: string;
    blue: AllianceScores;
    red: AllianceScores;
    eventHighScore: boolean
    blueTeams: Team[];
    redTeams: Team[];
}

export function createScoresFromMessage(message: any): Scores {
    return {
        index: message.index,
        ts: message.ts,
        matchName: message?.params?.matchName || '???',
        blue: createAllianceScores(message?.params?.blueScores),
        red: createAllianceScores(message?.params?.redScores),
        eventHighScore: message?.params?.blueHighScore || message?.params?.redHighScore || false,
        blueTeams: [
            {
                number: message?.params?.blue?.teams[0]?.number,
                name: message?.params?.blue?.teams[0]?.name || '???',
                rank: message?.params?.blue?.teams[0]?.ranking,
                leagueRank: message?.params?.blue?.teams[0]?.leagueRanking,
                card: message?.params?.blue?.teams[0]?.card || Card.NONE,
                location: message?.params?.blue?.teams[0]?.location || '???',
            },
            {
                number: message?.params?.blue?.teams[1]?.number,
                name: message?.params?.blue?.teams[1]?.name || '???',
                rank: message?.params?.blue?.teams[1]?.ranking,
                leagueRank: message?.params?.blue?.teams[1]?.leagueRanking,
                card: message?.params?.blue?.teams[1]?.card || Card.NONE,
                location: message?.params?.blue?.teams[1]?.location || '???',
            },
        ],
        redTeams: [
            {
                number: message?.params?.red?.teams[0]?.number,
                name: message?.params?.red?.teams[0]?.name || '???',
                rank: message?.params?.red?.teams[0]?.ranking,
                leagueRank: message?.params?.red?.teams[0]?.leagueRanking,
                card: message?.params?.red?.teams[0]?.card || Card.NONE,
                location: message?.params?.red?.teams[0]?.location || '???',
            },
            {
                number: message?.params?.red?.teams[1]?.number,
                name: message?.params?.red?.teams[1]?.name || '???',
                rank: message?.params?.red?.teams[1]?.ranking,
                leagueRank: message?.params?.red?.teams[1]?.leagueRanking,
                card: message?.params?.red?.teams[1]?.card || Card.NONE,
                location: message?.params?.red?.teams[1]?.location || '???',
            },
        ],
    }
}

function createAllianceScores(scores: any): AllianceScores {
    return {
        auto: {
            hiveTips: parseCount(scores?.autoHiveTips),
            robot1Leave: scores?.autoRobot1Leave || false,
            robot2Leave: scores?.autoRobot2Leave || false,
            robot1Park: scores?.autoRobot1Park || false,
            robot2Park: scores?.autoRobot2Park || false,
        },
        teleop: {
            hiveTips: parseCount(scores?.teleopHiveTips),
            flowers: parseCount(scores?.flowersOwned),
            cell: parseCount(scores?.teleopHivePollenNectar),
            garden: parseCount(scores?.teleopGardenPollenNectar),
            robot1Park: scores?.teleopRobot1Park || false,
            robot2Park: scores?.teleopRobot2Park || false,
        },
        minorFouls: scores?.minorFouls || 0,
        majorFouls: scores?.majorFouls || 0,
        foulPointsCommitted: scores?.foulPointsCommitted || 0,
        preFoulTotal: scores?.preFoulTotal || 0,
        swarmRP: scores?.swarmRP || false,
        pollinator1RP: scores?.pollinator1RP || false,
        pollinator2RP: scores?.pollinator2RP || false,
        violations: parseViolations(scores?.violations),
    }
}

// FTCLive sends -1 for a count that a referee has not entered yet
function parseCount(count?: number): number {
    return Math.max(count || 0, 0);
}

export type AllianceScores = {
    auto: AutoScores
    teleop: TeleopScores
    minorFouls: number
    majorFouls: number
    foulPointsCommitted: number
    preFoulTotal: number
    swarmRP: boolean
    pollinator1RP: boolean
    pollinator2RP: boolean
    violations: Violation[]
}

export type AutoScores = {
    hiveTips: number
    robot1Leave: boolean
    robot2Leave: boolean
    robot1Park: boolean
    robot2Park: boolean
}

export type TeleopScores = {
    hiveTips: number
    flowers: number // FLOWERS owned at the end of the MATCH
    cell: number // POLLEN and NECTAR left in the HIVE's CELLS
    garden: number // POLLEN and NECTAR in the GARDEN
    robot1Park: boolean
    robot2Park: boolean
}

export enum Violation {
    G402 = "G402",
    G408 = "G408",
    G410 = "G410",
    G417 = "G417",
    G418 = "G418",
    G426 = "G426"
}

// Keeps only the violations that have a banner; a code may end in a sub-letter, such as G418.A
function parseViolations(codes?: string[]): Violation[] {
    const rules = (codes || []).map((code) => code.split('.')[0] as Violation);
    return Object.values(Violation).filter((violation) => rules.includes(violation));
}

export type Team = {
    number: string;
    name: string;
    rank?: number;
    leagueRank?: number;
    card: Card;
    location: string;
}

export enum Card {
    NONE = 0,
    YELLOW = 1,
    RED = 2
}

export enum DisplayResultsVideo {
    NONE, BLUE_WINS, RED_WINS, TIE
}

export enum Alliance {
    BLUE, RED
}

export enum NumericScoreBadgeType {
    HIVE_TIPS, FLOWERS, CELL, GARDEN
}

// MARK: - ALLIANCE SELECTION MESSAGE

export interface AllianceSelection {
    index: number;
    ts: number;
    alliances: Team[][];
    teamsPerAlliance: number;
    picking: number;
    finished: boolean;
}

export function createAllianceSelectionFromMessage(message: any): AllianceSelection {
    const alliances: Team[][] = message?.params?.state?.alliances.map((alliance: number[]) => {
        return alliance.map(number => {
            const team = message?.params?.state?.teams.find((t: any) => t.number === number);
            return {
                number: team?.displayNumber || '???',
                name: team?.name || '???',
                rank: team?.rank,
                leagueRank: -99,
                card: Card.NONE,
                location: '???',
            }
        });
    });

    const picking = Math.floor(message?.params?.state?.nextSlot / 2) || 0;

    return {
        index: message.index,
        ts: message.ts,
        alliances: alliances,
        teamsPerAlliance: message?.params?.state?.teamsPerAlliance || 2,
        picking: picking,
        finished: message?.params?.state?.immutable || picking >= alliances.length || false,
    }
}

// MARK: - AWARDS MESSAGE

export interface Award {
    index: number;
    ts: number;
    name: string;
    isTeamAward: boolean;
    winners: AwardWinner[];
    presenting: number;
}

export function createAwardFromMessage(message: any): Award {
    const isTeamAward = message?.params?.award?.isTeamAward;

    const winners: AwardWinner[] = message?.params?.assignments.map((assignment: any) => {
        if (isTeamAward) {
            return {
                place: assignment?.place || 0,
                team: {
                    number: assignment?.teamNumber || '???',
                    name: assignment?.teamName || '???',
                    card: Card.NONE,
                    location: assignment?.teamLocation || '',
                }
            }
        }

        return {
            place: assignment?.place || 0,
            individualName: assignment?.name || '???',
        }
    });

    return {
        index: message.index,
        ts: message.ts,
        isTeamAward: isTeamAward,
        name: message?.params?.award?.name || '???',
        winners: winners,
        presenting: message?.params?.place || 0,
    }
}

export interface AwardWinner {
    place: number;
    team?: Team;
    individualName?: string;
}

// MARK: - ADVANCEMENTS MESSAGE

export interface Advancements {
    index: number;
    ts: number;
    advancingTo: string;
    count: number;
    teams: Team[];
    presenting: number;
}

export function createAdvancementsFromMessage(message: any): Advancements {
    const teamsList = message?.params?.list;
    const count = message?.params?.config?.advancementCount || teamsList.count || Infinity;

    const teams: Team[] = teamsList?.slice(0, count).map((data: any) => {
        const team = data?.points?.teamData

        const locArray: string[] = [team?.city, team?.state, team?.country].filter((loc) => loc);
        const location = locArray.join(', ');

        return {
            number: team?.displayNumber || '???',
            name: team?.name || '???',
            card: Card.NONE,
            location: location,
        }
    });

    return {
        index: message.index,
        ts: message.ts,
        advancingTo: message?.params?.config?.advancesTo || '???',
        count: count,
        teams: teams,
        presenting: message?.params?.index,
    }
}