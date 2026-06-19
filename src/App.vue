<template>
  <div id="app">
      <nav class="navbar">
        <img src="./assets/profile.jpg" alt="">
        <div class="nav-links">
          <router-link to="/" exact-active-class="active-link">Home</router-link>
          <router-link to="/about" active-class="active-link">About</router-link>
          <router-link to="/projects" active-class="active-link">Projects</router-link>
        </div>
      </nav>
      
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
body {
  margin: 0;
  font-family: 'Segoe UI', Arial, sans-serif;
  background-color: #f9f9fb;
  color: #d9d20a;
}
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #42b983;
  padding: 1rem 2rem;
  color: #000000;
}
.nav-links a {
  color: #000000;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: 600;
  transition: color 0.3s ease;
}
.nav-links a:hover {
  color: white;
}

.nav-links .active-link {
  color: #ffffff; 
  padding-bottom: 4px;
}

.content {
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}
img{
  width: 40px;
  border-radius: 50px;
}
</style>
