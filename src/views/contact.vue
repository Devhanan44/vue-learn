<script setup>
import {ref} from "vue";
const techr= ref("sir aqib");

function updateTechr(newName) {
  techr.value = newName;
}
</script>
 <template> 
<button @dblclick="updateTechr('sir Ali')">Update Techr</button>
<h1> {{ techr }}</h1>
 </template>
  
   

