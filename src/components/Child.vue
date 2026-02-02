<template>
  <div class="hello">
    <h2>Child</h2>
    <p>{{ msg }}</p>
  </div>
</template>

<script setup>
defineProps({
  msg: String
})
</script>

<style scoped>
.hello {
  width: 100vw;
  text-align: center;
  padding: 40px;
}
</style>
