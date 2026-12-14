import { redirect } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';
import { ROUTES } from '$lib/config/routes';
import { isProtectedPath } from '$lib/config/routes.auth';

export const load: LayoutLoad = ({ data, url }) => {
    if (!data.user && isProtectedPath(url.pathname)) redirect(303, ROUTES.signIn);

    return data;
};