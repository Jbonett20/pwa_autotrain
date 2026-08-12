<template>
  <v-col cols="12">
    <v-carousel
      hide-delimiters
      height="auto"
      :progress="true"
      v-if="banners.length > 0"
    >
      <v-carousel-item
        v-for="item in banners"
        :key="item.banner_id"
        :src="item.file_name"
        cover
        @click="redirectToPage(item, $event)"
      >
      </v-carousel-item>
    </v-carousel>
  </v-col>
</template>
<script>
import Vue from 'vue'
export default Vue.extend({
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'slider',
  props: {
    banners: Array
  },
  data: () => ({}),
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  mounted () {},
  methods: {
    redirectToPage (item, event) {
      event.stopPropagation()
      this.$emit('redirect', { ...item })
    }
  }
})
</script>
<style>
.v-image__image {
  border-radius: 30px;

}
 .v-carousel__item {
  margin: 8px;
}
.carousel-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
</style>
