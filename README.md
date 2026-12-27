# zzlltt · 四个小工具

单词练习 **WordDrill**、「刻度之间」游标卡尺简笔画、生物练习 **BioDrill** 与文言精练 **SinoDrill** 的官网。

进入站点默认是「单词练习」，顶部导航条可以切到「刻度之间」「生物练习」和「文言精练」。

- 单词练习（站点根目录）：<https://zzlltt.xyz/> → 应用在 <https://wordrill.zzlltt.xyz/>；
  网页版已到 v2.0.0-rc5，安卓 APK 在
  <https://gitee.com/MTeaCase/worddrill/releases/tag/v2.0.0-rc5>，旧版入口
  <https://wordrill.zzlltt.xyz/legacy/>
- 刻度之间：<https://zzlltt.xyz/ybkc/> → 应用在 <https://ybkc.zzlltt.xyz/>
- 生物练习：<https://zzlltt.xyz/bio/> → 应用在 <https://bio.zzlltt.xyz/>，安卓 APK 在
  <https://gitee.com/zzlltt1/bio-drill-release/releases/tag/1.0.0>
- 文言精练：<https://zzlltt.xyz/sino/> → 应用在 <https://sinodrill.zzlltt.xyz/>，
  安卓 APK 在 <https://gitee.com/MTeaCase/SinoDrill/releases>，源码在
  <https://github.com/MTeaCase/SinoDrill>

纯静态站点：原生 HTML / CSS / JS，没有构建步骤，没有运行时依赖，直接由 GitHub Pages 托管。

## 目录

```
.
├── index.html               # 单词练习官网（站点默认页）
├── ybkc/index.html          # 刻度之间官网
├── bio/index.html           # 生物练习官网
├── sino/index.html          # 文言精练官网
├── worddrill/index.html     # 旧地址跳转：/worddrill/ → /
├── 404.html                 # 自定义 404（绝对路径，只在站点根目录生效）
├── assets/
│   ├── css/site.css         # 全站样式（无衬线、整屏段落、响应式）
│   ├── js/site.js           # 顶栏、入场、模式切换、灯箱、视差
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
- 四个工具共用一套组件（`.section`、`.bank-card`、`.cta` 等），靠 `body.type-wd` / `body.type-yb` / `body.type-bio` / `body.type-sino` 换主色。

## 本地预览

```bash
python -m http.server 8137
# 打开 http://127.0.0.1:8137/
```

## 部署

仓库 Settings → Pages → Source 选 **Deploy from a branch**，分支 `main`、目录 `/ (root)`。
推送到 `main` 后一两分钟即可访问。

### 自定义域名

站点已经绑定 `zzlltt.xyz`：

- DNS 根域名的 A 记录指向 GitHub Pages（`185.199.108.153` / `109` / `110` / `111`）。
- 仓库根目录的 `CNAME` 内容为 `zzlltt.xyz`。
- Pages 设置里已启用 Enforce HTTPS；`speakerc.github.io` 会 301 跳到 `zzlltt.xyz`。

还想支持 `www.zzlltt.xyz` 的话，在 DNS 加一条 CNAME 指向 `speakerc.github.io` 即可。
注意：`wordrill.zzlltt.xyz`、`ybkc.zzlltt.xyz`、`bio.zzlltt.xyz` 与 `sinodrill.zzlltt.xyz`
目前各自指向应用仓库，不受这个站点影响。

## 内容维护

- 截图来自四个工具的真实界面（桌面 1440 宽、手机 390 宽），更新界面后重新截一次，
  文件名保持不变就不用改 HTML：
  - `wd2-home.png`、`wd2-home-mobile.png`：练习首页（桌面 1440、手机 780）
  - `wd2-flashcard-front.png`、`wd2-flashcard-back.png`：闪卡正反面（手机 780）
  - `wd2-feedback.png`、`wd2-review-mobile.png`：答题反馈（桌面 1440）与手机复习页
  - `wd2-report.png`、`wd2-library.png`、`wd2-mine.png`：学习报告、词库、我的
  - `caliper-sheet-01.png`、`-005.png`、`-002.png`：三种分度的样张
  - `caliper-sheet-answer.png`：答案版样张
  - `bio-home.png`、`bio-home-mobile.png`：生物练习首页（桌面 1440、手机 390）
  - `assets/files/bio-bank-*.json`：三套题库的下载副本（仓库原件在 biodrill-web 的 `assets/assets/banks`）
  - `sino-home.png`、`sino-quiz-mobile.png`、`sino-answer-mobile.png`、`sino-stats.png`、`sino-reading.png`：文言精练的首页、手机答题、答题反馈、统计与错题、课文精读
  - `sino-etymology.png`：文言精练字源图谱（手机 780 宽）
- OG 图（`assets/img/og-*.png`）为 1200 × 630，用于分享卡片。
- 文字内容的事实来源：
  [worddrill-web](https://github.com/SpeakerC/worddrill-web)、
  [vernier-caliper](https://github.com/SpeakerC/vernier-caliper) 与
  [biodrill-web](https://github.com/SpeakerC/biodrill-web)（题库 JSON 在其
  `assets/assets/banks` 目录下）、
  [SinoDrill](https://github.com/MTeaCase/SinoDrill)（数据包、Schema 与设计令牌都在仓库里）与
  [worddrill-v2](https://github.com/MTeaCase/worddrill-v2)（安卓 2.0 源码）。

## 许可

页面代码随本站仓库公开。四个工具的许可各自以其仓库为准：
单词练习与文言精练为 GPLv3；刻度之间与生物练习暂未声明开源许可。
