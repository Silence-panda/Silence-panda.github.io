<template>
    <!-- ====================左栏：站点名 / 导航 / 统计 / 社交 / 标签==================== -->
    <aside class="side-left">

        <!-- 站点名：示例数据，改成你的名字 -->
        <div class="brand">
            <span class="brand-logo"><span class="ico"><svg>
                        <use href="#i-note" />
                    </svg></span></span>
            <span class="brand-name">Silence</span>
        </div>

        <!-- 导航：链接先写 #，接入 VitePress 后换成真实路径 -->
        <nav class="nav">
            <a class="nav-item active" href="#"><span class="ico"><svg>
                        <use href="#i-home" />
                    </svg></span><span>主页</span></a>
            <a class="nav-item" href="#"><span class="ico"><svg>
                        <use href="#i-note" />
                    </svg></span><span>笔记</span></a>
            <a class="nav-item" href="#"><span class="ico"><svg>
                        <use href="#i-folder" />
                    </svg></span><span>项目</span></a>
            <a class="nav-item" href="#"><span class="ico"><svg>
                        <use href="#i-tag" />
                    </svg></span><span>随笔</span></a>
            <a class="nav-item" href="#"><span class="ico"><svg>
                        <use href="#i-info" />
                    </svg></span><span>关于</span></a>
        </nav>

        <h3 class="side-title">站点统计</h3>
        <!-- 示例数据：换成你的真实数字，或之后用脚本自动统计 -->
        <div class="stats">
            <div class="stat"><span class="stat-label">文章</span><span class="stat-num">18</span></div>
            <div class="stat"><span class="stat-label">分类</span><span class="stat-num">7</span></div>
            <div class="stat"><span class="stat-label">留言</span><span class="stat-num">32</span></div>
            <div class="stat"><span class="stat-label">运营</span><span class="stat-num">529天</span></div>
        </div>

        <h3 class="side-title">Follow Me</h3>
        <div class="follow">
            <a class="follow-btn" href="#" title="GitHub"><span class="ico"><svg>
                        <use href="#i-github" />
                    </svg></span></a>
            <a class="follow-btn" href="#" title="RSS"><span class="ico"><svg>
                        <use href="#i-rss" />
                    </svg></span></a>
            <a class="follow-btn" href="#" title="邮箱"><span class="ico"><svg>
                        <use href="#i-mail" />
                    </svg></span></a>
            <a class="follow-btn" href="#" title="友链"><span class="ico"><svg>
                        <use href="#i-link" />
                    </svg></span></a>
            <a class="follow-btn" href="#" title="收藏"><span class="ico"><svg>
                        <use href="#i-bookmark" />
                    </svg></span></a>
        </div>

        <h3 class="side-title">标签</h3>
        <div class="tags">
            <a class="tag" href="#"><span>嵌入式</span></a>
            <a class="tag" href="#"><span>软件</span></a>
            <a class="tag" href="#"><span>笔记</span></a>
            <a class="tag" href="#"><span>随笔</span></a>
        </div>
    </aside>

</template>

<script>
</script>

<style>
</style>