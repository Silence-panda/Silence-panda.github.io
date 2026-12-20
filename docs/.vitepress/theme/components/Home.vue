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
          <img class="ph-hero" src="/work.png" alt="页面封面" />
          <div class="hero-caption">
            <h1 class="hero-title">辰墨</h1>
            <span class="hero-sub">Silence panda</span>
          </div>
          <!-- 【图片位 2】头像 -->
          <img class="ph-avatar" src="/avatar.png" alt="头像" />
        </section>

        <div class="filter">
          <div class="chips">
            <button v-for="c in chips" :key="c" class="chip" :class="{ active: current === c }" @click="current = c">{{ c }}</button>
          </div>
          <span class="slogan">写代码，画板子，打游戏😊😊😊。</span>
        </div>

        <PostCard v-for="post in pagedPosts" :key="post.url" :post="post" />

        <div v-if="totalPages > 1" class="pager">
          <button class="pager-btn" :disabled="page === 1" @click="page--">上一页</button>
          <span class="pager-info">{{ page }} / {{ totalPages }}</span>
          <button class="pager-btn" :disabled="page === totalPages" @click="page++">下一页</button>
        </div>
      </main>

      <!-- 右栏 -->
      <SideRight />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Icons from './Icons.vue'
import SideLeft from './SideLeft.vue'
import SideRight from './SideRight.vue'
import PostCard from './Postcard.vue'
import { data as posts } from '../posts.data.ts'

const chips = ['全部', '嵌入式', '软件', '笔记', '随笔']
const current = ref('全部')

const PAGE_SIZE = 5
const page = ref(1)

const filteredPosts = computed(() =>
  current.value === '全部' ? posts : posts.filter((p) => p.category === current.value)
)

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / PAGE_SIZE)))

const pagedPosts = computed(() =>
  filteredPosts.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE)
)

// 切换分类时回到第一页
watch(current, () => { page.value = 1 })
</script>
