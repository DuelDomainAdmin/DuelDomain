<script lang="ts">
	import { ROUTES } from '$lib/config/routes';

	const terms = [
		{
			title: 'Acceptance of these terms',
			body: 'These terms are an agreement between you and [legal company name], the operator of Duel Domain. By creating an account or using the platform, you agree to them.'
		},
		{
			title: 'Eligibility',
			body: 'You must be at least 18 years old, able to enter a binding contract and located where using Duel Domain is lawful. We may ask you to prove your age, identity or location.'
		},
		{
			title: 'Your account',
			body: 'Give accurate information, keep your password private and use only one account. You are responsible for activity on your account. Tell us at once if you think someone else has accessed it.'
		},
		{
			title: 'Matches and results',
			body: 'Each match follows the rules of the game and match mode you choose. [State how results are submitted, verified and settled, and what happens on a draw, disconnection or cancelled match.]'
		},
		{
			title: 'Wallet, fees and withdrawals',
			body: '[State accepted cash and crypto funding methods, fees, minimum amounts, withdrawal times and the refund rules.] Taxes required by law may be deducted from winnings before payment.'
		},
		{
			title: 'Fair play',
			body: 'Cheating, hacks, bots, match fixing, collusion, account sharing, harassment and money laundering are not allowed. We may void results, hold funds while we investigate, or suspend and close accounts.'
		},
		{
			title: 'Disputes',
			body: 'Raise a match dispute within [time limit] and include your evidence. [State who reviews it, how long it takes and how to appeal.]'
		},
		{
			title: 'Content and third parties',
			body: 'The Duel Domain name, design and software belong to us or our licensors. Game names and trademarks belong to their owners. Listing a game does not mean its publisher endorses Duel Domain.'
		},
		{
			title: 'Availability and liability',
			body: 'We work to keep the platform running but cannot promise it will always be available or free of errors. As far as the law allows, we are not liable for indirect losses. Nothing here removes rights you have under consumer protection law.'
		},
		{
			title: 'Suspension and closure',
			body: 'You may close your account at any time. We may suspend or close it if you break these terms or the law. [State what happens to any remaining balance.]'
		},
		{
			title: 'Changes to these terms',
			body: 'We may update these terms. We will give notice of important changes, and continued use after they take effect means you accept them.'
		},
		{
			title: 'Governing law',
			body: 'These terms are governed by the laws of the Federal Republic of Nigeria and the applicable laws of [state]. [State the court or arbitration process.]'
		}
	];
</script>

<div class="xl:px-30 px-5 mt-10 pb-20">
	<header class="flex flex-col items-center text-center">
		<div class="bg-white/10 backdrop-blur-md rounded-full px-5 py-1 text-xs">Legal</div>
		<h1 class="text-4xl font-bold mt-5">Terms of Service</h1>
		<!-- <p class="text-charcoal-white text-xs mt-2">Last updated: [date]</p> -->
	</header>

	<div class="mx-auto mt-10 max-w-3xl flex flex-col gap-5">
		{#each terms as term, index (term.title)}
			<section class="bg-white/10 backdrop-blur-md rounded-2xl p-5">
				<h2 class="font-bold text-lg">{index + 1}. {term.title}</h2>
				<p class="text-charcoal-white text-sm mt-2">{term.body}</p>
			</section>
		{/each}
	</div>

	<p class="text-center text-charcoal-white mt-20">
		Questions about these terms? Reach us at
		<a href={ROUTES.support} class="font-bold underline">Support</a>.
	</p>
</div>