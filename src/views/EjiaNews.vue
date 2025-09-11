<template>
    <div class="news-wrapper">
    <n-flex style="width: 30%;text-align: center;" vertical>
        <h2>新闻阅读</h2>
        <n-space vertical>
            <n-select v-model:value="newstype" placeholder="选择新闻" :options=options />
        </n-space>
        <n-flex>
            <n-date-picker v-model:value="range" type="datetimerange" clearable placeholder="开始日期" />
        </n-flex>
        <n-space vertical>
            <n-spin :show="show">
                <n-input v-model:value="username" type="text" style="text-align: start;" placeholder="请输入E+账号" />
                <n-input v-model:value="password" type="password" style="text-align: start;"
                    show-password-on="mousedown" placeholder="输入密码" :maxlength="50" />
                <n-button type="info" @click="startReadNews" style="width: 100%;">
                    开始阅读
                </n-button>
                <template #description>
                    我知道你很急，但是你先别急！
                </template>
            </n-spin>
        </n-space>
    </n-flex>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import http from '../utils/http';
import { NForm, NFormItem, NInput, NButton, NCard, NSpace, useMessage } from 'naive-ui';

const show = ref(false);
const message = useMessage();
const username = ref('')
const password = ref('')
const range = ref<[number, number]>([Date.now(), Date.now()])
const newstype = ref(null)
const options = [
    {
        label: '德缆公司新闻',
        value: '德缆公司新闻资讯',
    },
    {
        label: '股份公司新闻',
        value: '新闻资讯'
    },
    {
        label: '还有其他新闻吗？',
        value: 'news2',
        disabled: true
    }]

// 开始阅读新闻
const startReadNews = async () => {
    show.value = true
    console.log(username.value, password.value, range.value, newstype.value)
    debugger
    try {
        const res = await http.post('/11_30/EJia/EJiaAutoNews', {
            UserName: username.value,
            PassWord: password.value,
            StartDate: new Date(range.value[0]).toISOString().slice(0, 10),
            EndDate: new Date(range.value[1]).toISOString().slice(0, 10),
            NewsType: newstype.value
        }, { timeout: 0 });
        if (res.data.code === 0) {
            message.success('新闻阅读成功');
        } else {
            message.error(res.data.message || '新闻阅读失败');
        }
    } catch {
        message.error('请求异常，链接后台服务失败');
    }
    finally {
        show.value = false
    }
}
</script>
<style scoped>
.news-wrapper {
  height: 100%;
  /* 占满屏幕 */
  width: 100%;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  /* 可选，增加背景 */
}</style>