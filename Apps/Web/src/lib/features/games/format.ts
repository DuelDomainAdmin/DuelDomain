const PLATFORM_ICONS: Record<string, string> = {
    mobile: 'fa-solid fa-mobile',
    pc: 'fa-solid fa-display',
    playstation: 'fa-brands fa-playstation',
    xbox: 'fa-brands fa-xbox',
    cross_platform: 'fa-solid fa-circle-nodes'
};

const TAG_COLORS: Record<string, string> = {
    sports: 'text-green'
};

const DEFAULT_PLATFORM_ICON = 'fa-solid fa-circle-nodes';
const DEFAULT_TAG_COLOR = 'text-secondary';

export function platformIcon(platform: string): string {
    const key = platform.toLowerCase().replace(/[\s-]+/g, '_');
    return PLATFORM_ICONS[key] ?? DEFAULT_PLATFORM_ICON;
}

export function tagColor(gameType: string): string {
    return TAG_COLORS[gameType.toLowerCase()] ?? DEFAULT_TAG_COLOR;
}