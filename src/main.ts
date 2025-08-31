import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createDiscreteApi } from 'naive-ui'; // 用于通知/弹窗等

const app = createApp(App)

// 如果想用全局组件，也可以这样注册：
import naive from 'naive-ui';
app.use(naive);

// 如果需要全局调用消息通知、弹窗
const { message, notification, dialog } = createDiscreteApi(['message', 'notification', 'dialog']);
app.config.globalProperties.$message = message;
app.config.globalProperties.$notification = notification;
app.config.globalProperties.$dialog = dialog;

app.use(router)

app.mount('#app')
