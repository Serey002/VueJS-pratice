<template>
    <div class="page">
    <router-link to="/projects" class="back-link">Back to Projects</router-link>
    
    <div class="detail-container">
        <h2>Project Details</h2>
        <div class="id-badge">Project ID: {{ $route.params.id }}</div>
        
        <p class="placeholder-text">
            Project number {{ routeId }}.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
// Accessing route parameter dynamically within the Javascript block
const routeId = computed(() => route.params.id)
</script>

<style lang="scss" scoped>
.back-link {
    background-color: #42b983;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
}
.detail-container {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.id-badge {
    display: inline-block;
    background-color: #e3f2fd;
    color: #0d47a1;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-weight: bold;
    margin: 1rem 0;
}
.placeholder-text {
    line-height: 1.6;
    color: #555;
}
</style>