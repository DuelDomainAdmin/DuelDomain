import { json, type RequestHandler } from '@sveltejs/kit';
import { listGames } from '$lib/features/games/list/service.server';
import { ApiError } from '$lib/server/api/errors';

export const GET: RequestHandler = async ({ locals, fetch }) => {
    try {
        const games = await listGames({ token: locals.token, fetch });

        return json({ games }, { headers: { 'Cache-Control': 'private, max-age=30' } });
    } catch (err) {
        if (err instanceof ApiError) {
            console.error('Could not load games:', err.message);
            return json(
                { message: 'Could not load games.' },
                { status: err.status >= 500 ? 502 : err.status }
            );
        }
        throw err;
    }
};