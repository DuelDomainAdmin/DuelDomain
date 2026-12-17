import { ApiError } from '$lib/server/api/errors';
import type { Game } from '../types';
import { listGames, type ListGamesOptions } from './service.server';

export interface GamesLoadResult {
    games: Game[];
    loadError: string | null;
}

export async function loadGames(options: ListGamesOptions): Promise<GamesLoadResult> {
    try {
        return { games: await listGames(options), loadError: null };
    } catch (err) {
        if (err instanceof ApiError) {
            console.error('Could not load games:', err.message);
            return { games: [], loadError: 'Could not load games. Please try again.' };
        }
        throw err;
    }
}