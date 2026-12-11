<script lang="ts">
    

    export let title:string;
    export let stat:string;
    export let icon:string;

</script>

<div class="bg-white/10 backdrop-blur-md px-5 py-10 rounded-xl w-full">

     <div class="flex items-center justify-between">
           <p class="text-xs ">{title}</p>

              <i class="{icon} text-xs text-discord"></i>

     </div>
    <div class="flex flex-row items-center gap-1">
     
        <p class="text-lg font-bold mt-1">{stat}</p>
    </div>

</div>
