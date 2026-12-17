import { apiRequest } from '$lib/server/api/client';
import { toGame } from '../mapper.server';
import type { Game, GameListResponse } from '../types';

export interface ListGamesOptions {
    token?: string | null;
    fetch: typeof fetch;
}

export async function listGames({ token, fetch }: ListGamesOptions): Promise<Game[]> {
    const response = await apiRequest<GameListResponse>('/game/list/', {
        token: token ?? undefined,
        fetch
    });

    return (response?.games ?? []).map(toGame).filter((game) => game.isActive);
}