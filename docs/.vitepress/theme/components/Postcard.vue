<template>
  <a
    class="post"
    :href="post.url"
    :target="post.external ? '_blank' : undefined"
    :rel="post.external ? 'noopener noreferrer' : undefined"
  >
    <header class="post-head">
      <!-- 【图片位 3】作者头像 -->
      <img class="ph-avatar-sm" src="/avatar.png" alt="头像" />
      <div class="post-author">
        <span class="name">{{ post.author || '辰墨' }}</span>
        <span class="time">{{ post.date }}</span>
      </div>
    </header>

    <h2 class="post-title">{{ post.title }}</h2>
    <p class="post-excerpt">{{ post.description }}</p>

    <!-- 【图片位 4】文章配图，有图才显示 -->
    <div v-if="post.cover" class="post-cover-wrap">
      <img class="post-cover" :src="post.cover" :alt="post.title" />
    </div>

    <footer class="post-meta">
      <span class="meta-item post-cat"><span class="ico"><svg><use href="#i-bookmark" /></svg></span><span>{{ post.category }}</span></span>
      <span class="meta-item"><span class="ico"><svg><use href="#i-pin" /></svg></span><span>{{ post.section }}</span></span>
    </footer>
  </a>
</template>

<script setup>
defineProps({
  post: { type: Object, required: true }
})
</script>
