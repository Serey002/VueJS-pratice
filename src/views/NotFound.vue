<template>
    <div class="not-found">
        <div class="err-box">
            <h1>404 - Page Not Found</h1>
            <p>The link you followed might be broken, or the page may have been removed.</p>
            <router-link to="/" class="home-btn">Return to Safety</router-link>
        </div>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  text-align: center;
}
h1 {
  margin: 1rem 0;
  color: #e53935;
}
p {
  color: #666;
  margin-bottom: 1.5rem;
}
.home-btn {
  background-color: #42b983;
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
}
</style>