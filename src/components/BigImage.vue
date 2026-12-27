<script setup>
defineProps({
    image: {
        type: String,
        required: true
    }
})
</script>

<template>
    <div class="card border-0 bg-transparent mb-3 mx-auto align-items-center justify-content-center"
        style="height: 80vh;">
        <img class="rounded-5 mh-100 mw-100 object-fit-contain" :src="image" />
    </div>
</template>

<style scoped></style>