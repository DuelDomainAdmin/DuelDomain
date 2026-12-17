<script lang="ts">
    export let active: boolean = false;
    export let link: string;
    export let icon: string;
    export let name: string;
    export let disabled: boolean = false;
</script>

{#if disabled}
    <div
        title="Dashboardnavitem"
        aria-disabled="true"
        class="dashboard-navitem flex flex-row items-center gap-2 py-3 rounded-xl px-2 text-xs opacity-40 cursor-not-allowed pointer-events-none"
    >
        <div><i class="{icon}"></i></div>
        <div><p>{name}</p></div>
    </div>
{:else}
    <a href="{link}" title="Dashboardnavitem">
        <div
            class="dashboard-navitem flex flex-row items-center gap-2 py-3 rounded-xl px-2 text-xs"
            class:active={active}
        >
            <div><i class="{icon}"></i></div>
            <div><p>{name}</p></div>
        </div>
    </a>
{/if}