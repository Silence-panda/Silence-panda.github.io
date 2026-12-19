<template>
  <div class="home-card">
    <!-- 图标符号定义，必须渲染在页面里，其他组件的 <use> 才能引用到 -->
    <Icons />

    <div class="layout">
      <!-- 左栏 -->
      <SideLeft />

      <!-- 中栏 -->
      <main class="main">
        <section class="hero">
          <!-- 【图片位 1】封面图 -->
          <!-- <div class="ph ph-hero"><span class="ph-label">封面图 1200×420</span></div> -->
          <img class="ph ph-hero" src="/work.png"></img>
          <h1 class="hero-title">辰墨</h1>
          <!-- 【图片位 2】头像 -->
          <!-- <div class="ph ph-avatar"><span class="ph-label"></span></div> -->
          <img class="ph ph-avatar" src="/avatar.png"></img>
        </section>

        <div class="filter">
          <div class="chips">
            <button class="chip" :class="{ active: current === 'all' }" @click="current = 'all'">全部</button>
            <button class="chip" :class="{ active: current === 'embedded' }" @click="current = 'embedded'">嵌入式</button>
            <button class="chip" :class="{ active: current === 'java' }" @click="current = 'java'">Java</button>
            <button class="chip" :class="{ active: current === 'note' }" @click="current = 'note'">408</button>
            <button class="chip" :class="{ active: current === 'life' }" @click="current = 'life'">随笔</button>
          </div>
          <span class="slogan">写代码，画板子，打游戏😊😊😊。</span>
        </div>

        <PostCard v-for="post in filteredPosts" :key="post.title" :post="post" />
      </main>

      <!-- 右栏 -->
      <SideRight />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Icons from './Icons.vue'
import SideLeft from './SideLeft.vue'
import SideRight from './SideRight.vue'
import PostCard from './Postcard.vue'

const current = ref('all')

// 示例数据，之后换成 createContentLoader 读真实笔记
const posts = [
  {
    title: 'K230 部署 YOLOv8 踩坑记录',
    excerpt: '板子到手第一件事就是把 YOLOv8 跑起来，结果模型转换、量化、推理各踩一个坑……',
    time: '2 个月前',
    cat: 'embedded',
    tag: '嵌入式',
    views: 399,
    comments: 2,
    image: true
  },
  {
    title: 'Vue3 + Spring Boot 模块化单体项目结构',
    excerpt: '做完两个学期的课程项目之后，我把前后端的目录约定固定了下来……',
    time: '3 个月前',
    cat: 'java',
    tag: 'Java',
    views: 268,
    comments: 0,
    image: false
  },
  {
    title: '408 操作系统：死锁的四个必要条件',
    excerpt: '互斥、请求与保持、不可剥夺、循环等待。考试常考的是如何破坏其中一个条件……',
    time: '5 个月前',
    cat: 'note',
    tag: '408',
    views: 152,
    comments: 1,
    image: false
  }
]

const filteredPosts = computed(() =>
  current.value === 'all' ? posts : posts.filter(p => p.cat === current.value)
)
</script>
