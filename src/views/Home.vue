<template>
  <div class="homeDiv">
    <h1>Home Page</h1>
    <p>Welcome to the Home page! ajshdkjashdkjhakjsdhkajsd Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur doloremque har wum molestiae optio tempora? Alias cupiditate deleniti deserunt dolorem error facilis harum illum magni numquam officia, quas quia ratione vitae.</p>
  </div>
<!--  <Child :msg="lorem"/>-->

<!-- Display Products -->
  <div class="products">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
    />
  </div>

</template>


<script setup>
import Child from '../components/Child.vue'
import { onMounted, ref } from 'vue'
import ProductCard from "@/components/ProductCard.vue";
const lorem = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, distinctio fugiat harum hic labore libero quos saepe tenetur vitae voluptatum. Facere ipsam laboriosam magnam nesciunt non perspiciatis possimus reiciendis sapiente.'

const products = ref([]);

// API requests to backend
onMounted(async () => {
  const res = await fetch('https://richlawrence.co.uk/spork/public/index.php/api/products')
  products.value = await res.json()
  console.log(products.value[0]['image'])
})

</script>

<style>
.homeDiv {
  width: 100%;
  padding: 40px;
  text-align: center;
}

.products {
  border-style: dashed;
  border-color: red;
  width: 80%;
  text-align: center;
  padding: 40px;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
  /* Center the container horizontally */
  margin: 0 auto;
  box-sizing: border-box;   /* always safe */
}
</style>