<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import { fields, type Category, type Ticket } from './types';

	let {
		open = $bindable(false),
		category,
		oncreate
	}: { open: boolean; category: Category | null; oncreate: (ticket: Ticket) => void } = $props();

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!category) return;
		const data = new FormData(event.currentTarget as HTMLFormElement);
		const details = category.fields.map((key) => {
			const value = data.get(key);
			return {
				label: fields[key].label,
				value: value instanceof File ? value.name : String(value)
			};
		});
		oncreate({
			id: `DD-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
			category,
			subject: String(data.get('subject')),
			message: String(data.get('message')),
			details,
			status: 'open',
			createdAt: new Date()
		});
		open = false;
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="max-h-[85vh] overflow-y-auto sm:max-w-lg bg-dark" portalProps={{}}>
		{#if category}
			<Dialog.Header class="">
				<Dialog.Title class="flex items-center gap-2">
					<i class="{category.icon} {category.color}"></i>
					{category.title}
				</Dialog.Title>
				<Dialog.Description class="">{category.description}</Dialog.Description>
			</Dialog.Header>

			<form class="flex flex-col gap-4" onsubmit={submit}>
				<div class="flex flex-col gap-2">
					<Label for="subject" class="">Subject</Label>
					<Input id="subject" class="" name="subject" type="text" maxlength={100} required />
				</div>

				{#each category.fields as key (key)}
					<div class="flex flex-col gap-2">
						<Label for={key} class="">{fields[key].label}</Label>
						<Input
							id={key}
							name={key}
							type={fields[key].type}
							class=""
							accept={fields[key].type === 'file' ? 'image/*,video/*' : undefined}
							required
						/>
					</div>
				{/each}

				<div class="flex flex-col gap-2">
					<Label for="message" class="">What happened?</Label>
					<Textarea id="message" name="message" rows={4} maxlength={1000} class="" required />
				</div>

				<Dialog.Footer class="">
					<Button
						class=""
						disabled={false}
						type="button"
						variant="ghost"
						onclick={() => {
							open = false;
						}}
					>
						Cancel
					</Button>
					<Button class="" disabled={false} type="submit">Submit Ticket</Button>
				</Dialog.Footer>
			</form>
		{/if}
	</Dialog.Content>
</Dialog.Root>