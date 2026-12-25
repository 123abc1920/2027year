<script setup>
defineProps({
  image: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="card border-transparent border-0 mb-3 overflow-hidden box-card">
    <img class="w-100 h-100 object-fit-cover" :src="image" />
  </div>
</template>

<style scoped></style>