# GCM

[← 26 項產品現況](README.md)

- 全名：IBM Guardium Cryptography Manager
- 原廠：IBM
- 最後檢查：2026-12-31
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Guardium Cryptography Manager Release notes](https://www.ibm.com/docs/en/guardium-cm/2.0.x?topic=release-notes) | 新版本 | — | 2.0.0 | 2026-06-06 | 已轉址 |
| [IBM Security Bulletins 入口，以產品名 Guardium Cryptography Manager 查詢](https://www.ibm.com/support/pages/bulletin/) | 安全公告 | — | node/7302797 | 2026-12-28 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-29

- 安全公告：IBM node/7302797（2026-12-28），GCM 隨附的 Python 套件（filelock、urllib3、Authlib、LiteLLM、PyJWT）共 36 個 CVE，2.0.0.0 到 2.0.3.0 受影響，修正是升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0（qscm-2.1.0.0.tgz），沒有暫時措施。公告上分數最高的七個是 CVE-2026-96760、CVE-2026-104056（Authlib，9.8）與 CVE-2026-114615、CVE-2026-114616（Authlib，9.1）、CVE-2026-102266、CVE-2026-102267、CVE-2026-102268（PyJWT，9.1）。 → [當天產品動態](../daily/2026-12-29/products.md)
- 無法確認（個別項目，產品狀態不受影響）：其餘 29 個 CVE 沒有逐一查證；2.1.0.0 的文件在 IBM 文件站還找不到，升級步驟沒有讀到；公告沒有寫這些套件用在哪個元件、能不能被利用；公告頁面的 Change History 年份寫 2027，應是筆誤。

### 2026-12-23

- 安全公告：node/7301840（2026-12-21，High）。第三方函式庫的 2 個 CVE：CVE-2026-102276（brace-expansion，7.5）與 CVE-2026-6554（7.5）；影響 2.0.2 到 2.0.3；修正是升級到 IBM Quantum Safe Cryptography Manager 2.1.0.0。 → [當天產品動態](../daily/2026-12-23/products.md)
- 無法確認（個別項目，產品狀態不受影響）：2.1.0 的文件頁今天仍然找不到；qscm-2.1.0.0.tgz 沒有下載。

### 2026-12-22

- 安全公告：IBM 在 2026-12-21 發布 node/7301833（Medium），GCM 2.0.0.0 到 2.0.3.0 用到的第三方函式庫共 104 個 CVE，最高是 CVE-2026-76183（9.8）。修正是升到 IBM Quantum Safe Cryptography Manager 2.1.0.0；公告寫明 Guardium Cryptography Manager 改名為 IBM Quantum Safe Cryptography Manager（QSCM），2.1.0.0 從 Passport Advantage 取得（qscm-2.1.0.0.tgz）。文件站仍轉到 2.0.0 的文件，2.1.0 的文件頁沒有找到，「目前最新版本」先維持 2.0.0。來源：https://www.ibm.com/support/pages/node/7301833 → [當天產品動態](../daily/2026-12-22/products.md)
- 無法確認（個別項目，產品狀態不受影響）：2.1.0.0 的文件頁沒有找到，新功能、升級步驟與離線安裝方式都沒有讀到；104 個 CVE 只查證了分數最高的 6 個。
