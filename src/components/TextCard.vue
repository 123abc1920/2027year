<script setup>
defineProps({
  text: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="card border-primary mb-3 p-4 text-center justify-content-center align-items-center box-card">
    <p class="lead">
      {{ text }}
    </p>
  </div>
</template>

<style scoped></style>