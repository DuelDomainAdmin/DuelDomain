<script lang="ts">
  import logo from '$lib/assets/logo.png';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardPlatformSelectCard from '$lib/components/ui/DashboardPlatformSelectCard.svelte';
  import PlatformGameCard from '$lib/components/ui/PlatformGameCard.svelte';
   import dash_cod from "$lib/assets/dash_cod.jpg"
  import dash_football from "$lib/assets/dash_football.jpg"
  import dash_ff from "$lib/assets/dash_ff.jpg";
  import dash_mk from "$lib/assets/dash_mk.jpg";
  import * as Select from "$lib/components/ui/select/index.js";
  import MatchCard from '$lib/components/ui/MatchCard.svelte';
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
  import { ROUTES } from '$lib/config/routes';
  import { user } from '$lib/features/user/me';
  

  const games = [
    { value: "Call of duty", label: "Call of duty" },
    { value: "E-foootball", label: "E-Football" },
    { value: "Free-fire", label: "Free-Fire" },
    { value: "Mortal-kombat", label: "Mortal-kombat" },
    { value: "Pubg", label: "Pubg" }
  ];
 
  let value = $state("");
 
  const triggerContent = $derived(
    games.find((f) => f.value === value)?.label ?? "Select Game"
  );
</script>

<div class="px-5 flex flex-row">

  <div class="w-1/6 hidden xl:flex flex-col justify-between dashboard-navbar sticky top-0 h-screen">

    <div>
      <div>
        <a href="../">
          <img
            src={logo}
            alt="Duel Domain Logo"
            class="xl:w-15 xl:h-15 w-10 h-10"
          />
        </a>
      </div>

      <div class="mt-5">
       <DashBoardSideBar active={'Matches'}/>
      </div>
    </div>

     <DashboardSideBarFooter/>

  </div>

  <div class="w-full xl:w-5/6 xl:px-2  dashboard-aside flex flex-col">

    <div class="hidden xl:flex flex-row justify-between py-4 items-center sticky top-0 z-10 bg-black">
      <div class="dashboard_search flex items-center justify-center w-100 gap-2 px-4 py-2">
        <i class="fa-solid fa-magnifying-glass text-xs text-gray"></i>
        <input class="text-xs w-full" type="text" placeholder="Enter Match ID or Player ID">
      </div>

      <div class="flex flex-row items-center gap-2">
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
    </div>


    <div class="xl:hidden dashboard-mobile-top-bar">

      <div class="flex flex-row justify-between items-center mt-1">

        <div>


        <a href="../">
          <img
            src={logo}
            alt="Duel Domain Logo"
            class="xl:w-15 xl:h-15 w-10 h-10"
          />
        </a>
      </div>

      <div class="flex flex-row items-center gap-2">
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

    </div>

    <div class="dashboard_search flex items-center justify-center w-full gap-2 px-4 py-2 mt-1">
        <i class="fa-solid fa-magnifying-glass text-xs text-gray"></i>
        <input class="text-xs w-full" type="text" placeholder="Enter Match ID or Player ID">
      </div>

    </div>
    

    

      <div class="main w-full mt-4  dashboard-aside--main">

         <div class="flex flex-row items-center justify-between flex-wrap">

            <div>

                <h1 class="text-4xl font-bold">
                 Live Matches

                </h1>

                <p class="text-xs text-charcoal-white" >
                   Ongoing PVP Matches
                </p>

            </div>

           


            <div class="flex flex-row flex-wrap gap-2 items-center mt-1 md:mt-2">

            <!-- <DashboardPlatformSelectCard link={'../'} icon={'fa-solid fa-mobile'} platform={'Mobile'} active={true}/>
            <DashboardPlatformSelectCard link={'../'} icon={'fa-solid fa-display'} platform={'PC'} />
            <DashboardPlatformSelectCard link={'../'} icon={'fa-brands fa-playstation'} platform={'Playstation'}/>
            <DashboardPlatformSelectCard link={'../'} icon={'fa-brands fa-xbox'} platform={'Xbox'}/>
            <DashboardPlatformSelectCard link={'../'} icon={'fa-solid fa-circle-nodes'} platform={'Cross-Platform'}/> -->

            </div>

        </div>

        <div class="flex flex-row justify-between items-center mt-5">

            <div class="flex flex-row gap-2 items-center flex-warp">

                <div>
                  <button title="Create Match" class="btn-primary_grd-one rounded-md text-xs px-4 py-2 flex flex-row items-center gap-2">
                    <i class="fa-solid fa-plus"></i>
                    Create Match

                </button>
                </div>
                <div ><a class="text-xs flex items-center gap-1 " href="Matches/Waiting"> <span>Open Matches</span> <i class="ph ph-lock-simple-open  text-discord  text-xs"></i> </a></div>

            </div>

            <!-- <div>

    <Select.Root type="single" name="favoriteFruit" bind:value>
  <Select.Trigger class="border-none text-white">
    {triggerContent}
  </Select.Trigger>
  <Select.Content class="match-game-select text-xs" portalProps={{}}>
    <Select.Group class="">
      <Select.Label class="text-xs">Games</Select.Label>
      {#each games as game (game.value)}
        <Select.Item
          value={game.value}
          label={game.label}
          
          class="match-game-item"
        >
          {game.label}
        </Select.Item>
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>

            </div> -->

        </div>

        <div class="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 w-full mb-30 md:mb-0">
        <MatchCard game="Call of Duty" link={'../'} image={dash_cod} player_one_name={'Enigma'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_name={'George'} player_two_avatar={'https://api.dicebear.com/9.x/adventurer/svg?seed=George'} platform={'fa-solid fa-mobile'}  reward={'500'} time={'03:22'}/>
        <MatchCard game="E-Football" link={'../'} image={dash_football} player_one_name={'Enigma'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_name={'James'} player_two_avatar={'https://api.dicebear.com/9.x/adventurer/svg?seed=Jack'} platform={'fa-solid fa-display'} reward={'500'} time={'03:22'}/>
        <MatchCard game="MortalKombat" link={'../'} image={dash_mk} player_one_name={'Enigma'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_name={'James'} player_two_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} platform={'fa-brands fa-xbox'} reward={'500'} time={'03:22'}/>
        <MatchCard game="Free Fire" link={'../'} image={dash_ff} player_one_name={'Enigma'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_name={'James'} player_two_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} platform={'fa-brands fa-playstation'} reward={'500'} time={'03:22'}/>
         <MatchCard game="Free Fire" link={'../'} image={dash_ff} player_one_name={'Enigma'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_name={'James'} player_two_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} platform={'fa-solid fa-circle-nodes'} reward={'500'} time={'03:22'}/>


         

              </div>


       

        

        
      


        
      </div>

     

   

    

  </div>

</div>


<DashBoardMobileNavBar active={'Matches'}/>