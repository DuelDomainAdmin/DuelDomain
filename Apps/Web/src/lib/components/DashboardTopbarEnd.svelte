<script lang="ts">
    import { ROUTES } from "$lib/config/routes";
    import { user } from "$lib/features/user/me";
</script>


  <div class="flex flex-row items-center">
        <div>
          <p class="font-bold text-xs">0 $DUEL</p>
        </div>
        <div>
    {#if user.id}
    <a
        href={ROUTES.addDuels}
        class="btn-secondary rounded-full text-xs px-2 py-2 flex flex-row items-center gap-1"
        title="Add Duels"
    >
        <i class="fa-solid fa-plus"></i>
    </a>
{:else}
    <a
        href={ROUTES.signIn}
        class="text-xs px-2 py-2 flex flex-row items-center gap-1"
        title="Sign In"
    >
        <i class="text-discord fa-solid fa-user"></i>
    </a>
{/if}
        </div>
      </div>