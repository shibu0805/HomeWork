"""
以「範例_期末報告.pptx」為範本，產生作業四（Car Price）的期末報告投影片

沿用範本的投影片（保留背景、標題樣式），把內容換成車價回歸分析；
圖表由 results.json 與原始資料重新繪製，存放在 report_figs/。

執行：python make_report.py [範本路徑]
      （預設範本為 ~/Downloads/範例_期末報告.pptx；需先執行 analyze.py，另需 matplotlib、python-pptx）
"""

import copy
import json
import sys
import warnings
from pathlib import Path

import matplotlib
import numpy as np
import pandas as pd
from PIL import Image

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from pptx import Presentation  # noqa: E402
from pptx.dml.color import RGBColor  # noqa: E402
from pptx.enum.dml import MSO_LINE_DASH_STYLE  # noqa: E402
from pptx.enum.shapes import MSO_SHAPE  # noqa: E402
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN  # noqa: E402
from pptx.oxml.ns import qn  # noqa: E402
from pptx.util import Inches, Pt  # noqa: E402

import model_lab as lab  # noqa: E402

BASE = Path(__file__).resolve().parent
TEMPLATE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "Downloads" / "範例_期末報告.pptx"
OUT = BASE / "作業四_車價迴歸分析報告.pptx"
FIGS = BASE / "report_figs"
FIGS.mkdir(exist_ok=True)

R = json.loads((BASE / "results.json").read_text(encoding="utf-8"))
CSV = BASE / "data" / "CarPrice_Assignment.csv"
DF = lab.load(CSV)
DATA = lab.Data(DF)
MODELS = R["models"]
BY_KEY = {m["key"]: m for m in MODELS}
SIZES = R["dataset"]["train_sizes"]
FINAL, SMALL = str(SIZES[-1]), str(SIZES[0])
N_TEST = R["dataset"]["n_test"]
RANKED = sorted(MODELS, key=lambda m: m["runs"][FINAL]["test"]["rmse"])
RANKED_SMALL = sorted(MODELS, key=lambda m: m["runs"][SMALL]["test"]["rmse"])

# 範本配色
ORANGE, BROWN, BG = "#F8B323", "#2A1A00", "#F3F3F2"
MODEL_COLOR = {"linear": "#5D4037", "ridge": "#E07B39", "lasso": "#F8B323", "elastic": "#C0392B",
               "sgd": "#8D8D8D", "svr_linear": "#1F4E79", "svr_poly": "#2E9CCA", "svr_rbf": "#6A4C93"}
SHORT = {"linear": "Linear", "ridge": "Ridge", "lasso": "Lasso", "elastic": "ElasticNet", "sgd": "SGD",
         "svr_linear": "SVR-linear", "svr_poly": "SVR-poly", "svr_rbf": "SVR-rbf"}
ZH = {"symboling": "保險風險等級", "wheelbase": "軸距", "carlength": "車長", "carwidth": "車寬",
      "carheight": "車高", "curbweight": "車重", "cylindernumber": "汽缸數", "enginesize": "引擎排氣量",
      "boreratio": "缸徑", "stroke": "活塞衝程", "compressionratio": "壓縮比", "horsepower": "馬力",
      "peakrpm": "最高轉速", "citympg": "市區油耗", "highwaympg": "高速油耗", "brand": "廠牌",
      "fueltype": "燃料", "aspiration": "進氣方式", "doornumber": "車門數", "carbody": "車身型式",
      "drivewheel": "驅動方式", "enginelocation": "引擎位置", "enginetype": "引擎型式", "fuelsystem": "供油系統"}

plt.rcParams.update({
    "font.family": ["Microsoft JhengHei", "DejaVu Sans"],
    "axes.unicode_minus": False,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.edgecolor": "#555555",
    "axes.titleweight": "bold",
    "savefig.dpi": 200,
})


def money(v):
    return f"{v:,.0f}"


def params_text(p):
    return ", ".join(f"{k}={v:g}" if isinstance(v, (int, float)) and not isinstance(v, bool) else f"{k}={v}"
                     for k, v in p.items())


def run(key, n=FINAL):
    return BY_KEY[key]["runs"][str(n)]


# ================================================================ 圖表
def save(fig, name):
    path = FIGS / name
    fig.savefig(path, bbox_inches="tight", facecolor=fig.get_facecolor())
    plt.close(fig)
    return path


def fig_cover():
    fig = plt.figure(figsize=(5.62, 7.5), facecolor=BG)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1.335)
    ax.axis("off")
    ax.add_patch(plt.Circle((0.55, 0.70), 0.46, color=ORANGE, alpha=0.18, lw=0))
    ax.add_patch(plt.Circle((0.55, 0.70), 0.33, color=ORANGE, alpha=0.18, lw=0))
    x = (DF["enginesize"] - DF["enginesize"].min()) / (DF["enginesize"].max() - DF["enginesize"].min())
    y = (DF["price"] - DF["price"].min()) / (DF["price"].max() - DF["price"].min())
    sx, sy = 0.14 + x * 0.76, 0.28 + y * 0.85
    k, b = np.polyfit(sx, sy, 1)
    xs = np.linspace(0.12, 0.92, 50)
    ax.fill_between(xs, k * xs + b - 0.07, k * xs + b + 0.07, color=ORANGE, alpha=0.35, lw=0)
    ax.plot(xs, k * xs + b, color=BROWN, lw=3)
    ax.scatter(sx, sy, s=30, color="white", edgecolor=BROWN, lw=1.1, zorder=3)
    ax.annotate("", xy=(0.95, 0.2), xytext=(0.08, 0.2), arrowprops=dict(arrowstyle="-|>", color=BROWN, lw=2))
    ax.annotate("", xy=(0.08, 1.2), xytext=(0.08, 0.2), arrowprops=dict(arrowstyle="-|>", color=BROWN, lw=2))
    ax.text(0.95, 0.15, "Engine Size", ha="right", va="top", fontsize=13, color=BROWN)
    ax.text(0.11, 1.2, "Price", ha="left", va="top", fontsize=13, color=BROWN)
    ax.text(0.52, 0.07, "ŷ = f(24 car specifications)", ha="center", fontsize=12, color=BROWN, style="italic")
    return save(fig, "cover.png")


def fig_formulas():
    fig = plt.figure(figsize=(10.1, 4.4), facecolor="#262626")
    t = dict(color="white", transform=fig.transFigure)
    fig.text(0.03, 0.9, "評估指標公式：", fontsize=17, weight="bold", **t)
    for x, y, f in [
        (0.05, 0.66, r"$RMSE=\sqrt{\frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2}$"),
        (0.05, 0.40, r"$MAE=\frac{1}{n}\sum_{i=1}^{n}|y_i-\hat{y}_i|$"),
        (0.54, 0.66, r"$R^2=1-\frac{\sum(y_i-\hat{y}_i)^2}{\sum(y_i-\bar{y})^2}$"),
        (0.54, 0.40, r"$MAPE=\frac{100\%}{n}\sum_{i=1}^{n}\left|\frac{y_i-\hat{y}_i}{y_i}\right|$"),
    ]:
        fig.text(x, y, f, fontsize=19, **t)
    fig.text(0.03, 0.2, "其中：", fontsize=13, **t)
    fig.text(0.05, 0.08, r"•  $y_i$ 為實際車價，$\hat{y}_i$ 為預測車價，$\bar{y}$ 為實際值平均，"
                         rf"$n={N_TEST}$ 為固定預測集筆數。RMSE / MAE / MAPE 越小越好，R² 越接近 1 越好。",
             fontsize=12.5, **t)
    return save(fig, "formulas.png")


