# Phase 1：35 支門動畫實作進度總覽

線上總覽：[GitHub #63](https://github.com/moojing/re-canvas-door-swing/issues/63)；本文件為 repo 內的對照版本。

更新日期：2026-12-04。這是 runtime 實作追蹤，不是門分類資料的副本。
原始選單依 2026-08-25 匯出的 35 支影片、20 個分類；分類與影片仍由 sibling `re-door-gallery` 管理。

## 目前進度

2026-12-04：紅木門與時鐘塔 Enter／Leave（#37）已發布 assets `0.1.0-beta.4`／library `0.2.0-beta.6`，包含 PR #93 門把與運鏡修正。19 個 CDN 素材 HTTP／CORS／SHA256 通過，registry tarball SHA1 與候選一致；latest 不變。網站版本 pin 由 [PR #94](https://github.com/moojing/re-canvas-door-swing/pull/94) 交付，部署成功及 Project 同步後關閉 #37。下列較早日期段落為歷史驗證紀錄。

本頁以下本機實作段落是當時的驗證紀錄。2026-11-15 Stage1作者工作台、手機構圖覆寫與第一人稱適配補正的正式交付狀態，請以[PR #86](https://github.com/moojing/re-canvas-door-swing/pull/86)為準；未包含npm發布，8／35來源數不變。

2026-11-15 第一人稱穿門補正（本機未提交／未合併／未發布）：鐵窗Enter在直式尾段曾因
安全構圖持續追蹤旋轉門板而露出背面。共用renderer現在於靠近／等待／微開保護末端
固定完整world-space補償，之後保留原始前進與視線，不繞到門的另一側。
143core＋2素材＋4數值基準、16package、21相關browser、lint／build及獨立審查通過。
視覺回歸保留desktop全圖與portrait保護階段舊oracle；portrait後段改以新物理／真材質回歸
及完整新phase sheet記錄，不宣稱歷史直式後段像素不變，也不重錄舊PNG。
來源數8／35不變；#31／#58／#63／#72保持Open／In Progress。
[校準紀錄](era-animation-calibration-2026-10-05.md)、[平板尾段](images/iron-window-enter-tablet-first-person-2026-11-15.png)。

2026-11-15 [#72](https://github.com/moojing/re-canvas-door-swing/issues/72) Stage1 作者工作台已本機實作，
位於 `feat/ticket-72-camera-authoring-stage1`，未提交／未合併／未發布。
提供目前 preset 的開場／靠近後門高、鏡頭停留／前進速度與共同開門前等待；
原片比例1280×800校準視窗及裝置比較、方向隔離的頁面草稿、Reset／Restore與錯誤保留有效預覽。
普通預覽及production不顯示作者控制；不新增鏡頭模板、方向共用或保存／匯出。
獨立審查已修正表面投影深度與草稿可變性，另驗證直式草稿構圖快取。
141 core＋2素材＋4基準檢查、16package、67完整browser、43視覺／素材基準、lint／build通過；
42張基準分鏡未更新。最後補正鏡頭草稿改變後的直式構圖快取失效；
修正後7項作者控制／裝置比較回歸、lint及16項package重跑通過，獨立複查核准。
額外sample獨立tsc仍有3項既有錯誤（animationId narrowing與React inert型別），未擴大修改。
Stage2已合併，Stage3仍待做；8／35來源已合併／發布、27待實作及各分類狀態不變。
詳見[Stage1決策與操作語意](camera-path-stage1-decisions-2026-11-15.md)。

2026-11-17：#37 下通風紅木門本機初版，分支 `feat/ticket-37-redwood-louver-door`，
基於 main `6f4885e`。只新增這支來源的 Enter／Leave，兩段不重複計數。
既有 8/35 合併／發布數維持不變；本片已經使用者確認，仍待合併及資產／library 發布。
GitHub CLI 未登入，尚未同步 #37 Source Doors、#63 對應列及 Project；不得視為已同步或結案。

2026-11-13 架構工作（交付狀態以對應 PR 為準，套件尚未發布）：[#72](https://github.com/moojing/re-canvas-door-swing/issues/72)
先抽離 Stage2 內部 `cameraPath`，將位置／視線 tracks、驗證、取樣與重新計時整理到獨立模組。
沿用現有插值與共同 phase anchors；preset/set ID、去回路徑與公開 state 不變。
基於已保存的舊版回歸基準驗證，未更新任何 baseline。Stage1 編輯介面與 Stage3
模板、方向共用／覆寫及儲存／匯出仍待做；來源數量與分類狀態不變。
驗證：14 組原始 profile 逐筆資料一致；133 core＋2 assets、4 基準檢查、16 package、
65＋43 browser、lint／build 通過。42 張基準分鏡未更新；獨立審查無待修正事項。

2026-11-12 直式鏡頭修正：交付見 [PR #83](https://github.com/moojing/re-canvas-door-swing/pull/83)，
合併狀態以 PR 為準，套件尚未發布。直式容器以靠近及微開停頓全段的安全距離，
決定固定鏡頭後退量，開場保留較小的門與原本前進位移。移除逐幀追逐畫面邊界及
passage 前突然解除補償造成的縮放反轉／雙門衝刺。未修改 preset、set、聲音或淡出。
已檢查 12 個現行 preset 的手機靠近／固定閉門構圖，另檢查 2 個舊黃門；
雙門增加尾段畫面變化回歸，全部閉門靠近／微開停頓仍保留左右邊界。
12 項相關瀏覽器測試、128 core＋2 local-assets、lint 及 build 通過；來源交付數量不變。

| 範圍 | 數量 | 說明 |
| --- | ---: | --- |
| 原選單已合併 main | 10 / 35 | 紅木門 PR #89、時鐘塔 PR #91 已合併；Enter／Leave只算一支。 |
| 已合併／待發布 | 0 / 35 | 已合併的10支來源均已發布。 |
| 原選單已發布 beta | 10 / 35 | library0.2.0-beta.6/assets0.1.0-beta.4；套件與CDN已驗證，網站版本pin見 PR #94。 |
| 尚待實作 | 25 | 35支扣除10支已合併。 |
| 選單外相容性 preset | 1 支門 | 黃色 A02 S5 已退出 catalog／random，舊 ID 保留；不取代 S9。 |

「已合併」表示 main 已有該影片對應的完整 preset、runtime 素材與 renderer 支援，
不代表所有正反向穿越均已精確校準，或現有音效是原片音軌。
目前 catalog 的16個 presets 包含10支基礎門與6個 Leave 變體；原選單10支已合併，10支均已發布。Leave 不增加來源數。
第05支由 [PR #65](https://github.com/moojing/re-canvas-door-swing/pull/65) 合併；第24支由 [PR #66](https://github.com/moojing/re-canvas-door-swing/pull/66) 合併。新版已發布 npm beta；網站部署見 PR #69。
本表不將分類 ticket 的 Done／In Progress 直接套到分類內所有影片。

## 35 支逐支清單

| 編號 | 原片識別 | 分類 ticket | 實作狀態 | Runtime preset | 剩餘工作 |
| --- | --- | --- | --- | --- | --- |
| 01 | `1-1/a01/a01-s1鐵門.mp4` | [#30](https://github.com/moojing/re-canvas-door-swing/issues/30) | 已實作 | `biohazard-1996-a01-iron-door` | 年代／反向穿越後續 QA 見 [#58](https://github.com/moojing/re-canvas-door-swing/issues/58)。 2026-10-24構圖校準交付見 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79)；已隨 library beta.6 發布；網站部署待 PR #94，詳見最新校準紀錄。 |
| 02 | `1-2/a01/a01單門-無把手.mp4` | [#30](https://github.com/moojing/re-canvas-door-swing/issues/30) | 已實作 | `biohazard-1998-a01-no-handle-door` | 年代／反向穿越後續 QA 見 [#58](https://github.com/moojing/re-canvas-door-swing/issues/58)。 2026-10-24構圖校準交付見 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79)；已隨 library beta.6 發布；網站部署待 PR #94，詳見最新校準紀錄。 |
| 03 | `1-3/a01/a01-s2停車場門.mp4` | [#30](https://github.com/moojing/re-canvas-door-swing/issues/30) | 已實作 | `biohazard-1999-a01-parking-door` | 開場77%→靠近裁切構圖校準：交付見 [PR #71](https://github.com/moojing/re-canvas-door-swing/pull/71)，合併／發布以 PR 與 npm 為準（library beta.4）；其他來源 QA 見 #58。 2026-10-24構圖校準交付見 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79)；已隨 library beta.6 發布；網站部署待 PR #94，詳見最新校準紀錄。 |
| 04 | `1-1/a02/a02-s9紅十字門開門狂奔.mp4` | [#31](https://github.com/moojing/re-canvas-door-swing/issues/31) | [PR #74](https://github.com/moojing/re-canvas-door-swing/pull/74) 已合併／beta 已發布 | `biohazard-1996-a02-red-cross-running-door` | GIF 複核後縮至4.64秒、提前通過；持續加速，金色水平把手。assets beta.3／library beta.5 已發布，CDN圖片驗證通過；精細來源及音軌QA見 #58；S5 不計此來源。 |
| 05 | `1-2/a03/a03-s2目字門.mp4` | [#31](https://github.com/moojing/re-canvas-door-swing/issues/31) | 已合併／beta 已發布 | `biohazard-1998-a03-grid-knob-door`（另有 Leave） | 素材與 library 已發布；去回精細時序及原音軌仍為近似。 2026-10-24構圖校準交付見 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79)；已隨 library beta.6 發布；網站部署待 PR #94，詳見最新校準紀錄。 |
| 06 | `1-3/a02/a02-s1 鐵窗門.mp4` | [#31](https://github.com/moojing/re-canvas-door-swing/issues/31) | [PR #74](https://github.com/moojing/re-canvas-door-swing/pull/74) 已合併／beta 已發布 | `biohazard-1999-a02-iron-window-door`（另有 Leave） | 第一段左側旋鈕、逆時鐘180°、向右內推；第二段右側旋鈕、順時鐘180°、向左外拉。分別4.8／5.28秒。2026-10-20 修正 Enter／Leave 旋鈕至各自凸起直框中央（距邊4%），移除門名及切換按鈕副標題，由 PR #74 合併；assets beta.3／library beta.5 已發布，CDN圖片驗證通過；精細來源及原音QA仍追蹤於 #58。  2026-11-15第一人稱直式尾段補正交付見[PR #86](https://github.com/moojing/re-canvas-door-swing/pull/86)，已合併並隨 library beta.6 發布；網站部署待 PR #94，來源QA仍待做。 |
| 07 | `1-1/a03/a03-s2紅十字門.mp4` | [#32](https://github.com/moojing/re-canvas-door-swing/issues/32) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 08 | `1-1/a03/a03-s4紅花紋門.mp4` | [#32](https://github.com/moojing/re-canvas-door-swing/issues/32) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 09 | `1-3/a07/a12-s1鐵門.mp4` | [#32](https://github.com/moojing/re-canvas-door-swing/issues/32) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 10 | `1-3/a03/a03-s1目鐵門.mp4` | [#33](https://github.com/moojing/re-canvas-door-swing/issues/33) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 11 | `1-3/a03/a03-s2鐵門.mp4` | [#33](https://github.com/moojing/re-canvas-door-swing/issues/33) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 12 | `1-1/a06/a05-s4黃目字門.mp4` | [#34](https://github.com/moojing/re-canvas-door-swing/issues/34) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 13 | `1-2/a05/05-s1通風鐵門.mp4` | [#35](https://github.com/moojing/re-canvas-door-swing/issues/35) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 14 | `1-2/a08/a08-s1自動旋轉門把.mp4` | [#36](https://github.com/moojing/re-canvas-door-swing/issues/36) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 15 | `1-2/a11/a11-s1重型水門.mp4` | [#36](https://github.com/moojing/re-canvas-door-swing/issues/36) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 16 | `1-3/a04/a04-s1圓環把手.mp4` | [#36](https://github.com/moojing/re-canvas-door-swing/issues/36) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 17 | `1-1/b02/b02-s3方塊門.mp4` | [#37](https://github.com/moojing/re-canvas-door-swing/issues/37) | 已合併／beta 已發布（含最新校準） | `biohazard-1996-b02-blue-panel-double-door` | [PR #77](https://github.com/moojing/re-canvas-door-swing/pull/77) 的同步微開停頓、約1秒前推與1.2秒黑幕（總長6.9秒），以及 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79) 的構圖及僅左把手轉動修正，均已隨 library beta.6 發布。網站部署待 PR #94；來源／方向／原音精細 QA 見 #58。 |
| 18 | `1-2/b04/b04-s2下通風紅木門.mp4` | [#37](https://github.com/moojing/re-canvas-door-swing/issues/37) | 已合併／beta 已發布 | `biohazard-1998-b04-redwood-louver-door` / `-leave` | assets beta.4／library beta.6 已發布；Enter／Leave與目前素材均包含，時鐘塔含 PR #93 修正。來源／原音精細QA另追蹤 #58。 |
| 19 | `1-3/b03/b03-s3時鐘塔大門.mp4` | [#37](https://github.com/moojing/re-canvas-door-swing/issues/37) | 已合併／beta 已發布 | `biohazard-1999-b03-clocktower-door`、`…-leave` | assets beta.4／library beta.6 已發布；Enter／Leave與目前素材均包含，時鐘塔含 PR #93 修正。來源／原音精細QA另追蹤 #58。 |
| 20 | `1-1/b03/b03-s1 曲線門.mp4` | [#38](https://github.com/moojing/re-canvas-door-swing/issues/38) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 21 | `1-3/b02/b02-s1窗木門.mp4` | [#38](https://github.com/moojing/re-canvas-door-swing/issues/38) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 22 | `1-1/b04/b04-s2 田字門.mp4` | [#39](https://github.com/moojing/re-canvas-door-swing/issues/39) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 23 | `1-1/b01/b01-s1鐵門.mp4` | [#40](https://github.com/moojing/re-canvas-door-swing/issues/40) | 待實作 | — | 可沿用鉸鏈基礎；新增本片素材與所需硬體／動畫，完成驗證。 |
| 24 | `1-1/b07/b07-s1雙門自動門.mp4` | [#41](https://github.com/moojing/re-canvas-door-swing/issues/41) | 已合併／beta 已發布 | `biohazard-1996-b07-automatic-sliding-door`（另有 Leave） | [PR #66](https://github.com/moojing/re-canvas-door-swing/pull/66) 已合併；素材／library 已發布；已套用 Kyodon CC0 自動門音效及黑畫面尾聲淡出；閉門80%構圖校準見 [PR #68](https://github.com/moojing/re-canvas-door-swing/pull/68)，合併狀態以 PR 為準；原音軌及去回精細 QA 仍為近似。 2026-10-24構圖校準交付見 [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79)；已隨 library beta.6 發布；網站部署待 PR #94，詳見最新校準紀錄。 |
| 25 | `1-2/b07/b07-s1大電梯門.mp4` | [#41](https://github.com/moojing/re-canvas-door-swing/issues/41) | 待實作 | — | 新增中分滑動支援、本片素材與時間軸；只做門體轉場。 |
| 26 | `1-3/b06/b06-s1處理廠電梯門.mp4` | [#41](https://github.com/moojing/re-canvas-door-swing/issues/41) | 待實作 | — | 新增中分滑動支援、本片素材與時間軸；只做門體轉場。 |
| 27 | `1-2/b05/b05-s1纜車門1.mp4` | [#42](https://github.com/moojing/re-canvas-door-swing/issues/42) | 待實作 | — | 新增中分滑動支援、本片素材與時間軸；只做門體轉場。 |
| 28 | `1-2/b05/b05-s1纜車門2.mp4` | [#42](https://github.com/moojing/re-canvas-door-swing/issues/42) | 待實作 | — | 新增中分滑動支援、本片素材與時間軸；只做門體轉場。 |
| 29 | `1-2/b08/b08-s1列車門.mp4` | [#43](https://github.com/moojing/re-canvas-door-swing/issues/43) | 待實作 | — | 新增中分滑動支援、本片素材與時間軸；只做門體轉場。 |
| 30 | `1-2/a09/a09-列車門.mp4` | [#44](https://github.com/moojing/re-canvas-door-swing/issues/44) | 待實作 | — | 新增單扇水平滑動支援、本片素材及配件，再校準／驗證。 |
| 31 | `1-3/a08/a08-s1電車門.mp4` | [#45](https://github.com/moojing/re-canvas-door-swing/issues/45) | 待實作 | — | 新增單扇水平滑動支援、本片素材及配件，再校準／驗證。 |
| 32 | `1-3/a08/a08-s2電車車廂門.mp4` | [#46](https://github.com/moojing/re-canvas-door-swing/issues/46) | 待實作 | — | 新增單扇水平滑動支援、本片素材及配件，再校準／驗證。 |
| 33 | `1-2/a10/a10-s1實驗室.mp4` | [#47](https://github.com/moojing/re-canvas-door-swing/issues/47) | 待實作 | — | 新增垂直位移支援、本片素材／操作件，再校準／驗證。 |
| 34 | `1-2/b10/b10-s1下水道閘門.mp4` | [#48](https://github.com/moojing/re-canvas-door-swing/issues/48) | 待實作 | — | 新增垂直位移支援、本片素材／操作件，再校準／驗證。 |
| 35 | `1-2/a02/a02窄雙扇門公車門.mp4` | [#49](https://github.com/moojing/re-canvas-door-swing/issues/49) | 待實作 | — | 新增折疊壓縮幾何與動畫、本片素材，再校準／驗證。 |

## 選單外實作與共用工作

- `1-1/a02/a02-s5黃目字門.mp4`：舊 Enter／Leave ID 保留相容性，但已退出本機 catalog／random；之前誤做的黃色代表門已由第05支1998目字門取代，不取代第04支S9。
- 鐵門另有 `biohazard-1996-a01-iron-door-leave`；變體不新增原選單完成數。
- [#58 年代動畫與方向 QA](https://github.com/moojing/re-canvas-door-swing/issues/58)：共用 animation sets 已合併；完整方向／來源 QA 仍未結案；本次交付雙門鏡頭與聲音修正。
- [#29 最終 catalog／發布驗證](https://github.com/moojing/re-canvas-door-swing/issues/29)：目前 catalog 基礎已完成，35 支全部完成後的完整驗證仍待執行。

## 建議下一步

第24支 B07 S1 中分滑動與音效收尾已由 [PR #66](https://github.com/moojing/re-canvas-door-swing/pull/66) 合併；素材／library 已發布，網站已部署；接續去回精細 QA。
下一個尚未實作的種類可選第30支單扇水平滑動（#44）、第33支垂直位移（#47）或第35支折疊雙門（#49）。同分類電梯門可沿用滑動機制，但需各自素材與來源校準。

## 更新規則

每新增或校準一支門，同步更新此總覽的「實作狀態、Runtime preset、剩餘工作」、
對應分類 ticket 的 Source Doors，以及 Project 分類狀態。
僅本機完成時寫「本機完成／待合併」，不要寫已發布。
新增 Leave 變體、共用把手或 renderer 支援，不會自動完成另一支影片。
原選單調整必須先在 gallery 確認，再更新 runtime backlog。


## 回連與完成檢查

20 張分類票 #30–#49 及共用工程票 #24–#29、#58 均有回連到 #63。
`AGENTS.md` 已要求實作、校準、合併或發布時同步總覽、此文件、分類票及看板。
目前是雙向參照與更新規則，沒有自動同步機制；結案前必須核對相應影片列。


## B07 sound-tail update — 2026-10-11
B07 S1 Enter/Leave now hold black with continuing Kyodon sound after picture fade: picture black5.00s, full-volume sound to5.25s, linear400ms audio fade ending5.65s. Source1.64s–end maps to timeline3.35–5.65s at approximately1x. Shared set and preview timing edits carry the audio fade; Reset/replay restore volume. This is an authored sound arrangement, not original source audio.

Fresh verification:88 core +2 local asset tests,16 package tests,2 focused browser tests covering both traversals and catalog/full-screen controls; lint/build pass (3 existing Fast Refresh warnings). Local/pending merge and publication; counts remain5 merged +1 local. #41 remains In Progress with the two elevator sources pending.


## B07 delivery review — 2026-10-11

[PR #66](https://github.com/moojing/re-canvas-door-swing/pull/66) delivers B07 S1 Enter/Leave, reusable
center-split leaf displacement, generated material and Kyodon sound with the
5.00–5.65s black/audio tail. PR state is authoritative for merge status; this
record does not claim pending work is merged or published. Delivery branch is
`feat/ticket-41-b07-delivery`; the original implementation branch is preserved.
Category #41 has two elevator sources pending; #28 retains single-slide,
vertical and folding scope. Original35 counts remain5 merged +1 local until
merge is verified. Assets and library publication are separate follow-up work.


## B07 verified merge — 2026-10-11

[PR #66](https://github.com/moojing/re-canvas-door-swing/pull/66) merged after
user confirmation of reviewed head `74ebad7680d0aa8e8328d2b73a8b9c2d06fefb13`.
Merge commit: `2fd3959ab544d234740871825e6f3eec8a6aceb1`.
Independent reviewer found no actionable findings. Verification:88 core +2 local
assets,16 package,41 browser tests; lint/build pass with3 existing lint warnings.
B07 counts as one of the original35 sources; Leave adds no source count.
Current count:6 merged,0 local-only,29 pending. #41 remains In Progress for
its two elevator sources; #28/#29/#58 and #63 remain open for their broader scope.
No assets/library publication occurred; source timing/reverse-face/original audio
limits remain as documented. Earlier local/pending entries above are history.


## B07 publication preparation — 2026-10-13

Release candidate: `retro-horror-door-assets@0.1.0-beta.2` and `retro-horror-door@0.2.0-beta.3`. Site deployment is updated to build the exact new library version after publication. This includes the merged B07 Enter/Leave, Kyodon sound tail and81% closed framing, plus the selected1998 grid door assets. Source count stays6/35. Package publication and live deployment must be verified before marking these delivered; currently npm authentication is unavailable.


## Verified npm publication — 2026-10-14

Assets0.1.0-beta.2 and library0.2.0-beta.3 are available in npm under beta (latest unchanged). Registry-installed beta sample build passed and contains B07 Enter/Leave, grid material and Kyodon sound. B07 CDN texture/audio match local SHA-256. Fresh89 core +2 assets,16 package,12 beta-build tests and lint passed; candidate full browser41 passed. Website delivery: [PR #69](https://github.com/moojing/re-canvas-door-swing/pull/69); verify its deployment workflow/live site before marking website delivery complete. Source count stays6/35.


## Verified live website - 2026-10-14

[Deployment run38529523310](https://github.com/moojing/re-canvas-door-swing/actions/runs/38529523310) succeeded and Pages built gh-pages commit8bae41c815ff64f6b84ffcc1cc645a905ca16a24. The live site serves index-CrU3nOp3.js from the registry-installed beta.3 build. B07 catalog card, CDN texture/Kyodon audio and Enter/Leave playback were verified on https://muji.dev/re-canvas-door-swing/; actual closed rendering measured80.6% height, sound fades to zero and Reset restores playback.6/35 beta-published,29 pending; source-fidelity QA remains open.

## Parking calibration publication - 2026-10-14

Library0.2.0-beta.4 is available under npm beta (latest unchanged), reusing assets0.1.0-beta.2. Registry-installed beta sample build passed. Parking initial framing is approximately77%, with500ms hold and approach into the unchanged cropped closed wait. Fresh89 core +2 assets,16 package,12 beta-build and42 browser tests passed; lint passed with3 existing warnings. Independent review found no actionable findings. Merge/live delivery is tracked by [PR #71](https://github.com/moojing/re-canvas-door-swing/pull/71) and its deployment workflow.6/35 source count unchanged; fine source QA remains open.


## 2026-10-20：S9／鐵窗門已合併，尚未發布

[PR #74](https://github.com/moojing/re-canvas-door-swing/pull/74) 已合併為
`da51bce47dbc340cccd0e94c07558e00940b86da`，審查 head 為
`ebde93b5db09b355307a6296cb9fe94e17249713`。獨立 reviewer A 發現旋鈕邊距的
package 測試仍要求舊常數；另一位 fixer B 修正後，A 核准最終版本。
93 core＋2素材、16 package、46 browser、lint 及 library/sample build 通過；
3個既有 Fast Refresh 及 bundle size warnings 保留。

本次新增2支原選單來源，原選單8/35已合併、6/35已發布、27支待實作。
原始 MP4 已可在 sibling gallery 本機取得；材質、完整時序及原音軌仍為近似。
#31、#26、#29、#58、#63 保持開啟／In Progress，尚有素材發布、CDN pin、
library 發布與來源 QA；未自動發布。Gallery PR #10 的來源文字仍獨立待合併。


## S9／鐵窗發布準備 — 2026-10-20

Release candidate：assets `0.1.0-beta.3`、library `0.2.0-beta.5`，包含已合併的 S9 狂奔門與鐵窗門（含 Leave）。新素材先發布並驗證 jsDelivr，再發布內嵌新版 CDN URL 的 library；網站部署版本同步準備更新。assets 已發布；16個 CDN 素材均為HTTP200、CORS允許跨域且SHA-256與本機一致。library 發布請求已成功送出，npm仍在處理，尚待registry安裝驗證與網站部署；原選單仍8/35已合併、6/35完成套件發布驗證、27支待實作。

## S9／鐵窗 npm 與 CDN 發布驗證 — 2026-10-20

assets `0.1.0-beta.3`、library `0.2.0-beta.5` 已發布於 npm beta，registry雜湊與發布tarball一致。16個唯一CDN素材全部HTTP200、CORS `*`，SHA-256與本機一致，包括S9紅十字門與鐵窗門的新圖片。從registry隔離安裝beta.5的sample建置通過，實際瀏覽器載入新版CDN圖片，S9播放到100%且音效正常載入。

驗證：93 core＋2本機素材、16 package、12 beta-build、46 browser tests通過，lint及library/sample build通過（保留既有warnings）。更新beta-build的素材版本檢查前，beta.3 fixture確實使舊檢查失敗；同步版本後12項全部通過。獨立release及增量審查均無需修正事項。

原選單8/35已合併且beta已發布，27支待實作，Leave不增加來源數。網站部署版本更新見 [PR #76](https://github.com/moojing/re-canvas-door-swing/pull/76)，網站驗證另行記錄；精細來源／方向／原音QA仍由#58追蹤。


## Blue double verified calibration merge — 2026-10-20

[PR #77](https://github.com/moojing/re-canvas-door-swing/pull/77) merged as `20ff5e3cade84f6304589e167355f80eb48e6b3e` after read-only independent reviewer approval of head `171473dcccf4622bd1f884faa4bdc728fb6c5b51`. No actionable final findings or unresolved inline comments remained. [Gallery PR #11](https://github.com/moojing/re-door-gallery/pull/11) merged source observations as `af4c8563bb10ed36b5a555189ce199d4b8350719`.

The blue preset and1996 hinge-double fallback now preserve4500–4700ms micro-open pause, give1s camera advance4700–5700ms, fade5500–5700ms and hold fully black5700–6900ms before completion. Source observations and authored pacing remain distinct.

Fresh95core＋2local-assets,16package,46browser tests pass; lint and library/sample build pass with existing warnings. Gallery check passes113doors/stills/GIFs (ignored local videos/frames absent in isolated reference worktree). No new package was published: beta.5/live site retain the prior released curve. Counts stay8/35 merged/published,27pending; this is a calibration of an existing source. #37 staysOpen/In Progress for its two remaining sources; #27/#29/#58/#63 retain their broader implementation, release and QA scope.

## 2026-10-24 closed-framing calibration — local, unpublished

The6 existing selected sources (rows01/02/03/05/17/24) plus retired Yellow compatibility presets receive camera framing adjustments on `fix/framing-alignment`. No source is newly implemented; original counts remain8/35 merged/published,27pending. The new calibration is not merged/published and does not reset previously delivered base implementations. Current main's S9/window presets and Blue6.9s authored tail are preserved. See the latest calibration record for fitted values, renderer evidence and final checks. #63 and category Source Doors/Project are synchronized separately with the same local status; no issue is closed by this work.

Validation for this local calibration:112 core＋2assets,16package,47browser,lint/build passed with existing warnings; independent review approved. Online #30/#31/#37/#41/#58/#63 and Project states verified; categories retain their existing implementation/QA states. Gallery check retains the existing12332/12428 frame inventory blocker. No new implementation/release count is claimed.


## 2026-10-24 Blue handle and catalog GIF follow-up — local, unpublished

Blue B02 S3 now turns only the left handle; the closed right leaf and both faces of its handle remain stationary. An optional reusable right-handle track preserves shared-handle behavior for profiles that omit it. The accepted6.90s door/camera/sound timeline remains unchanged. All8 catalog cards now link to their matching gallery selection GIF in a new tab; mapping stays sample-only and no source media is packaged.

Validation:113 core＋2local-assets,16package,48browser tests,lint and library/sample build pass with existing warnings. A browser pixel regression failed before the fix (211 changed right-half pixels) and passes afterward with zero changed right-half pixels while the left handle moves, including after Reset. Independent review approved. Changes remain local on `fix/framing-alignment`, unmerged/unpublished;8/35 merged/published and27pending unchanged. #37/#58/#63 and Project status synchronized/verified without closing wider work.


## 2026-10-24 delivery request

User requested commit/review/merge. The local-only sections above are historical snapshots; this batch is delivered through [PR #79](https://github.com/moojing/re-canvas-door-swing/pull/79) into `main`. Verify its platform merge state for delivery status. Package publication and live deployment remain separate and are not performed by this PR. No original source count changes;8/35 existing sources and27pending remain. Online #30/#31/#37/#41/#58/#63 will record the verified merge outcome while retaining their wider category/QA scope.

## 2026-11-05 S9 / iron-window MP4 calibration

`fix/pr10-mp4-calibration`, based on main46c7c57, refines the three existing S9/iron-window sets using [gallery PR #10](https://github.com/moojing/re-door-gallery/pull/10) and the original local MP4s. It adjusts S9 middle framing; iron-window per-direction approach/closed framing, micro-opening and passage; and smooths Enter camera velocity. The23 source-time approach samples cover the excessive startup motion. Preset IDs, hardware/knob directions, source sound crops and unrelated sets remain; approximate sound starts follow the revised opening phases.

See the latest `era-animation-calibration-2026-10-05.md` section for fitted values, evidence, regression coverage and remaining source uncertainty. Code delivery is tracked by [PR #80](https://github.com/moojing/re-canvas-door-swing/pull/80); its platform state is authoritative for merge status. Package publication is separate and is not performed by this change. Source completion remains8/35 merged/published,27pending; no new Leave source count. #31/#26/#29/#58/#63 retain their wider QA/release scope and Project entries stay In Progress.

Independent review approved the velocity-continuous path and measured initial approach. Full validation of the real gallery material tree still has the existing12332/12428 frame inventory mismatch; reference-worktree published records/assets are checked with missing ignored sources explicitly skipped.

## 2026-11-11 shared device comparison and portrait framing delivery

[PR #82](https://github.com/moojing/re-canvas-door-swing/pull/82) adds same-page desktop/tablet/phone comparison with synchronized Play/Reset/seek, traversal selection and one audio stream. The shared renderer preserves portrait left/right door edges through approach, closed waits and micro-open holds, then releases protection for passage. Vertical-only authored crop does not disable horizontal protection; original horizontal crop remains exempt. Fixed preset/set tracks, source assets and source completion counts are unchanged.

Implementation checks cover126core＋2local-assets,16package and63browser tests, including21 approach samples plus wait/micro-hold landmarks for all11 closed-door presets/traversals, paused resize and sound. Lint/build retain existing warnings; the optional standalone sample TypeScript check retains three baseline errors. Fresh pre-merge verification and independent review are recorded in the PR; its platform state determines merge delivery.

No package publication is included. Pages remains pinned to published library beta.5, so the renderer correction requires a later npm release/pin update. #29/#58/#63 retain their wider release/source-QA scope and In Progress status; no selected source or category is newly completed by this shared presentation change.

## 2026-11-15 全門第一人稱檢查（來源視覺QA仍未結案）

補查12個現行＋2個舊黃門相容性preset、三裝置42視圖、5931個未全黑取樣。
14個audit tests確認實際renderer保留作者視線、保護末端後不再新增追門／繞門；
不能把這個測試結果當成14個來源視覺驗收通過。
已直接查看8支已實作原MP4與舊黃門原MP4，hash匹配；先前由門邊／把手投影推定目字門／
停車場原片確定露背的判斷已撤回。目字門雙方向、無把手Enter、舊黃門Enter仍有厚邊／
把手／尾段構圖來源擬合差異；幾何側別候選不等於原片換面或額外orbit。
詳見[完整檢查與限制](first-person-door-audit-2026-11-15.md)。此輪僅新增檢查／報告，
未再改profile或renderer；本機未提交／未合併／未發布。#58／#63／#72保持In Progress，8／35不變。

### 2026-11-15 作者手機構圖補充

#72 工作台定位已確認為作者與AI溝通畫面的工具：草稿重整清除，不要求保存、匯出、設定檔版本管理或模板；Enter／Leave仍獨立。新增本機手機專用開場／靠近後門高及水平／垂直取景偏移，留空繼承共用設定，時序與速度共用。依預覽邏輯短邊≤600px套用（含橫向），Desktop／Tablet／Reference維持共用值。詳見 `docs/superpowers/specs/2026-11-15-phone-camera-framing-design.md`。此為未提交／未合併／未發布的工作台變更，不新增來源完成數，仍為8/35；原片吻合度未因此全部結案。

### Stage1 交付前驗證

145core＋2local-assets＋4數值／資產oracle、16package、85完整browser、43視覺／素材回歸及lint／build通過。另驗證Pages實際使用的beta.5建置，修正新作者API被靜態匯入而造成的missing-export錯誤：作者panel／helper僅在DEV calibration動態載入，正式網站維持原已發布beta.5及CDN素材邊界。source／beta.5 build與32項sample node tests通過；邊界修正後受影響browser重跑記錄見[PR #86](https://github.com/moojing/re-canvas-door-swing/pull/86)。沒有新增來源、版本升級、npm發布或全門來源驗收宣告。


## 2026-11-19 時鐘塔大門本機實作

分類 #37、來源第19列；分支 `feat/ticket-37-clocktower-door` 基於 `origin/main` 853d8c1。新增一個來源的 Enter／Leave 完整 preset，不增加兩次來源計數。既有8/35已合併／發布數量不變。
紅木門已另行推送 `feat/ticket-37-redwood-louver-door`（4e47d62），本分支未納入該未合併實作，不能將第18列歷史狀態當成其最新分支進度。

線上待同步：#63第19列、#37 Source Doors 的時鐘塔項目、Project 分類維持 In Progress；只可記為本機／未合併／未發布。`gh auth status` 回報未登入，未更新或聲稱已同步線上票。2026-11-20 使用者已批准目前 Enter／Leave 外觀與硬體位置並授權推送；套件未發布，不能勾選 each source has a released preset。

本機驗證完成：147core＋2assets＋4numeric、16package、3focused browser、lint/build及gallery113筆檢查通過。首頁及全螢幕播放可用；2026-11-20 使用者已視覺批准目前版本；正式released條件仍待套件發布。詳細runtime截圖與限制見最新校準紀錄。

## 2026-11-20 時鐘塔大門視覺批准

使用者對最終每片門約橫向四格的直向長菱形版本表示「可以了，推吧」，批准目前 Enter／Leave 並授權推送。此為本機視覺批准，尚待推送、合併及套件發布；不代表 #37 全部來源已完成。#63／#37／Project 因 gh 未登入仍待同步，8/35已合併／發布來源數不變。

### 2026-11-20 — surface texture lifecycle delivery

[PR #88](https://github.com/moojing/re-canvas-door-swing/pull/88) releases retired door surface maps on preset replacement/unmount and discards stale loads without rendering. Shared handle resources, preset tracks and public APIs are unchanged. This shared engineering fix adds no selected-source completion: counts remain 8/35 merged/published and 27 pending. No category Source Doors or Project completion status changes apply. The PR targets main; merge state is verified online at delivery. No npm publication is included; Pages remains on beta.5 until a later release.

### 2026-11-20 — #37 redwood delivery review

Redwood Enter/Leave is rebased onto main including #86–#88. The remote author branch remains intact; delivery uses `preview/ticket-37-redwood`. This adds one selected source only (row18); clock-tower row19 remains pending. After verified merge the counts become9/35 merged,8/35 published,26unimplemented. Assets must be published and the CDN pin updated before a library release; this delivery does not publish npm or change the beta.5 Pages pin. #37 remains In Progress. Earlier unauthenticated/local-only entries are historical.

## 2026-11-25 時鐘塔整合交付準備

已整合最新main `34aaad5`，保留PR #89紅木門及PR #88貼圖生命週期修正。時鐘塔分支已推送，使用者已批准四格寬長菱形外觀及兩段動作；待PR審查／合併，未發布。前述CLI登入阻擋已解除；歷史8/35計數由紅木門合併後的9/35已合併、8/35已發布、26待實作取代。時鐘塔合併後才增加一支來源，Leave不另計。

時鐘塔交付PR：[#91](https://github.com/moojing/re-canvas-door-swing/pull/91)；兩扇門仍同屬分類票[#37](https://github.com/moojing/re-canvas-door-swing/issues/37)，沒有另拆實作票。圖庫筆記已由[PR #13](https://github.com/moojing/re-door-gallery/pull/13)合併為`51ea6e4`。Project API因CLI缺少`read:project`／`project` scope無法驗證或修改，不宣稱看板已同步。

## 2026-11-29 — clocktower camera and hardware follow-up

Follow-up on merged PR #91: vertically centered smaller/narrower hardware on both
faces; fixed camera orientation and straight forward movement overlapping opening;
stronger speed increase after84% and half-length post-full-open advance. Current
texture, leaf/knob opening phases and other presets are retained. See the latest
calibration section for fitted values and source limits. Delivery follows this
[PR #93](https://github.com/moojing/re-canvas-door-swing/pull/93) platform state; not npm-published, no new selected source. Totals remain
10/35 merged,8/35 published,2awaiting first publication,25not implemented.
#37/#58/#63 and Project retain release/wider-scope status. Existing stash is untouched.
