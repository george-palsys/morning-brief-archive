# 清單維護｜2026-12-14

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 來源清單修正（products.yaml）

今天有修正，已送 PR 並合併：https://github.com/george-palsys/morning-brief-archive/pull/45

| 產品 | 舊網址 | 新網址 | 怎麼確認的 |
|---|---|---|---|
| CI/CD（JFrog Artifactory，新版本來源） | https://docs.jfrog.com/releases/docs/artifactory-release-notes | https://docs.jfrog.com/release-info/docs/get-started-with-release-notes | 2026-12-14 打開舊網址，會轉到新網址；新頁面寫發行說明已改版，Self-Managed 的版本資訊放在要登入的 Authenticated Release Notes，點進去是 JFrog 的登入頁。新網址打得開，但頁面上沒有版號，在清單裡的狀態改成 unverified。沒有嘗試登入。 |
| CI/CD（JFrog Artifactory，新增安全公告來源） | （原本沒有） | https://docs.jfrog.com/release-info/docs/jfrog-security-advisories | 2026-12-14 實際打開，不用登入，頁面有 JFrog 自己的 CVE 表格，最上面一筆是 CVE-2026-82329（28 Aug 2026）。 |

- 今天新失效（搬家）的網址 1 個：JFrog Artifactory 的發行說明。
- 今天沒有把任何來源由未確認改成已確認。
- 今天新增 1 個來源：JFrog Security Advisories。
- Rancher 文件站的安全公告頁表格今天仍是空的（連續十一天）。這一頁打得開、只是沒有內容，不算失效，留在清單裡繼續看它什麼時候恢復；Rancher 的安全公告由清單裡原本就有的 rancher/rancher GitHub Security Advisories（https://github.com/rancher/rancher/security/advisories ）比對。

## 一、今天實際打開並確認的來源

共 109 個。

共 108 個。

共 108 個。

共 108 個。

- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 9.0.5.29（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/715559
- WebSphere Application Server：讀得到，最新一筆 8.5.5.31（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/611243
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 頁面 Modified 2026-11-30（Liberty 26.0.0.12、9.0.5.30、8.5.5.32 的預計日期都是 TBD）（2026-11-30）。 網址：https://www.ibm.com/support/pages/node/715553
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server#security」，最新一筆 9.0.5.29（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/715559
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 26.0.0.11（2026-11-03）。 網址：https://www.ibm.com/support/pages/node/715557
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 頁面 Modified 2026-11-30（26.0.0.11 已發布 2026-11-03；26.0.0.12 的預計日期是 TBD）（2026-11-30）。 網址：https://www.ibm.com/support/pages/node/715553
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty#security」，最新一筆 26.0.0.11（2026-11-03）。 網址：https://www.ibm.com/support/pages/node/715557
- Turbonomic：讀得到，最新一筆 8.21.5（2026-11-12）。 網址：https://community.ibm.com/community/user/viewdocument/turbonomic-latest-releases-downlo
- Black Duck SCA：打得開，頁面沒有可比對的清單，查詢名稱「Black Duck SCA」。 網址：https://www.blackduck.com/company/legal/security-commitments.html
- Coverity：讀得到，查詢名稱「Coverity」，最新一筆 Dec 4, 2026：Black Duck Named a Leader in the 2026 Gartner® Magic Quadrant™ for Application Security Testing for Ninth Consecutive Year（2026-12-04）。 網址：https://news.blackduck.com/
- Coverity：讀得到，查詢名稱「Coverity」，最新一筆 Coverity Connect CVE-2026-1496 security advisory（March 26, 2026）（2026-03-26）。 網址：https://www.blackduck.com/blog/coverity-connect-cve-2026-1496-security-advisory.html
- NeuVector：打得開，頁面沒有可比對的清單。 網址：https://lists.suse.com/mailman/listinfo/neuvector-updates
- NeuVector：讀得到，最新一筆 GHSA-3x2m-c67v-vw77（2026-11-20）。 網址：https://github.com/neuvector/neuvector/security/advisories
- NeuVector：打得開，頁面沒有可比對的清單，查詢名稱「NeuVector」。 網址：https://www.suse.com/support/security/rancher-security/
- AppScan：讀得到，最新一筆 10.12.1。 網址：https://help.hcl-software.com/appscan/Standard/10.12.0/r_WhatsNew001.html
- AppScan：讀得到，最新一筆 10.12.1。 網址：https://help.hcl-software.com/appscan/Enterprise/10.12.0/topics/r_whats_new.html
- AppScan：讀得到，查詢名稱「AppScan」，最新一筆 2.2.0。 網址：https://help.hcl-software.com/appscan/360/2.2.0/360_whats_new.html
- CI/CD：讀得到，最新一筆 2.580.3（2026-11-25）。 網址：https://www.jenkins.io/changelog-stable/
- CI/CD：讀得到，最新一筆 Jenkins Security Advisory 2026-12-09（2026-12-09）。 網址：https://www.jenkins.io/security/advisories/
- CI/CD：讀得到，最新一筆 GitLab 19.6.3（Patch Release 19.6.3、19.5.10、19.4.12；月度版仍為 19.6）（2026-12-09）。 網址：https://docs.gitlab.com/releases/
- CI/CD：讀得到，最新一筆 Actions 相關最新 2026-12-02（pull_request_target enforcement begins December 2）（2026-12-02）。 網址：https://github.blog/changelog/
- CI/CD：讀得到，最新一筆 v2.339.0（2026-12-10）。 網址：https://github.com/actions/runner/releases
- CI/CD：讀得到，最新一筆 Azure DevOps Server Patch 10（2026-12-08）。 網址：https://learn.microsoft.com/en-us/azure/devops/server/release-notes/azuredevopsserver?view=azure-devops
- CI/CD：讀得到，最新一筆 v1.19.0（另有 v1.15.6、v1.12.4、v1.9.10、v1.6.9）（2026-11-30）。 網址：https://github.com/tektoncd/pipeline/releases
- CI/CD：讀得到，最新一筆 GHSA-wjxp-xrpv-xpff（最新一筆 2026-04-21）（2026-04-21）。 網址：https://github.com/tektoncd/pipeline/security/advisories
- CI/CD：讀得到，最新一筆 v3.6.6 / v3.5.12 / v3.4.18（2026-12-10）。 網址：https://github.com/argoproj/argo-cd/releases
- CI/CD：讀得到，最新一筆 GHSA-w7rw-fg89-2cjf（2026-11-24）。 網址：https://github.com/argoproj/argo-cd/security/advisories
- CI/CD：讀得到，最新一筆 v2.10.2（2026-12-10）。 網址：https://github.com/fluxcd/flux2/releases
- CI/CD：讀得到，最新一筆 GHSA-mwcp-qpcg-fr7c（2026-08-11）。 網址：https://github.com/fluxcd/flux2/security/advisories
- CI/CD：讀得到，最新一筆 v2.15.5（另有 v2.16.0）（2026-11-12）。 網址：https://github.com/goharbor/harbor/releases
- CI/CD：讀得到，最新一筆 GHSA-x955-mxjx-g5cj（依發布日排序的第一筆，2026-10-28；先前記的是 GHSA-w5fq-xrhj-j7g2）（2026-10-28）。 網址：https://github.com/goharbor/harbor/security/advisories
- CI/CD：讀得到，最新一筆 3.99.2（2026-12-10）。 網址：https://help.sonatype.com/en/release-notes.html
- CI/CD：打得開，頁面沒有可比對的清單，最新一筆 Self-managed 7.173.27（2026-12-13 在舊頁面最後一次讀到；2026-12-14 起新的入口頁沒有版本清單，Self-Managed 發行說明要登入）（2026-11-24）。 網址：https://docs.jfrog.com/release-info/docs/get-started-with-release-notes
- CI/CD：讀得到，最新一筆 CVE-2026-82329（2026-08-28；第一次檢查，只建立基準）。 網址：https://docs.jfrog.com/release-info/docs/jfrog-security-advisories
- Vault：讀得到，最新一筆 2.2.2（2026-11-11）。 網址：https://developer.hashicorp.com/vault/docs/updates/release-notes
- Vault：讀得到，最新一筆 2.2.2。 網址：https://github.com/hashicorp/vault/blob/main/CHANGELOG.md
- Vault：讀得到，最新一筆 HCSEC-2026-64（Updated: December 11, 2026；HashiCorp CI 系統的安全更新，不限單一產品；Vault 專屬的最新一筆仍是 HCSEC-2026-60）（2026-12-11）。 網址：https://discuss.hashicorp.com/c/security/52
- Vault：打得開，頁面沒有可比對的清單。 網址：https://www.hashicorp.com/en/trust/security
- Bob：讀得到，最新一筆 2.3.0（2026-10）。 網址：https://bob.ibm.com/docs/ide/changelog
- Bob：讀得到，最新一筆 2.1.0（2026-11）。 網址：https://bob.ibm.com/docs/shell/changelog
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/rss.xml
- Rancher / RKE2：讀得到，最新一筆 v2.15.4（2026-11-25）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.15/en/release-notes/v2.15.3.html
- Rancher / RKE2：讀得到，最新一筆 v2.12.16（2026-11-25）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.12/en/release-notes/v2.12.9.html
- Rancher / RKE2：讀得到，最新一筆 v1.37.2+rke2r1（2026-11-05）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.37.X.html
- Rancher / RKE2：讀得到，最新一筆 v1.35.10+rke2r1（2026-11-05）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.35.X.html
- Rancher / RKE2：打得開，頁面沒有可比對的清單，最新一筆 CVE-2026-88809（2026-12-14 頁面的表格仍是空的，沿用上一次讀到的）（2026-10-29）。 網址：https://ranchermanager.docs.rancher.com/reference-guides/rancher-security/security-advisories-and-cves
- Rancher / RKE2：讀得到，最新一筆 GHSA-x7xj-jvwp-97rv（最新一筆 2024-10-25）（2024-10-25）。 網址：https://github.com/rancher/rke2/security
- Rancher / RKE2：打得開，頁面沒有可比對的清單，查詢名稱「Rancher / RKE2」。 網址：https://www.suse.com/support/security/rancher-security/
- NKP：讀得到，查詢名稱「NKP」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Confluent Platform：讀得到，最新一筆 Confluent Platform 8.4（最新 patch 8.4.1；Last updated: Nov 12, 2026）（2026-11-12）。 網址：https://docs.confluent.io/platform/current/release-notes/index.html
- Confluent Platform：讀得到，最新一筆 CVE-2026-123633 and CVE-2026-12307 NGINX Vulnerabilities Notification（無 CONFSA 編號）；有編號的最新是 CONFSA-2026-38（2026-11-19）。 網址：https://support.confluent.io/hc/en-us/sections/360008413952-Security-Advisories-and-Security-Release-Notes
- Palsys One：讀得到，最新一筆 New on December 10, 2026（2026-12-10）。 網址：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html
- Palsys One：讀得到，查詢名稱「Palsys One」，最新一筆 2.2.0。 網址：https://help.hcl-software.com/appscan/360/2.2.0/360_whats_new.html
- MQ：讀得到，查詢名稱「MQ」，最新一筆 node/7284889（與 node/7284887、node/7284538 同為 2026-12-08）（2026-12-08）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 node/7298902（2026-12-01）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 node/7298902（2026-12-01）。 網址：https://www.ibm.com/support/pages/bulletin/
- Vault：讀得到，查詢名稱「Vault」，最新一筆 node/7296773（2026-11-13）。 網址：https://www.ibm.com/support/pages/bulletin/
- Instana：讀得到，查詢名稱「Instana」，最新一筆 node/7299558（2026-12-08）。 網址：https://www.ibm.com/support/pages/bulletin/
- Concert：讀得到，查詢名稱「Concert」，最新一筆 node/7166857(IBM Concert);node/7299963、node/7299870(IBM Concert Software)（2026-12-10）。 網址：https://www.ibm.com/support/pages/bulletin/
- Guardium Cryptography Manager (GCM)：讀得到，查詢名稱「GCM」，最新一筆 node/7294678（2026-10-29）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，查詢名稱「QSE」，最新一筆 node/7298642（2026-11-30）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 node/7298642（2026-11-30）。 網址：https://www.ibm.com/support/pages/security-bulletin-ibm-quantum-safe-explorer-affected-multiple-vulnerabilities-1
- Bob：讀得到，查詢名稱「Bob」，最新一筆 node/7296453（與 node/7296454 同為 2026-11-12）（2026-11-12）。 網址：https://www.ibm.com/support/pages/bulletin/
- Turbonomic：讀得到，查詢名稱「Turbonomic」，最新一筆 node/7300048（2026-12-12）。 網址：https://www.ibm.com/support/pages/bulletin/
- MQ：讀得到，最新一筆 頁面 Last Updated 2026-10-22（2026-10-22）。 網址：https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=mq-whats-new-changed-in-1000
- MQ：讀得到，最新一筆 MQ 10.0.1（2026-10-22）。 網址：https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=am-whats-new-changed-in-mq-100x-continuous-delivery
- MQ：讀得到，最新一筆 MQ 9.4.5（2026-05-07）。 網址：https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=am-whats-new-changed-in-mq-94x-continuous-delivery
- MQ：讀得到，最新一筆 頁面 Last Updated 2026-05-07（2026-05-07）。 網址：https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=mq-whats-new-changed-in-940
- Instana：讀得到，最新一筆 1.0.329（2026-11-02）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-whats-new
- Instana：讀得到，最新一筆 Self-Hosted Standard Edition 1.15.1 / Custom Edition 1.12.1 / Classic 329（2026-11-11）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=release-notes
- Instana：讀得到，最新一筆 1.15.1（2026-10-20）。 網址：https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=releases-standard-edition-release-notes
- Instana：讀得到，最新一筆 頁面 Last Updated 2026-08-27（2026-08-27）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-security-compliance
- Instana：讀得到，最新一筆 頁面 Last Updated 2026-11-05（2026-11-05）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-deprecated-removed-features
- Turbonomic：有轉址，讀得到，最新一筆 8.21.5（2026-11-11），轉到 https://www.ibm.com/docs/en/tarm/8.21.5?topic=notes-whats-new。 網址：https://www.ibm.com/docs/en/tarm/8.16.x?topic=notes-whats-new
- Concert：讀得到，最新一筆 3.0.1.1（2026-08-25）。 網址：https://www.ibm.com/docs/en/concert/3.0.x?topic=release-notes
- Concert：讀得到，最新一筆 3.1.0.3（2026-11-06）。 網址：https://www.ibm.com/docs/en/concert/3.1.x?topic=notes-whats-new
- Concert：讀得到，最新一筆 3.0.1.1（2026-08-25）。 網址：https://www.ibm.com/docs/en/concert/3.0.x?topic=notes-whats-new
- Concert：打得開，頁面沒有可比對的清單。 網址：https://www.ibm.com/new/roadmaps/concert
- Guardium Cryptography Manager (GCM)：有轉址，讀得到，最新一筆 2.0.0（2026-06-06），轉到 https://www.ibm.com/docs/en/guardium-cm/2.0.0?topic=release-notes。 網址：https://www.ibm.com/docs/en/guardium-cm/2.0.x?topic=release-notes
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 2.3.3.2（讀自 What's new 頁）（2026-11-30）。 網址：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes
- OpenShift：有轉址，讀得到，最新一筆 5.0（errata 已發 5.0.4，RHSA-2026:108005；文件 release notes 仍列到 5.0.1）（2026-12-08），轉到 https://docs.redhat.com/en/documentation/openshift_container_platform/5.0。 網址：https://docs.redhat.com/en/documentation/openshift_container_platform/
- OpenShift：讀得到，查詢名稱「OpenShift」，最新一筆 RHBA-2026:113076（清單最上面，2026-12-10，4.22 的 openperouter-operator extras，不是 z-stream）；OpenShift Container Platform 最新的 z-stream errata 是 2026-12-10 的 RHSA-2026:106666（4.15.72）、RHSA-2026:106684（4.13.74）；2026-12-08 的是 RHSA-2026:108005（5.0.4）、RHSA-2026:108659（4.22.25）、RHSA-2026:108660（4.21.45）、RHSA-2026:108661（4.20.49）、RHSA-2026:108662（4.19.58）、RHSA-2026:110671（4.18.62）、RHSA-2026:110673（4.16.77）、RHSA-2026:110672（4.14.80）、RHSA-2026:110674（4.12.105）（2026-12-10）。 網址：https://access.redhat.com/errata-search/
- OpenShift：讀得到，最新一筆 RHSB-2026-022（Updated December 11, 2026）（2026-12-11）。 網址：https://access.redhat.com/security/vulnerabilities/
- JBoss EAP：讀得到，最新一筆 8.1 Update 9.1（選單仍有 8.2-Beta，未 GA）。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1
- JBoss EAP：讀得到，最新一筆 8.1 Update 9.1（依文件首頁清單；本頁無各次 Update 清單）（2026-11-11）。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1/html-single/release_notes_for_red_hat_jboss_enterprise_application_platform_8.1/index
- JBoss EAP：有轉址，讀得到，最新一筆 JBoss Enterprise Application Platform 8.1 Update 9.1 Release Notes（2026-11-11），轉到 https://access.redhat.com/kb/7149700。 網址：https://access.redhat.com/articles/7149700
- JBoss EAP：讀得到，查詢名稱「JBoss EAP」，最新一筆 RHBA-2026:113765（2026-12-11）。 網址：https://access.redhat.com/errata-search/
- JBoss EAP：讀得到，最新一筆 Updated on September 23, 2026 at 2:03 PM（2026-09-23）。 網址：https://access.redhat.com/kb/6961381
- JBCS httpd：有轉址，讀得到，最新一筆 2.4.62 Service Pack 8（2026-12-03），轉到 https://docs.redhat.com/en/documentation/red_hat_jboss_core_services/2.4.62。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_core_services
- JBCS httpd：讀得到，查詢名稱「JBCS httpd」，最新一筆 RHSA-2026:106969（2026-12-03）。 網址：https://access.redhat.com/errata-search/
- 3scale：讀得到，最新一筆 2.16。 網址：https://docs.redhat.com/en/documentation/red_hat_3scale_api_management/2.16
- 3scale：讀得到，最新一筆 CVE-2026-128085（清單第一筆）。 網址：https://access.redhat.com/products/red-hat-3scale-api-management
- 3scale：讀得到，最新一筆 Updated on November 5, 2025 at 8:59 AM（2025-11-05）。 網址：https://access.redhat.com/kb/2787991
- CI/CD：有轉址，讀得到，最新一筆 1.24（errata 已發 1.24.4，RHEA-2026:104654；文件仍列到 1.24.3）；1.23 線 errata 已發 1.23.5（RHSA-2026:105922；文件仍列到 1.23.4）（2026-12-01），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/1.24。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/
- CI/CD：有轉址，讀得到，最新一筆 1.22 線 errata 已發 1.22.6（RHSA-2026:112670；文件還沒有列）；1.21 線 1.21.10（RHSA-2026:112679）、1.20 線 1.20.14（RHSA-2026:112664）（2026-12-10），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.22。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/
- NKP：讀得到，最新一筆 #0066（Critical，Dec 12, 2026，Version 1.1，CVE-2026-123007、CVE-2026-123633）；另有 #0069（Dec 11, 2026，新公告，CVE-2026-139281）、#0060（Dec 11, 2026，Version 1.5）（2026-12-12）。 網址：https://portal.nutanix.com/page/security/security-advisories/list
- NKP：讀得到，查詢名稱「NKP#release」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Black Duck SCA：讀得到，最新一筆 2026.7.2。 網址：https://docs.blackduck.com/r/blackduck/latest/black-duck-documentation/black-duck-sca-release-notes.html
- Black Duck SCA：打得開，頁面沒有可比對的清單，查詢名稱「Black Duck SCA#security」，最新一筆 政策頁（無公告清單）。 網址：https://www.blackduck.com/company/legal/security-commitments.html
- Coverity：讀得到，最新一筆 Coverity 2026.9.1（2026-11-24）。 網址：https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html
- Coverity：讀得到，最新一筆 December 2026（頁面 Last Updated 12/11/2026）（2026-12-11）。 網址：https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html
- Coverity：讀得到，查詢名稱「Coverity#release」，最新一筆 Dec 4, 2026：Black Duck Named a Leader in the 2026 Gartner® Magic Quadrant™ for Application Security Testing for Ninth Consecutive Year（2026-12-04）。 網址：https://news.blackduck.com/
- Coverity：讀得到，查詢名稱「Coverity#security」，最新一筆 Critical CVE-2026-1496: Coverity Connect Security Patch Available。 網址：https://www.blackduck.com/blog/coverity-connect-cve-2026-1496-security-advisory.html
- Seeker：讀得到，最新一筆 2026.5.1（2026-07-07）。 網址：https://docs.blackduck.com/r/seeker/latest/release-notes/release-notes.html
- Rancher / RKE2：讀得到，最新一筆 GHSA-8x6f-2v58-x6p7（2026-10-29）。 網址：https://github.com/rancher/rancher/security/advisories
- Software Risk Manager (SRM)：打得開，頁面沒有可比對的清單。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- NeuVector：讀得到，最新一筆 5.7.0（2026-11）。 網址：https://open-docs.neuvector.com/releasenotes/5x
- Software Risk Manager (SRM)：讀得到，最新一筆 v1.91.0（2026-11-17）。 網址：https://github.com/codedx/srm-k8s/releases