def fig_eda():
    fig, axes = plt.subplots(2, 2, figsize=(10.4, 4.9), facecolor="white")
    ax = axes[0, 0]
    ax.hist(DF["price"] / 1000, bins=25, color=ORANGE, edgecolor=BROWN, lw=0.6)
    ax.axvline(DF["price"].median() / 1000, color=BROWN, ls="--", lw=1.2)
    ax.set_title(f"車價分佈（中位數 {DF['price'].median():,.0f}，右偏）", fontsize=10)
    ax.set_xlabel("price（千美元）", fontsize=8)
    ax.set_ylabel("車輛數", fontsize=8)
    for ax, col in [(axes[0, 1], "enginesize"), (axes[1, 0], "horsepower")]:
        ax.scatter(DF[col], DF["price"] / 1000, s=14, color=ORANGE, edgecolor=BROWN, lw=0.5)
        k, b = np.polyfit(DF[col], DF["price"] / 1000, 1)
        xs = np.linspace(DF[col].min(), DF[col].max(), 10)
        ax.plot(xs, k * xs + b, color=BROWN, lw=1.5)
        ax.set_title(f"{ZH[col]} {col} vs price（r = {DF[col].corr(DF['price']):.2f}）", fontsize=10)
        ax.set_xlabel(col, fontsize=8)
        ax.set_ylabel("price（千美元）", fontsize=8)
    ax = axes[1, 1]
    med = DF.groupby("brand")["price"].median().sort_values(ascending=False)
    top = med.index[:10]
    ax.bar(range(len(top)), med[top] / 1000, color=ORANGE, edgecolor=BROWN, lw=0.6)
    ax.set_xticks(range(len(top)), top, rotation=35, ha="right", fontsize=7)
    ax.set_title("車價中位數最高的 10 個廠牌", fontsize=10)
    ax.set_ylabel("price（千美元）", fontsize=8)
    for a in axes.flat:
        a.tick_params(labelsize=7)
    fig.tight_layout(h_pad=1.2, w_pad=2)
    return save(fig, "eda.png")


def fig_corr():
    corr = DF[lab.NUMERIC].corrwith(DF["price"]).sort_values()
    fig, ax = plt.subplots(figsize=(6.4, 5.2), facecolor="white")
    colors = [BROWN if v > 0.5 else ORANGE if v > 0 else "#2E9CCA" for v in corr]
    ax.barh([f"{ZH[c]} {c}" for c in corr.index], corr.values, color=colors)
    for i, v in enumerate(corr.values):
        ax.text(v + (0.02 if v >= 0 else -0.02), i, f"{v:.2f}", va="center", ha="left" if v >= 0 else "right", fontsize=8)
    ax.axvline(0, color="#555555", lw=0.8)
    ax.set_xlim(-0.95, 1.05)
    ax.tick_params(labelsize=8)
    ax.set_title("15 個數值特徵與 price 的相關係數", fontsize=12)
    return save(fig, "corr.png")


def fig_split():
    n_total = R["dataset"]["n_total"]
    fig, ax = plt.subplots(figsize=(10.5, 2.3), facecolor="white")
    ax.axis("off")
    ax.set_xlim(-1, n_total + 1)
    ax.set_ylim(-2.2, 2.2)
    shades = ["#2A1A00", "#7A4B12", "#C27C1E", ORANGE]
    edges = [0] + SIZES
    for g in range(len(SIZES)):
        ax.add_patch(plt.Rectangle((edges[g], 0), edges[g + 1] - edges[g] - 0.6, 1, color=shades[g]))
    ax.add_patch(plt.Rectangle((SIZES[-1], 0), N_TEST, 1, color="#2E9CCA"))
    for g, n in enumerate(SIZES):
        ax.annotate("", xy=(n - 0.3, -0.35 - g * 0.42), xytext=(0, -0.35 - g * 0.42),
                    arrowprops=dict(arrowstyle="-", color=shades[g], lw=3))
        ax.text(n + 1, -0.35 - g * 0.42, f"訓練 {n} 筆", va="center", fontsize=9, color=BROWN)
    ax.text(SIZES[-1] + N_TEST / 2, 1.5, f"固定預測集 {N_TEST} 筆", ha="center", fontsize=11, color="#1F4E79", weight="bold")
    ax.text(SIZES[-1] / 2, 1.5, f"其餘 {SIZES[-1]} 筆（已由 train_test_split 打亂）", ha="center", fontsize=11,
            color=BROWN, weight="bold")
    return save(fig, "split.png")


def _fit_1d(key, params, col="enginesize"):
    """只用一個數值特徵擬合，畫示意圖用"""
    X, y = DATA.train(SIZES[-1])
    est = lab.build(DATA, key, params, [col])
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        est.fit(X[[col]], y)
    return est, X[[col]], y


def fig_svr_tube():
    est, X, y = _fit_1d("svr_linear", {"C": 10, "epsilon": 0.3})
    eps = 0.3 * float(est.transformer_.scale_[0])
    xs = np.linspace(X["enginesize"].min(), X["enginesize"].max(), 100)
    grid = pd.DataFrame({"enginesize": xs})
    f = est.predict(grid)
    out = np.abs(y - est.predict(X)) > eps
    xv = X["enginesize"].to_numpy()
    fig, ax = plt.subplots(figsize=(6.8, 4.6), facecolor="white")
    ax.fill_between(xs, (f - eps) / 1000, (f + eps) / 1000, color=ORANGE, alpha=0.25, lw=0, label="ε 間隔")
    ax.plot(xs, f / 1000, color=BROWN, lw=2, label="SVR 預測")
    ax.plot(xs, (f + eps) / 1000, "--", color=BROWN, lw=1)
    ax.plot(xs, (f - eps) / 1000, "--", color=BROWN, lw=1)
    ax.scatter(xv[~out], y[~out] / 1000, s=22, color="white", edgecolor=BROWN, lw=0.9, label="間隔內樣本", zorder=3)
    ax.scatter(xv[out], y[out] / 1000, s=30, color="#C0392B", edgecolor=BROWN, lw=0.6,
               label="超出間隔（ξ > 0）", zorder=3)
    ax.set_xlabel("enginesize 引擎排氣量")
    ax.set_ylabel("price（千美元）")
    ax.set_title("ε-insensitive：只有超出間隔的樣本會被懲罰", fontsize=11)
    ax.legend(fontsize=9, frameon=False)
    return save(fig, "svr_tube.png")


