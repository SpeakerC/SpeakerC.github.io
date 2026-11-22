# zzlltt · 两个小工具

单词练习 **WordDrill** 与「刻度之间」游标卡尺简笔画的官网。

- 首页：<https://speakerc.github.io/>
- 单词练习：<https://speakerc.github.io/worddrill/> → 应用在 <https://wordrill.zzlltt.xyz/>
- 刻度之间：<https://speakerc.github.io/ybkc/> → 应用在 <https://ybkc.zzlltt.xyz/>

纯静态站点：原生 HTML / CSS / JS，没有构建步骤，没有运行时依赖，直接由 GitHub Pages 托管。

## 目录

```
.
├── index.html               # 首页：两个工具的介绍与入口
├── worddrill/index.html     # 单词练习官网
├── ybkc/index.html          # 刻度之间官网
├── 404.html                 # 自定义 404（使用绝对路径，只在站点根目录生效）
├── assets/
│   ├── css/site.css         # 共用样式（浅色 / 深色、响应式）
│   ├── js/site.js           # 顶栏、滚动入场、截图灯箱
│   ├── img/                 # 截图、OG 图、favicon
│   └── files/               # 可下载的示例 PDF
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

工具的内页使用相对路径（`../assets/...`），因此整个站点也可以原样放到任意子路径下。
`404.html` 例外，它需要绝对路径才能在任意不存在的 URL 上正常加载资源。

## 本地预览

不需要安装任何东西，起一个静态服务器即可：

```bash
python -m http.server 8137
# 打开 http://127.0.0.1:8137/
```

## 部署

仓库 Settings → Pages → Source 选 **Deploy from a branch**，分支 `main`、目录 `/ (root)`。
推送到 `main` 后一两分钟即可访问。

### 绑定自定义域名

目前站点在 `speakerc.github.io`。如果想用 `zzlltt.xyz` 作为主域名：

1. 在 DNS 服务商给根域名 `zzlltt.xyz` 添加 A 记录：
   `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   （`www` 再加一条 CNAME 指向 `speakerc.github.io`）。
2. 仓库根目录新增 `CNAME` 文件，内容为 `zzlltt.xyz`。
3. Settings → Pages → Custom domain 填入 `zzlltt.xyz`，等证书签发后勾选 Enforce HTTPS。

绑定之后站内相对链接不需要改；`404.html` 的绝对路径也依然有效。
注意：`wordrill.zzlltt.xyz` 与 `ybkc.zzlltt.xyz` 目前分别指向两个应用仓库，不受这个站点影响。

## 内容维护

- 截图来自两个工具的真实界面（1440 宽桌面端、390 宽手机端），更新界面后重新截一次即可，
  文件名保持不变就不用改 HTML。
- 首页 OG 图（`assets/img/og-*.png`）为 1200 × 630，用于分享卡片。
- 文字内容的事实来源：
  [worddrill-web](https://github.com/SpeakerC/worddrill-web) 与
  [vernier-caliper](https://github.com/SpeakerC/vernier-caliper) 的 README。

## 许可

页面代码随本站仓库公开。两个工具各自的许可以其仓库为准：
单词练习为 GPLv3；刻度之间暂未声明开源许可。
