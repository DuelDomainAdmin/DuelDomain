import { resolveMediaUrl } from '$lib/server/api/media';
import { platformIcon, tagColor } from './format';
import type { Game, GameResponse } from './types';

export function toGame(game: GameResponse): Game {
    return {
        id: game.id,
        name: game.name,
        platform: game.platform,
        platformIcon: platformIcon(game.platform),
        banner: game.banner ? resolveMediaUrl(game.banner) : '',
        gameType: game.game_type,
        tagColor: tagColor(game.game_type),
        description: game.match_description,
        matchModes: game.match_modes,
        isActive: game.is_active
    };
}