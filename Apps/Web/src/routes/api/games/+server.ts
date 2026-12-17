import { json, type RequestHandler } from '@sveltejs/kit';
import { listGames } from '$lib/features/games/service.server';

export const GET: RequestHandler = async ({ fetch }) => {
    try {
        const games = await listGames(fetch);

        return json({ games }, { headers: { 'Cache-Control': 'private, max-age=30' } });
    } catch (err) {
        console.error('Could not load games:', err);

        return json({ message: 'Could not load games.' }, { status: 502 });
    }
};