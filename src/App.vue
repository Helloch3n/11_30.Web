<template>
   <n-message-provider>
  <div id="app">
    <router-view></router-view> <!-- 这里会根据路由显示不同的组件 -->
  </div>
  </n-message-provider>
</template>

<script setup>
// 通过 import 引入路由器配置
import { useRouter } from 'vue-router';
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #42b983;
  width: 100%;
}

nav ul {
  list-style-type: none;
  padding: 0;
}

nav li {
  display: inline;
  margin-right: 10px;
}

h1 {
  font-size: 2em;
}

p {
  font-size: 1.2em;
}
</style>
