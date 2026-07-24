# 版本與發布

## 分支

- `main`：隨時可發布的正式版本。
- `feat/*`：非小型功能。
- `fix/*`：錯誤修正。

## 版本

- `0.x.y`：公開上線前。
- Patch：錯字、樣式或功能修正。
- Minor：新區塊、新頁面或相容功能。
- Major：重大資訊架構、品牌或技術改版。

每次正式版本同步更新：

1. `package.json`。
2. `CHANGELOG.md`。
3. Git Tag，例如 `v1.0.0`。
4. GitHub Release。

## 發布

1. 本機執行 `npm test`。
2. 合併至 `main`。
3. GitHub Actions 建置並部署 GitHub Pages。
4. 驗證正式網址、404、Sitemap、社群分享資訊與聯絡入口。

正式上線版本為 `v1.0.0`；目前建置版本從 `v0.1.0` 開始。
