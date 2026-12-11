<script lang="ts">
import { onMount } from "svelte";
import { twMerge } from "tailwind-merge";
import type { HTMLImgAttributes } from "svelte/elements";
import { generateAvatars } from "$lib/features/player/avatar/generator";
import { user } from "$lib/features/user/me";

interface Props extends Omit<HTMLImgAttributes, "src" | "alt"> {
	w?: string;
	h?: string;
	class?: string;
	alt?: string;
}

let { w = "w-5", h = "h-5", class: className = "", alt = "avatar", ...rest }: Props = $props();

let guestAvatar = $state<string | null>(null);

onMount(() => {
	guestAvatar = generateAvatars(1)[0].src;
});
</script>

<img
	{...rest}
	class={twMerge(w, h, "rounded-full", className)}
	src={user.id && user.avatar ? user.avatar : guestAvatar}
	{alt}
/>