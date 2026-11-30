# hbx

使用 Vue 3、TypeScript 和 Vite 构建的个人站点，包含技术栈、项目和学习笔记。

## 本地开发

```bash
npm ci
npm run dev
```

提交前运行 `npm run build`、`npx eslint .` 和 `npx oxlint .`。`npm run lint` 会自动修改文件，使用后请检查差异。

## 添加笔记

1. 在 `src/content/notes/` 新建 `<slug>.md`，用二级、三级标题组织正文；阅读页会据此生成目录。
2. 在 `src/data/notes.ts` 添加同名 `slug` 的元数据，包括标题、日期、分类、标签和摘要。
3. `category` 使用 `src/data/note-categories.ts` 中已有的 `key`；新增分类时同步更新该文件。
4. 如需为未来的关系展示预留关联，可用 `relatedSlugs` 填写其他笔记的 `slug`。

笔记列表会自动汇总标签。分享文章时使用站内生成的 `/note/<slug>` 地址。构建时会为已知页面和笔记生成静态入口，使 GitHub Pages 可以直接打开这些路径。
