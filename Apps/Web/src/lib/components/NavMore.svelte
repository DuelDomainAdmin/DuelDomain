<script lang="ts">
import { goto } from "$app/navigation";
import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
import { ROUTES } from "$lib/config/routes";
import { notify } from "$lib/stores/notifyStore";
import { user } from '$lib/features/user/me';

function signIn() {
	goto(ROUTES.signIn);
}

async function signOut() {
	const response = await fetch(ROUTES.signOut, { method: "POST" });

	if (!response.ok) {
		notify.error("Could not sign out. Please try again.");
		return;
	}

	notify.success("Signed out.");
	await goto(ROUTES.signIn, { invalidateAll: true });
}
</script>

 <DropdownMenu.Root>
	<DropdownMenu.Trigger class=""><i class="fa-solid fa-ellipsis text-gray"></i></DropdownMenu.Trigger>
	<DropdownMenu.Content class="bg-black  text-white border border-gray-700" align="start" portalProps={{}}>
		<DropdownMenu.Group>
			<DropdownMenu.Item inset={false} class="">
				<a href={ROUTES.privateprofile}>Profile</a>
				
			</DropdownMenu.Item>
			<DropdownMenu.Item inset={false} class="">
				<a href={ROUTES.about}>About</a>
				
			</DropdownMenu.Item>
			<DropdownMenu.Item inset={false} class="">
				<a href={ROUTES.help}>Help</a>
				
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<hr class="border-0 border-t border-gray-700/40" />
		<DropdownMenu.Group>
			<DropdownMenu.Item inset={false} class="">
				<a href={ROUTES.terms}>Terms</a>
			</DropdownMenu.Item>
			<DropdownMenu.Item inset={false} class="">
				<a href={ROUTES.policy}>Policy</a>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Group>
			<DropdownMenu.Item inset={false} class=""><a href={ROUTES.support}>Support</a></DropdownMenu.Item>
			<DropdownMenu.Item inset={false} class=""><a href={ROUTES.tickets}>Tickets</a></DropdownMenu.Item>
			<DropdownMenu.Item inset={false} class="">Discord
				<DropdownMenu.Shortcut class=""><i class="ph ph-discord-logo py-1 text-discord"></i></DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		  <hr class="border-0 border-t border-gray-700/40" />
		<DropdownMenu.Group>
			{#if user.id}
				<DropdownMenu.Item inset={false} class="" onSelect={signOut}>
					Log out
					<DropdownMenu.Shortcut class=""><i class="fa-solid fa-arrow-right-from-bracket text-discord"></i></DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			{:else}
				<DropdownMenu.Item inset={false} class="" onSelect={signIn}>
					Sign In
					<DropdownMenu.Shortcut class=""><i class="fa-solid fa-user text-discord"></i></DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			{/if}
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>





 