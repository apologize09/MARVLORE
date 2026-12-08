# Mobile Phase 2 · 回归冒烟清单

断点源：`dist/breakpoints.js` + `layout.css` `:root`（`--bp-phone:760` / `--bp-compact:520` / `--bp-desktop:761`）。

## 自动

```bash
cd marvlore-website-main
npm test
npm run check
```

覆盖：token 连贯性、pointer.css 挂载、Contact fine-pointer 门控、Explore 手机 morph 更早结束、主 CSS 不用 700–780 近邻魔法断点。

## 手工 · 窄屏（375 / 390 / 430）

| ID | 检查 |
|---|---|
| M1 | `document.documentElement.scrollWidth <= innerWidth` |
| M2 | 菜单全宽可开/关；条目完整 |
| M3 | Services 单列可读；点按切换预览（非 sticky hover） |
| M4 | Contact 单列；邮件/电话完整；Copy Email |
| M5 | Hero 标题可换行；主卡可点 |
| M6 | About 文案/数字不被环完全遮挡 |
| M7 | Explore 墙在 sticky 内排完 |
| M8 | 粗指针：点击后无残留 hover 抬升/放大 |

## 手工 · 桌面（≥761，建议 1440）

| ID | 检查 |
|---|---|
| D1 | Hero 圆柱 / 标题入场与现网一致 |
| D2 | Services 悬停预览 + 自动轮播 |
| D3 | Contact 悬停字切换仍可用 |
| D4 | Work 卡片 fine-pointer 倾斜仍可用 |
| D5 | Explore 桌面 morph 行程未缩短 |

## 指针约定

- 增强悬停：仅 `(hover: hover) and (pointer: fine)`
- 触控命中：关键 chrome ≥ `--hit-min`（44px）
- JS 先例：`work-interactions.js` / Services `onPointerEnter` 已跟 `FINE_POINTER_MQ`