def fig_svr_kernels():
    """三種核函數只用 enginesize 擬合的示意（C、ε 取 164 筆網格搜尋結果；1 個特徵時 γ 改用 scale）"""
    fig, axes = plt.subplots(1, 3, figsize=(10.8, 3.6), facecolor="white", sharey=True)
    for ax, key in zip(axes, ["svr_linear", "svr_poly", "svr_rbf"]):
        p = dict(run(key)["best_params"])
        p.pop("gamma", None)
        est, X, y = _fit_1d(key, p)
        xs = np.linspace(X["enginesize"].min(), X["enginesize"].max(), 200)
        grid = pd.DataFrame({"enginesize": xs})
        ax.scatter(X["enginesize"], y / 1000, s=12, color=ORANGE, edgecolor=BROWN, lw=0.4)
        ax.plot(xs, est.predict(grid) / 1000, color=MODEL_COLOR[key], lw=2.5)
        ax.set_title(f"{BY_KEY[key]['name']}\n{params_text(p)}", fontsize=9.5)
        ax.set_xlabel("enginesize", fontsize=9)
        ax.tick_params(labelsize=8)
    axes[0].set_ylabel("price（千美元）", fontsize=9)
    fig.tight_layout()
    return save(fig, "svr_kernels.png")


def coef_model():
    """有係數的模型中，預測最準的一個"""
    return next(m for m in RANKED if m["runs"][FINAL]["coef"] is not None)


def fig_coef():
    m = coef_model()
    coef = m["runs"][FINAL]["coef"]
    top = sorted(coef, key=lambda c: abs(c["value"]), reverse=True)[:15][::-1]
    fig, ax = plt.subplots(figsize=(7.9, 5.6), facecolor="white")
    ax.barh([c["name"] for c in top], [c["value"] / 1000 for c in top],
            color=[BROWN if c["value"] > 0 else "#2E9CCA" for c in top])
    ax.axvline(0, color="#555555", lw=0.8)
    ax.tick_params(labelsize=9)
    ax.set_xlabel("標準化係數（千美元）：欄位 +1 個標準差時 price 的變化")
    ax.set_title(f"{m['name']} 係數絕對值 Top 15（訓練 {FINAL} 筆）", fontsize=12)
    return save(fig, "coef.png")


def fig_pred():
    actual = np.array([s["actual"] for s in R["test_samples"]])
    best, other = RANKED[0], next(m for m in RANKED if m["key"].startswith("svr") != RANKED[0]["key"].startswith("svr"))
    fig, axes = plt.subplots(1, 2, figsize=(10.6, 4.4), facecolor="white")
    ax = axes[0]
    lo, hi = actual.min() * 0.85 / 1000, actual.max() * 1.05 / 1000
    ax.plot([lo, hi], [lo, hi], "--", color="#C0392B", lw=1.2, label="y = x")
    for m, mk in [(best, "o"), (other, "s")]:
        pred = np.array(m["runs"][FINAL]["predictions"])
        ax.scatter(actual / 1000, pred / 1000, s=36, marker=mk, color=MODEL_COLOR[m["key"]], edgecolor=BROWN,
                   lw=0.6, label=m["name"], zorder=3, alpha=0.85)
    ax.set_xlabel("實際 price（千美元）")
    ax.set_ylabel("預測 price（千美元）")
    ax.set_title(f"Actual vs Predicted（{N_TEST} 筆預測集）", fontsize=11)
    ax.legend(fontsize=9, frameon=False)
    ax = axes[1]
    for m, mk in [(best, "o"), (other, "s")]:
        pred = np.array(m["runs"][FINAL]["predictions"])
        ax.scatter(pred / 1000, (actual - pred) / 1000, s=36, marker=mk, color=MODEL_COLOR[m["key"]],
                   edgecolor=BROWN, lw=0.6, label=m["name"], alpha=0.85)
    ax.axhline(0, color="#555555", lw=0.8)
    ax.set_xlabel("預測 price（千美元）")
    ax.set_ylabel("殘差 = 實際 − 預測（千美元）")
    ax.set_title("殘差圖", fontsize=11)
    ax.legend(fontsize=9, frameon=False)
    fig.tight_layout(w_pad=3)
    return save(fig, "pred.png")


def fig_learning(metric, ylabel, name):
    fig, ax = plt.subplots(figsize=(6.1, 4.6), facecolor="white")
    for m in MODELS:
        ys = [m["runs"][str(s)]["test"][metric] for s in SIZES]
        if metric != "r2":
            ys = [v / 1000 for v in ys]
        ax.plot(SIZES, ys, marker="o", lw=2, ms=5, color=MODEL_COLOR[m["key"]], label=SHORT[m["key"]],
                ls="--" if m["key"].startswith("svr") else "-")
    ax.set_xticks(SIZES)
    ax.set_xlabel("訓練筆數")
    ax.set_ylabel(ylabel)
    ax.grid(axis="y", alpha=0.3)
    ax.legend(fontsize=8, frameon=False, ncol=2)
    return save(fig, name)


def fig_forward():
    m = RANKED[0]
    fc = m["runs"][FINAL]["feature_curve"]
    ks = [c["k"] for c in fc]
    kbest = min(fc, key=lambda c: c["rmse"])
    fig, axes = plt.subplots(1, 2, figsize=(7.6, 3.7), facecolor="white")
    for ax, key, title in [(axes[0], "rmse", "RMSE"), (axes[1], "r2", "R-squared")]:
        ax.plot(ks, [c[key] for c in fc], marker="o", color=BROWN, mfc=ORANGE, ms=5, lw=1.8)
        ax.axvline(kbest["k"], color="#C0392B", ls="--", lw=1)
        ax.set_xticks(range(0, len(ks) + 1, 4))
        ax.set_xlabel("Number of Features")
        ax.set_title(f"{title} by Number of Features", fontsize=10)
        ax.grid(alpha=0.3)
    fig.suptitle(f"{m['name']}（訓練 {FINAL} 筆，紅線為最低 RMSE 的 {kbest['k']} 個特徵）", fontsize=11)
    fig.tight_layout()
    return save(fig, "forward.png")


# ================================================================ pptx 工具
def set_font(run_, size=None, bold=None, color=None, latin=None, ea="Microsoft JhengHei"):
    f = run_.font
    if size:
        f.size = Pt(size)
    if bold is not None:
        f.bold = bold
    if color:
        f.color.rgb = RGBColor.from_string(color.lstrip("#"))
    if latin:
        f.name = latin
    if ea:
        rpr = run_._r.get_or_add_rPr()
        el = rpr.find(qn("a:ea"))
        if el is None:
            el = rpr.makeelement(qn("a:ea"), {})
            # a:ea 必須在 a:latin 之後、a:cs 之前
            latin_el = rpr.find(qn("a:latin"))
            if latin_el is not None:
                latin_el.addnext(el)
            else:
                rpr.append(el)
        el.set("typeface", ea)


def set_text(shape, text):
    """只改文字、保留第一個 run 的格式"""
    tf = shape.text_frame
    paras = tf.paragraphs
    for p in paras[1:]:
        p._p.getparent().remove(p._p)
    p = paras[0]._p
    runs = p.findall(qn("a:r"))
    for el in list(p):
        if el.tag in (qn("a:br"), qn("a:fld")) or (el.tag == qn("a:r") and el is not runs[0]):
            p.remove(el)
    if runs:
        runs[0].find(qn("a:t")).text = text
    else:
        tf.paragraphs[0].text = text


