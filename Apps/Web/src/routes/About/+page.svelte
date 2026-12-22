<script lang="ts">
	import CommunityInfoCard from '$lib/components/ui/CommunityInfoCard.svelte';

	const values = [
		{
			icon: 'fa-solid fa-hand-fist',
			title: 'Head to Head',
			description: 'One opponent, one match, one result. Your performance decides where you stand.'
		},
		{
			icon: 'fa-solid fa-ranking-star',
			title: 'Real Records',
			description: 'Your wins, losses, win rate and rating live on your player profile.'
		},
		{
			icon: 'fa-solid fa-layer-group',
			title: 'Many Arenas',
			description: 'Shooters, martial arts and more, each with its own platforms and match modes.'
		}
	];

	const steps = ['Create your account', 'Choose a game', 'Duel an opponent', 'Climb the ratings'];
</script>

<div class="xl:px-30 px-5 mt-10 pb-20">
	<header class="flex flex-col items-center text-center">
		<div class="bg-white/10 backdrop-blur-md rounded-full px-5 py-1 text-xs">About Us</div>
		<h1 class="text-4xl font-bold mt-5">Where Skill Gets Settled</h1>
		<p class="text-charcoal-white mt-2 max-w-lg">
			Duel Domain is a competitive gaming platform for head to head matches. Pick a game, face a
			real opponent and let your record speak.
		</p>
	</header>

	<section class="mt-20 flex flex-col md:flex-row gap-5">
		{#each values as value (value.title)}
			<CommunityInfoCard {...value} />
		{/each}
	</section>

	<section class="mt-20">
		<h2 class="font-bold text-2xl text-center">How It Works</h2>
		<ol class="mt-5 grid gap-5 md:grid-cols-4">
			{#each steps as step, index (step)}
				<li class="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center">
					<span class="block text-2xl font-bold">{index + 1}</span>
					<span class="text-charcoal-white text-xs">{step}</span>
				</li>
			{/each}
		</ol>
	</section>

	<section class="community-cta-section mt-20">
		<div class="community-cta py-20 flex flex-col items-center text-center">
			<h2 class="text-2xl font-bold">Ready to prove it?</h2>
			<p class="text-charcoal-white text-xs mt-2">Your next opponent is waiting.</p>
			<div class="flex flex-col md:flex-row items-center gap-3 mt-4">
				<a href="/Sign-Up" class="flex items-center gap-1 px-3 py-1 btn-primary_grd-one round-btn">
					<i class="fa-solid fa-rocket"></i>
					Create Account
				</a>
				<a href="../" class="flex items-center gap-1 px-3 py-1  round-btn font-bold">
					Join
					<i class="fa-brands fa-discord"></i>
				</a>
			</div>
		</div>
	</section>
</div>