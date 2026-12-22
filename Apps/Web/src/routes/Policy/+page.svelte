<script lang="ts">
	import { ROUTES } from '$lib/config/routes';

	const policies = [
		{
			title: 'Who we are',
			body: 'Duel Domain is operated by [legal company name], [address]. We control the personal data described here. Privacy requests can be sent to [privacy email].'
		},
		{
			title: 'What we collect',
			body: 'Account details such as your username, email address and password. Profile details such as your avatar, match history, wins, losses and rating. Wallet and transaction records. Anything you send us for support or disputes. Technical data such as your IP address, device and browser.'
		},
		{
			title: 'Why we use it',
			body: 'To run your account and matches, process payments, send verification and password codes, resolve disputes, prevent fraud and meet legal duties. We rely on our agreement with you, legal obligations, legitimate interests or your consent.'
		},
		{
			title: 'What others can see',
			body: 'Other players can see your username, avatar and match record. [Confirm that email addresses and wallet details are never shown to other players.]'
		},
		{
			title: 'Who we share it with',
			body: 'Service providers that host the platform and send email, [payment and crypto providers], and regulators or law enforcement where the law requires it. We do not sell your personal data.'
		},
		{
			title: 'Cookies and browser storage',
			body: 'We use a session cookie to keep you signed in and temporary browser storage to carry your email between verification and password steps. [List any analytics or advertising tools.]'
		},
		{
			title: 'Transfers outside Nigeria',
			body: 'Some providers may process data in other countries. When they do, we use the safeguards required by the Nigeria Data Protection Act 2023.'
		},
		{
			title: 'How long we keep it',
			body: 'We keep data while your account is open and for as long as the law requires afterwards. [State retention periods for account, transaction and dispute records.]'
		},
		{
			title: 'Your rights',
			body: 'You can ask to access, correct, delete or receive a copy of your data, object to or restrict its use and withdraw consent. Some records may have to be kept by law. You can also complain to the Nigeria Data Protection Commission.'
		},
		{
			title: 'Security and age limit',
			body: 'We take reasonable steps to protect your data, but no system is completely secure. Duel Domain is not for anyone under 18.'
		},
		{
			title: 'Changes to this policy',
			body: 'We may update this policy and will give notice of important changes.'
		}
	];
</script>

<div class="xl:px-30 px-5 mt-10 pb-20">
	<header class="flex flex-col items-center text-center">
		<div class="bg-white/10 backdrop-blur-md rounded-full px-5 py-1 text-xs">Legal</div>
		<h1 class="text-4xl font-bold mt-5">Privacy Policy</h1>
		<!-- <p class="text-charcoal-white text-xs mt-2">Last updated: [date]</p> -->
	</header>

	<div class="mx-auto mt-10 max-w-3xl flex flex-col gap-5">
		{#each policies as policy, index (policy.title)}
			<section class="bg-white/10 backdrop-blur-md rounded-2xl p-5">
				<h2 class="font-bold text-lg">{index + 1}. {policy.title}</h2>
				<p class="text-charcoal-white text-sm mt-2">{policy.body}</p>
			</section>
		{/each}
	</div>

	<p class="text-center text-charcoal-white mt-20">
		Questions about your data? Reach us at
		<a href={ROUTES.support} class="font-bold underline">Support</a>.
	</p>
</div>