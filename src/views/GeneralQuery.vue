<template>
  <n-space vertical size="large" style="width: 100%;height: 100%;">
    <!-- 查询条件 -->
    <n-card title="查询条件" size="small"  style="height: 100%;width: 100%;">
      <n-form label-placement="left" label-width="60">
        <n-grid :cols="4" :x-gap="16" style="width: 100%;">
          <!-- <n-grid-item span="1">
            <n-form-item label="服务">
              <n-select v-model:value="stringValue" :options="options" />
            </n-form-item>
          </n-grid-item>

          <n-grid-item span="1">
            <n-form-item label="数据表">
              <n-select v-model:value="table" :options="options" />
            </n-form-item>
          </n-grid-item> -->

          <n-grid-item span="2" style="display: flex; align-items: center;">
            <n-button type="info" @click="loadData">查询</n-button>
          </n-grid-item>
        </n-grid>
      </n-form>
    </n-card>

    <!-- 查询参数 + 操作 -->
    <n-card title="查询参数" size="small" style="height: 100%;width: 100%;">
      <n-split direction="horizontal" style="height: 280px;width: 100%;">
        <!-- 左边：输入参数 -->
        <template #1>
          <n-form label-placement="top" label-width="auto" size="small">
            <n-form-item label="字段">
              <n-input type="textarea" v-model:value="columns" :rows="2" />
            </n-form-item>
            <n-form-item label="表名">
              <n-input type="textarea" v-model:value="table" :rows="2" />
            </n-form-item>
            <n-form-item label="条件">
              <n-input type="textarea" v-model:value="filter" :rows="2" maxlength="300" />
            </n-form-item>
            <n-form-item label="排序">
              <n-input type="textarea" v-model:value="orderby" :rows="2" />
            </n-form-item>
          </n-form>
        </template>

        <!-- 右边：操作区（预留扩展，例如字段列表、辅助功能） -->
        <template #2>
          <div class="flex-center">
            <GeneralQueryOperation :is-display-button="false" />
          </div>
        </template>
      </n-split>
    </n-card>

    <!-- 查询结果 -->
    <n-card title="查询结果" size="small">
      <n-space justify="space-between" align="center" style="margin-bottom: 12px;">
        <n-button type="info" @click="exportData" :disabled="!dataItems.length">导出</n-button>
        <span v-if="!isLoading && dataItems.length">共 {{ dataItems.length }} 条记录</span>
      </n-space>

      <n-spin :show="isLoading">
        <n-alert v-if="errorMessage" type="error" show-icon style="margin-bottom: 12px;">
          {{ errorMessage }}
        </n-alert>

        <n-data-table v-else-if="dataItems.length > 0" :columns="columnsConfig" :data="dataItems" :bordered="true"
          size="small" :scroll-x="scrollX" :max-height="400" />

        <n-empty v-else description="暂无数据" />
      </n-spin>
    </n-card>
  </n-space>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import type { DataTableColumns } from 'naive-ui'
import GeneralQueryOperation from "../components/QueryOperation.vue"
import http from '../utils/http';

const scrollX = computed(() => columnNames.value.length * 140)
// ====== 状态 ======
const table = ref('')
const filter = ref('')
const orderby = ref('')
const columns = ref('')
const stringValue = ref<string | null>(null)

const isLoading = ref(false)
const errorMessage = ref<string | null>(null)
const dataItems = ref<Record<string, any>[]>([])
const columnNames = ref<string[]>([])

const options = ref([
  { label: 'ERP', value: '7' }
])

// ====== 方法 ======
const loadData = async () => {
  debugger;
  try {
    isLoading.value = true
    errorMessage.value = null
    dataItems.value = []

    const queryParams = {
      Table: table.value ?? '',
      Filter: filter.value ?? '',
      Orderby: orderby.value ?? '',
      Columns: columns.value ?? ''
    }

    const response = await http.post('/GQ/GeneralQuery/ErpQuery', queryParams)
    const data = response.data.data as Record<string, any>[]

    if (data.length > 0) {
      columnNames.value = Object.keys(data[0])
      dataItems.value = data
    } else {
      columnNames.value = []
    }
  } catch (error: any) {
    errorMessage.value = `加载数据失败: ${error.message}`
  } finally {
    isLoading.value = false
  }
}

const exportData = () => {
  if (!dataItems.value.length) return
  const csv = [columnNames.value.join(','), ...dataItems.value.map(row =>
    columnNames.value.map(col => row[col] ?? '').join(',')
  )].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'data.csv'
  link.click()
}

// ====== 动态列配置 ======
const columnsConfig = computed<DataTableColumns<Record<string, any>>>(() =>
  columnNames.value.map(col => ({
    title: col,
    key: col,
    render: (row: Record<string, any>) => row[col] ?? '[空]'
  }))
)
</script>

<style scoped>
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
