import type { Game, GameApi } from './types';

const PLATFORM_ICONS: Record<string, string> = {
    mobile: 'fa-solid fa-mobile',
    pc: 'fa-solid fa-display',
    playstation: 'fa-brands fa-playstation',
    xbox: 'fa-brands fa-xbox',
    'cross-platform': 'fa-solid fa-circle-nodes'
};

function platformIcon(platform: string): string {
    return PLATFORM_ICONS[platform.toLowerCase()] ?? 'generic';
}

export function toGame(api: GameApi): Game {
    return {
        id: api.id,
        name: api.name,
        platform: api.platform,
        platformIcon: platformIcon(api.platform),
        banner: api.banner,
        gameType: api.game_type,
        matchDescription: api.match_description,
        matchModes: api.match_modes,
        isActive: api.is_active
    };
}