## 二、失效或搬家的網址

- CI/CD（JFrog Artifactory）：https://docs.jfrog.com/releases/docs/artifactory-release-notes 今天轉到 https://docs.jfrog.com/release-info/docs/get-started-with-release-notes 。新頁面說明 JFrog 的發行說明已經改版：SaaS 的更新改成一頁可以篩選的 SaaS Changelog，Self-Managed 的發行說明、版本資訊、已知問題與終止支援資訊搬到要登入的 Authenticated Release Notes（用 MyJFrog 或 Support Portal 的帳號登入）。公開頁面上已經看不到 Self-Managed 的版號，所以 JFrog Artifactory 今天列為無法確認，CI/CD 整項跟著列為無法確認。比對紀錄維持 2026-12-13 讀到的 Self-managed 7.173.27（2026-11-24）。沒有嘗試登入。JFrog 的說明頁：https://docs.jfrog.com/release-info/docs/changes-to-jfrog-release-notes
- NeuVector：https://documentation.suse.com/cloudnative/security/latest/en/5x.html 今天仍回 404。products.yaml 已在 11-22 改用 https://open-docs.neuvector.com/releasenotes/5x （PR #38），這個舊網址只留在比對紀錄裡，今天讀新網址，最新仍是 5.7.0。
- Rancher / RKE2：https://ranchermanager.docs.rancher.com/reference-guides/rancher-security/security-advisories-and-cves 今天仍然打得開、公告表格是空的，沒有任何一筆，已經連續十一天。網址沒有搬家；比對紀錄維持上一次讀到的 CVE-2026-88809（2026-10-29），檢查結果記成「頁面沒有可比對的清單」。
- OpenShift Pipelines：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/ 今天仍轉到 1.23 的文件。入口網址本身沒有失效，不改來源清單。
- OpenShift GitOps：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/ 今天仍轉到 1.22 的文件。入口網址本身沒有失效，不改來源清單。

