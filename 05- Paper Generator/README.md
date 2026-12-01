# 作業五：期末專題論文（Overleaf / LaTeX，5 頁 IEEE 格式）

期末專題 **AirGuard AI**（AI 空氣品質出門顧問）的論文版本。用 Overleaf 撰寫成 IEEE 會議雙欄格式，篇幅 5 頁。

> **AirGuard AI: A Guideline-Grounded, Tool-Augmented LLM Agent for Personalized Outdoor-Activity Decisions Using Taiwan's Open Air-Quality Data**
>
> AirGuard AI：以官方健康準則為依據之工具增強型 LLM 代理人——基於臺灣空品開放資料的個人化戶外活動決策

## 論文結構（依課堂 A2Z 大綱）

| 章節 | 內容 |
|------|------|
| Abstract | Attention Getter → But → Cure → Development → Experiments → Findings |
| I. Introduction | 動機與公開數據、問題陳述、主要貢獻 |
| II. Related Work | LLM 空品系統、抑制幻覺、預報與個人化、運動與暴露的領域證據、比較表、研究缺口 |
| III. Proposed Scheme | 領域需求、八模組系統架構、形式化判定模型與五項命題、演算法（Pseudocode）與流程圖 |
| IV. Evaluation | 30 題情境、四組比較系統、評估指標、虛構細節壓力測試、真實事件重播、研究假設 |
| V. Limitations | 預報缺口、空間代表性、解析錯誤、隱私 |
| VI. Conclusion | 結論與未來工作 |

## 資料夾結構

```
05- Paper Generator/
├── AirGuard_AI_產出/        # 上次繳交：提案解析 PDF、資訊圖表、預期貢獻 PDF、論文中文版 docx
├── iceib/                   # ICEIB 會議格式（Engineering Proceedings / MDPI，英文，8 頁）
│   ├── AirGuard_ICEIB.pdf   # 最終 PDF（以 ICEIB 官方 Word 範本製作）
│   ├── AirGuard_ICEIB.docx  # Word 原始檔
│   └── latex/               # 同內容的 MDPI 官方 LaTeX 版（備用）
├── en/                      # 英文版（Overleaf 預設 pdfLaTeX 即可編譯）
│   ├── main.tex
│   └── figures/             # 架構圖、流程圖（英文）
└── zh/                      # 中文版（需 XeLaTeX）
    ├── main.tex
    └── figures/             # 架構圖、流程圖（中文）
```

## 如何在 Overleaf 編譯

1. 把 `en/`（或 `zh/`）資料夾裡的 `main.tex` 與 `figures/` 一起壓成 zip。
2. Overleaf → **New Project → Upload Project**，上傳 zip。
3. 中文版需在設定中把 **Compiler** 改為 **XeLaTeX**；英文版用預設的 pdfLaTeX 即可。
4. 按 **Recompile** 產生 PDF。

## 相關連結

- 專題程式碼：[shibu0805/School_Final_Project](https://github.com/shibu0805/School_Final_Project)
