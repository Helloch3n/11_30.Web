<template>
    <title>使用flex 布局实现B站视频封面</title>
    <div class="container">
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
        <div class="box">我是一个盒子</div>
    </div>
</template>
<script setup lang="ts">
</script>
<style>
/* 首先定义一个容器 */
.container {
    width: 100%;
    height: 100%;
    min-width: 1920px;
    background-color: white;
    /* 开启flex布局 */
    display: flex;
    /* 在给盒子一些间距 */
    gap: 12px;
    /* 给容器一些换行方式 */
    flex-wrap: wrap;
    /* 交叉轴排列方式 */
    align-items: flex-start;
    justify-content: flex-start;
    /* 添加这一行，使得子元素从左到右排列 */
}

/* 给盒子一个样式 */
.box {
    width: 200px;
    height: 150px;
    background-color: lightblue;
    border-radius: 12px;


}

/* 定义内容区样式 */
.img {
    width: 100%;
    height: 135px;
    background-color: gray;
}

.title {
    font-size: 28px;

}
</style>