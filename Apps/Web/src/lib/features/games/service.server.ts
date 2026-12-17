import { API_BASE_URL } from '$env/static/private';
import { toGame } from './mapper';
import type { Game, GameListResponse } from './types';

const ENDPOINT = `${API_BASE_URL}/game/list/`;
const TIMEOUT_MS = 5_000;

export async function listGames(fetchFn: typeof fetch = fetch): Promise<Game[]> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
        const response = await fetchFn(ENDPOINT, {
            headers: { Accept: 'application/json' },
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`Upstream /game/list/ failed: ${response.status}`);
        }

        const body = (await response.json()) as GameListResponse;

        return (body.games ?? []).map(toGame).filter((game) => game.isActive);
    } finally {
        clearTimeout(timeout);
    }
}