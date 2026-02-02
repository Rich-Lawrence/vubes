<script setup>
import { ref } from 'vue'
import { useBasketStore } from "@/stores/basket.js";

const basket = useBasketStore()
</script>

<template>
  <nav class="navbar">
    <!-- Collapsible links -->
    <ul class="nav-links" :class="{ open: isOpen }">
      <li><router-link to="/" exact>Home</router-link></li>
      <li><router-link to="/about">About</router-link></li>
      <li><router-link to="/contact">Contact</router-link></li>
    </ul>

    <h3 class="navbar-title">TITLE</h3>

    <h4 class="navBasket">Basket {{ basket.totalItems }}</h4>
  </nav>
</template>

<style>
.navbar {
  display: flex;
  align-items: center; /* vertically center items */
  justify-content: space-between; /* left / center / right */
  border-style: dashed;
  border-color: #2c3e50;
  padding: 0 20px;  /* add some horizontal padding */
  width: 100%;
}

.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 1rem;
}

/* Center the links in the middle */
.navbar-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%); /* perfect center */
  display: flex;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Basket on the right */
.navBasket {
  /* no float needed, flex handles positioning */
}
</style>
