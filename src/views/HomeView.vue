<template>
  <v-row class="my-8 mx-auto">
    <div class="card-list my-8">
      <div v-for="(item, index) in cardItems" :key="index" class="card-item" @click="scrollToCard(item.id)">
        <v-card class="card">
          <v-img :src="item.image" alt="Card Image" class="card-image"></v-img>
          <v-card-text class="card-details">
            <h2 class="card-title">{{ item.title }}</h2>
            <p class="card-description">{{ item.description }}</p>
          </v-card-text>
          <v-card-actions>
          <v-btn block class="bgPrimary texto-btn-ver" @click="Ir()">
            VER <v-icon>mdi-arrow-right</v-icon>
          </v-btn>
        </v-card-actions>
        </v-card>
      </div>
    </div>
  </v-row>
</template>

<script>
export default {
  data () {
    return {
      cardItems: [
        { title: 'BIBLIOTECA', description: 'Contenido multimedia,Archivo, etc', image: 'https://img2.freepng.es/20190510/tcu/kisspng-multimedia-information-presentation-education-tech-online-test-pad-5cd584f661acb3.0677598415574970784001.jpg' },
        { title: 'Card 2', description: 'Description of Card 2', image: 'https://via.placeholder.com/350x150' },
        { title: 'Card 3', description: 'Description of Card 3', image: 'https://via.placeholder.com/350x150' }
      ]
    }
  },
  methods: {
    scrollToCard (cardId) {
      const cardElement = document.getElementById(cardId)
      if (cardElement) {
        cardElement.scrollIntoView({ behavior: 'smooth', inline: 'center' })
      }
    },
    Ir () {
      this.$router.push('/biblioteca')
    }
  }
}
</script>

<style scoped>
.card-list {
  display: flex;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  scroll-behavior: smooth; /* Agrega una animación suave al desplazamiento */
  transition: transform 0.3s;
}

.card-list::-webkit-scrollbar {
  width: 6px;
}

.card-list::-webkit-scrollbar-track {
  background: transparent;
}

.card-list::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 3px;
}

@media (max-width: 600px) {
  .card-list {
    overflow-x: scroll;
  }
}

.card-item {
  flex-shrink: 0;
  margin-left: 16px;
  margin-right: 16px;
  margin-bottom: 26px;
}

.card {
  width: 280px;
  border-radius: 8px;
  overflow: hidden;
}

.card-image {
  height: 200px;
  object-fit: cover;
}

.card-details {
  padding: 16px;
}

.card-title {
  font-size: 20px;
  margin-bottom: 8px;
}

.card-description {
  color: #777777;
}
</style>
