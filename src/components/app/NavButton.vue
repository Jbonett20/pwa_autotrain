<template>

  <v-bottom-navigation
    app
    fixed
    grow
    v-model="activeItem"
    color="primary"
  >
    <!-- <v-btn value="top">
      <span>Top Stories</span>
      <v-icon>thumb_up</v-icon>
    </v-btn>

    <v-btn value="code">
      <span>Home</span>
      <v-icon>home</v-icon>
    </v-btn>

    <v-btn value="favorites">
      <span>Favorites</span>
      <v-icon>favorite</v-icon>
    </v-btn> -->
    <img src="@/assets/Logos.png" alt="Logo" class="logo-image-footer">
  </v-bottom-navigation>

</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'NavButton',
  data: () => ({
    activeItem: 'top'
  })
})
</script>
<style>
.logo-image-footer{
  max-width: 60%;
  height: auto;
  margin: 8px auto;
  display: block;
}
</style>
