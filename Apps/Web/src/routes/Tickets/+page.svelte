<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';
	import * as Tabs from '$lib/components/ui/tabs';
	import TicketDialog from '$lib/features/tickets/TicketDialog.svelte';
	import { categories, type Category, type Ticket } from '$lib/features/tickets/types';

	let tickets = $state<Ticket[]>([]);
	let category = $state<Category | null>(null);
	let creating = $state(false);
	let selected = $state<Ticket | null>(null);
	let filter = $state('all');

	const visible = $derived(tickets.filter((t) => filter === 'all' || t.status === filter));

	function start(item: Category) {
		category = item;
		creating = true;
	}
</script>

<div class="xl:px-30 px-5 mt-10 pb-20">
	<header>
		<h1 class="text-4xl font-bold">Support</h1>
		<p class="text-charcoal-white mt-1">What do you need help with?</p>
	</header>

	<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each categories as item (item.id)}
			<button
				type="button"
				onclick={() => start(item)}
				class="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-left border border-white/10 hover:border-white/40 focus-visible:outline-2"
			>
				<i class="{item.icon} {item.color} text-2xl"></i>
				<span class="block font-bold mt-3">{item.title}</span>
				<span class="block text-charcoal-white text-xs mt-1">{item.description}</span>
			</button>
		{/each}
	</div>

	<section class="mt-16">
		<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
			<h2 class="font-bold text-2xl">Your Tickets</h2>
			<Tabs.Root class="" bind:value={filter}>
				<Tabs.List class="bg-none">
					<Tabs.Trigger value="all" class="">All</Tabs.Trigger>
					<Tabs.Trigger value="open" class="">Open</Tabs.Trigger>
					<Tabs.Trigger value="resolved" class="">Resolved</Tabs.Trigger>
				</Tabs.List>
			</Tabs.Root>
		</div>

		<div class="mt-5 flex flex-col gap-3">
			{#each visible as ticket (ticket.id)}
				<button
					type="button"
					onclick={() => (selected = ticket)}
					class="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 text-left"
				>
					<i class="{ticket.category.icon} {ticket.category.color} text-xl"></i>
					<span class="min-w-0 flex-1">
						<span class="block font-bold truncate">{ticket.subject}</span>
						<span class="block text-charcoal-white text-xs">
							{ticket.id}, {ticket.category.title}, {ticket.createdAt.toLocaleDateString()}
						</span>
					</span>
					<span
						class="rounded-full px-2.5 py-0.5 text-xs font-semibold {ticket.status === 'open'
							? 'bg-primary text-primary-foreground'
							: 'bg-secondary text-secondary-foreground'}"
					>{ticket.status}</span>
				</button>
			{:else}
				<p class="text-center text-charcoal-white text-sm py-10">
					No tickets here. Pick a category to open one.
				</p>
			{/each}
		</div>
	</section>
</div>

<TicketDialog bind:open={creating} {category} oncreate={(ticket) => (tickets = [ticket, ...tickets])} />

<Dialog.Root open={selected !== null} onOpenChange={(open: boolean) => !open && (selected = null)}>
	<Dialog.Content class="" portalProps={{}}>
		{#if selected}
			<Dialog.Header class="k">
				<Dialog.Title class="">{selected.subject}</Dialog.Title>
				<Dialog.Description class="">{selected.id}, {selected.category.title}</Dialog.Description>
			</Dialog.Header>
			<dl class="flex flex-col gap-2 text-sm">
				{#each selected.details as detail (detail.label)}
					<div class="flex justify-between gap-4">
						<dt class="opacity-70">{detail.label}</dt>
						<dd class="break-all text-right">{detail.value}</dd>
					</div>
				{/each}
			</dl>
			<p class="text-sm whitespace-pre-wrap">{selected.message}</p>
		{/if}
	</Dialog.Content>
</Dialog.Root>