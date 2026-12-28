# th-rental-law 專案交接

## 目標與使用情境

- **產品名稱**：TH Rental Law & Utility（中文：泰國租屋押金與水電費率檢核）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="TH"`（Thailand）
- **版本狀態**：`v001 · Beta`（`version.js` 为 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）
- **目標客群與場景**：在泰國租屋的外籍人士與在地租客，簽約前檢核房東要求的押金＋預付租金是否超過 สคบ. (OCPB) 上限、核對房東自訂電費（常見 ฿7–8/度）相較 MEA/PEA 官方累進電價＋Ft＋7% VAT 的溢收金額，以及退租點交時依 6 項檢核保護押金。

## 公開發布規格與待辦（GH 單線發布解耦）

- **狀態**：**已完成本機開發、全套自動化驗收與乾淨本機 `git commit`，待「GH 發布員」統一單線建倉（`peterkuo/th-rental-law`）、推送 `main`、啟用 GitHub Pages（`https://peterkuo.github.io/th-rental-law/`）與投遞 `directory-queue`（附註 `data-region="TH"` 與 `Beta` 標記）。**
- **公開目錄屬性**：`data-region="TH"`、`Beta` 標記、18 語系顯示名稱已備妥於 `tools/directory-names.json`。
- **英文 About 建議**：`Thailand OCPB rental deposit cap, MEA/PEA electricity markup detector, and move-out checklist (offline).`
- **Website 欄**：`https://peterkuo.github.io/th-rental-law/`

## 法規常數與功能摘要（2025–2026）

- **OCPB 住宅租賃契約規則**：
  - **B.E. 2568（現行，2025-09-04 生效）**：適用持有 **≥ 3 戶**住宅出租業者；押金＋預付租金合計上限 **3 個月**；無損壞 **7 個工作日**退還押金，有損壞附明細最遲 **14 天**；禁止水電加價高於 MEA/PEA/MWA/PWA 官方費率；提前解約需滿租期 50% 並於 **30 天**前書面通知。
  - **B.E. 2562（2019–2025 舊制，可於「？」切換）**：適用 **≥ 5 戶**業者；押金上限 1 個月＋預付租金上限 1 個月（合計 2 個月）。
- **MEA / PEA 官方住宅電價＋ERC Ft**：
  - Type 1.2（>5A 電錶，預設）：0–150 度 `3.2484`、151–400 度 `4.2218`、>400 度 `4.4217` THB/kWh，月服務費 `24.62` THB。
  - Type 1.1（≤5A 電錶）：7 段累進費率，月服務費 `8.19` THB。
  - ERC Ft 週期（可於「？」切換）：2026 年 1–4 月 `0.0972`（預設）、2026 中後期 `0.1623`、2025 週期 `0.3672` THB/kWh，皆另加 **7% VAT**。

## 檔案分工、資料保存與離線／雙導流機制

- `calc.js`：純函數計算模組（OCPB 規則檢核、MEA/PEA 階梯電價與溢收計算、6 項退租清單 ID）。
- `locales.js`：`[th, en]` 完整翻譯與主語系回退規則（非 `th`/`en` 一律回退 `en`）。
- `app.js` / `index.html` / `style.css`：響應式介面、SVG 勾選與比例條、無障礙與 `tabular-nums`、`localStorage`（鍵 `th-rental-law.state` / `th-rental-law.language`，含損毀容錯）。
- **雙導流按鈕**：`#moreApps` 固定指向 `https://peterkuo.github.io/webApps/` 並只放「？」彈窗底部；`#share` 依 R053 放「？」彈窗頂端；`#feedback` 指向 `https://peterkuo.github.io/webApps/feedback/?app=th-rental-law&v=...&lang=...`。
- `offline.html`：由 `tools/prepare-preview.mjs` 產出零 CDN 單檔，內嵌完整 MIT LICENSE 與 `v001`，保留 `#moreApps` 與 `#feedback` 白名單連結。

## 本機預覽、測試與驗收結果

- `node tools/icons.mjs`：已產生 `icons/app-180.png`、`192.png`、`512.png`。
- `node tools/prepare-preview.mjs`：確認 `v001` 並產出 `offline.html`。
- `node --test tools/verify.mjs`：全數通過（含核心計算單元測試、`[th, en]` 回退、18 語 `directory-names.json`、`data-region="TH"`、`offline.html` 白名單、SW 一致性、孤兒控件檢核）。
- `node ..\webapp-kit\tools\stability-lint.mjs th-rental-law --strict`：0 error(s), 0 warn(s) PASS。
- `node ..\webapp-kit\tools\stability-smoke.mjs th-rental-law`：5/5 gates PASS（clean-load、corrupt-storage、3 viewports zero overflow、offline-mode、rapid-clicks）。

## 已知限制與下一步

- 目前為 `Beta` 試作版，UI 支援 `[th, en]` 雙語；轉正移除 `Beta` 標記前，須補齊全 18 語系 UI 並通過 5 角色黑盒假人驗貨（`PERSONA-QA.md`）。
- 實機尚未在 iOS Safari / Android Chrome 上實測（僅完成本機無頭 Chromium/Edge 5 關煙霧測試）。
- 下一步：由「GH 發布員」單線建立 GitHub Repo、推送 `main`、啟用 Pages 與同步 `webApps` 公開目錄。

- 2026-12-27 (v001): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## 2026-12-28 · v001 Beta · TH 首發前修繕（待獨立複驗與 GH 發布員）

- 修正 kwh 滑桿截斷與鍵盤步進。輸入 1000、1010、2000，左右鍵一次應只移動 10 並回原值。
- 語言選單移至說明，修正手機安全區、欄寬與桌機配置。年度資料見 calc.js 的 LAW_META，依 UTC+7 判斷複查日期，到期顯示黃條並保留試算。
- verify 與 regression 共 23 項通過，嚴格 lint 0 錯誤 0 警告，smoke 8/8。Edge 桌機 1280×800、手機 390×844 模擬與操作截圖評審 2.1 得 94/100，零 P0／P1。R203 見下。
- R105、R110、R099、R053、R203 通過。選戶數後輸入押金即算。2.01 加 1 顯示 3.01，超額 0.01。豁免戶依約提醒。P2 年度電費括號可再改善換行。
- 保留原始 docs/REVIEW.md 作為早期設計紀錄。維持雙語 Beta、公開名稱 18 語，僅本機交付，待同一提交獨立通過後由 GH 發布員處理。
