<template>
  <n-card hoverable style="width: 150px; text-align: center;" @click="navigate">
    <n-icon :component="icon" style="font-size: 36px; margin-bottom: 8px;" />
    <div>{{ title }}</div>
  </n-card>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Component } from 'vue'
import { NCard, NIcon } from 'naive-ui'

interface Props {
  title: string
  icon: Component
  path: string
}

const props = defineProps<Props>()
const router = useRouter()

function navigate() {
  router.push(props.path)
}
</script>
