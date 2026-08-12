<template>
  <div>

  </div>
</template>

<script>
import { mapMutations } from 'vuex'
export default {
  name: 'SalirComponent',

  data () {
    return {

    }
  },
  methods: {
    ...mapMutations('usuario', ['salir'])
  },
  created () {
    this.salir()
    localStorage.clear()
    this.$router.push('/login')
  }
}
</script>

<style lang="scss" scoped>

</style>
