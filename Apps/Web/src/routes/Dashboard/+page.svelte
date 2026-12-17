<script lang="ts">
  import DashboardLogo from '$lib/components/DashboardLogo.svelte';
  import SearchBarA from '$lib/components/SearchBarA.svelte';
  import DashboardTopbarEnd from '$lib/components/DashboardTopbarEnd.svelte';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashboardCard from '$lib/components/DashboardCard.svelte';
  import dash_cod from "$lib/assets/Game-Banners/cod.jpg"
  import dash_efc from "$lib/assets/Game-Banners/efc.jpg"
  import dash_pub from "$lib/assets/Game-Banners/pub.jpg";
   import dash_tkn from "$lib/assets/Game-Banners/tkn.jpg";
  import DashboardGameCard from '$lib/components/ui/DashboardGameCard.svelte';
  import OngoingMatchCard from '$lib/components/ui/OngoingMatchCard.svelte';
  import DashBoardReward from '$lib/components/ui/DashBoardReward.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
  import DisclaimerPopup from '$lib/components/DisclaimerPopup.svelte';
</script>
<DisclaimerPopup/>
<div class="px-5 flex flex-row">

  <div class="w-1/6 hidden xl:flex flex-col justify-between dashboard-navbar sticky top-0 h-screen">

    <div>
      <div>
       
         <DashboardLogo/>
      </div>

      <div class="mt-5">
       <DashBoardSideBar/>
      </div>
    </div>

      <DashboardSideBarFooter/>

  </div>

  <div class="w-full xl:w-5/6 xl:px-2  dashboard-aside flex flex-col">

    <div class="hidden xl:flex flex-row justify-between py-4 items-center sticky top-0 z-10 bg-black">
      <SearchBarA style={'dashboard_search flex items-center justify-center w-100 gap-2 px-4 py-2'}/>

     <DashboardTopbarEnd/>
    </div>


    <div class="xl:hidden dashboard-mobile-top-bar">

      <div class="flex flex-row justify-between items-center mt-1">

        <div>


       <DashboardLogo/>
      </div>

      <DashboardTopbarEnd/>

    </div>

    <SearchBarA style={'dashboard_search flex items-center justify-center w-full gap-2 px-4 py-2 mt-1'} />

    </div>
    

    <div class="flex flex-row gap-2 mt-4">

      <div class="main w-full xl:w-4/5 xl:px-3 dashboard-aside--main pb-28">
        <DashboardCard/>

        <div class="server-stats-mobile xl:hidden flex flex-row gap-3 mt-5 justify-center items-center">

           <div class="bg-white/10 backdrop-blur-md text-primary text-xs flex flex-row items-center gap-1 rounded-md py-3 px-2 font-bold">
          <p class="font-bold text-charcoal-white text-xs">Total Matches</p>
          2000 <i class="fa-solid fa-arrow-trend-up text-xs"></i>
        </div>

        <div class="bg-white/10 backdrop-blur-md text-secondary font-bold text-xs flex items-center gap-1 rounded-md py-3 px-2">
          <p class="font-bold text-charcoal-white text-xs">Total Rewards</p>
          $5000 DUEL
        </div>

        </div>

        <div class="mt-2">
          <div class="flex flex-row items-center justify-between">
            <div class="flex flex-row items-center gap-1 text-xs">
              <i class="fa-solid fa-gamepad text-discord"></i>
              Games
            </div>
            <div>
              <a class="text-xs text-discord font-bold" href="../">View All</a>
            </div>
          </div>

          <div class="dashboard-games mt-1">
            <div class="flex flex-row gap-2 items-center ">
              <DashboardGameCard  image={dash_cod} platform={'fa-solid fa-mobile'}  category={'FPS'} tag_color={'text-secondary'} title={'Call of Duty: Mobile'}/>
              <DashboardGameCard  image={dash_efc} platform={'fa-solid fa-mobile'}  category={'Football Sim'} tag_color={'text-green'} title={'Efootball Mobile'}/>
            </div>

            <div class="flex flex-row gap-2 items-center mt-5">
              <DashboardGameCard  image={dash_pub} platform={'fa-solid fa-mobile'}  category={'tactical Shooter'} tag_color={'text-secondary'} title={'PUBG Mobile'}/>
              <DashboardGameCard  image={dash_tkn} platform={'fa-solid fa-circle-nodes'}  category={'Martial Arts'} tag_color={'text-secondary'} title={'Tekken 8'}/>
            </div>
          </div>

          <div class="ongoing-matches-mobile xl:hidden">

            <!-- <div class="flex flex-row items-center text-xs mt-3">
          <i class="fa-solid fa-burst text-green"></i>
          <p>Ongoing Matches</p>
        </div> -->
<!-- 
        <div class="flex flex-row items-center justify-center w-full gap-2">
      
       <OngoingMatchCard match_id={'khs56'} timestamp={'0:33'} player_one="Liam" player_one_wins={'11'} player_two={'Amaya'} player_two_wins={'10'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_avatar={'https://api.dicebear.com/9.x/big-smile/svg?seed=Amaya'} match_link={'../'}/>

       <OngoingMatchCard match_id={'khs56'} timestamp={'0:33'} player_one="Liam" player_one_wins={'11'} player_two={'Amaya'} player_two_wins={'10'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_avatar={'https://api.dicebear.com/9.x/big-smile/svg?seed=Amaya'} match_link={'../'}/>

          
         

        </div> -->

          </div>

          <!-- <div class="mt-10 mb-30 dashboard-rewards">

           <p class="text-lg font-bold">

                    Latest Rewards

                </p>

          <DashBoardReward reward={'$15 DUELS'} winner={'Enigma'} loser={'David'}/>

          <DashBoardReward reward={'$20 DUELS'} winner={'Swish'} loser={'Akins'}/>

          <DashBoardReward reward={'$500 DUELS'} winner={'Andrea'} loser={'Esther'}/>

            



            
            

          </div> -->
        </div>

        
      </div>

      <div class="dashboard-aside--side xl:w-1/5 hidden xl:flex flex-col sticky top-0 h-screen overflow-hidden  ">

        <div class="bg-white/10 backdrop-blur-md text-primary text-md flex flex-row items-center gap-1 rounded-md py-3 px-2 font-bold">
          <p class="font-bold text-charcoal-white text-xs">Total Matches</p>
          2000 <i class="fa-solid fa-arrow-trend-up"></i>
        </div>

        <div class="bg-white/10 backdrop-blur-md text-secondary font-bold text-md flex items-center gap-1 rounded-md py-3 px-2 mt-2">
          <p class="font-bold text-charcoal-white text-xs">Total Rewards</p>
          $5000 DUEL
        </div>

        <!-- <div class="flex flex-row items-center text-xs mt-3">
          <i class="fa-solid fa-burst text-green"></i>
          <p>Ongoing Matches</p>
        </div>

       <OngoingMatchCard match_id={'khs56'} timestamp={'0:33'} player_one="Liam" player_one_wins={'11'} player_two={'Amaya'} player_two_wins={'10'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_avatar={'https://api.dicebear.com/9.x/big-smile/svg?seed=Amaya'} match_link={'../'}/>

       <OngoingMatchCard match_id={'khs56'} timestamp={'0:33'} player_one="Liam" player_one_wins={'11'} player_two={'Amaya'} player_two_wins={'10'} player_one_avatar={'https://api.dicebear.com/9.x/bottts/svg?seed=Avery'} player_two_avatar={'https://api.dicebear.com/9.x/big-smile/svg?seed=Amaya'} match_link={'../'}/> -->

      </div>

    </div>

  </div>

</div>

<DashBoardMobileNavBar/>


