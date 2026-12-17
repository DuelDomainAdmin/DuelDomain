import { API_BASE_URL } from '$env/static/private';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ params, fetch }) => {
    const upstream = await fetch(`${API_BASE_URL}/uploads/${params.path}`);

    if (!upstream.ok || !upstream.body) {
        return new Response('Not found', { status: upstream.status || 404 });
    }

    return new Response(upstream.body, {
        headers: {
            'Content-Type': upstream.headers.get('content-type') ?? 'application/octet-stream',
            'Cache-Control': 'public, max-age=86400'
        }
    });
};