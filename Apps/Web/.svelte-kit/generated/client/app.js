import * as universal_hooks from '../../../src/hooks.ts';

export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21'),
	() => import('./nodes/22'),
	() => import('./nodes/23'),
	() => import('./nodes/24'),
	() => import('./nodes/25'),
	() => import('./nodes/26'),
	() => import('./nodes/27'),
	() => import('./nodes/28'),
	() => import('./nodes/29'),
	() => import('./nodes/30'),
	() => import('./nodes/31'),
	() => import('./nodes/32')
];

export const server_loads = [0,2];

export const dictionary = {
		"/": [3],
		"/About": [4],
		"/Admin/Dashboard": [5,[2]],
		"/Admin/Dashboard/Operations/Games/Add": [~6,[2]],
		"/Admin/Dashboard/Operations/Games/Delete": [~7,[2]],
		"/Admin/Dashboard/Operations/Games/Update": [~8,[2]],
		"/Admin/Dashboard/Operations/Games/Update/Game/[gameId]": [~9,[2]],
		"/Admin/Sign-In": [~10],
		"/Blank": [11],
		"/Change-Password": [~12],
		"/Dashboard": [13],
		"/Dashboard/Add-Duels": [14],
		"/Dashboard/Claim": [15],
		"/Dashboard/Games": [16],
		"/Dashboard/History": [17],
		"/Dashboard/Matches": [18],
		"/Dashboard/Profile": [19],
		"/Dashboard/Stake": [20],
		"/Forgot-Password": [~21],
		"/Forgot-Password/Verify": [~22],
		"/Help": [23],
		"/Policy": [24],
		"/Profile": [25],
		"/Select-Avatar": [~26],
		"/Sign-In": [~27],
		"/Sign-Up": [~28],
		"/Sign-Up/Verify": [~29],
		"/Support": [30],
		"/Terms": [31],
		"/Tickets": [32]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: universal_hooks.reroute || (() => {}),
	transport: universal_hooks.transport || {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';