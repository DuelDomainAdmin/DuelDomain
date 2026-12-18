export interface GameMode {
    id: string;
    name: string;
    description: string;
}

export interface GameApi {
    id: string;
    name: string;
    platform: string;
    banner: string;
    game_type: string;
    match_description: string;
    match_modes: GameMode[];
    is_active: boolean;
}

export interface GameListResponse {
    games: GameApi[];
}

export interface Game {
    id: string;
    name: string;
    platform: string;
    platformIcon: string;
    banner: string;
    gameType: string;
    matchDescription: string;
    matchModes: GameMode[];
    isActive: boolean;
}