## 三、新找到的來源

今天新找到 1 個，已經用上面那個 PR 加進 products.yaml。

- CI/CD（JFrog Artifactory）：JFrog Security Advisories，https://docs.jfrog.com/release-info/docs/jfrog-security-advisories 。JFrog 改版後仍然公開的頁面，列的是 JFrog 自己產品的 CVE（嚴重度、CVE 編號、摘要、產品、版本、發布日、更新日）。
- JFrog 另外兩個公開頁面今天沒有加進清單：SaaS Changelog（https://docs.jfrog.com/release-info/docs/jfrog-saas-changelog ）打得開，但內容是 SaaS 版依日期的更新，而且清單是頁面載入後才出現的，今天沒有讀到任何一筆；Deprecations 頁今天沒有打開。入口頁上寫的「Fixed Security Vulnerabilities」，照猜的網址打開是 404，JFrog 的說明頁把它列在要登入的那一邊。
- Nutanix 安全公告的 PDF（https://download.nutanix.com/alerts/Security_Advisory_00NN.pdf ，NN 是公告編號）今天重新下載 #0066、#0069、#0060、#0061 和昨天的比對，內容相同。這是從清單裡原本就有的 Nutanix Security Advisories 清單頁連過去的，不需要另外加。

## 四、第一次檢查、只建立基準的來源

