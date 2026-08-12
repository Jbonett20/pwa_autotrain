<template>
  <v-app>
    <TopToolbar />

    <NavButton />

    <!-- <v-main :class="$route.name === 'Inicio' ? 'imgInicio' : 'imgFondo'"> -->
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts">
import Vue from 'vue'

import TopToolbar from '@/components/app/TopToolbar.vue'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NavButton from '@/components/app/NavButton.vue'

export default Vue.extend({
  name: 'LayoutComponent',
  data: () => ({
    //
  }),
  async mounted () {
    // console.log(this.$route.name)
  },
  components: { TopToolbar, NavButton }
})
</script>
<style>
.imgInicio {
  background-image: url("@/assets/intro-34.jpeg");
  background-size: cover;
  background-position: center;
  height: auto;
}
.imgFondo {
  background-image: url("@/assets/intro-36.jpeg");
  background-size: cover;
  background-position: center;
  height: auto;
}

.color-fuente {
  color: #666565 !important;
}

.texto-btn-ver {
  color: #fcfbfb !important;
  font-weight: bold;
}
</style>
