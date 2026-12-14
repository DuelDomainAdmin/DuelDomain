
<script lang="ts">
  import logo from '$lib/assets/logo.png';
  import DashBoardSideBar from '$lib/components/DashBoardSideBar.svelte';
  import DashBoardMobileNavBar from '$lib/components/DashBoardMobileNavBar.svelte';
  import DashboardSideBarFooter from '$lib/components/DashboardSideBarFooter.svelte';
  import { ROUTES } from '$lib/config/routes';
  import { user } from '$lib/features/user/me';
  import ProfileAvatar from '$lib/components/ProfileAvatar.svelte';
  import ProfileStatCard from '$lib/components/ui/ProfileStatCard.svelte';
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
       <DashBoardSideBar active={'None'}/>
      </div>
    </div>

     <DashboardSideBarFooter/>

  </div>

  <div class="w-full xl:w-5/6 xl:px-2  dashboard-aside flex flex-col">

    <div class="hidden xl:flex flex-row justify-between py-4 items-center sticky top-0 z-10 bg-black">
      <div class="dashboard_search flex items-center justify-center w-100 gap-2 px-4 py-2">
        <i class="fa-solid fa-magnifying-glass text-xs text-gray"></i>
        <input class="text-xs w-full" type="text" placeholder="Search for challenges , games or hosts">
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
        <input class="text-xs w-full" type="text" placeholder="Search for challenges , games or hosts">
      </div>

    </div>
    

    

      <div class="main w-full mt-4  dashboard-aside--main">

        <div class="w-full flex flex-col h-64"> 
            

        <div class=" h-1/2 profile-banner-img flex items-end ">
             <diV class="w-full p-2 flex items-center justify-between">
                <p class="font-bold text-md lg:text-lg">{user.username}</p>

                <div class="p-2 rounded-full text-xs text-discord bg-white/10 backdrop-blur-2xl flex items-center gap-2"><span>0x2..67889</span><i class="ph-solid ph-copy cursor-pointer"></i></div>
             </diV>
        </div>
        <div class=" h-1/2 flex items-center justify-between p-2 flex-wrap">

            <div class="">
                <ProfileAvatar w="w-12" h="h-12" />
                
            </div>
            <div class="mt-4 md:mt-0 flex items-center gap-2">
                <a href="../"  class="link-primary_grd-one p-2 rounded-md text-xs flex items-center gap-1"><i class="ph-solid ph-pen"></i><span>Edit profile</span></a>

                  <a href="../"  class="border-gray-600 border p-2 rounded-md text-xs flex items-center gap-1"><i class="ph-solid ph-share-network"></i><span>Share profile</span></a>
            </div>

            
        
        </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
           
            <ProfileStatCard title="WIN RATE" icon=" fa-solid fa-arrow-trend-up" stat="65%"/>
            <ProfileStatCard title="$DUELS EARNED" icon=" fa-solid fa-coins" stat="2000 $Duels"/>
            <ProfileStatCard title="MATCHES PLAYED" icon=" fa-solid fa-gamepad" stat="45"/>
            <ProfileStatCard title="WIN STREAK" icon=" fa-solid fa-fire" stat="0"/>
        </div>

        <div class="flex flex-col md:flex-row mt-5 gap-5 mb-10">

          <div class="w-full md:w-3/5">

            <div class="flex items-center justify-between">

              <p class="text-xs">Recent Matches</p>

              <a href="../" class="text-discord text-xs"> View All</a>
            </div>

            <div class="mt-2 flex items-center justify-between">

              <div class="text-xs"> VS ausher</div>
              <div class="text-xs text-green bg-white/10 backdrop-blur-lg rounded-full px-4 py-1"> win</div>
              <div class="text-xs text-discord">+200 $duels</div>


            </div>

            <div class="mt-2 flex items-center justify-between">

              <div class="text-xs"> VS  buju</div>
              <div class="text-xs text-red-400 bg-white/10 backdrop-blur-lg rounded-full px-4 py-1"> loss</div>
              <div class="text-xs text-red-500">-200 $duels</div>


            </div>

          </div>

          <div class="h-64 w-full md:w-2/5 mt-5 md:mt-0">

           <div>
                   <div class="flex items-center justify-between">
                <div class="flex items-center gap-1 text-xs text-gray-500">
                    <i class="ph ph-warning"></i>
                    <p>Reports</p>
                   
                </div>
                <div class="text-xs">
                  <span>0</span>
                </div>
            </div>

             <div class="flex items-center justify-between mt-2">
                <div class="flex items-center gap-1 text-xs text-gray-500">
                    <i class="ph ph-flag"></i>
                    <p>Flags</p>
                   
                </div>
                <div class="text-xs">
                  <span>0</span>
                </div>
            </div>
           </div>

          </div>

        </div>


<!--        
        <div class="flex items-center gap-1 text-xs text-gray-400 mb-5">
        <i class="ph-solid ph-info"></i>
          <span> Note that by accumulating up to 5 flags your device and account would get terminated from our platform.</span>
          <a href="../" class="underline text-discord">What is a flag ?</a>
        </div> -->
        
        
      </div>

     

   

    

  </div>

</div>

<DashBoardMobileNavBar/>