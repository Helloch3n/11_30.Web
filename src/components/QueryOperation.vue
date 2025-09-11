<template>
  <!-- 最外层：左 + 右 -->
  <n-split :default-size="0.2" style="height: 100%; width: 100%;">
    <!-- 左侧：查询类型 -->
    <template #1>
      <div class="pane">
        <n-space>
          <n-button v-if="isDisplayButton" type="info">修改</n-button>
          <n-button v-if="isDisplayButton" type="default">删除</n-button>
        </n-space>

        <n-list bordered clickable>
          <n-list-item
            v-for="item in queryTypes"
            :key="item.id"
            @click="onTypeSelected(item)"
          >
            {{ item.name }}
          </n-list-item>
        </n-list>
      </div>
    </template>

    <!-- 右侧：再分为中间 + 右侧 -->
    <template #2>
      <n-split :default-size="0.5">
        <!-- 中间：查询动作 -->
        <template #1>
          <div class="pane">
            <n-space>
              <n-button
                v-if="isDisplayButton"
                type="info"
                @click="addAction"
              >
                添加
              </n-button>
              <n-button v-if="isDisplayButton" type="default">删除</n-button>
            </n-space>

            <n-list bordered clickable>
              <n-list-item
                v-for="item in queryActions"
                :key="item.id"
                @click="onActionSelected(item)"
              >
                {{ item.name }} - {{ item.description }}
              </n-list-item>
            </n-list>
          </div>
        </template>

        <!-- 右侧：查询字段 -->
        <template #2>
          <div class="pane">
            <n-space>
              <n-button
                v-if="isDisplayButton"
                type="info"
                @click="addField"
              >
                添加
              </n-button>
              <n-button v-if="isDisplayButton" type="default">删除</n-button>
            </n-space>

            <n-list bordered>
              <n-list-item v-for="item in queryFields" :key="item.id">
                {{ item.name }} - {{ item.description }}
              </n-list-item>
            </n-list>
          </div>
        </template>
      </n-split>
    </template>
  </n-split>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useDialog } from "naive-ui";
import http from '../utils/http';

interface QueryType {
  id: string;
  name: string;
}

interface QueryAction {
  id: string;
  name: string;
  description: string;
  generalQueryTypeId: string;
}

interface QueryField {
  id: string;
  name: string;
  description: string;
  generalQueryActionId: string;
}

// props
const props = defineProps<{
  isDisplayButton?: boolean;
}>();

// data
const isDisplayButton = props.isDisplayButton ?? true;
const queryTypes = ref<QueryType[]>([]);
const queryActions = ref<QueryAction[]>([]);
const queryFields = ref<QueryField[]>([]);
const selectedTypeId = ref<string | null>(null);
const selectedActionId = ref<string | null>(null);

const dialog = useDialog();

// 模拟 API 调用
async function loadQueryTypes() {
  debugger;
  const res = await http.get('/GQ/GeneralQueryOption/GetGeneralQueryTypes');
  queryTypes.value = res.data;
}

async function loadQueryActions(typeId: string) {
  debugger;
  const res = await http.get(`/GQ/GeneralQueryOption/GetGeneralQueryActions?typeId=${typeId}`);
  queryActions.value = res.data;
}

async function loadQueryFields(actionId: string) {
  debugger;
  const res = await http.get(`/GQ/GeneralQueryOption/GetGeneralQueryFields?actionId=${actionId}`);
  queryFields.value = res.data;
}

// 事件处理
function onTypeSelected(item: QueryType) {
  selectedTypeId.value = item.id;
  loadQueryActions(item.id);
}

function onActionSelected(item: QueryAction) {
  debugger;
  selectedActionId.value = item.id;
  loadQueryFields(item.id);
}

// 添加按钮逻辑
function addAction() {
  dialog.success({
    title: "添加动作",
    content: "这里弹出添加动作的对话框逻辑",
  });
}

function addField() {
  dialog.success({
    title: "添加字段",
    content: "这里弹出添加字段的对话框逻辑",
  });
}

onMounted(() => {
  loadQueryTypes();
});
</script>

<style scoped>
.pane {
  height: 100%;
  width: 100%;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
