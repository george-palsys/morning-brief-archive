# 深入主題｜2026-12-21

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 1／9 量子安全與 PQC：密碼學盤點的共同格式 CBOM：CycloneDX 怎麼描述演算法、憑證、金鑰與協定

這一篇是 2026-12-21 下午把當天晨報改寫成 v5 時寫的，是第一篇深入主題，所以從主題線 1 開始。

### 為什麼現在看

- IBM Quantum Safe Explorer（QSE）2.4.0.0（18 December 2026，12-19 晨報寫過）新增 Interface discovery 掃描，輸出的 `interfaces_discovery_cbom.json` 寫明「對齊 CycloneDX CBOM 2.0」。
- 客戶做後量子密碼（PQC）遷移，第一步是盤點：哪些系統用了哪些演算法、金鑰多長、憑證什麼時候到期。CBOM（Cryptography Bill of Materials，密碼學物料清單）是這份盤點結果的共同格式。看得懂 CBOM，才看得懂 QSE 的輸出。
- 要先講清楚的一點：CycloneDX 官方文件站目前列的最新規格是 v1.7（2025 年 10 月，同時是 ECMA-424 第 2 版），v2.0 列為即將推出。QSE 說的「CBOM 2.0」指的是哪一份規格，我沒有查到，這一篇講的是 v1.6 與 v1.7 的 CBOM。

### 核心機制

CBOM 不是另一種檔案格式。它是 CycloneDX（OWASP 的 SBOM 標準）從 v1.6（2024 年 4 月）起加進去的一種元件類型。所以一份 CBOM 就是一份 CycloneDX 的 JSON，只是裡面的元件是密碼資產。

1. 元件類型。密碼資產的元件寫 `type: "cryptographic-asset"`，細節放在 `cryptoProperties`。
2. 四種資產。`cryptoProperties.assetType` 有四個值：
   - `algorithm`：演算法，例如 AES-128-GCM、ML-DSA-44。
   - `certificate`：憑證。
   - `protocol`：協定，例如 TLS，底下列 cipher suite。
   - `related-crypto-material`：相關的密碼材料，例如私鑰、公鑰、密鑰。
3. 演算法的屬性。`algorithmProperties` 記下列欄位：`algorithmFamily`、`primitive`（加密、簽章、金鑰封裝這一類）、`parameterSetIdentifier`（例如 128、2048、44）、`mode`、`executionEnvironment`、`implementationPlatform`、`certificationLevel`、`cryptoFunctions`、`classicalSecurityLevel`、`nistQuantumSecurityLevel`。另外可以寫 `oid`。
4. 判斷量子風險看哪一欄。`nistQuantumSecurityLevel` 是 0 到 6 的整數；0 表示在量子電腦面前沒有安全性。指南裡的例子：
   - AES-128-GCM：`nistQuantumSecurityLevel` 是 1。
   - RSA-PKCS1-1.5-SHA-512-2048：0。
   - ML-DSA-44：1，`oid` 是 2.16.840.1.101.3.4.3.17。
   - 混合式金鑰交換：ML-KEM-1024（5）與 ECDH-secp521r1（0）各是一個元件，用相依關係連起來。
   指南寫明 RSA、DH、ECDH、DSA、ECDSA 都不是量子安全的。
5. 金鑰的狀態。`relatedCryptoMaterialProperties` 記類型（例如 `private-key`）與 `state`。狀態照 NIST SP 800-57 的金鑰狀態：`pre-activation`、`active`、`suspended`、`deactivated`、`compromised`、`destroyed`。
6. 兩種相依關係，這是最容易看錯的地方：
   - `provides`：這個函式庫「提供」某個演算法，程式不一定有用到。
   - `dependsOn`：這個應用程式或協定「實際用到」某個演算法。
   盤點時只看 `provides` 會高估：函式庫裡有 RSA，不等於系統在用 RSA。
7. 協定。`protocolProperties` 列出 cipher suite，每一個 cipher suite 再指到它用的演算法元件。
8. 和 SBOM 的關係。CBOM 可以獨立成檔，用 BOM-Link 指回 SBOM 裡的元件，格式是 `urn:cdx:<serialNumber>/<version>#<bom-ref>`。好處是兩份清單可以分開更新：軟體沒改版，但密碼設定改了，只要重出 CBOM。

一個演算法元件大致長這樣（依指南的欄位名稱整理的示意，不是原文照抄）：

```json
{
  "type": "cryptographic-asset",
  "name": "ML-DSA-44",
  "cryptoProperties": {
    "assetType": "algorithm",
    "algorithmProperties": {
      "primitive": "signature",
      "parameterSetIdentifier": "44",
      "nistQuantumSecurityLevel": 1
    },
    "oid": "2.16.840.1.101.3.4.3.17"
  }
}
```

指南列的用途有六種：密碼資產管理（美國 OMB M-23-02 要求聯邦機關盤點）、找出弱演算法、PQC 準備度、政策檢查（例如 CNSA 2.0）、找出快到期的憑證與金鑰、對照認證（FIPS 140-3、Common Criteria）。

讀一份 CBOM 的順序：

```text
元件清單 → 篩出 type 是 cryptographic-asset 的
        → 看 assetType 分成演算法、憑證、協定、密碼材料
        → 演算法看 nistQuantumSecurityLevel，0 的先列出來
        → 回頭看 dependencies：是 dependsOn（真的在用）還是 provides（只是有）
        → 憑證與金鑰看到期日與 state
```

### 和我們產品線的關係

- QSE：負責掃描並產出 CBOM。2.4.0.0 新增的 Interface discovery 會輸出 `interfaces_discovery_cbom.json`。對客戶說明 QSE 的報告時，上面那個閱讀順序可以直接用。
- GCM（Guardium Cryptography Manager）：定位是密碼資產的盤點與管理。QSE 產出的 CBOM 能不能直接匯進 GCM、支援哪一個格式版本，我沒有查證，不能對客戶說「可以直接匯入」。
- Vault：憑證與金鑰是 CBOM 四種資產中的兩種。用 Vault PKI 發的憑證，演算法與效期都是盤點時會被列出來的項目。Vault 本身會不會輸出 CBOM，今天沒有查。
- 客戶問「PQC 遷移要從哪裡開始」時的說法：先有盤點，再談換演算法；盤點的共同格式是 CycloneDX 的 CBOM，掃描工具（QSE）與管理工具（GCM）中間靠它交換資料。這是產品層級的說明；兩個產品之間實際的匯入匯出沒有驗證過。

### 原文

- OWASP CycloneDX Authoritative Guide to CBOM，Second Edition（2025-10-21，對應 CycloneDX v1.7；第一版 2024-04-09）：https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-CBOM-en.pdf
- CycloneDX 規格文件站（列出 v1.7 為 2025 年 10 月、v1.6 為 2024 年 4 月；頁面本身沒有日期）：https://cyclonedx.org/docs/latest
- CycloneDX：Cryptography Bill of Materials (CBOM) 功能說明頁（頁面沒有日期）：https://cyclonedx.org/capabilities/cbom/
- IBM Quantum Safe Explorer 2.x What's new（18 December 2026；12-19 讀的，今天沒有重讀）：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=notes-whats-new

讀了指南 PDF 的全文（用程式轉出文字後讀的，圖沒有看）、文件站的版本清單與 CBOM 功能說明頁。CycloneDX 的 JSON schema 原文沒有打開；今天沒有實際產出或驗證任何 CBOM 檔。
