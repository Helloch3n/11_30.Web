<template>
  <div class="change-wrapper">
    <n-message-provider>
      <div class="change-container">
        <n-h1 style="text-align: center;">域控服务</n-h1>
        <n-card title="修改密码" style="max-width: 400px; margin: 50px auto;">
          <n-form :model="form" :rules="rules" ref="formRef" label-placement="left">
            <n-form-item label="用户名" path="username">
              <n-input v-model:value="form.username" placeholder="请输入用户名" />
            </n-form-item>

            <n-form-item label="旧密码" path="oldPassword">
              <n-input type="password" v-model:value="form.oldPassword" placeholder="请输入旧密码" />
            </n-form-item>

            <n-form-item label="新密码" path="newPassword">
              <n-input type="password" v-model:value="form.newPassword" placeholder="请输入新密码" />
            </n-form-item>

            <n-form-item label="确认新密码" path="confirmPassword">
              <n-input type="password" v-model:value="form.confirmPassword" placeholder="请再次输入新密码" />
            </n-form-item>

            <n-form-item>
              <n-space>
                <n-button type="info" @click="submitForm">修改密码</n-button>
                <n-button @click="goForgetPassword">忘记密码</n-button>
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

const form = reactive({
  username: '',
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
});

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  oldPassword: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }, {
    validator: (rule: any, value: string) => {
      const passwordRegex = /^(?=(.*[A-Z]))(?=(.*[a-z]))(?=(.*[0-9]))(?=(.*[^A-Za-z0-9])).{8,}$/;
      if (!passwordRegex.test(value)) {
        return new Error('密码必须至少8个字符，并且包含大写字母、小写字母、数字和特殊字符中的三类');
      }
      return true;
    },
    trigger: 'blur'
  }],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string) => value === form.newPassword,
      message: '两次输入的密码不一致',
      trigger: 'blur'
    }
  ]
};

const submitForm = async () => {
  if (!formRef.value) return;

  formRef.value.validate(async (errors) => {
    if (!errors) {
      try {
        const res = await http.post('/AD/Auth/ChangePassword', {
          username: form.username,
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        });
        if (res.data.code === 0) {
          message.success('密码修改成功');
        } else {
          message.error(res.data.message || '密码修改失败');
        }
      } catch {
        message.error('请求异常，密码修改失败');
      }
    }
  });
};

const goForgetPassword = () => {
  router.push('/forget-password');
};
</script>


<style scoped>
.change-wrapper {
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

.change-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  /* 上下布局 */
  align-items: center;
}
</style>