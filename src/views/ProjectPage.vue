<template>
    <div class="page">
    <h1>My Projects</h1>
    <p>Click on any project to know detial about my project.</p>
    
    <div class="project-grid">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
        <router-link :to="'/projects/' + project.id" class="read-more">
          Read Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
  { id: 1, title: 'Attendance Management System', description: 'Tracking stuend attendance.' },
  { id: 2, title: 'FreedDom Online Shoes', description: 'Build for sell the popular shoes.' },
  { id: 3, title: 'Music Player', description: 'Build for the person who is like listening to music' }
])
</script>

<style lang="scss" scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}
.project-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.read-more {
  color: #42b983;
  text-decoration: none;
  font-weight: bold;
}
</style>