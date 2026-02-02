<script setup>
import { useBasketStore } from "@/stores/basket.js";
import { ref } from 'vue'

defineProps({
  product: {
    type: Object,
    required: true
  }
})

const basket = useBasketStore()
</script>

<template>
  <div class="product-card">
      <img :src="product.image" alt="" class="product-image"/>
      <h3>{{ product.name }}</h3>
      <p> {{ product.description }} </p>
      <p> £{{ product.sell_price }} </p>
      <div class="productButtons">
        <button @click="basket.addToBasket(product)">+</button>
        <button v-if="basket.items.find(item => item.product.id === product.id)" @click="basket.removeFromBasket(product.id)">-</button>
      </div>
<!--      <span> {{ basket.items.find(item => item.product.id === product.id).quantity }} </span>-->
  </div>
</template>

<style scoped>
.product-card {
  box-sizing: border-box;
  border-style: double;
  border-color: #00bd7e;
  padding: 20px;
  width: 200px;
  text-align: center;
}

.product-image {
  width: 100%;
  max-height: 100px;
  object-fit: contain;
  display: block;
  margin: 0 auto;
}

.productButtons {
  width: 100%;
  display: flex;
  border-color: red;
  border-style: dashed;
  justify-content: space-around;
}
</style>