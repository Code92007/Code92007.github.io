# Wannafly · 好奇心的传送门

认真做题，也认真玩。收录 Code92007 的 14 个小站，分为 XCPC 做题、XCPC 统计和灵感与娱乐三个区。

**访问地址：[code92007.github.io](https://code92007.github.io/)**

## 页面功能

- 彩色 SVG 图标与原创首页插画，无需加载图标或字体 CDN。
- 按分类筛选，支持名称、描述、标签、关键词和网址搜索。
- 收藏保存在当前浏览器，支持同源多标签页同步。
- 奶白底与浅绿色点缀，固定浅色主题，不跟随系统切换。
- 随机探索一个小站；所有站点在新标签页打开。
- 支持手机、平板和桌面，键盘焦点、跳转链接与减少动态效果偏好。
- 按 `/` 聚焦搜索，按 `Esc` 清空搜索，再按一次移出输入框。
- 禁用 JavaScript 时，14 个小站仍然可以直接访问。

## 本地预览

无需安装依赖或构建。在当前目录启动任意静态文件服务器，例如：

```sh
python3 -m http.server 4173
```

然后打开 `http://localhost:4173`。

## 修改小站

直接编辑 `index.html` 中相应的 `.site-card`：

- `href`：网站地址；`h3`：网站名称；`.card-description`：简介。
- `.tag`：标签；`data-keywords`：额外搜索词。
- `data-id`：收藏使用的唯一标识；`data-category`：`practice` / `stats` / `fun`。
- 图标使用页面顶部的 SVG symbol；配色类可选 `mint`、`purple`、`blue`、`orange`、`pink`、`yellow`。

新增或移除站点时，同步修改筛选按钮计数、页面文案和分类的 `data-visible` 初始值。

样式在 `styles.css`，交互在 `app.js`。本项目不使用追踪、服务端接口或第三方在线资源。

## 部署

GitHub Pages 从 `main` 分支根目录发布，提交后自动更新。`.nojekyll` 表示按普通静态文件发布。

如需后续改用 Wannafly 子域名，在配置 DNS 和 GitHub Pages 自定义域名后，同步更新 `index.html` 中的 canonical 与 `og:url`。

## 图标

部分线性图标来自 Lucide / Feather，许可见 `THIRD_PARTY_NOTICES.txt`。纸飞机标识、首页插画、小羊和西瓜图标为本页面绘制。
