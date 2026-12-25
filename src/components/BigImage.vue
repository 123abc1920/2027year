<script setup>
defineProps({
    image: {
        type: String,
        required: true
    }
})
</script>

<template>
    <div class="card border-transparent border-0 mb-3 w-50 mx-auto">
        <img class="object-fit-scale rounded-5 w-100" :src="image" />
    </div>
</template>

<style scoped></style>