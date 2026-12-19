<template>
    <!-- ====================左栏：名 / 导航 / 统计 / 社交 / 标签==================== -->
    <aside class="side-left">

        <!-- 图标-->
        <div class="brand">
            <span class="brand-logo">
                <span class="ico">
                    <svg>
                        <use href="#i-note" />
                    </svg>
                </span>
            </span>
            <span class="frame-left-shangxia">
                <span class="brand-name">
                    Silence panda
                </span>
                <span class="brand-name">
                    辰墨不沉默
                </span>
            </span>

        </div>

        <!-- 导航：链接，接入VitePress -->
        <nav class="nav">
            <a class="nav-item active" href="#"><span class="ico"><svg>
                        <use href="#i-home" />
                    </svg></span><span>主页</span></a>
            <a class="nav-item" href="/notes/"><span class="ico"><svg>
                        <use href="#i-note" />
                    </svg></span><span>笔记</span></a>
            <a class="nav-item" href="/projects/"><span class="ico"><svg>
                        <use href="#i-folder" />
                    </svg></span><span>项目</span></a>
            <a class="nav-item" href="/Essays/"><span class="ico"><svg>
                        <use href="#i-tag" />
                    </svg></span><span>随笔</span></a>
            <a class="nav-item" href="#"><span class="ico"><svg>
                        <use href="#i-info" />
                    </svg></span><span>关于</span></a>
        </nav>

        <h3 class="side-title">站点统计</h3>
        <div class="stats">
            <div class="stat"><span class="stat-label">文章</span><span class="stat-num">{{ stats.articles }}</span></div>
            <div class="stat"><span class="stat-label">分类</span><span class="stat-num">{{ stats.pages }}</span></div>
            <div class="stat"><span class="stat-label">开源仓库</span><span class="stat-num">{{ stats.repos }}</span></div>
            <div class="stat"><span class="stat-label">运营天数</span><span class="stat-num">{{ days }}天</span></div>
        </div>

        <h3 class="side-title">Follow Me</h3>
        <div class="follow">
            <a class="follow-btn" href="https://github.com/Silence-panda" target="_blank" title="GitHub"><span class="ico"><svg>
                        <use href="#i-github" />
                    </svg></span></a>
            <a class="follow-btn" href="https://gitee.com/silence-panda_0" title="码云"><span class="ico"><svg>
                        <use href="#i-rss" />
                    </svg></span></a>
            <a class="follow-btn" href="mailto:2076545001@qq.com" target="_blank" title="邮箱"><span class="ico"><svg>
                        <use href="#i-mail" />
                    </svg></span></a>
            <a class="follow-btn" href="https://github.com/Silence-panda/technology-weekly/blob/main/README.md" target="_blank" title="每周科技"><span class="ico"><svg>
                        <use href="#i-link" />
                    </svg></span></a>
            <a class="follow-btn" href="/recommends/" title="推荐"><span class="ico"><svg>
                        <use href="#i-bookmark" />
                    </svg></span></a>
        </div>

        <h3 class="side-title">标签</h3>
        <div class="tags">
            <a class="tag" href="#"><span>嵌入式</span></a>
            <a class="tag" href="#"><span>软件</span></a>
            <a class="tag" href="#"><span>笔记</span></a>
            <a class="tag" href="#"><span>随笔</span></a>
            <a class="tag" href="#"><span>竞赛</span></a>
            <a class="tag" href="#"><span>第五人格</span></a>
            <a class="tag" href="#"><span>话痨</span></a>
            <a class="tag" href="#"><span>科技</span></a>
        </div>
    </aside>

</template>

<script setup>
import { inject, computed } from 'vue'
const stats = inject('stats')
const days = computed(() => {
    const start = new Date(stats.createdAt).getTime()
    if (Number.isNaN(start)) return 0
    return Math.floor((Date.now() - start) / 86400000)
})
</script>

<style>
</style>