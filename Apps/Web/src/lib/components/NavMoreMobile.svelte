<script lang="ts">
import { goto } from "$app/navigation";
import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
import { ROUTES } from "$lib/config/routes";
import { notify } from "$lib/stores/notifyStore";
import { user } from '$lib/features/user/me';
import * as Drawer from "$lib/components/ui/drawer/index.js";
import { IsMobile } from "$lib/components/hooks/is-mobile.svelte.js";
import ProfileAvatar from "./ProfileAvatar.svelte";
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



 
	
	let open = $state(false);
	let deliveryTime = $state("asap");
	const isMobile = new IsMobile();
 
	
</script>
 
<Drawer.Root bind:open direction={isMobile.current ? "bottom" : "right"}>
	<Drawer.Trigger><i class="fa-solid fa-ellipsis text-gray"></i></Drawer.Trigger>
	<Drawer.Content class="bg-black text-white border border-black md:hidden" portalProps={{}}>
		<Drawer.Header class="">
			<div class="overflow-y-scroll">

				<a title="link" href={ROUTES.privateprofile} class="flex items-center gap-1 text-xs">
				     <ProfileAvatar/>
					<span>Profile</span>
					
				</a>


				<hr class="border-0 border-t border-gray-700/40 mt-2"/>

				<a title="link" href="../" class="flex items-center gap-1 mt-2 text-x opacity-40 cursor-not-allowed pointer-events-nones">
				     <i class="fa-solid fa-ranking-star"></i>
					<span>Tournaments</span>
					
				</a>

				<a title="link" href="../" class="flex items-center gap-1 mt-3 text-xs opacity-40 cursor-not-allowed pointer-events-none">
				     
				    <i class="fa-solid fa-circle-nodes"></i>
					<span class="text-xs">Challenges</span>
					
				
					
				</a>


				<a title="link" href="../" class="flex items-center gap-1 mt-3 text-xs opacity-40 cursor-not-allowed pointer-events-none">
				     
				    <i class="fa-regular fa-chess-king"></i>
					<span >Rankings</span>
					
				
					
				</a>

			 <a title="link" href={ROUTES.history} class="flex items-center gap-1 mt-3 text-xs">
				     
				    <i class="fa-solid fa-timeline"></i>
					<span>History</span>
					
				
					
				</a>

				<hr class="border-0 border-t border-gray-700/40 mt-2"/>

				 <a title="link" href={ROUTES.about} class="flex items-center gap-1 mt-2 text-xs">
				     
				    <i class="ph ph-circles-three"></i>
					<span>About</span>
					
				
					
				</a>


				<a title="link" href={ROUTES.help} class="flex items-center gap-1 mt-3 text-xs">
				     
				    <i class="ph ph-info"></i>
					<span>Help</span>
					
				
					
				</a>


				<hr class="border-0 border-t border-gray-700/40 mt-2"/>

				 <a title="link" href={ROUTES.terms} class="flex items-center gap-1 mt-2 text-xs">
				     
				     <i class="ph ph-file"></i>
					<span>Terms</span>
					
				
					
				</a>


				<a title="link" href={ROUTES.policy} class="flex items-center gap-1 mt-3 text-xs">
				     
				    <i class="ph ph-scales"></i>
					<span>Policy</span>
					
				
					
				</a>


				<hr class="border-0 border-t border-gray-700/40 mt-2"/>

				 <a title="link" href={ROUTES.support} class="flex items-center gap-1 mt-2 text-xs">
				     
				    <i class="ph ph-headset"></i>
					<span>Support</span>
					
				
					
				</a>


				<a title="link" href={ROUTES.tickets} class="flex items-center gap-1 mt-3 text-xs">
				     
				    <i class="ph ph-ticket"></i>
					<span>Tickets</span>
					
				
					
				</a>

				<a title="link" href="../" class="flex items-center gap-1 mt-3 text-xs">
				     
				    <i class="ph ph-discord-logo text-discord"></i>
					<span>Discord</span>
					
				
					
				</a>

			</div>
		</Drawer.Header>
		<Drawer.Footer class="">
			<div>
			{#if user.id}
				<button class="w-full bg-white text-black px-2 py-2 rounded-md" onclick={signOut}>Log-Out</button>
			{:else}
			<button class="w-full bg-white text-black px-2 py-2 rounded-md" onclick={signIn}>Sign-In</button>
				
			{/if}

			</div>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>