今天 1 個。

- CI/CD（JFrog Artifactory）：JFrog Security Advisories，https://docs.jfrog.com/release-info/docs/jfrog-security-advisories 。表格最上面一筆是 CVE-2026-82329（Critical，Artifactory，Published 28 Aug 2026），當成基準，不算今天的更新。

## 五、版本選單出現的新版本

今天沒有新的主要版本。

- JFrog Artifactory：Self-Managed 的版號今天讀不到，產品現況維持 2026-12-13 讀到的 7.173.27。
- NKP：產品更新頁最新仍是 NKP 2.19。
- Vault：最新仍是 2.2.2。
- OpenShift：文件站的版本選單沒有變，最上面仍是 5.0；最新仍是 5.0.4。
- JBoss EAP：最新仍是 8.1 Update 9.1；Red Hat Product Errata 的篩選最上面仍是 RHBA-2026:113765。版本選單最上面仍是 8.2-beta，8.2 是否已正式發布今天沒有重新確認，不列為新版本。
- OpenShift Pipelines：文件站入口仍轉到 1.23，選單裡有 1.24。
- Rancher / RKE2：仍是 v2.15.4 與 v2.12.16。v2.16.0 的 release notes 網址今天沒有重新確認。
- NeuVector：release notes 最新仍是 5.7.0。

