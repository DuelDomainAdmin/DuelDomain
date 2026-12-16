
<script lang="ts">
  import DashboardLogo from '$lib/components/DashboardLogo.svelte';
  import SearchBarA from '$lib/components/SearchBarA.svelte';
  import DashboardTopbarEnd from '$lib/components/DashboardTopbarEnd.svelte';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardPlatformSelectCard from '$lib/components/ui/DashboardPlatformSelectCard.svelte';
  import PlatformGameCard from '$lib/components/ui/PlatformGameCard.svelte';
   import dash_cod from "$lib/assets/Game-Banners/cod.jpg"
  import dash_football from "$lib/assets/Game-Banners/efc.jpg"
  import dash_ff from "$lib/assets/Game-Banners/pub.jpg";
  import dash_mk from "$lib/assets/Game-Banners/tkn.jpg";
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
</script>

<div class="px-5 flex flex-row">

  <div class="w-1/6 hidden xl:flex flex-col justify-between dashboard-navbar sticky top-0 h-screen">

    <div>
      <div>
        <DashboardLogo/>
      </div>

      <div class="mt-5">
       <DashBoardSideBar active={'Games'}/>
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

                <h1 class="text-4xl font-bold">
                Battlegrounds

                </h1>

                <p class="text-xs text-charcoal-white" >
                    Global arenas and competitions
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

        <div class="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 w-full">

            <PlatformGameCard link={'../'} image={dash_cod} platform={'fa-solid fa-mobile'}  category={'fps'} tag_color={'text-secondary'} title={'Call of Duty: Mobile'}/>
              <PlatformGameCard link={'../'} image={dash_football} platform={'fa-solid fa-display'} category={'Sports sim'} tag_color={'text-green'} title={'Efootball'}/>
          

          
              <PlatformGameCard link={'../'} image={dash_ff} platform={'fa-brands fa-playstation'} category={'Tactical shooter'} tag_color={'text-secondary'} title={'PUBG'}/>

                <PlatformGameCard link={'../'} image={dash_mk} platform={'fa-solid fa-circle-nodes'} category={'Martial arts'} tag_color={'text-secondary'} title={'Tekken 8'}/>


              </div>


       

        <div class="flex flex-row items-center justify-end mt-10 mb-30 md:mb-5">
           <button class="btn-secondary rounded-full text-xs px-2 py-2 flex flex-row items-center gap-1" title="Add Games">
            <i class="fa-solid fa-plus"></i>
          </button>

        </div>

        
      


        
      </div>

     

   

    

  </div>

</div>

<DashBoardMobileNavBar active={'Games'}/>