<template>
  <v-row class="my-8 mx-auto">
    <v-col cols="12" md="4">
      <NewList />
    </v-col>
    <v-col cols="12" md="4">
      <NewList />
    </v-col>
    <v-col cols="12" md="4">
      <NewList />
    </v-col>
    <v-col cols="12" md="4">
      <NewList />
    </v-col>
  </v-row>
</template>
<script lang="ts">
import Vue from 'vue'
import NewList from '../components/biblioteca/DetalleMultimedia.vue'
export default Vue.extend({
  name: 'CategoriaPage',

  components: { NewList }
})
</script>