## 六、IBM 安全公告的查詢名稱

今天用 https://www.ibm.com/support/pages/securityapp/api/search?q=<產品名> 查，下面 10 個產品都有回應，查詢結果和昨天完全相同，沒有新公告，也沒有修訂。

- WebSphere Application Server：查詢名稱「WebSphere Application Server」，最新一筆仍是 node/7298902。
- WebSphere Liberty：查詢名稱「WebSphere Liberty」，最新一筆仍是 node/7298902。
- MQ：查詢名稱「IBM MQ」，最新一筆仍是 node/7284889、node/7284887 與 node/7284538。
- Instana：查詢名稱「Instana」，最新一筆仍是 node/7299558。
- Turbonomic：查詢名稱「Turbonomic」，最新一筆仍是 node/7300048。
- Concert：查詢名稱「IBM Concert Software」，最新一筆仍是 node/7299963 與 node/7299870。
- Guardium Cryptography Manager (GCM)：查詢名稱「Guardium Cryptography Manager」，最新一筆仍是 node/7294678。
- Quantum Safe Explorer (QSE)：查詢名稱「Quantum Safe Explorer」，最新一筆仍是 node/7298642。
- Vault：查詢名稱「Vault」，最新一筆仍是 node/7296773。
- Bob：查詢名稱「IBM Bob」，最新一筆仍是 node/7296453。

