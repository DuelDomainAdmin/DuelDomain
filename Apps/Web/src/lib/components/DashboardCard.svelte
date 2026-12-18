<script lang="ts">
 import { user } from '$lib/features/user/me';
 import { ROUTES } from '$lib/config/routes';

</script>

 <div class="top-card--dashboard rounded-lg px-5 py-5 flex flex-row justify-between gap-5 items-center">

                

        <div class="">
         {#if user.id}
            <div class="text-xs ">Connected</div>
            {:else}
            <div class="text-xs ">Guest</div>
            {/if}

          <span class="text-2xl font-bold mt-5">
            
              Welcome {user.username}
          </span>

           <p class="text-xs font-bold text-charcoal-white mt-2">EARNED</p>
           <div class="flex items-center gap-1">
              <p class="text-lg font-bold"> 0 </p>
             <span class="text-xs text-charcoal-white">$DUEL</span>
           </div>
                   

                   <div class="flex flex-row gap-4 items-center mt-2">

                    <a title="stake" href="{ROUTES.stake}" class="text-primary btn-white rounded-md px-4 py-1 font-bold" >Stake</a>
                    <a href={ROUTES.claim} class="font-bold bg-white/10 backdrop-blur-md px-4 py-1 rounded-md">Claim</a>

                   </div>
                </div>
                
                <div>

                    <div class=" py-4 px-5">

                        <div>
                            <p class="text-xl font-bold text-center">
                                $0
                            </p>

                            <p class="text-xl font-bold text-center">
                                DUEL
                            </p>

                        </div>

                    </div>
                </div>

            </div>