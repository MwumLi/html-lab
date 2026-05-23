# HTML Lab

交互式前端实验与原型展示 — 小实验，大乐趣。推送即部署。

[English](README.md)

## 快速开始

```bash
npm install
npm run build    # 生成首页
npm run dev      # 本地开发服务器，自动刷新
```

浏览器打开 `index.html` 预览首页，或使用 `npm run dev` 实时预览（文件变化自动重建并刷新）。

## 添加 Demo

1. 在 `demos/` 下创建文件夹，名称使用小写 + 连字符（如 `demos/my-demo/`）
2. 添加 `index.html` — 这是唯一必须的文件
3. 可选：在文件夹内添加附属文件（`style.css`、`script.js`、图片等）
4. 可选：添加 `_meta.json` 提供更丰富的元数据（标题、描述、标签）
5. 可选：在 `index.html` `<head>` 中写 `<meta name="description">` 和 `<meta name="tags">` 作为兜底
6. 推送到 `main` — CI 自动构建并部署

### 最简示例

只需一个文件夹加一个 `index.html`，首页会使用文件夹名作为标题。

### 带元数据

`demos/canvas-particles/_meta.json`：
```json
{
  "title": "Canvas Particles",
  "description": "使用 HTML5 Canvas API 的交互式粒子系统",
  "tags": ["canvas", "animation", "interactive"]
}
```

所有字段均可选，缺失字段由 HTML meta 标签或文件夹名兜底。

### 元数据优先级

| 来源 | 标题 (Title) | 描述 (Description) | 标签 (Tags) |
|---|---|---|---|
| `_meta.json` | 优先级 1 | 优先级 1 | 优先级 1 |
| HTML `<title>` / `<meta>` 标签 | 优先级 2 | 优先级 2 | 优先级 2 |
| 文件夹名 (slug) | 优先级 3（连字符转空格 + 首字母大写） | — | — |

## Demo 规范

- 文件夹名 = slug（小写，连字符分隔）
- 每个文件夹必须包含 `index.html`
- demo 内的资源引用使用相对路径
- 所有 demo 文件放在同一文件夹内，不嵌套子目录

## 部署

### GitHub Pages

推送到 `main` → GitHub Actions 构建首页 → 部署到 GitHub Pages。

首次配置：repo Settings → Pages → Source → 选择 "GitHub Actions"

### GitLab Pages

推送到 `main` → GitLab CI 构建首页 → 部署到 GitLab Pages。

无需额外配置，`.gitlab-ci.yml` 中的 `pages` job 自动处理。

## 项目结构

```
html-lab/
├── demos/           # 所有 demo 存放于此
│   └── <slug>/      # 一个文件夹代表一个 demo
│       ├── index.html
│       ├── _meta.json  (可选)
│       └── ...         (可选附属文件)
├── scripts/
│   ├── generate-homepage.js   # 首页生成脚本
│   └── dev.js                 # 本地开发服务器
├── .github/workflows/deploy.yml   # GitHub Actions
├── .gitlab-ci.yml                  # GitLab CI
├── package.json
└── README.md / README_zh.md
```

仓库根目录的 `index.html` 和 `style.css` 是构建时生成的，不会提交到 git。

## 许可证

MIT