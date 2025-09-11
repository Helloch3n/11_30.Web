<template>
  <div class="forget-wrapper">
    <n-message-provider>
      <div class="forget-container">
        <n-h1 style="text-align: center;">域控服务</n-h1>
        <n-card title="忘记密码" style="max-width: 400px; margin: 50px auto;">
          <n-form :model="form" :rules="rules" ref="formRef" label-placement="left">
            <n-form-item label="用户名" path="username">
              <n-input v-model:value="form.username" placeholder="请输入用户名" />
            </n-form-item>

            <n-form-item label="验证码" path="capcha">
              <n-space>
                <n-input v-model:value="form.capcha" placeholder="请输入验证码" />
                <n-button size="small" @click="getCode" :disabled="sending">
                  {{ sending ? countdown + 's' : '获取验证码' }}
                </n-button>
              </n-space>
            </n-form-item>

            <n-form-item label="新密码" path="newPassword">
              <n-input type="password" v-model:value="form.newPassword" placeholder="请输入新密码" />
            </n-form-item>

            <n-form-item label="确认新密码" path="confirmPassword">
              <n-input type="password" v-model:value="form.confirmPassword" placeholder="请再次输入新密码" />
            </n-form-item>

            <n-form-item>
              <n-space>
                <n-button type="info" @click="submitForm">重置密码</n-button>
                <n-button @click="goChangePassword">返回修改密码</n-button>
              </n-space>
            </n-form-item>
          </n-form>
        </n-card>
      </div>
    </n-message-provider>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { NForm, NFormItem, NInput, NButton, NCard, NSpace, useMessage } from 'naive-ui';
import http from '../utils/http';

const router = useRouter();
const message = useMessage();

const formRef = ref<InstanceType<typeof NForm> | null>(null);
const sending = ref(false);
const countdown = ref(60);

const form = reactive({
  username: '',
  capcha: '',
  newPassword: '',
  confirmPassword: ''
});

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  capcha: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string) => {
        const passwordRegex = /^(?=(.*[A-Z]))(?=(.*[a-z]))(?=(.*[0-9]))(?=(.*[^A-Za-z0-9])).{8,}$/;
        if (!passwordRegex.test(value)) {
          return new Error('密码必须至少8个字符，并且包含大写字母、小写字母、数字和特殊字符中的三类');
        }
        return true;
      },
      trigger: 'blur'
    }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string) => value === form.newPassword,
      message: '两次输入的密码不一致',
      trigger: 'blur'
    }
  ]
};

const getCode = async () => {
  if (!form.username) {
    message.warning('请先输入用户名');
    return;
  }
  sending.value = true;
  countdown.value = 60;

  try {
    await http.post('/AD/Auth/SendCapcha', { username: form.username });
    message.success('验证码已发送');

    const timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) {
        sending.value = false;
        clearInterval(timer);
      }
    }, 1000);
  } catch {
    sending.value = false;
    message.error('发送失败');
  }
};

const submitForm = async () => {
  if (!formRef.value) return;

  formRef.value.validate(async (errors) => {
    if (!errors) {
      try {
        const res = await http.post('/AD/Auth/ChangePasswordByCapcha', {
          username: form.username,
          Capcha: form.capcha,
          newPassword: form.newPassword
        });
        if (res.data.code === 0) {
          message.success('密码修改成功');
        } else {
          message.error(res.data.message || '密码修改失败');
        }
        router.push('/change-password');
      } catch {
        message.error('密码重置失败');
      }
    }
  });
};

const goChangePassword = () => {
  router.push('/change-password');
};
</script>


<style scoped>
.forget-wrapper {
  height: 100%;
  /* 占满屏幕 */
  width: 100%;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
  /* 可选，增加背景 */
}

.forget-container {
  display: flex;
  flex-direction: column;
  /* 上下布局 */
  align-items: center;
}
</style>