def write(tf, items, size=16, color=BROWN, latin="Times New Roman", line=1.15):
    """items：字串或 (文字, {level, bold, size, color, space})"""
    tf.clear()
    tf.word_wrap = True
    # clear() 會保留第一段的格式（例如範本的項目符號），一併清掉讓每段一致
    for el in tf.paragraphs[0]._p.findall(qn("a:pPr")) + tf.paragraphs[0]._p.findall(qn("a:endParaRPr")):
        tf.paragraphs[0]._p.remove(el)
    for i, it in enumerate(items):
        text, opt = (it, {}) if isinstance(it, str) else it
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.level = opt.get("level", 0)
        p.line_spacing = line
        if opt.get("space"):
            p.space_before = Pt(opt["space"])
        r = p.add_run()
        r.text = text
        set_font(r, opt.get("size", size), opt.get("bold"), opt.get("color", color), latin)
    return tf


def textbox(slide, x, y, w, h, items, **kw):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    write(tb.text_frame, items, **kw)
    return tb


def code_box(slide, x, y, w, h, code, size=11):
    box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(0x1E, 0x1E, 0x1E)
    box.line.fill.background()
    box.shadow.inherit = False
    tf = box.text_frame
    tf.word_wrap = False
    tf.vertical_anchor = MSO_ANCHOR.TOP
    for side in ("margin_left", "margin_right", "margin_top", "margin_bottom"):
        setattr(tf, side, Inches(0.15))
    for i, line in enumerate(code.strip("\n").split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = PP_ALIGN.LEFT
        r = p.add_run()
        r.text = line if line else " "
        comment = line.lstrip().startswith("#")
        out = line.startswith(">>")
        set_font(r, size, False, "#6A9955" if comment else "#CE9178" if out else "#D4D4D4", "Consolas")
    return box


def panel(slide, x, y, w, h, alpha=85):
    """半透明白底，讓文字疊在雲朵圖片上也看得清楚"""
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    box.adjustments[0] = 0.05
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    clr = box.fill._xPr.find(qn("a:solidFill")).find(qn("a:srgbClr"))
    clr.append(clr.makeelement(qn("a:alpha"), {"val": str(alpha * 1000)}))
    box.line.fill.background()
    box.shadow.inherit = False
    return box


def screenshot_box(slide, x, y, w, h, label):
    """留給使用者自己貼截圖的虛線框"""
    box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    box.line.color.rgb = RGBColor.from_string("8A7A66")
    box.line.width = Pt(1.5)
    box.line.dash_style = MSO_LINE_DASH_STYLE.DASH
    box.shadow.inherit = False
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    write(tf, [("請在此貼上截圖", {"size": 20, "bold": True, "color": "#8A7A66"}),
               (label, {"size": 14, "color": "#8A7A66", "space": 6})])
    for para in tf.paragraphs:
        para.alignment = PP_ALIGN.CENTER
    return box


def shot(slide, name, x, y, w, h, caption):
    """貼上截圖（等比例縮放、置中於框內），下方加圖說"""
    path = FIGS / name
    iw, ih = Image.open(path).size
    scale = min(w / iw, h / ih)
    pw, ph = iw * scale, ih * scale
    px = x + (w - pw) / 2
    pic = picture(slide, path, px, y, pw, ph)
    pic.line.color.rgb = RGBColor.from_string("BFB5A8")
    pic.line.width = Pt(0.75)
    textbox(slide, px, y + ph + 0.08, pw, 0.4, [(caption, {"size": 12, "color": "#666666"})])
    return pic


def duplicate(prs, src):
    """複製一張投影片（含圖片關聯），新投影片排在最後"""
    new = prs.slides.add_slide(src.slide_layout)
    rid_map = {}
    for rid, rel in src.part.rels.items():
        if rel.reltype.endswith(("/slideLayout", "/notesSlide")):
            continue
        rid_map[rid] = (new.part.relate_to(rel.target_ref, rel.reltype, is_external=True) if rel.is_external
                        else new.part.relate_to(rel._target, rel.reltype))
    # new.shapes 已綁定原本的 spTree，只能替換它的子元素，不能整個換掉 cSld
    sp_tree = new.shapes._spTree
    for el in list(sp_tree):
        sp_tree.remove(el)
    for el in src.shapes._spTree:
        sp_tree.append(copy.deepcopy(el))
    bg = src._element.cSld.find(qn("p:bg"))
    if bg is not None:
        new._element.cSld.insert(0, copy.deepcopy(bg))
    for el in new._element.cSld.iter():
        for attr in (qn("r:embed"), qn("r:id"), qn("r:link")):
            if el.get(attr) in rid_map:
                el.set(attr, rid_map[el.get(attr)])
    return new


def table(slide, x, y, w, rows, col_w=None, size=12, row_h=0.36, highlight=None):
    nr, nc = len(rows), len(rows[0])
    shp = slide.shapes.add_table(nr, nc, Inches(x), Inches(y), Inches(w), Inches(row_h * nr))
    tbl = shp.table
    tblpr = shp._element.graphic.graphicData.tbl.tblPr
    tblpr.set("bandRow", "0")
    tblpr.set("firstRow", "0")
    if col_w:
        for j, cw in enumerate(col_w):
            tbl.columns[j].width = Inches(cw)
    for i, row in enumerate(rows):
        tbl.rows[i].height = Inches(row_h)
        for j, val in enumerate(row):
            c = tbl.cell(i, j)
            c.fill.solid()
            if i == 0:
                c.fill.fore_color.rgb = RGBColor.from_string(BROWN[1:])
            elif highlight and i in highlight:
                c.fill.fore_color.rgb = RGBColor.from_string("FCE3A6")
            else:
                c.fill.fore_color.rgb = RGBColor.from_string("FFFFFF" if i % 2 else "F7F2E8")
            c.margin_left = c.margin_right = Inches(0.08)
            c.margin_top = c.margin_bottom = Inches(0.03)
            c.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = c.text_frame.paragraphs[0]
            p.alignment = PP_ALIGN.LEFT if j == 0 else PP_ALIGN.CENTER
            r = p.add_run()
            r.text = str(val)
            set_font(r, size, i == 0 or bool(highlight and i in highlight),
                     "#FFFFFF" if i == 0 else "#222222", "Times New Roman")
    return shp


def picture(slide, path, x, y, w=None, h=None):
    return slide.shapes.add_picture(str(path), Inches(x), Inches(y),
                                    Inches(w) if w else None, Inches(h) if h else None)


def remove(slide, *names, pictures=False):
    """刪除指定名稱的元素；pictures=True 時刪除所有圖片（連同圖檔關聯）"""
    removed = set()
    for sh in list(slide.shapes):
        if sh.name in names or (pictures and sh.shape_type == 13):
            rids = [b.get(qn("r:embed")) for b in sh._element.iter(qn("a:blip"))]
            removed.add(str(sh.shape_id))
            sh._element.getparent().remove(sh._element)
            for rid in rids:
                # 同一張圖可能被多個元素共用，確定沒人引用才移除關聯
                if rid and rid in slide.part.rels and slide.part._rel_ref_count(rid) == 0:
                    slide.part.drop_rel(rid)
    # 動畫若指向已刪除的元素，PowerPoint 會無法開檔，整段動畫設定一併移除
    timing = slide._element.find(qn("p:timing"))
    if timing is not None and any(el.get("spid") in removed for el in timing.iter()):
        slide._element.remove(timing)


def shape(slide, name):
    return next(sh for sh in slide.shapes if sh.name == name)


def place(sh, x, y, w, h):
    # 版面配置區只設 height 會產生寬度 0 的 xfrm，四個值一起設定
    sh.left, sh.top, sh.width, sh.height = Inches(x), Inches(y), Inches(w), Inches(h)


def title_ph(slide):
    return next(sh for sh in slide.placeholders if sh.placeholder_format.type in (1, 3))


def body_ph(slide):
    return next(sh for sh in slide.placeholders if sh.placeholder_format.idx == 1 or sh.placeholder_format.type == 7)


# ================================================================ 投影片內容
def build():
    prs = Presentation(TEMPLATE)
    S = {i: s for i, s in enumerate(prs.slides, 1)}  # 範本頁碼 → 投影片
    S[26] = duplicate(prs, S[24])  # 範本第 24 頁一份留給 Kaggle 學習成果、一份改成結論
    best = RANKED[0]
    b = best["runs"][FINAL]
    n_total = R["dataset"]["n_total"]
    n_onehot = len(lab.build(DATA, "linear", {}).fit(*DATA.train(SIZES[-1])).named_steps["prep"].get_feature_names_out())

    # ---- 1 封面
    s = S[1]
    set_text(title_ph(s), "Car Price Prediction")
    remove(s, pictures=True)
    picture(s, fig_cover(), 7.71, 0, 5.62, 7.5)

    # ---- 2 目錄
    s = S[2]
    for name, txt in [("文字方塊 23", "簡介"), ("文字方塊 2", "評估指標"), ("TextBox 15", "資料分析"),
                      ("TextBox 17", "資料處理"), ("TextBox 19", "模型訓練（線性回歸 + SVR）"),
                      ("TextBox 21", "結果與心得")]:
        set_text(shape(s, name), txt)
    shape(s, "TextBox 19").width = Inches(5)
    shape(s, "TextBox 15").height = Inches(0.32)

    # ---- 3 題目
    s = S[3]
    remove(s, "文字方塊 3", pictures=True)
    tb = shape(s, "TextBox 6")
    place(tb, 1.3, 1.75, 11.2, 5)
    write(tb.text_frame, [
        ("項目名稱：Car Price Prediction（車價多元迴歸分析）", {"size": 22}),
        (f"目標：依據 {len(lab.FEATURES)} 項汽車規格（引擎、車身尺寸、廠牌…），預測車輛售價 price", {"size": 22, "space": 10}),
        ("方法：", {"size": 22, "space": 10}),
        ("❖ sklearn.linear_model 五種線性回歸：Linear、Ridge、Lasso、ElasticNet、SGD", {"size": 19}),
        ("❖ sklearn.svm.SVR 三種核函數：linear、poly、rbf（課程 5.3 SVM 迴歸）", {"size": 19}),
        ("❖ 比較訓練資料 " + " / ".join(map(str, SIZES)) + f" 筆時，預測同一組 {N_TEST} 台車的誤差", {"size": 19}),
        ("資料來源：Kaggle — Car Price Prediction（CarPrice_Assignment.csv）", {"size": 22, "space": 10}),
        ("https://www.kaggle.com/datasets/hellbuoy/car-price-prediction", {"size": 15, "color": "#1F4E79"}),
    ], line=1.2)

    # ---- 4 評估指標
    s = S[4]
    set_text(title_ph(s), "評估指標：")
    remove(s, pictures=True)
    textbox(s, 1.61, 1.55, 10.1, 0.6, [
        (f"排名依據：固定 {N_TEST} 筆預測集的 RMSE（單位與車價相同：美元，越低越好）；最佳參數只用訓練集 5-fold CV 決定",
         {"size": 15}),
    ])
    picture(s, fig_formulas(), 1.61, 2.3, 10.11)

    # ---- 5 資料集
    s = S[5]
    remove(s, pictures=True)
    tb = shape(s, "TextBox 6")
    place(tb, 1.07, 1.23, 11.6, 5.76)
    write(tb.text_frame, [
        (f"資料特徵（{len(lab.FEATURES)} 個，移除流水號 car_ID）：", {"bold": True, "size": 18}),
        (f"數值 {len(lab.NUMERIC)} 個：" + "、".join(ZH[c] for c in lab.NUMERIC), {"size": 15}),
        (f"類別 {len(lab.CATEGORICAL)} 個：" + "、".join(ZH[c] for c in lab.CATEGORICAL), {"size": 15}),
        ("預測目標：", {"bold": True, "size": 18, "space": 14}),
        (f"price 車輛售價（美元），平均 {DF['price'].mean():,.0f}、最低 {DF['price'].min():,.0f}、"
         f"最高 {DF['price'].max():,.0f}", {"size": 15}),
    ], color="#222222", latin="Arial", line=1.25)
    head = DF.head(5)
    rows = [["CarName", "fueltype", "carbody", "enginesize", "horsepower", "price"]] + [
        [r["CarName"], r["fueltype"], r["carbody"], r["enginesize"], r["horsepower"], money(r["price"])]
        for _, r in head.iterrows()]
    table(s, 1.2, 4.35, 8.6, rows, col_w=[2.4, 1.1, 1.3, 1.25, 1.35, 1.2], size=11, row_h=0.34)
    code_box(s, 10.1, 4.35, 2.5, 0.95, f"print(df.shape)\n>> ({n_total}, 26)", size=13)

    # ---- 6 資料視覺化
    s = S[6]
    remove(s, pictures=True)
    set_text(shape(s, "文字方塊 4"), "車價呈右偏分佈；引擎排氣量、馬力與車價高度正相關，豪華廠牌價格明顯較高")
    shape(s, "文字方塊 4").width = Inches(11)
    picture(s, fig_eda(), 1.6, 2.12, 9.8)

    # ---- 7 缺失值檢查 & 敘述統計
    s = S[7]
    set_text(title_ph(s), "缺失值檢查 & 敘述統計")
    remove(s, pictures=True)
    raw_missing = int(DF.isnull().sum().sum())
    code_box(s, 1.37, 1.6, 3.9, 1.9,
             f"df.shape\n>> ({n_total}, 26)\ndf.isnull().sum().sum()\n>> {raw_missing}\n"
             f"df.duplicated().sum()\n>> {int(DF.duplicated().sum())}", size=14)
    textbox(s, 1.37, 3.7, 3.9, 3, [
        (f"{n_total} 筆資料沒有缺失值、也沒有重複資料，不需要補值。", {"size": 15}),
        ("price 最高是最低的 " + f"{DF['price'].max() / DF['price'].min():.1f} 倍，分佈右偏，"
         "少數高價車會拉高 RMSE。", {"size": 15, "space": 8}),
    ])
    cols = ["price", "enginesize", "horsepower", "curbweight", "carwidth", "citympg", "highwaympg"]
    desc = DF[cols].describe().T
    rows = [["欄位", "平均", "標準差", "最小", "中位數", "最大"]] + [
        [f"{ZH.get(c, '車價')} {c}", f"{d['mean']:,.1f}", f"{d['std']:,.1f}", f"{d['min']:,.0f}",
         f"{d['50%']:,.0f}", f"{d['max']:,.0f}"] for c, d in desc.iterrows()]
    table(s, 5.6, 1.6, 7.1, rows, col_w=[2.3, 1.0, 1.0, 0.85, 0.95, 1.0], size=12, row_h=0.42)

    # ---- 8 相關係數
    s = S[8]
    set_text(title_ph(s), "相關係數分析")
    remove(s, pictures=True)
    picture(s, fig_corr(), 1.2, 1.5, None, 4.7)
    corr = DF[lab.NUMERIC].corrwith(DF["price"]).sort_values(ascending=False)
    textbox(s, 8.3, 1.7, 4.4, 4.8, [
        ("與 price 最相關的特徵：", {"bold": True, "size": 18}),
    ] + [(f"• {ZH[c]} {c}：{corr[c]:.3f}", {"size": 15, "space": 4}) for c in corr.index[:4]] + [
        ("負相關：", {"bold": True, "size": 18, "space": 14}),
        (f"• 高速油耗 highwaympg：{corr['highwaympg']:.3f}", {"size": 15, "space": 4}),
        (f"• 市區油耗 citympg：{corr['citympg']:.3f}", {"size": 15}),
        ("觀察：", {"bold": True, "size": 18, "space": 14}),
        (f"• 引擎、馬力、車重彼此高度相關（車重與引擎 r = {DF['curbweight'].corr(DF['enginesize']):.2f}），"
         "有共線性，適合用 Ridge / Lasso 比較", {"size": 15, "space": 4}),
    ])

    # ---- 11 廠牌修正、汽缸數轉數字
    s = S[11]
    remove(s, pictures=True)
    set_text(title_ph(s), "資料處理")
    write(body_ph(s).text_frame, [("從 CarName 取出廠牌並修正拼錯的名稱；cylindernumber 由英文轉成數字", {"size": 20})])
    n_raw = DF["CarName"].str.split().str[0].str.lower().nunique()
    code_box(s, 1.6, 2.35, 7.2, 3.15,
             "df['brand'] = (df['CarName'].str.split().str[0]\n"
             "                 .str.lower().replace(BRAND_FIX))\n\n"
             "BRAND_FIX = {'maxda': 'mazda', 'porcshce': 'porsche',\n"
             "             'toyouta': 'toyota', 'vokswagen': 'volkswagen',\n"
             "             'vw': 'volkswagen'}\n\n"
             "CYLINDERS = {'two': 2, 'three': 3, 'four': 4, 'five': 5,\n"
             "             'six': 6, 'eight': 8, 'twelve': 12}\n"
             "df['cylindernumber'] = df['cylindernumber'].map(CYLINDERS)", size=12)
    rows = [["原始寫法", "修正後"], ["maxda", "mazda"], ["porcshce", "porsche"], ["toyouta", "toyota"],
            ["vokswagen / vw", "volkswagen"]]
    table(s, 9.2, 2.35, 3.4, rows, col_w=[1.8, 1.6], size=13, row_h=0.42)
    textbox(s, 1.6, 5.75, 11, 1, [
        (f"• 廠牌寫法由 {n_raw} 種修正為 {DF['brand'].nunique()} 個廠牌；車型名稱（如 giulia、100 ls）太細碎，不作為特徵", {"size": 16}),
        ("• 汽缸數有大小順序，轉成數字比 One-Hot 更合理", {"size": 16}),
    ])

    # ---- 12 One-Hot
    s = S[12]
    remove(s, pictures=True)
    set_text(title_ph(s), "資料處理")
    write(body_ph(s).text_frame, [(f"{len(lab.CATEGORICAL)} 個類別特徵進行 One-Hot Encoding", {"size": 20})])
    rows = [["類別特徵", "類別數", "例子"]] + [
        [f"{ZH[c]} {c}", DF[c].nunique(), "、".join(DF[c].value_counts().index[:3].astype(str))]
        for c in lab.CATEGORICAL]
    table(s, 1.6, 2.2, 7.0, rows, col_w=[2.6, 1.0, 3.4], size=12, row_h=0.4)
    code_box(s, 8.9, 2.2, 3.8, 2.6,
             "OneHotEncoder(\n  categories=全部資料的類別,\n  handle_unknown='ignore')\n\n"
             f"# 15 個數值 + One-Hot 後\n>> 共 {n_onehot} 個欄位", size=12)
    textbox(s, 8.9, 5.0, 3.8, 1.8, [
        ("類別清單取自全部資料（不含 price，不算資料洩漏），每次訓練的欄位才一致", {"size": 14}),
    ])

    # ---- 13 資料切分
    s = S[13]
    remove(s, pictures=True)
    set_text(shape(s, "TextBox 12"), "資料切分")
    picture(s, fig_split(), 1.4, 1.75, 10.5)
    tb = shape(s, "TextBox 47")
    place(tb, 1.6, 4.25, 11, 2.4)
    write(tb.text_frame, [
        ("❖ 切出訓練及預測資料：", {"size": 18, "bold": True}),
        (f"    train_test_split(X, y, test_size={N_TEST}, random_state=0)：固定 {N_TEST} 筆（20%）作為預測集", {"size": 16}),
        ("❖ 訓練筆數實驗：", {"size": 18, "bold": True, "space": 8}),
        (f"    其餘 {SIZES[-1]} 筆依序取前 " + " / ".join(map(str, SIZES)) + " 筆訓練（" + " ⊂ ".join(map(str, SIZES))
         + "），比較資料量對預測的影響", {"size": 16}),
        (f"結論：預測集從頭到尾不參與訓練與調參，8 個模型 × {len(SIZES)} 種筆數的誤差才能公平比較", {"size": 16, "space": 8}),
    ])

    # ---- 14 標準化 / Pipeline
    s = S[14]
    set_text(title_ph(s), "特徵標準化 & Pipeline")
    remove(s, pictures=True)
    write(body_ph(s).text_frame, [("ColumnTransformer + StandardScaler，正則化與 SVR 對每個欄位才公平", {"size": 20})])
    code_box(s, 1.6, 2.3, 10.6, 2.75,
             "prep = ColumnTransformer([('cat', OneHotEncoder(...), CATEGORICAL),\n"
             "                          ('num', 'passthrough', NUMERIC)])\n"
             "pipe = Pipeline([('prep', prep), ('scale', StandardScaler()), ('reg', reg)])\n\n"
             "# SGD 與 SVR 對尺度敏感：連目標值 price（約萬元級）也一起標準化\n"
             "model = TransformedTargetRegressor(regressor=pipe, transformer=StandardScaler())", size=13)
    textbox(s, 1.6, 5.3, 11, 1.2, [
        ("• 編碼與標準化都包在 Pipeline 裡，交叉驗證時只用訓練折 fit，避免資料洩漏（data leakage）", {"size": 16}),
        (f"• price 標準化後，SVR 的 ε 以「price 標準差」為單位，例如 ε = 0.1 ≈ {0.1 * DATA.y_train.std():,.0f} 美元", {"size": 16}),
    ])

    # ---- 15 模型訓練（cross_val_score）
    s = S[15]
    remove(s, pictures=True)
    write(body_ph(s).text_frame, [(f"With cross_val_score（cv=5，訓練 {FINAL} 筆，最佳參數）", {"size": 20})])
    place(body_ph(s), 0.9, 1.05, 11.6, 0.6)
    rows = [["模型", "CV RMSE", "Train RMSE"]] + [
        [m["name"], money(m["runs"][FINAL]["cv_rmse"]), money(m["runs"][FINAL]["train"]["rmse"])] for m in MODELS]
    table(s, 0.9, 1.75, 6.1, rows, col_w=[2.6, 1.7, 1.8], size=13, row_h=0.47)
    code_box(s, 7.3, 1.75, 5.2, 2.75,
             "from sklearn.model_selection import KFold\n"
             "from sklearn.model_selection import cross_val_score\n\n"
             "cv = KFold(n_splits=5, shuffle=True,\n           random_state=0)\n"
             "scores = cross_val_score(\n    model, X_train, y_train, cv=cv,\n"
             "    scoring='neg_root_mean_squared_error')\n"
             "cv_rmse = -scores.mean()", size=12)

    # ---- 16 GridSearch
    s = S[16]
    remove(s, pictures=True)
    set_text(title_ph(s), "  Model Selection & Training")
    write(body_ph(s).text_frame, [(f"With GridSearchCV（5-fold）：各模型在訓練 {FINAL} 筆時的 Best_params_", {"size": 20})])
    place(body_ph(s), 0.9, 1.05, 11.6, 0.6)
    rows = [["模型", "搜尋參數", "Best_params_"]] + [
        [m["name"], "、".join(m["grid"].keys()), params_text(m["runs"][FINAL]["best_params"])] for m in MODELS]
    table(s, 0.9, 1.75, 11.6, rows, col_w=[2.3, 3.2, 6.1], size=12, row_h=0.47)
    textbox(s, 0.9, 6.15, 11.6, 0.5, [
        ("SVR 網格：C ∈ {0.1, 1, 10, 100}、ε ∈ {0.01, 0.05, 0.1, 0.2}；poly 另搜 degree、coef0，"
         "rbf 另搜 γ ∈ {0.001 ~ 0.1}", {"size": 14}),
    ])

    # ---- 20 SVR 原理
    s = S[20]
    remove(s, pictures=True)
    set_text(title_ph(s), "  SVM Regression（SVR）")
    tb = shape(s, "文字方塊 6")
    place(tb, 1.1, 1.15, 5.0, 5.3)
    write(tb.text_frame, [
        ("目標：", {"bold": True, "size": 19}),
        ("盡量讓樣本落在寬度 ε 的間隔內，限制超出間隔的樣本數", {"size": 16}),
        ("ε-insensitive：", {"bold": True, "size": 19, "space": 10}),
        ("間隔內增加樣本不影響模型", {"size": 16}),
        ("Soft margin 目標函數：", {"bold": True, "size": 19, "space": 10}),
        ("min ½‖w‖² + C Σ ξᵢ", {"size": 17, "color": "#1F4E79"}),
        ("s.t. |yᵢ − (wᵀxᵢ + b)| ≤ ε + ξᵢ，ξᵢ ≥ 0", {"size": 17, "color": "#1F4E79"}),
        ("• ε 越大：間隔越寬，模型越平滑", {"size": 16, "space": 10}),
        ("• C 越大：越不容忍超出間隔，越貼合訓練資料", {"size": 16}),
    ], line=1.1)
    picture(s, fig_svr_tube(), 6.3, 1.2, 6.5)
    textbox(s, 6.3, 6.1, 6.5, 0.4, [("圖：只用引擎排氣量一個特徵示意（C = 10、ε = 0.3）", {"size": 12, "color": "#666666"})])

    # ---- 22 SVR 核函數
    s = S[22]
    remove(s, pictures=True)
    set_text(title_ph(s), "  SVR Kernels")
    tb = shape(s, "文字方塊 5")
    place(tb, 1.1, 1.0, 11.5, 1.9)
    write(tb.text_frame, [
        ("• Linear：K(a, b) = aᵀb，等同線性 SVR，可取得係數", {"size": 17}),
        ("• Polynomial：K(a, b) = (γ aᵀb + r)ᵈ，不必展開多項式特徵即可擬合曲線", {"size": 17}),
        ("• Gaussian RBF：K(a, b) = exp(−γ‖a − b‖²)，以樣本間的相似度當特徵，γ 越大越容易過擬合", {"size": 17}),
    ], line=1.15)
    picture(s, fig_svr_kernels(), 1.0, 3.0, 11.2)
    textbox(s, 1.0, 6.75, 11.5, 0.4, [(f"圖：只用引擎排氣量一個特徵示意三種核的擬合曲線（C、ε、degree 取訓練 {FINAL} 筆的網格搜尋結果）",
                                      {"size": 12, "color": "#666666"})])

    # ---- 17 係數
    s = S[17]
    remove(s, pictures=True)
    set_text(title_ph(s), "  Coefficients")
    picture(s, fig_coef(), 0.5, 1.0, 7.9)
    cm = coef_model()
    coef = cm["runs"][FINAL]["coef"]
    top3 = sorted(coef, key=lambda c: abs(c["value"]), reverse=True)[:3]
    lasso = run("lasso")
    zero = sum(abs(c["value"]) < 1e-9 for c in lasso["coef"])
    textbox(s, 8.6, 1.3, 4.2, 5.2, [
        ("觀察：", {"bold": True, "size": 18}),
        (f"• {cm['name']} 影響最大的欄位：" + "、".join(c["name"] for c in top3), {"size": 15, "space": 6}),
        ("• 正係數（咖啡色）讓車價上升，負係數（藍色）讓車價下降", {"size": 15, "space": 6}),
        (f"• Lasso（α = {lasso['best_params']['alpha']:g}）把 {len(lasso['coef'])} 個欄位中的 {zero} 個壓成 0，"
         "等於自動做特徵選擇", {"size": 15, "space": 6}),
        ("• poly / rbf 核 SVR 在核空間擬合，沒有對應原始特徵的係數", {"size": 15, "space": 6}),
    ])

    # ---- 18 預測 vs 實際
    s = S[18]
    remove(s, pictures=True)
    set_text(title_ph(s), "  Actual vs Predicted")
    write(body_ph(s).text_frame, [
        (f"最佳模型：{best['name']}（訓練 {FINAL} 筆）", {"size": 18}),
        (f"RMSE = {money(b['test']['rmse'])}　MAE = {money(b['test']['mae'])}　"
         f"R² = {b['test']['r2']:.4f}　MAPE = {b['test']['mape']:.2f}%", {"size": 16}),
    ])
    place(body_ph(s), 1.1, 1.05, 11.4, 1.0)
    picture(s, fig_pred(), 1.1, 2.15, 11.0)

    # ---- 19 學習曲線
    s = S[19]
    remove(s, "箭號: 向右 7", pictures=True)
    set_text(title_ph(s), "  Learning Curve")
    picture(s, fig_learning("rmse", "預測集 RMSE（千美元）", "lc_rmse.png"), 0.5, 1.15, 6.1)
    picture(s, fig_learning("r2", "預測集 R²", "lc_r2.png"), 6.75, 1.15, 6.1)
    lin = BY_KEY["linear"]["runs"]
    bs = RANKED_SMALL[0]
    textbox(s, 1.0, 5.95, 11.7, 0.8, [
        (f"標準線性回歸 RMSE 由 {SMALL} 筆的 {money(lin[SMALL]['test']['rmse'])} 降到 {FINAL} 筆的 "
         f"{money(lin[FINAL]['test']['rmse'])}；資料最少（{SMALL} 筆）時最準的是 {bs['name']}"
         f"（RMSE {money(bs['runs'][SMALL]['test']['rmse'])}）", {"size": 15}),
    ])

    # ---- 21 Forward selection
    s = S[21]
    remove(s, "箭號: 向右 4", pictures=True)
    set_text(title_ph(s), "  Forward Selection")
    fc = b["feature_curve"]
    kbest = min(fc, key=lambda c: c["rmse"])
    tb = shape(s, "文字方塊 5")
    place(tb, 1.0, 1.2, 4.3, 5.2)
    write(tb.text_frame, [
        ("做法：", {"bold": True, "size": 19}),
        ("每一步加入讓預測集 RMSE 最低的特徵（類別特徵的 One-Hot 欄位整組加入）", {"size": 15}),
        ("前 5 個加入的特徵：", {"bold": True, "size": 19, "space": 12}),
    ] + [(f"{c['k']}. {ZH[c['added']]} {c['added']}", {"size": 15}) for c in fc[:5]] + [
        ("結論：", {"bold": True, "size": 19, "space": 12}),
        (f"{kbest['k']} 個特徵時 RMSE 最低（{money(kbest['rmse'])}），"
         f"全部 {len(fc)} 個都用時為 {money(fc[-1]['rmse'])}，特徵不是越多越好", {"size": 15}),
    ], line=1.1)
    picture(s, fig_forward(), 5.4, 1.5, 7.4)

    # ---- 23 最終結果
    s = S[23]
    set_text(title_ph(s), f"最終結果（訓練 {FINAL} 筆）")
    remove(s, "內容版面配置區 6")
    rows = [["排名", "模型", "RMSE", "MAE", "R²", "MAPE"]] + [
        [f"#{i}", m["name"], money(m["runs"][FINAL]["test"]["rmse"]), money(m["runs"][FINAL]["test"]["mae"]),
         f"{m['runs'][FINAL]['test']['r2']:.4f}", f"{m['runs'][FINAL]['test']['mape']:.2f}%"]
        for i, m in enumerate(RANKED, 1)]
    shp = table(s, 1.37, 1.75, 11.0, rows, col_w=[0.9, 3.1, 1.75, 1.75, 1.6, 1.9], size=14, row_h=0.5, highlight={1})
    for row in shp.table.rows:
        row.cells[0].text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
    textbox(s, 1.37, 6.4, 11, 0.5, [(f"依 {N_TEST} 筆固定預測集的 RMSE 排序；最佳參數見 Model Selection 頁",
                                     {"size": 13, "color": "#666666"})])

    # ---- 9、10 Kaggle 資料集與 Notebook 截圖（report_figs/shot_*.png）；26 個人頁面留空框讓使用者自己貼
    s = S[9]
    remove(s, pictures=True)
    set_text(title_ph(s), "Kaggle 資料集")
    shot(s, "shot_kaggle_page.png", 1.1, 1.55, 5.75, 4.7, "Kaggle 資料集頁面：Car Price Prediction")
    shot(s, "shot_kaggle_data.png", 7.05, 1.55, 5.75, 4.7, f"Data Explorer：CarPrice_Assignment.csv（{n_total} 筆）")

    s = S[10]
    remove(s, pictures=True)
    set_text(title_ph(s), "Notebook 執行結果")
    shot(s, "shot_nb_run.png", 1.1, 1.75, 5.6, 4.6, "讀取資料：205 筆 × 27 欄（含新增的 brand）")
    shot(s, "shot_nb_rank.png", 6.95, 1.75, 5.85, 4.6, f"用最佳參數訓練 {FINAL} 筆、預測 {N_TEST} 筆的排名")

    s = S[26]
    remove(s, "圖片 1")  # 只刪範本的 Kaggle 截圖，保留線段兩端的裝飾
    screenshot_box(s, 2.07, 2.1, 9.32, 5.0, "Kaggle 個人頁面（公共活動、徽章）")

    # ---- 24 結論
    s = S[24]
    remove(s, "圖片 1", "副標題 2")
    set_text(title_ph(s), "結論")
    panel(s, 1.95, 2.1, 9.5, 3.4)
    textbox(s, 2.1, 2.2, 9.2, 4.6, CONCLUSIONS(best, b, kbest, fc), line=1.15)

    # ---- 25 心得
    s = S[25]
    remove(s, "副標題 2")
    panel(s, 1.95, 2.1, 9.5, 3.55)
    textbox(s, 2.1, 2.15, 9.2, 4.9, REFLECTION, line=1.2)

    # ---- 重新排序（9、10 缺失值處理頁改成 Kaggle 資料集、Notebook 截圖頁）
    order = [1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 20, 22, 17, 18, 19, 21, 23, 9, 10, 26, 24, 25]
    sld_lst = prs.slides._sldIdLst
    ids = list(sld_lst)
    for el in ids:
        sld_lst.remove(el)
    for i in order:
        sld_lst.append(ids[i - 1])
    for i, el in enumerate(ids, 1):
        if i not in order:
            prs.part.drop_rel(el.get(qn("r:id")))

    prs.save(OUT)
    print(f"已輸出 {OUT}（{len(order)} 頁）")


def CONCLUSIONS(best, b, kbest, fc):
    poly, rbf = run("svr_poly"), run("svr_rbf")
    rank = {m["key"]: i for i, m in enumerate(RANKED, 1)}
    return [
        (f"1. {best['name']} 表現最好：RMSE {money(b['test']['rmse'])}、R² {b['test']['r2']:.3f}，"
         f"平均誤差約為車價的 {b['test']['mape']:.1f}%", {"size": 17}),
        (f"2. 多項式核與線性 SVR 排第 {rank['svr_poly']}、{rank['svr_linear']} 名；RBF 核排第 {rank['svr_rbf']} 名，"
         f"選到的 γ = {rbf['best_params']['gamma']} 是網格最小值，車價與規格的關係以線性為主", {"size": 17, "space": 8}),
        (f"3. 只有 {SMALL} 筆時標準線性回歸最差（RMSE {money(run('linear', SMALL)['test']['rmse'])}），"
         f"正則化與 SVR 都較穩定；{FINAL} 筆時它升到第 {rank['linear']} 名，差距縮小", {"size": 17, "space": 8}),
        (f"4. 約 {kbest['k']} 個特徵誤差最低，最重要的是 " + "、".join(ZH[c["added"]] for c in fc[:3]),
         {"size": 17, "space": 8}),
    ]


REFLECTION = [
    ("這次作業從修正廠牌拼字、把汽缸數轉成數字、One-Hot 編碼到標準化，才發現真實資料要先花很多時間整理。"
     "類別特徵展開後欄位變成六十幾個，讓我理解為什麼資料少的時候模型容易過擬合，也體會到 Pipeline 把前處理包起來、"
     "避免資料洩漏的重要性。", {"size": 15}),
    ("加入課程 5.3 的 SVR 後，我學到 ε 間隔與 C 的意義，也發現 SVR 和 SGD 一樣，要連車價一起標準化，"
     "參數才有一致的意義。比較八個模型時，模型越複雜不一定越準，要用交叉驗證挑參數，再用沒看過的預測集來驗證。",
     {"size": 15, "space": 10}),
    ("改變訓練筆數的實驗讓我感受到資料量的影響；Forward Selection 也顯示特徵不是越多越好。"
     "未來想試試對車價取 log 或使用樹模型，看看能不能再降低高價車的誤差。", {"size": 15, "space": 10}),
]


if __name__ == "__main__":
    build()
