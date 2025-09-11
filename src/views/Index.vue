<template>
  <div class="container">
    <RouterLink v-for="item in boxes" :key="item.name" :to="{ name: item.name }" class="box">
      <!-- 封面图区域 -->
      <div class="img" :style="{ backgroundImage: `url(${item.cover})` }">
        <div class="overlay">
          <span v-if="item.tag" class="tag">{{ item.tag }}</span>
        </div>
      </div>
      <!-- 标题 -->
      <div class="title">{{ item.title }}</div>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

// 示例数据，cover 可替换为真实图片 URL，tag 可选
const boxes = [
  { title: '修改域控密码', name: 'change-password', cover: 'https://picsum.photos/250/140?random=1', tag: '新' },
  { title: 'E+新闻', name: 'ejia-news', cover: 'https://picsum.photos/250/140?random=5', tag: '新' },
  { title: '中间表通用查询', name: 'generalquery', cover: 'https://picsum.photos/250/140?random=6' },
  { title: '中间表通用管理', name: 'generalqueryoperation', cover: 'https://picsum.photos/250/140?random=7' },
]
</script>

<style>
/* 容器 flex 布局 */
.container {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: flex-start;
  padding: 16px 0;
}

/* 盒子样式 */
.box {
  flex: 1 1 calc(25% - 16px);
  max-width: 250px;
  min-width: 180px;
  background-color: #ffffff;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.box:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

/* 图片区域 */
.img {
  width: 100%;
  height: 140px;
  background-size: cover;
  background-position: center;
  position: relative;
}

/* 悬浮遮罩 */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent);
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 6px;
}

.box:hover .overlay {
  opacity: 1;
}

/* 标签样式 */
.tag {
  background-color: rgba(255, 69, 0, 0.9);
  color: #fff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
}

/* 标题区域 */
.title {
  font-size: 16px;
  padding: 8px;
  color: #333;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 响应式布局 */
@media (max-width: 1024px) {
  .box {
    flex: 1 1 calc(50% - 16px);
  }
}

@media (max-width: 600px) {
  .box {
    flex: 1 1 100%;
  }
}
</style>
