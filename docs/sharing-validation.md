# 分享文件驗收紀錄

日期：2026-12-06。

## 這次補了什麼

新增 README、MIT 授權與假文字 demo 的介面預覽圖。README 說明用途、合作流程、準備事項、兩種開始提示詞、demo 試用與修改方式、限制、常見問題及問題回報。

既有 `SKILL.md`、使用指引與四個 demo 程式檔沒有修改。

## 已驗證的內容

- 以 Git 待提交的檔案樹建立 ZIP，再解壓、將資料夾改名為 `mv-co-create`，複製到隔離使用者目錄的 `.agents/skills/mv-co-create`；沒有動到真正使用者的安裝。
- 安裝副本的九個必要檔案與 ZIP 封裝內容逐位元組一致，沒有多包一層資料夾或夾帶 `.git`。
- README、SKILL 與 demo 使用指引的相對連結都能找到目標。demo 的 JS 與 CSS 相依檔案完整，預覽圖為有效 PNG。
- 在隔離副本暫時移除 `demo.js`，檢查能確實報錯；還原後重新檢查通過。
- 從已安裝副本直接以桌面 Chrome 開啟 HTML，確認播放、暫停、重播、拖曳、切案保留進度、循環及鍵盤操作。
- 拖曳到開始、停留、結尾再回到停留，文字透明度依序為 0、1、0、1，確認畫面可隨任意時間重建。
- 1440px 與 375px 沒有橫向溢出；另以一個與四個假提案驗證動態選案。瀏覽器沒有未處理的 JS 例外。
- 對安裝副本執行 skill-creator 的 `quick_validate.py`，結果為 `Skill is valid!`。
- MIT 檔案保留標準英文全文，以公開 GitHub 身分 `TwinkleStars1029` 署名；README 將使用者另帶素材的授權分開說明。

安裝位置與偵測方式參照 [OpenAI 官方 skills 文件](https://learn.chatgpt.com/docs/build-skills)；授權文本參照 [MIT License](https://choosealicense.com/licenses/mit/)。

## 驗證界線

本紀錄驗證候選套件的安裝檔案、連結與 demo 操作，沒有宣稱已在全新 Codex 工作階段測過自動發現或模型的完整製片行為。其他 AI 工具尚未驗證。示例無聲，沒有驗收真實媒體同步或成片匯出。

此變更只新增人用文件、授權與圖片，不改產品架構，沒有架構積木需要更新，也沒有跑無關的 MV 測試。審查採用本環境提供的獨立 agents；指定的 Claude 派工工具在本環境不可用。
