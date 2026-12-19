<template>
  <article class="post">
    <header class="post-head">
      <!-- 【图片位 3】作者头像 -->
      <!-- <div class="ph ph-avatar-sm"><span class="ph-label">头像</span></div> -->
      <img class="ph ph-avatar-sm" src="/avatar.png"></img>
      <div class="post-author">
        <span class="name">{{ post.author || '辰墨' }}</span>
        <span class="time">{{ post.time }}</span>
      </div>
    </header>

    <h2 class="post-title"><a href="#">{{ post.title }}</a></h2>
    <p class="post-excerpt">{{ post.excerpt }}</p>

    <!-- 【图片位 4】文章配图，有图才显示 -->
    <div v-if="post.image" class="ph ph-photo"><span class="ph-label">文章配图 800×450</span></div>

    <footer class="post-meta">
      <span class="meta-item"><span class="ico"><svg><use href="#i-pin" /></svg></span><span>河南省 · 洛阳市</span></span>
      <span class="meta-item"><span class="ico"><svg><use href="#i-bookmark" /></svg></span><span>{{ post.tag }}</span></span>
      <span class="meta-item"><span class="ico"><svg><use href="#i-eye" /></svg></span><span>{{ post.views }} 浏览</span></span>
      <span class="meta-item"><span class="ico"><svg><use href="#i-comment" /></svg></span><span>{{ post.comments }} 评论</span></span>
      <a class="read-btn" href="#">Read</a>
    </footer>
  </article>
</template>

<script setup>
defineProps({
  post: { type: Object, required: true }
})
</script>
