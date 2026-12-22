<script lang="ts">
	import { ROUTES } from '$lib/config/routes';

	const sections = [
		{
			icon: 'fa-solid fa-circle-info',
			title: 'What is Duel Domain?',
			items: [
				{
					question: 'What can I do here?',
					answer: 'Duel Domain is a competitive gaming platform for head to head matches. You pick a game, face an opponent and build a record of wins, losses and rating.'
				},
				{
					question: 'How do I get started?',
					answer: 'Create an account, verify your email, choose an avatar, then browse the games list.'
				}
			]
		},
		{
			icon: 'fa-solid fa-gamepad',
			title: 'Match types',
			items: [
				{
					question: 'What kinds of matches can I play?',
					answer: '[List your match types, for example free or staked, and public or private]'
				},
				{
					question: 'Which games are supported?',
					answer: 'The Games page shows every available game with its platform and category.'
				}
			]
		},
		{
			icon: 'fa-solid fa-sliders',
			title: 'Match modes',
			items: [
				{
					question: 'What is a match mode?',
					answer: 'A match mode is the ruleset for a duel. Each game has its own modes, with a short description of each.'
				},
				{
					question: 'Can I change the mode after a match starts?',
					answer: '[State when the mode is locked and whether both players can agree to change it]'
				}
			]
		},
		{
			icon: 'fa-solid fa-scale-balanced',
			title: 'Settlements',
			items: [
				{
					question: 'How is a winner confirmed?',
					answer: '[Explain how results are submitted and verified]'
				},
				{
					question: 'When is a match settled?',
					answer: '[State the settlement time, any platform fee and what happens on a draw or a cancelled match]'
				}
			]
		},
		{
			icon: 'fa-solid fa-gavel',
			title: 'Disputes',
			items: [
				{
					question: 'What if I disagree with a result?',
					answer: '[Explain how to open a dispute and the deadline for doing it]'
				},
				{
					question: 'What evidence should I keep?',
					answer: 'Keep screenshots or a recording of the final result, showing both player names where possible.'
				},
				{
					question: 'How is a dispute decided?',
					answer: '[State who reviews it, how long it takes and whether the decision is final]'
				}
			]
		},
		{
			icon: 'fa-solid fa-user-shield',
			title: 'Account and security',
			items: [
				{
					question: 'I forgot my password.',
					answer: 'Use Forgot Password on the sign-in page. We email you a code to set a new password.'
				},
				{
					question: 'Why was I signed out?',
					answer: 'Sessions expire after a short time to protect your account. Sign in again to continue.'
				}
			]
		}
	];
</script>

<div class="xl:px-30 px-5 mt-10 pb-20">
	<header class="flex flex-col items-center text-center">
		<div class="bg-white/10 backdrop-blur-md rounded-full px-5 py-1 text-xs">Help Center</div>
		<h1 class="text-4xl font-bold mt-5">How Can We Help?</h1>
		<p class="text-charcoal-white mt-2 max-w-lg">
			Everything you need to know about matches, results and your account.
		</p>
	</header>

	<div class="mx-auto mt-10 max-w-3xl flex flex-col gap-10">
		{#each sections as section (section.title)}
			<section>
				<h2 class="flex items-center gap-2 font-bold text-2xl">
					<i class={section.icon}></i>
					{section.title}
				</h2>
				<div class="mt-4 flex flex-col gap-3">
					{#each section.items as item (item.question)}
						<details class="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4">
							<summary class="cursor-pointer font-bold text-sm">{item.question}</summary>
							<p class="text-charcoal-white text-xs mt-2">{item.answer}</p>
						</details>
					{/each}
				</div>
			</section>
		{/each}
	</div>

	<p class="text-center text-charcoal-white mt-20">
		If you have any more questions, reach us at
		<a href={ROUTES.support} class="font-bold underline">Support</a>.
	</p>
</div>