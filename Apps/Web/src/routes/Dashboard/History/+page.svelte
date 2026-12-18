
<script lang="ts">
  import DashboardLogo from '$lib/components/DashboardLogo.svelte';
  import SearchBarA from '$lib/components/SearchBarA.svelte';
  import DashboardTopbarEnd from '$lib/components/DashboardTopbarEnd.svelte';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
  
</script>

<div class="px-5 flex flex-row">

  <div class="w-1/6 hidden xl:flex flex-col justify-between dashboard-navbar sticky top-0 h-screen">

    <div>
      <div>
        <DashboardLogo/>
      </div>

      <div class="mt-5">
       <DashBoardSideBar active={'History'}/>
      </div>
    </div>

     <DashboardSideBarFooter/>

  </div>

  <div class="w-full xl:w-5/6 xl:px-2  dashboard-aside flex flex-col">

    <div class="hidden xl:flex flex-row justify-between py-4 items-center sticky top-0 z-10 bg-black">
        <SearchBarA style={'dashboard_search flex items-center justify-center w-100 gap-2 px-4 py-2 mt-1'} />

         <DashboardTopbarEnd/>
    </div>


    <div class="xl:hidden dashboard-mobile-top-bar">

      <div class="flex flex-row justify-between items-center mt-1">

        <div>


        <DashboardLogo/>
      </div>

        <DashboardTopbarEnd/>

    </div>

      <SearchBarA style={'dashboard_search flex items-center justify-center w-100 gap-2 px-4 py-2'}/>

    </div>
    

    

      <div class="main w-full mt-4  dashboard-aside--main">

        <div class="flex flex-row items-center justify-between flex-wrap">

            <div>

                <h1 class="text-2xl font-bold">
                Match History

                </h1>

                <p class="text-xs text-charcoal-white" >
                    View your match history
                </p>

            </div>

           


            

        </div>

        <div class="mt-2">
                      <div class="grid grid-cols-[1fr_auto] items-center gap-y-2 w-full md:flex md:justify-between">
    <div class="col-start-1 flex items-center gap-2">
        <div class="flex items-center gap-2"><i class="ph ph-game-controller text-discord"></i>vs</div>
        <div class="flex items-center gap-1 text-xs">
            <p>david</p>
            <img class="w-5 h-5" alt="avatar" src="https://api.dicebear.com/9.x/bottts/svg?seed=Avery"/>
        </div>
    </div>

    <div class="col-start-2 row-start-1 row-span-2 self-center shrink-0 rounded-full w-28 bg-white/10 backdrop-blur-lg p-2 text-discord text-xs text-center whitespace-nowrap">Win $500 duels</div>

    <div class="col-start-1 flex items-center gap-2 text-xs">
        <button class="bg-discord text-black px-3 py-2 rounded-md md:mt-3">Verify Result</button>
        <button class="bg-dark text-white px-3 py-2 rounded-md md:mt-3">Dispute</button>
    </div>
</div>

<div class="grid grid-cols-[1fr_auto] items-center gap-y-2 w-full mt-5 md:flex md:justify-between">
    <div class="col-start-1 flex items-center gap-2">
        <div class="flex items-center gap-2"><i class="ph ph-game-controller text-discord"></i>vs</div>
        <div class="flex items-center gap-1 text-xs">
            <p>david</p>
            <img class="w-5 h-5" alt="avatar" src="https://api.dicebear.com/9.x/bottts/svg?seed=Avery"/>
        </div>
    </div>

    <div class="col-start-2 row-start-1 row-span-2 self-center shrink-0 rounded-full w-28 bg-white/10 backdrop-blur-lg p-2 text-red-500 text-xs text-center whitespace-nowrap">Lose $500 duels</div>

    <div class="col-start-1 flex items-center gap-2 text-xs">
        <button class="bg-discord text-black px-3 py-2 rounded-md md:mt-3">Verify Result</button>
        <button class="bg-dark text-white px-3 py-2 rounded-md md:mt-3">Dispute</button>
    </div>
</div>
        </div>
        
      </div>

     

   

    

  </div>

</div>

<DashBoardMobileNavBar active={'None'}/>