## 七、其他觀察

- 今天的來源由 109 個變成 110 個（新增 JFrog Security Advisories）。比對紀錄有改的 3 個：JFrog 的發行說明（網址換成新的入口頁，檢查結果改成頁面沒有可比對的清單）、JFrog Security Advisories（新增，建立基準）、Rancher 文件站的安全公告頁（只改備註裡的日期）。其餘 107 個相同。
- 今天 26 項產品都沒有更新。CI/CD 列為無法確認是因為 JFrog Artifactory 一個工具，其餘 11 個工具都確認過、沒有更新。
- 要請 George 決定的一件事：JFrog Artifactory 的 Self-Managed 版號以後每天都讀不到（要登入），照現在的規格 CI/CD 會每天列為無法確認。可以選的做法寫在今天的回報裡，George 決定前維持現狀。
- OpenShift：Red Hat Security Bulletins 清單和昨天相同；RHSB-2026-022 公告頁的內文今天讀了兩次都沒有讀到文字，沒有逐字比對。
- NKP：Nutanix 清單最上面幾筆和昨天相同，四份 PDF 轉成文字後和昨天完全相同。
- JBCS httpd：CVE-2026-137827 還沒有 JBCS 的 errata，產品狀態是無更新。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面一筆和昨天相同。
- HashiCorp 的 Security at HashiCorp 頁用一般方式讀回 429，改用瀏覽器開得起來。
- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有嘗試登入。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- CISA KEV：catalogVersion 2026.12.11，共 1826 筆，和上一次讀到的相同。CVE-2026-140097（Vite）的到期日是今天。
- 新聞來源：HashiCorp 那篇 Terraform Enterprise 2.1 的文章仍回 429，沒有讀到，沒有寫進新知識；IBM Research 一篇 AI agent 的文章打得開但沒有取到內文，沒有寫；SUSE 的訂閱來源回 404，沒有讀到；GitHub changelog 的「Decision models in GitHub Copilot」照猜的網址打開是 404，只看到標題，沒有寫；iThome 的訂閱來源沒有日期，日期取自各篇文章的頁面。
- CVE 段今天 4 則都沒有 CVE 編號，都只讀了媒體報導（The Hacker News 三則、BleepingComputer 一則），原廠或研究單位的原文都沒有打開，已在各則寫明。
- 台灣 IT 今天只有 1 則。週末新消息少，沒有湊數。
- 新知識第五則（Tracebit 的實驗）讀的是 BleepingComputer 的報導，不是 Tracebit 的原文；第三、四則只讀了文章的主要段落。
- 今天是星期一，新知識段沒有本週回顧與動手題。

### 今天沒有重新打開的來源

今天沒有。110 個來源今天都打開過。

今天打開後失敗的來源（1 個）：

- NeuVector：打不開，最新一筆 5.6.4（2026-10）。 網址：https://documentation.suse.com/cloudnative/security/latest/en/5x.html（回 404）

## 建立基準時看到的安全公告（不算當天更新）

- JFrog Security Advisories 的表格最上面幾筆：CVE-2026-82329（Critical，28 Aug 2026，Artifactory 可能的驗證繞過）、CVE-2026-70551（High，25 Aug 2026）、CVE-2026-70550（Medium，25 Aug 2026）、CVE-2026-70548（Low，25 Aug 2026）、CVE-2026-69104（High，25 Aug 2026）。都是 8 月的公告，不算今天的更新。來源：https://docs.jfrog.com/release-info/docs/jfrog-security-advisories

## 沒有更新到的產品頁

沒有。24 個產品頁今天更新了日期與狀態；今天沒有產品有更新，只有 CI/CD 的產品頁加了 2026-12-14 的紀錄（JFrog Artifactory 無法確認），狀態改成無法確認。Software Risk Manager (SRM) 是無法確認，CMC 沒有公開來源，這兩頁的內容不需要變動，「最後檢查」維持「—」。
