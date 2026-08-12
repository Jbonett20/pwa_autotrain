<template>
<div class="app-header">
    <template v-if="isLoading">
      Loading...
    </template>

    <template v-else>
      <span v-if="showAllPages">
        {{ pageCount }} page(s)
      </span>

      <span v-else>
        <button :disabled="page <= 1" @click="page--">❮</button>

        {{ page }} / {{ pageCount }}

        <button :disabled="page >= pageCount" @click="page++">❯</button>
      </span>

      <label class="right">
        <input v-model="showAllPages" type="checkbox">

        Show all pages
      </label>
    </template>
    <div class="app-content">
    <vue-pdf-embed
      ref="pdfRef"
      :source="source1"
      :page="page"
      @password-requested="handlePasswordRequest"
      @rendered="handleDocumentRender"
    />
  </div>
  </div>

</template>

<script>
import VuePdfEmbed from 'vue-pdf-embed/dist/vue2-pdf-embed'

export default {
  components: {
    VuePdfEmbed
  },
  data () {
    return {
      source1: 'https://autotrainacademy.com/assets/Biblioteca/AutoTrain_LIB__20243516284115.pdf',
      isLoading: true,
      page: null,
      pageCount: 1,
      showAllPages: true
    }
  },
  methods: {
    handleDocumentRender () {
      this.isLoading = false
      this.pageCount = this.$refs.pdfRef.pageCount
    }
  },
  watch: {
    showAllPages () {
      this.page = this.showAllPages ? null : 1
    }
  }
}
</script>
<style scoped>
.vue-pdf-embed > div {
  margin-bottom: 8px;
  box-shadow: 0 2px 8px 4px rgba(0, 0, 0, 0.1);
}

.app-header {
  padding: 16px;
  box-shadow: 0 2px 8px 4px rgba(0, 0, 0, 0.1);
  background-color: #555;
  color: #ddd;
}

.app-content {
  padding: 24px 16px;
}

.right {
  float: right;
}

</style>
