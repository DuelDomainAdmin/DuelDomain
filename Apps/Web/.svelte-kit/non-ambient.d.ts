
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/About" | "/Admin" | "/Admin/Dashboard" | "/Admin/Dashboard/Operations" | "/Admin/Dashboard/Operations/Games" | "/Admin/Dashboard/Operations/Games/Add" | "/Admin/Dashboard/Operations/Games/Delete" | "/Admin/Dashboard/Operations/Games/Update" | "/Admin/Dashboard/Operations/Games/Update/Game" | "/Admin/Dashboard/Operations/Games/Update/Game/[gameId]" | "/Admin/Sign-In" | "/Admin/Sign-out" | "/Blank" | "/Change-Password" | "/Dashboard" | "/Dashboard/Add-Duels" | "/Dashboard/Claim" | "/Dashboard/Games" | "/Dashboard/History" | "/Dashboard/Matches" | "/Dashboard/Profile" | "/Dashboard/Stake" | "/Forgot-Password" | "/Forgot-Password/Verify" | "/Help" | "/Policy" | "/Profile" | "/Select-Avatar" | "/Sign-In" | "/Sign-Out" | "/Sign-Up" | "/Sign-Up/Verify" | "/Support" | "/Terms" | "/Tickets" | "/api" | "/api/games" | "/uploads" | "/uploads/[...path]";
		RouteParams(): {
			"/Admin/Dashboard/Operations/Games/Update/Game/[gameId]": { gameId: string };
			"/uploads/[...path]": { path: string }
		};
		LayoutParams(): {
			"/": { gameId?: string; path?: string };
			"/About": Record<string, never>;
			"/Admin": { gameId?: string };
			"/Admin/Dashboard": { gameId?: string };
			"/Admin/Dashboard/Operations": { gameId?: string };
			"/Admin/Dashboard/Operations/Games": { gameId?: string };
			"/Admin/Dashboard/Operations/Games/Add": Record<string, never>;
			"/Admin/Dashboard/Operations/Games/Delete": Record<string, never>;
			"/Admin/Dashboard/Operations/Games/Update": { gameId?: string };
			"/Admin/Dashboard/Operations/Games/Update/Game": { gameId?: string };
			"/Admin/Dashboard/Operations/Games/Update/Game/[gameId]": { gameId: string };
			"/Admin/Sign-In": Record<string, never>;
			"/Admin/Sign-out": Record<string, never>;
			"/Blank": Record<string, never>;
			"/Change-Password": Record<string, never>;
			"/Dashboard": Record<string, never>;
			"/Dashboard/Add-Duels": Record<string, never>;
			"/Dashboard/Claim": Record<string, never>;
			"/Dashboard/Games": Record<string, never>;
			"/Dashboard/History": Record<string, never>;
			"/Dashboard/Matches": Record<string, never>;
			"/Dashboard/Profile": Record<string, never>;
			"/Dashboard/Stake": Record<string, never>;
			"/Forgot-Password": Record<string, never>;
			"/Forgot-Password/Verify": Record<string, never>;
			"/Help": Record<string, never>;
			"/Policy": Record<string, never>;
			"/Profile": Record<string, never>;
			"/Select-Avatar": Record<string, never>;
			"/Sign-In": Record<string, never>;
			"/Sign-Out": Record<string, never>;
			"/Sign-Up": Record<string, never>;
			"/Sign-Up/Verify": Record<string, never>;
			"/Support": Record<string, never>;
			"/Terms": Record<string, never>;
			"/Tickets": Record<string, never>;
			"/api": Record<string, never>;
			"/api/games": Record<string, never>;
			"/uploads": { path?: string };
			"/uploads/[...path]": { path: string }
		};
		Pathname(): "/" | "/About" | "/About/" | "/Admin" | "/Admin/" | "/Admin/Dashboard" | "/Admin/Dashboard/" | "/Admin/Dashboard/Operations" | "/Admin/Dashboard/Operations/" | "/Admin/Dashboard/Operations/Games" | "/Admin/Dashboard/Operations/Games/" | "/Admin/Dashboard/Operations/Games/Add" | "/Admin/Dashboard/Operations/Games/Add/" | "/Admin/Dashboard/Operations/Games/Delete" | "/Admin/Dashboard/Operations/Games/Delete/" | "/Admin/Dashboard/Operations/Games/Update" | "/Admin/Dashboard/Operations/Games/Update/" | "/Admin/Dashboard/Operations/Games/Update/Game" | "/Admin/Dashboard/Operations/Games/Update/Game/" | `/Admin/Dashboard/Operations/Games/Update/Game/${string}` & {} | `/Admin/Dashboard/Operations/Games/Update/Game/${string}/` & {} | "/Admin/Sign-In" | "/Admin/Sign-In/" | "/Admin/Sign-out" | "/Admin/Sign-out/" | "/Blank" | "/Blank/" | "/Change-Password" | "/Change-Password/" | "/Dashboard" | "/Dashboard/" | "/Dashboard/Add-Duels" | "/Dashboard/Add-Duels/" | "/Dashboard/Claim" | "/Dashboard/Claim/" | "/Dashboard/Games" | "/Dashboard/Games/" | "/Dashboard/History" | "/Dashboard/History/" | "/Dashboard/Matches" | "/Dashboard/Matches/" | "/Dashboard/Profile" | "/Dashboard/Profile/" | "/Dashboard/Stake" | "/Dashboard/Stake/" | "/Forgot-Password" | "/Forgot-Password/" | "/Forgot-Password/Verify" | "/Forgot-Password/Verify/" | "/Help" | "/Help/" | "/Policy" | "/Policy/" | "/Profile" | "/Profile/" | "/Select-Avatar" | "/Select-Avatar/" | "/Sign-In" | "/Sign-In/" | "/Sign-Out" | "/Sign-Out/" | "/Sign-Up" | "/Sign-Up/" | "/Sign-Up/Verify" | "/Sign-Up/Verify/" | "/Support" | "/Support/" | "/Terms" | "/Terms/" | "/Tickets" | "/Tickets/" | "/api" | "/api/" | "/api/games" | "/api/games/" | "/uploads" | "/uploads/" | `/uploads/${string}` & {} | `/uploads/${string}/` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/robots.txt" | string & {};
	}
}