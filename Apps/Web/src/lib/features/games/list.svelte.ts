import { browser } from '$app/environment';
import type { Game } from './types';

const ENDPOINT = '/api/games';
const LOAD_ERROR = 'Could not load games. Please try again.';



class GameList {
    #started = false;
    #games = $state<Game[]>([]);
    #loading = $state(true);
    #error = $state<string | null>(null);

    get all(): Game[] {
        this.#start();
        return this.#games;
    }

    get loading(): boolean {
        this.#start();
        return this.#loading;
    }

    get error(): string | null {
        return this.#error;
    }

    limit(count: number): Game[] {
        const games = this.all;
        return count > 0 ? games.slice(0, count) : games;
    }

    async refresh(): Promise<void> {
        this.#loading = true;
        await this.#fetchGames();
    }

    #start(): void {
        if (this.#started || !browser) return;

        this.#started = true;
        queueMicrotask(() => void this.#fetchGames());
    }

    async #fetchGames(): Promise<void> {
        try {
            const response = await fetch(ENDPOINT);

            if (!response.ok) throw new Error(`Request failed: ${response.status}`);

             const body = (await response.json()) as { games: Game[] };

             this.#games = [...body.games].sort((a, b) => a.name.localeCompare(b.name));
             this.#error = null;
        } catch (error) {
            console.error('gamelist:', error);
            this.#error = LOAD_ERROR;
        } finally {
            this.#loading = false;
        }
    }
}

export const gamelist = new GameList();