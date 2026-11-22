# zzlltt · 两个小工具

单词练习 **WordDrill** 与「刻度之间」游标卡尺简笔画的官网。

进入站点默认是「单词练习」，顶部导航条可以切到「刻度之间」。

- 单词练习（站点根目录）：<https://speakerc.github.io/> → 应用在 <https://wordrill.zzlltt.xyz/>
- 刻度之间：<https://speakerc.github.io/ybkc/> → 应用在 <https://ybkc.zzlltt.xyz/>

纯静态站点：原生 HTML / CSS / JS，没有构建步骤，没有运行时依赖，直接由 GitHub Pages 托管。

## 目录

```
.
├── index.html               # 单词练习官网（站点默认页）
├── ybkc/index.html          # 刻度之间官网
├── worddrill/index.html     # 旧地址跳转：/worddrill/ → /
├── 404.html                 # 自定义 404（绝对路径，只在站点根目录生效）
├── assets/
│   ├── css/site.css         # 全站样式（无衬线、整屏段落、响应式）
│   ├── js/site.js           # 顶栏、入场、五种练法切换、灯箱、视差
│   ├── img/                 # 截图、样张、OG 图、favicon
│   └── files/               # 可下载的示例 PDF
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

工具内页用相对路径（`../assets/...`），整个站点也可以原样放到任意子路径下。
`404.html` 例外，它需要绝对路径才能在任意不存在的 URL 上正常加载资源。

## 设计约定

- 字体：系统无衬线（HarmonyOS Sans / MiSans / PingFang / 微软雅黑），**不使用宋体/衬线**。
- 结构：全幅渐变 hero + 整屏深色段落 + 大圆角媒体面板 + 大留白，参考消费电子官网的节奏。
- 文案：标题短、书面；说明文字尽量口语，写具体的事，不堆形容词。
- 两个工具共用一套组件（`.section`、`.mode-stage`、`.res-card`、`.cta` 等），靠 `body.type-wd` / `body.type-yb` 换主色。

## 本地预览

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

- 截图来自两个工具的真实界面（桌面 1440 宽、手机 390 宽），更新界面后重新截一次，
  文件名保持不变就不用改 HTML：
  - `wd-home.png`、`wd-home-mobile.png`：首页与手机首页
  - `wd-mode-1..5.png`：五种练法（英译汉 / 汉译英 / 默写 / 听音 / 例句填词）
  - `wd-report.png`、`wd-list.png`：学习报告、词表
  - `caliper-sheet-01.png`、`-005.png`、`-002.png`：三种分度的样张
  - `caliper-sheet-answer.png`：答案版样张
- OG 图（`assets/img/og-*.png`）为 1200 × 630，用于分享卡片。
- 文字内容的事实来源：
  [worddrill-web](https://github.com/SpeakerC/worddrill-web) 与
  [vernier-caliper](https://github.com/SpeakerC/vernier-caliper) 的 README。

## 许可

页面代码随本站仓库公开。两个工具各自的许可以其仓库为准：
单词练习为 GPLv3；刻度之间暂未声明开源许可。