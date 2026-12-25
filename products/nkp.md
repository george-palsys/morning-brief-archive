# NKP

[← 26 項產品現況](README.md)

- 全名：Nutanix Kubernetes Platform
- 原廠：Nutanix
- 最後檢查：2026-12-26
- 當天狀態：無更新

## 各來源目前看到的最新一筆

| 來源 | 類別 | 工具 | 最新一筆 | 日期 | 檢查結果 |
|---|---|---|---|---|---|
| [Nutanix Community Product Updates（NKP 各版公告）](https://next.nutanix.com/product-updates) | 新版本 | — | Nutanix Kubernetes Platform (NKP) 2.19 | 2026-10-20 | 讀得到 |
| [Nutanix Security Advisories](https://portal.nutanix.com/page/security/security-advisories/list) | 安全公告 | — | #0070（High，Version 1.0，2026-12-22，CVE-2026-145930，NKP 列為 Impacted）；#0061 改為 Version 1.7（2026-12-22） | 2026-12-22 | 讀得到 |

## 最近動態

新的在上面，每天往上累加，舊的不刪。

### 2026-12-24

- 安全公告：Nutanix Security Advisory #0070（2026-12-22，High，CVSS 3.1 7.8，Version 1.0）。Linux 核心的 CVE-2026-145930（Dirty Wrap）：kTLS 的缺陷可讓本機低權限使用者改到唯讀檔案的快取並提權。NKP 列為 Impacted，受影響版本調查中；暫時措施 Under Investigation；修正版 Pending；公告下一次更新 2027-01-08。 → [當天產品動態](../daily/2026-12-24/products.md)
- 無法確認（個別項目，產品狀態不受影響）：NKP 受影響的版本、修正版與暫時措施公告都還沒有寫；產品表是從 PDF 轉出的文字讀的，以 PDF 原件為準。

### 2026-12-19

- 安全公告：Nutanix #0066（NGINX 的 HTTP/2 漏洞，CVE-2026-123007、CVE-2026-123633，Critical）更新到 Version 1.2（December 17, 2026）：NKP 2.17.x、2.18.x、2.19.x 受影響，No Workaround Available；修正版 NKP 2.19.x 預計 2027 年 1 月底、NKP 2.20.x 預計 2027 年 2 月底（讀自 PDF 轉出的文字）。#0069（CVE-2026-139281）Version 1.2：NKP 2.18、2.19，替代做法 Under investigation / Block IPv6，修正版 Pending。#0061（Brotli）Version 1.6，沒有新內容。#0064（Java4Shell）Version 1.5：NKP Not Impacted。來源：https://portal.nutanix.com/page/security/security-advisories/list → [當天產品動態](../daily/2026-12-19/products.md)
- 無法確認（個別項目，產品狀態不受影響）：#0065 沒有讀；#0066 的修正版欄位是照 PDF 轉出文字的順序對起來的，2.17.x 與 2.18.x 的修正版沒有讀到；2.16.x 的附註內容沒有讀清楚。

### 2026-12-13

- 安全公告：Nutanix 新發 #0069（Critical，Published December 11, 2026，Version 1.0；CVE-2026-139281 ConntrackFrag6，Linux 核心 Netfilter 的 IPv6 分段重組問題，可繞過有狀態防火牆）。NKP 2.18、2.19 受影響，Workaround 寫「Under investigation, Block IPv6」，修正寫「Fix Version and Release Date Pending」；頁首寫 CVSS 3.1: 9.8，摘要內文寫 9.1。#0066（CVE-2026-123007、CVE-2026-123633）修訂到 Version 1.1：加上 Foundation Central 與 NAI 的修正版，NKP 2.17.x、2.18.x、2.19.x 仍受影響，Workaround 改成「No Workaround Available」。#0060 修訂到 Version 1.5，修訂內容沒有提到 NKP。#0067（High）清單沒有列 NKP。NKP 版本仍是 2.19。來源：https://download.nutanix.com/alerts/Security_Advisory_0069.pdf → [當天產品動態](../daily/2026-12-13/products.md)
- 無法確認（個別項目，產品狀態不受影響）：PDF 的表格轉成文字後欄位對應有一部分不能確定：#0066 與 #0060 裡 NKP 那一列的修正欄判讀為「Fix Version and Release Date Pending」，依據是修訂紀錄沒有提到 NKP；#0066 的表格另外出現 NKP 2.16.x，是受影響還是 EOM 註記無法確定；#0067 的 PDF 沒有讀。

### 2026-12-12

- 安全公告：Nutanix 安全公告清單三筆修訂。#0061（Critical，清單日期 Dec 11, 2026；Version 1.5，Last Updated December 10, 2026；CVE-2026-111497，CVSS 4.0 為 9.2）：NKP 2.17.x、2.18.x、2.19.x 受影響，寫「Fixed in NKP 2.19.1. Released on November 10, 2026.」，下一次更新預定 December 17, 2026。#0062（CVE-2026-98432「TCP Ghost」，CVSS 3.1 為 9.8；Version 1.2，Last Updated December 9, 2026）今天讀了 PDF：NKP 2.19.x、2.18.x、2.17.x 列在受影響，「No Workaround Available」，「Fix Version and Release Date Pending」。#0064（Version 1.4，Last Updated December 10, 2026）：NKP Not Impacted。#0063（Critical，Dec 11, 2026；CVE-2026-97631）對象是 AHV 與 NX 韌體，沒有列 NKP。NKP 版本沒有變，產品更新頁最新仍是 2.19。來源：https://download.nutanix.com/alerts/Security_Advisory_0061.pdf → [當天產品動態](../daily/2026-12-12/products.md)
- 無法確認（個別項目，產品狀態不受影響）：PDF 轉成文字後表格欄位有錯位，NKP 那一列的欄位對應有一部分不能確定；#0061 對 2.18.x 以下的修正版有沒有公布沒有讀到；沒有看到 NKP 2.19.1 的發布公告；#0063 的 PDF 沒有讀。

### 2026-12-11

- 安全公告：Nutanix 安全公告 #0062（Critical，Dec 09, 2026），受影響產品欄寫「All Products」，標題「Investigation and Breakfix Guidance for CVE-2026-98432 “TCP Ghost”」。NKP 版本沒有變，仍是 2.19。來源：https://portal.nutanix.com/page/security/security-advisories/list → [當天產品動態](../daily/2026-12-11/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告的 PDF 沒有讀，只讀了清單上的編號、嚴重度、日期、受影響產品與標題；NKP 受影響的版本與處置方式無法確認。

### 2026-12-04

- 安全公告：Nutanix 在 2026-12-02 修訂三份舊公告，沒有新編號。#0061（Critical，Version 1.4；CVE-2026-111497，CVSS 4.0 為 9.2）：NKP 2.17.x、2.18.x、2.19.x 受影響，仍寫「Fixed in NKP 2.19.1. Released on November 10, 2026. Fix Version and Release Date Pending for ≤ NKP 2.18.x.」，下一次更新預定 December 10, 2026。#0060 改到 Version 1.4（更新 AOS/PC 的修正資訊）。#0064 改到 Version 1.3（AOS 修正版 7.5.2.6 與 7.6.0.13 於 December 1, 2026 發布）。NKP 版本沒有變，產品更新頁最新仍是 2.19。來源：https://portal.nutanix.com/page/security/security-advisories/list → [當天產品動態](../daily/2026-12-04/products.md)
- 無法確認（個別項目，產品狀態不受影響）：#0060 與 #0064 兩份 PDF 裡 NKP 那一列的內容沒有讀到；公告 PDF 的表格欄位對應有一部分不能確定；沒有看到 NKP 2.19.1 的發布公告。

### 2026-11-27

- 安全公告：Nutanix Security Advisory #0066（Critical，Version 1.0；PDF 寫 Published: November 25, 2026，清單日期 Nov 26, 2026）。NGINX 的兩個 HTTP/2 漏洞 CVE-2026-123007、CVE-2026-123633，CVSS 4.0 為 9.2、CVSS 3.1 為 8.1。NKP 2.17.x、2.18.x、2.19.x 受影響；Workaround 寫「Under Investigation」，修正版寫「Fix Version and Release Date Pending」，下一次更新預定 December 10, 2026。同批修訂的舊公告：#0061 改到 Version 1.3（NKP 仍寫在 2.19.1 修正，NKP 2.18.x 待公布）、#0064 改到 Version 1.1（NKP Not Impacted）、#0063 改到 Version 1.1（NKP Not Impacted）、#0057 改到 Version 1.2（對象是 AOS 與 Prism Central）。來源：https://download.nutanix.com/alerts/Security_Advisory_0066.pdf → [當天產品動態](../daily/2026-11-27/products.md)
- 無法確認（個別項目，產品狀態不受影響）：公告 PDF 的表格欄位對應有一部分不能確定；NKP 裡是哪一個元件帶 NGINX，公告沒有寫；產品更新頁最新仍是 NKP 2.19，沒有看到 2.19.1 的發布公告。

### 2026-11-25

- 安全公告：Nutanix 公告清單最上面三筆換成 #0061（Critical，Nov 24, 2026 更新；CVE-2026-111497，CVSS 4.0 為 9.2；NKP 2.17.x、2.18.x、2.19.x 受影響，寫 Fixed in NKP 2.19.1）、#0065（High，Nov 24, 2026；CVE-2026-123158；NKP 列為 Not Impacted）、#0060（Critical，Nov 23, 2026 更新；eMudhra 中繼 CA；NKP 2.17.x 到 2.19.x 有列入，修正大多待公布）。來源：https://portal.nutanix.com/page/security/security-advisories/list → [當天產品動態](../daily/2026-11-25/products.md)
- 無法確認（個別項目，產品狀態不受影響）：三份公告 PDF 的表格欄位對應有一部分不能確定；產品更新頁最新仍是 NKP 2.19，沒有看到 2.19.1 的發布公告。

### 2026-11-22

- 安全公告：Nutanix Security Advisory #0064（OpenJDK「Java4Shell」，CVE-2026-114938 等 5 個，最高 CVSS 3.1 為 8.1），NKP 列為不受影響；AOS、Prism Central 等列為受影響、修補版本待公布，下一次更新預定 2026-11-25。NKP 版本沒有變，仍是 2.19。來源：https://download.nutanix.com/alerts/Security_Advisory_0064.pdf → [當天產品動態](../daily/2026-11-22/products.md)
