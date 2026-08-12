<template>
  <div style="height: 100vh; width: 100vw; overflow: hidden; background: #000;">
    <div v-if="visorUrl" style="height: 100%; width: 100%;">
      <iframe
        :src="visorUrl"
        style="width: 100%; height: 100%; border: none; display: block;"
      />
    </div>
    <div v-else class="d-flex justify-center align-center" style="height: 100%;">
      <v-progress-circular indeterminate color="primary" size="64" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'MarcoScorm',
  data () {
    return { visorUrl: '' }
  },
  mounted () {
    const id = parseInt(this.$route.params.activityScheduleId)
    const token = localStorage.getItem('token') || ''
    const baseUrl = process.env.VUE_APP_API || 'http://localhost/bck_pwa_autotrain_php'
    this.visorUrl = `${baseUrl}/scorm-viewer.php?activity_schedule_id=${id}&token=${encodeURIComponent(token)}`
  }
}
</script>
