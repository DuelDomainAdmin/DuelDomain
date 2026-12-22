export type FieldKey = 'matchId' | 'opponent' | 'reference' | 'reported' | 'evidence';

export interface Category {
	id: string;
	title: string;
	description: string;
	icon: string;
	color: string;
	fields: FieldKey[];
}

export interface Ticket {
	id: string;
	category: Category;
	subject: string;
	message: string;
	details: { label: string; value: string }[];
	status: 'open' | 'resolved';
	createdAt: Date;
}

export const fields: Record<FieldKey, { label: string; type: string }> = {
	matchId: { label: 'Match ID', type: 'text' },
	opponent: { label: 'Opponent username', type: 'text' },
	reference: { label: 'Transaction reference', type: 'text' },
	reported: { label: 'Player username', type: 'text' },
	evidence: { label: 'Screenshot or recording', type: 'file' }
};

export const categories: Category[] = [
	{ id: 'verify-win', title: 'Verify Win', description: 'Submit proof of a match you won', icon: 'fa-solid fa-trophy', color: 'text-amber-400', fields: ['matchId', 'opponent', 'evidence'] },
	{ id: 'dispute', title: 'Dispute', description: 'Challenge a match result', icon: 'fa-solid fa-gavel', color: 'text-rose-400', fields: ['matchId', 'opponent', 'evidence'] },
	{ id: 'wallet', title: 'Wallet & Payments', description: 'Deposits and withdrawals', icon: 'fa-solid fa-wallet', color: 'text-emerald-400', fields: ['reference'] },
	{ id: 'report', title: 'Report a Player', description: 'Cheating or abuse', icon: 'fa-solid fa-flag', color: 'text-orange-400', fields: ['reported', 'evidence'] },
	{ id: 'account', title: 'Account & Access', description: 'Sign-in and profile issues', icon: 'fa-solid fa-user-lock', color: 'text-sky-400', fields: [] },
	{ id: 'bug', title: 'Report a Bug', description: 'Something is broken', icon: 'fa-solid fa-bug', color: 'text-violet-400', fields: [] },
	{ id: 'enquiry', title: 'Enquiry', description: 'Ask us anything else', icon: 'fa-solid fa-circle-question', color: 'text-teal-400', fields: [] }
];