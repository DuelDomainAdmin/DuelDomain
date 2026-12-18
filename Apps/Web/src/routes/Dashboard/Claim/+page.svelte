
<script lang="ts">
  import DashboardLogo from '$lib/components/DashboardLogo.svelte';
  import SearchBarA from '$lib/components/SearchBarA.svelte';
  import DashboardTopbarEnd from '$lib/components/DashboardTopbarEnd.svelte';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
  import logo from "$lib/assets/logo.png";
</script>

<div class="px-5 flex flex-row">

  <div class="w-1/6 hidden xl:flex flex-col justify-between dashboard-navbar sticky top-0 h-screen">

    <div>
      <div>
        <DashboardLogo/>
      </div>

      <div class="mt-5">
       <DashBoardSideBar active={'None'}/>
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
                Claim $DUELS

                </h1>

                <p class="text-xs text-charcoal-white" >
                    Claim your $DUELS rewards
                </p>

            </div>

           


            

        </div>

       <div>
       <div class="flex items-center gap-1 text-charcoal text-xs mt-5">
           <i class="ph ph-info"></i> <span>100$duel : 1.0$USDC</span>
       </div>
         <div class="bg-white/10 p-6 md:p-10 backdrop-blur-3xl flex flex-col  rounded-md">
    <div class="flex flex-row gap-2 items-center">
        <img src={logo} alt="logo" class="w-10 h-10" />
        <div>
            <p class="text-xs text-charcoal-white">Your $DUELS Balance</p>
            <p class="text-md font-bold">0.00</p>
        </div>
    </div>

    <div class="mt-4">
        <label for="claim-amount" class="text-xs text-charcoal-white">Amount to claim</label>
        <div class="mt-1 flex items-center gap-2 rounded-md bg-black/30 border border-white/10 focus-within:border-discord px-3 py-2">
            <input
                id="claim-amount"
                type="text"
                inputmode="decimal"
                placeholder="0.00"
                class="w-full bg-transparent outline-none text-sm font-bold placeholder:text-white/30"
            />
            <button type="button" class="text-xs font-semibold text-discord px-2 py-1 rounded bg-white/10 hover:bg-white/20">
                MAX
            </button>
        </div>
    </div>

    <button class="bg-discord text-black px-3 py-2 rounded-md mt-3 md:mt-4">Claim</button>
</div>
       </div>


       

        

        
      


        
      </div>

     

   

    

  </div>

</div>

<DashBoardMobileNavBar active={'None'}/>