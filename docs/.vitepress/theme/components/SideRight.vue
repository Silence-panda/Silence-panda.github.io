<template>
    <!-- =============================右栏：每日一图 / 关于我 / 猜你喜欢 / 专题页============================== -->
    <aside class="side-right">
        <!-- 右上角图标个人、 -->
        <div class="top-icons">
            <a href="#" title="通知"><span class="ico"><svg>
                        <use href="#i-bell" />
                    </svg></span></a>
            <a href="#" title="我"><span class="ico"><svg>
                        <use href="#i-user" />
                    </svg></span></a>
        </div>

        <div>
            <h3 class="side-title">图句</h3>
            <!-- 【图片位 5】-->
            <!-- <div class="ph ph-daily"><span class="ph-label">图句 600×380</span></div> -->
            <img class="ph ph-daily" src="/tu.png"></img>
        </div>

        <div>
            <h3 class="side-title">About Me</h3>
            <!-- 示例数据：换成你的信息 -->
            <ul class="about">
                <li><span class="ico"><svg>
                            <use href="#i-pin" />
                        </svg></span><span>辰墨不沉默</span></li>
                <li><span class="ico"><svg>
                            <use href="#i-pin" />
                        </svg></span><span>河南·洛阳</span></li>
                <li><span class="ico"><svg>
                            <use href="#i-brief" />
                        </svg></span><span>软件工程·本科</span></li>
                <li><span class="ico"><svg>
                            <use href="#i-shield" />
                        </svg></span><span>河南科技大学·西苑</span></li>
                <li><span class="ico"><svg>
                            <use href="#i-shield" />
                        </svg></span><span>河南科技大学科技创新协会电子组</span></li>
            </ul>
        </div>

        <div>
            <h3 class="side-title">列表链接</h3>
            <ul class="links">
                <li><a href="https://ucnp1dns75zd.feishu.cn/wiki/MYXiwXbPwiPIFUkx5eXc4rk2nIa?fromScene=spaceOverview" target="bank">
                    <span>社团飞书知识库链接</span></a></li>
                <li><a href="https://github.com/Silence-panda/technology-weekly/blob/main/README.md" target="bank">
                    <span>每周科技新闻</span></a></li>
                <li><a href="https://ucnp1dns75zd.feishu.cn/wiki/CGuCwsXWLixQ72kMbxCc9TOznQb?fromScene=spaceOverview" target="bank">
                    <span>k230使用</span></a></li>
                <!-- <li><a href="#"><span>循迹巡逻小车制作记录</span></a></li> -->
                <li><a href="/notes/github.io网站搭建记录.html">
                    <span>github.io搭建博客记录</span></a></li>
            </ul>
        </div>

        <div>
            <h3 class="side-title">专题页</h3>
            <div class="topics">
                <!-- 【图片位 6】专题缩略图 ×4：建议 540×170，真图替换这四个 a 的背景 -->
                <a class="topic ph-t1" href="/projects/"><span class="topic-name">嵌入式</span></a>
                <a class="topic ph-t2" href="/projects/"><span class="topic-name">软件</span></a>
                <a class="topic ph-t3" href="/notes/"><span class="topic-name">笔记</span></a>
                <a class="topic ph-t4" href="/Essays/"><span class="topic-name">随笔</span></a>
            </div>
        </div>

    </aside>
</template>
<script>

</script>
<style scoped>

</style>