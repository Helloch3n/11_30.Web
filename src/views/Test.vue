<template>
  <n-layout>
    <!-- 顶部导航栏 -->
    <n-layout-header bordered class="flex items-center justify-between px-6 py-3 bg-blue-600 text-white">
      <h2 class="text-lg font-bold">新闻阅读</h2>
    </n-layout-header>

    <!-- 内容区域 -->
    <n-layout-content class="p-6">
      <n-card title="条件选择" size="large" :bordered="false" class="shadow-md">
        <n-form
          :model="form"
          :rules="rules"
          ref="formRef"
          label-placement="left"
          label-width="80"
        >
          <n-grid x-gap="16" y-gap="16" :cols="2">
            <n-form-item-gi label="数据源" path="source">
              <n-select
                v-model:value="form.source"
                :options="options"
                placeholder="请选择数据源"
              />
            </n-form-item-gi>

            <n-form-item-gi label="开始日期" path="startDate">
              <n-date-picker v-model:value="form.startDate" type="date" clearable />
            </n-form-item-gi>

            <n-form-item-gi label="结束日期" path="endDate">
              <n-date-picker v-model:value="form.endDate" type="date" clearable />
            </n-form-item-gi>

            <n-form-item-gi label="用户名" path="username">
              <n-input v-model:value="form.username" placeholder="请输入用户名" />
            </n-form-item-gi>

            <n-form-item-gi label="密码" path="password">
              <n-input
                v-model:value="form.password"
                type="password"
                placeholder="请输入密码"
              />
            </n-form-item-gi>
          </n-grid>

          <div class="mt-6 flex justify-end">
            <n-button type="info" @click="handleSubmit">开始阅读</n-button>
          </div>
        </n-form>
      </n-card>

      <!-- 状态展示 -->
      <div class="mt-6">
        <n-card title="任务状态" size="small" class="shadow-sm">
          <p>{{ status }}</p>
        </n-card>
      </div>
    </n-layout-content>
  </n-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  NLayout,
  NLayoutHeader,
  NLayoutContent,
  NCard,
  NForm,
  NFormItemGi,
  NInput,
  NButton,
  NSelect,
  NDatePicker,
  NGrid,
  NSpace
} from 'naive-ui'

const formRef = ref()
const form = ref({
  source: null,
  startDate: null,
  endDate: null,
  username: '',
  password: ''
})

const options = [
  { label: '德缆公司新闻资讯', value: 'company-news' },
  { label: '行业新闻', value: 'industry-news' }
]

const rules = {
  source: { required: true, message: '请选择数据源', trigger: 'blur' },
  startDate: { required: true, message: '请选择开始日期', trigger: 'blur' },
  endDate: { required: true, message: '请选择结束日期', trigger: 'blur' },
  username: { required: true, message: '请输入用户名', trigger: 'blur' },
  password: { required: true, message: '请输入密码', trigger: 'blur' }
}

const status = ref('未开始')

function handleSubmit() {
  formRef.value?.validate((errors: any) => {
    if (!errors) {
      status.value = '正在读取中...'
      setTimeout(() => {
        status.value = '读取完成 ✅'
      }, 2000)
    }
  })
}
</script>

<style scoped>
.shadow-md {
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}
.shadow-sm {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
</style>
