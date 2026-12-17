export interface MatchModeResponse {
    id: string;
    name: string;
    description: string;
}

export interface GameResponse {
    id: string;
    name: string;
    platform: string;
    banner: string;
    game_type: string;
    match_description: string;
    match_modes: MatchModeResponse[];
    is_active: boolean;
}

export interface GameListResponse {
    games: GameResponse[];
}

export interface MatchMode {
    id: string;
    name: string;
    description: string;
}

export interface Game {
    id: string;
    name: string;
    platform: string;
    platformIcon: string;
    banner: string;
    gameType: string;
    tagColor: string;
    description: string;
    matchModes: MatchMode[];
    isActive: boolean;
}