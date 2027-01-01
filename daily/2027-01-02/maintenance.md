# 清單維護｜2027-01-02

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 來源清單修正（products.yaml）

今天沒有修正，沒有送 PR。

- 今天沒有把任何來源由未確認改成已確認。
- 今天沒有新增來源。Red Hat 的 CVE 資料今天為了查證 CVE 開過，不是產品來源，沒有加進清單。
- 可能要改的來源（等 George 決定，今天不改）：Coverity 地端版的 release notes，清單上的網址是版本專屬頁 coverity-2026.9.1-release-notes.html。2026.12.0 出在另一頁 https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-current-release-notes.html 。舊網址今天還打得開，所以沒有改；我的建議是把來源改成 current 那一頁。
- 可能要加的來源（等 George 決定，今天不改）：OpenShift Compliance Operator（2026-12-23 提出）與 cert-manager Operator（2026-12-25 提出）這類 Operator 的公告，掛在各自的產品名稱底下，不在清單用的 OpenShift Container Platform 篩選結果裡。
- GCM：IBM 的公告寫產品改名為 IBM Quantum Safe Cryptography Manager（QSCM）。清單裡 GCM 的三個來源今天都還讀得到，網址沒有失效，所以今天不改。等 2.1.0 的文件頁出現、確認新網址後，再送 PR 改來源與查詢名稱。
- JFrog Artifactory 的發行說明入口頁（https://docs.jfrog.com/release-info/docs/get-started-with-release-notes ）今天仍然打得開、沒有版號，Self-Managed 的發行說明仍然要登入。清單 2026-12-14 已經改過，今天不用再改。

## 一、今天實際打開並確認的來源

共 109 個。

- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 9.0.5.29（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/715559
- WebSphere Application Server：讀得到，最新一筆 8.5.5.31（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/611243
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 頁面 Modified 2026-12-14（Liberty 26.0.0.12、9.0.5.30、8.5.5.32 的預計日期都是 TBD）（2026-12-14）。 網址：https://www.ibm.com/support/pages/node/715553
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server#security」，最新一筆 9.0.5.29（2026-09-08）。 網址：https://www.ibm.com/support/pages/node/715559
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 26.0.0.11（2026-11-03）。 網址：https://www.ibm.com/support/pages/node/715557
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 頁面 Modified 2026-12-14（26.0.0.11 已發布 2026-11-03；26.0.0.12 的預計日期是 TBD）（2026-12-14）。 網址：https://www.ibm.com/support/pages/node/715553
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
- CI/CD：讀得到，最新一筆 GitLab 19.6.4（Patch Release 19.6.4、19.5.11、19.4.13；月度版仍為 19.6）（2026-12-15）。 網址：https://docs.gitlab.com/releases/
- CI/CD：讀得到，最新一筆 Actions 相關最新 2026-12-02（pull_request_target enforcement begins December 2）（2026-12-02）。 網址：https://github.blog/changelog/
- CI/CD：讀得到，最新一筆 v2.339.1（2026-12-16）。 網址：https://github.com/actions/runner/releases
- CI/CD：讀得到，最新一筆 Azure DevOps Server Patch 10（2026-12-08）。 網址：https://learn.microsoft.com/en-us/azure/devops/server/release-notes/azuredevopsserver?view=azure-devops
- CI/CD：讀得到，最新一筆 v1.20.0（2026-12-24）；同一天發布修補版 v1.18.2、v1.15.8、v1.12.6、v1.9.12、v1.6.11（2026-12-24）。 網址：https://github.com/tektoncd/pipeline/releases
- CI/CD：讀得到，最新一筆 GHSA-wjxp-xrpv-xpff（最新一筆 2026-04-21）（2026-04-21）。 網址：https://github.com/tektoncd/pipeline/security/advisories
- CI/CD：讀得到，最新一筆 v3.6.7 / v3.5.13 / v3.4.19（2026-12-15）。 網址：https://github.com/argoproj/argo-cd/releases
- CI/CD：讀得到，最新一筆 GHSA-32j2-vqvw-hj3m（同一天另有 GHSA-43vj-mr2c-f2gw、GHSA-fjhc-m6c2-3224、GHSA-88wr-8qw5-5gwv）（2026-12-15）。 網址：https://github.com/argoproj/argo-cd/security/advisories
- CI/CD：讀得到，最新一筆 v2.10.2（2026-12-10）。 網址：https://github.com/fluxcd/flux2/releases
- CI/CD：讀得到，最新一筆 GHSA-mwcp-qpcg-fr7c（2026-08-11）。 網址：https://github.com/fluxcd/flux2/security/advisories
- CI/CD：讀得到，最新一筆 v2.15.5（另有 v2.16.0）（2026-11-12）。 網址：https://github.com/goharbor/harbor/releases
- CI/CD：讀得到，最新一筆 GHSA-9v4x-3qc3-g6j2 與 GHSA-fqv2-qvfw-f5hq（都是 2026-12-22）（2026-12-22）。 網址：https://github.com/goharbor/harbor/security/advisories
- CI/CD：讀得到，最新一筆 3.99.3（2026-12-28）。 網址：https://help.sonatype.com/en/release-notes.html
- CI/CD：打得開，頁面沒有可比對的清單，最新一筆 Self-managed 7.173.27（2026-12-13 在舊頁面最後一次讀到；2026-12-14 起新的入口頁沒有版本清單，Self-Managed 發行說明要登入）（2026-11-24）。 網址：https://docs.jfrog.com/release-info/docs/get-started-with-release-notes
- CI/CD：讀得到，最新一筆 CVE-2026-82329（2026-08-28）。 網址：https://docs.jfrog.com/release-info/docs/jfrog-security-advisories
- Vault：讀得到，最新一筆 2.2.3（2026-12-21）。 網址：https://developer.hashicorp.com/vault/docs/updates/release-notes
- Vault：讀得到，最新一筆 2.2.2。 網址：https://github.com/hashicorp/vault/blob/main/CHANGELOG.md
- Vault：讀得到，最新一筆 HCSEC-2026-64（Updated: December 17, 2026；HashiCorp CI 系統的安全更新，不限單一產品；Vault 專屬的最新一筆仍是 HCSEC-2026-60）（2026-12-17）。 網址：https://discuss.hashicorp.com/c/security/52
- Vault：打得開，頁面沒有可比對的清單。 網址：https://www.hashicorp.com/en/trust/security
- Bob：讀得到，最新一筆 2.4.0（2026-12）。 網址：https://bob.ibm.com/docs/ide/changelog
- Bob：讀得到，最新一筆 2.2.0（2026-12）。 網址：https://bob.ibm.com/docs/shell/changelog
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/rss.xml
- Rancher / RKE2：讀得到，最新一筆 v2.15.5（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.15/en/release-notes/v2.15.3.html
- Rancher / RKE2：讀得到，最新一筆 v2.12.17（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.12/en/release-notes/v2.12.9.html
- Rancher / RKE2：讀得到，最新一筆 v1.37.4+rke2r1（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.37.X.html
- Rancher / RKE2：讀得到，最新一筆 v1.35.12+rke2r1（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.35.X.html
- Rancher / RKE2：讀得到，最新一筆 CVE-2026-144838（同一天另有 CVE-2026-144836、CVE-2026-144837）（2026-12-16）。 網址：https://ranchermanager.docs.rancher.com/reference-guides/rancher-security/security-advisories-and-cves
- Rancher / RKE2：讀得到，最新一筆 GHSA-x7xj-jvwp-97rv（最新一筆 2024-10-25）（2024-10-25）。 網址：https://github.com/rancher/rke2/security
- Rancher / RKE2：打得開，頁面沒有可比對的清單，查詢名稱「Rancher / RKE2」。 網址：https://www.suse.com/support/security/rancher-security/
- NKP：讀得到，查詢名稱「NKP」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Confluent Platform：讀得到，最新一筆 Confluent Platform 8.4（最新 patch 8.4.2；changelog 寫 Released December 2026）（2026-12）。 網址：https://docs.confluent.io/platform/current/release-notes/index.html
- Confluent Platform：讀得到，最新一筆 CVE-2026-123633 and CVE-2026-123007 NGINX Vulnerabilities Notification（無 CONFSA 編號）；有編號的最新是 CONFSA-2026-37（2026-11-19）。 網址：https://support.confluent.io/hc/en-us/sections/360008413952-Security-Advisories-and-Security-Release-Notes
- Palsys One：讀得到，最新一筆 New on December 27, 2026（2026-12-27）。 網址：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html
- Palsys One：讀得到，查詢名稱「Palsys One」，最新一筆 2.2.0。 網址：https://help.hcl-software.com/appscan/360/2.2.0/360_whats_new.html
- MQ：讀得到，查詢名稱「MQ」，最新一筆 node/7284889（與 node/7284887、node/7284538 同為 2026-12-08）（2026-12-08）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 node/7302928（Liberty 的查詢名稱查不到，從 WebSphere Application Server 的查詢讀到）（2026-12-29）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 node/7302928（2026-12-29）。 網址：https://www.ibm.com/support/pages/bulletin/
- Vault：讀得到，查詢名稱「Vault」，最新一筆 node/7296773（2026-11-13）。 網址：https://www.ibm.com/support/pages/bulletin/
- Instana：讀得到，查詢名稱「Instana」，最新一筆 node/7303316（2026-12-31）。 網址：https://www.ibm.com/support/pages/bulletin/
- Concert：讀得到，查詢名稱「Concert」，最新一筆 node/7166857(IBM Concert);node/7303313、node/7303320、node/7303319、node/7303318(IBM Concert Software)（2026-12-31）。 網址：https://www.ibm.com/support/pages/bulletin/
- Guardium Cryptography Manager (GCM)：讀得到，查詢名稱「GCM」，最新一筆 node/7302797（2026-12-28）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，查詢名稱「QSE」，最新一筆 node/7300655（2026-12-15）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 node/7298642（2026-11-30）。 網址：https://www.ibm.com/support/pages/security-bulletin-ibm-quantum-safe-explorer-affected-multiple-vulnerabilities-1
- Bob：讀得到，查詢名稱「Bob」，最新一筆 node/7303276（2026-12-31）。 網址：https://www.ibm.com/support/pages/bulletin/
- Turbonomic：讀得到，查詢名稱「Turbonomic」，最新一筆 node/7302398（2026-12-23）。 網址：https://www.ibm.com/support/pages/bulletin/
- MQ：讀得到，最新一筆 頁面 Last Updated 2026-10-22（2026-10-22）。 網址：https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=mq-whats-new-changed-in-1000
- MQ：讀得到，最新一筆 MQ 10.0.1（2026-10-22）。 網址：https://www.ibm.com/docs/en/ibm-mq/10.0.x?topic=am-whats-new-changed-in-mq-100x-continuous-delivery
- MQ：讀得到，最新一筆 MQ 9.4.5（2026-05-07）。 網址：https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=am-whats-new-changed-in-mq-94x-continuous-delivery
- MQ：讀得到，最新一筆 頁面 Last Updated 2026-05-07（2026-05-07）。 網址：https://www.ibm.com/docs/en/ibm-mq/9.4.x?topic=mq-whats-new-changed-in-940
- Instana：讀得到，最新一筆 1.0.329（2026-11-02）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-whats-new
- Instana：讀得到，最新一筆 Self-Hosted Standard Edition 1.16.1 / Custom Edition 1.13.1 / Classic Edition 329-1（頁面 Last Updated 2026-12-18）（2026-12-18）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=release-notes
- Instana：讀得到，最新一筆 1.16.1（2026-12-17）。 網址：https://www.ibm.com/docs/en/instana-observability/standard/1.0.329?topic=releases-standard-edition-release-notes
- Instana：讀得到，最新一筆 頁面 Last Updated 2026-08-27（2026-08-27）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-security-compliance
- Instana：讀得到，最新一筆 頁面 Last Updated 2026-11-05（2026-11-05）。 網址：https://www.ibm.com/docs/en/instana-observability/saas?topic=notes-deprecated-removed-features
- Turbonomic：有轉址，讀得到，最新一筆 8.21.5（2026-11-11），轉到 https://www.ibm.com/docs/en/tarm/8.21.5?topic=notes-whats-new。 網址：https://www.ibm.com/docs/en/tarm/8.16.x?topic=notes-whats-new
- Concert：讀得到，最新一筆 3.0.1.1（2026-08-25）。 網址：https://www.ibm.com/docs/en/concert/3.0.x?topic=release-notes
- Concert：讀得到，最新一筆 3.1.0.4（2026-11-30）。 網址：https://www.ibm.com/docs/en/concert/3.1.x?topic=notes-whats-new
- Concert：讀得到，最新一筆 3.0.1.1（2026-08-25）。 網址：https://www.ibm.com/docs/en/concert/3.0.x?topic=notes-whats-new
- Concert：打得開，頁面沒有可比對的清單。 網址：https://www.ibm.com/new/roadmaps/concert
- Guardium Cryptography Manager (GCM)：有轉址，讀得到，最新一筆 2.0.0（2026-06-06），轉到 https://www.ibm.com/docs/en/guardium-cm/2.0.0?topic=release-notes。 網址：https://www.ibm.com/docs/en/guardium-cm/2.0.x?topic=release-notes
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 2.4.0.0（讀自 What's new 頁）（2026-12-18）。 網址：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes
- OpenShift：有轉址，讀得到，最新一筆 5.0（errata 已發 5.0.6，RHSA-2026:115074；文件站的 release notes 今天沒有重新讀）（2026-12-16），轉到 https://docs.redhat.com/en/documentation/openshift_container_platform/5.0。 網址：https://docs.redhat.com/en/documentation/openshift_container_platform/
- OpenShift：讀得到，查詢名稱「OpenShift」，最新一筆 RHSA-2026:120864（5.0 的 TALM，Important，2026-12-21）與 RHSA-2026:120684（4.22 的 TALM，Important，2026-12-21）仍是最新的 RHSA；之後另有 22 份 RHBA，最上面是 RHBA-2026:122173（Support Log Gather 5.0，2026-12-23），都是 RHBA；5.0 到 4.19 各線最新仍是 2026-12-16 的 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60（2026-12-21）。 網址：https://access.redhat.com/errata-search/
- OpenShift：讀得到，最新一筆 RHSB-2026-024（DirtyWrap，Important，December 16, 2026）（2026-12-16）。 網址：https://access.redhat.com/security/vulnerabilities/
- JBoss EAP：讀得到，最新一筆 8.1 Update 9.1（選單仍有 8.2-Beta，未 GA）。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1
- JBoss EAP：讀得到，最新一筆 8.1 Update 9.1（依文件首頁清單；本頁無各次 Update 清單）（2026-11-11）。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_enterprise_application_platform/8.1/html-single/release_notes_for_red_hat_jboss_enterprise_application_platform_8.1/index
- JBoss EAP：有轉址，讀得到，最新一筆 JBoss Enterprise Application Platform 8.1 Update 9.1 Release Notes（2026-11-11），轉到 https://access.redhat.com/kb/7149700。 網址：https://access.redhat.com/articles/7149700
- JBoss EAP：讀得到，查詢名稱「JBoss EAP」，最新一筆 RHBA-2026:120616（另有 RHBA-2026:120615、RHBA-2026:120266）（2026-12-21）。 網址：https://access.redhat.com/errata-search/
- JBoss EAP：讀得到，最新一筆 Updated on September 23, 2026 at 2:03 PM（2026-09-23）。 網址：https://access.redhat.com/kb/6961381
- JBCS httpd：有轉址，讀得到，最新一筆 2.4.62 Service Pack 9（2026-12-16），轉到 https://docs.redhat.com/en/documentation/red_hat_jboss_core_services/2.4.62。 網址：https://docs.redhat.com/en/documentation/red_hat_jboss_core_services
- JBCS httpd：讀得到，查詢名稱「JBCS httpd」，最新一筆 RHSA-2026:115150（另有 RHSA-2026:115147）（2026-12-16）。 網址：https://access.redhat.com/errata-search/
- 3scale：讀得到，最新一筆 2.16。 網址：https://docs.redhat.com/en/documentation/red_hat_3scale_api_management/2.16
- 3scale：讀得到，最新一筆 CVE-2026-128085（清單第一筆）。 網址：https://access.redhat.com/products/red-hat-3scale-api-management
- 3scale：讀得到，最新一筆 Updated on November 5, 2025 at 8:59 AM（2025-11-05）。 網址：https://access.redhat.com/kb/2787991
- CI/CD：有轉址，讀得到，最新一筆 1.25（errata 已發 1.25.0，RHEA-2026:117101）；1.24 線 errata 已發 1.24.5（RHSA-2026:117886）；1.23 線 errata 已發 1.23.6（RHSA-2026:121455、RHSA-2026:121458、RHSA-2026:121952）（2026-12-22），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/1.25。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/
- CI/CD：有轉址，讀得到，最新一筆 1.23 線 errata 已發 1.23.1（RHSA-2026:121691）；1.22 線 1.22.8（RHSA-2026:121570）、1.21 線 1.21.12（RHSA-2026:121523）、1.20 線 1.20.14（RHSA-2026:112664）（2026-12-22），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.23。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/
- NKP：讀得到，最新一筆 #0070（High，Version 1.0，2026-12-22，CVE-2026-145930，NKP 列為 Impacted）；#0061 改為 Version 1.7（2026-12-22）（2026-12-22）。 網址：https://portal.nutanix.com/page/security/security-advisories/list
- NKP：讀得到，查詢名稱「NKP#release」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Black Duck SCA：讀得到，最新一筆 2026.11.0（2026-12-15）。 網址：https://docs.blackduck.com/r/blackduck/latest/black-duck-documentation/black-duck-sca-release-notes.html
- Black Duck SCA：打得開，頁面沒有可比對的清單，查詢名稱「Black Duck SCA#security」，最新一筆 政策頁（無公告清單）。 網址：https://www.blackduck.com/company/legal/security-commitments.html
- Coverity：讀得到，最新一筆 Coverity 2026.12.0（頁面 Last Updated 12/22/2026；在 coverity-current-release-notes.html，清單上的網址仍是 2026.9.1 那一頁）（2026-12-22）。 網址：https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html
- Coverity：讀得到，最新一筆 December 2026（頁面 Last Updated 12/18/2026）（2026-12-18）。 網址：https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html
- Coverity：讀得到，查詢名稱「Coverity#release」，最新一筆 Dec 4, 2026：Black Duck Named a Leader in the 2026 Gartner® Magic Quadrant™ for Application Security Testing for Ninth Consecutive Year（2026-12-04）。 網址：https://news.blackduck.com/
- Coverity：讀得到，查詢名稱「Coverity#security」，最新一筆 Critical CVE-2026-1496: Coverity Connect Security Patch Available。 網址：https://www.blackduck.com/blog/coverity-connect-cve-2026-1496-security-advisory.html
- Seeker：讀得到，最新一筆 2026.5.1（2026-07-07）。 網址：https://docs.blackduck.com/r/seeker/latest/release-notes/release-notes.html
- Rancher / RKE2：讀得到，最新一筆 GHSA-8x6f-2v58-x6p7（2026-10-29）。 網址：https://github.com/rancher/rancher/security/advisories
- Software Risk Manager (SRM)：打得開，頁面沒有可比對的清單。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- NeuVector：讀得到，最新一筆 5.7.0（2026-11）。 網址：https://open-docs.neuvector.com/releasenotes/5x
- Software Risk Manager (SRM)：讀得到，最新一筆 v1.92.0（2026-12-22）。 網址：https://github.com/codedx/srm-k8s/releases

## 二、失效或搬家的網址

今天沒有新的。下面是先前就有、今天仍然一樣的：

- OpenShift Pipelines：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/ 和昨天相同，轉到 1.25 的文件。入口網址本身沒有失效，不改來源清單。
- OpenShift GitOps：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/ 和昨天相同，轉到 1.23 的文件。入口網址本身沒有失效，不改來源清單。
- GCM：release notes 的網址今天讀到的最終網址是 https://www.ibm.com/docs/en/quantum-safe/quantum-safe-cm/2.0.0?topic=release-notes ，讀得到，頁面 Last Updated 仍是 2026-06-06。這份清單先前記的路徑沒有 quantum-safe 這一層；是今天才變，還是先前記得不完整，無法確認。網址沒有失效，不改來源清單。
- CI/CD（JFrog Artifactory）：發行說明入口頁 https://docs.jfrog.com/release-info/docs/get-started-with-release-notes 打得開，但 Self-Managed 的版本資訊放在要登入的 Authenticated Release Notes，公開頁面上看不到版號。JFrog Artifactory 今天仍列為無法確認；CI/CD 的其他 11 個工具今天都確認沒有更新，整項列為無更新。比對紀錄維持 2026-12-13 讀到的 Self-managed 7.173.27（2026-11-24）。沒有嘗試登入。
- NeuVector：https://documentation.suse.com/cloudnative/security/latest/en/5x.html 今天仍回 404。products.yaml 已在 11-22 改用 https://open-docs.neuvector.com/releasenotes/5x （PR #38），這個舊網址只留在比對紀錄裡，今天讀新網址，最新仍是 5.7.0。

## 三、新找到的來源

今天沒有。

## 四、第一次檢查、只建立基準的來源

今天沒有。

## 五、版本選單出現的新版本

今天沒有新的版本。Turbonomic 的 8.22.0 與修補 8.22.0.1、GCM 的 2.1.0.0（改名為 IBM Quantum Safe Cryptography Manager）、Concert Software 3.2.0（Concert Protect 3.2.0 與 Concert Platform 3.0.5）仍然只出現在安全公告裡，文件站還沒有；3.2.0 的文件頁今天沒有去找。Bob Premium Package for DevSecOps 1.0.3（2026-12-31 寫過）的文件頁今天也沒有打開。沒有新的主要版本。

- OpenShift：5.0 到 4.19 各線的叢集版本沒有新的修補版，產品現況表的版本維持 5.0.6。Red Hat Product Errata 的篩選今天沒有新的公告，最上面仍是 RHBA-2026:122173（2026-12-23）。
- Instana：自架的 Standard Edition 仍是 1.16.1；SaaS 仍是 1.0.329；Custom Edition 仍是 1.13.1。今天沒有新的。
- QSE：What's new 頁最上面仍是 2.4.0.0；頁面的 Last Updated 仍是 2026-12-24。
- NKP：產品更新頁 NKP 的最新一篇仍是 2.19。安全公告清單最上面仍是 #0070。
- Rancher / RKE2：Rancher 與 RKE2 的版本清單和昨天相同。GitHub 發行頁的 v1.38.0-rc3 是候選版本，不算。
- CI/CD（OpenShift Pipelines）：三條線仍是 1.25.0、1.24.5、1.23.6，今天沒有新的公告。
- CI/CD（OpenShift GitOps）：三條線仍是 v1.23.1、v1.22.8、v1.21.12，1.20 線仍是 1.20.14。
- CI/CD（Argo CD）：三條線仍是 v3.6.7、v3.5.13、v3.4.19。發行頁仍有 v3.7.0-rc1，是候選版本，不算。
- CI/CD（GitHub Actions）：actions/runner 最新仍是 v2.339.1。
- CI/CD（GitLab）：最新仍是 19.6.4。
- CI/CD（Jenkins）：LTS 最新仍是 2.580.3。
- CI/CD（Tekton）：Pipelines 最新仍是 v1.20.0（2026-12-24）；舊線修補版仍是 v1.18.2、v1.15.8、v1.12.6、v1.9.12、v1.6.11。
- CI/CD（Nexus Repository）：最新仍是 3.99.3（2026-12-28），今天沒有新的。
- JFrog Artifactory：Self-Managed 的版號今天讀不到，產品現況維持 2026-12-13 讀到的 7.173.27。
- Palsys One：HCL AppScan on Cloud 的 What's new 最上面仍是 New on December 27, 2026（2026-12-26 讀到並寫過的那一筆），今天沒有新的。
- JBCS httpd：最新仍是 2.4.62 SP9。
- JBoss EAP：文件最上面仍是 8.1 Update 9.1；Red Hat Product Errata 的篩選最上面仍是 RHBA-2026:120616。知識庫文章 7149700 今天打得開，頁面上的更新時間沒有重新比對。
- WebSphere Application Server：最新仍是 9.0.5.29 與 8.5.5.31。
- WebSphere Liberty：最新仍是 26.0.0.11。
- MQ：兩頁的 Last Updated 仍是 2026-10-22 與 2026-05-07。
- Turbonomic：文件站最新仍是 8.21.5。安全公告 node/7302398 寫的 8.22.0 與修補 8.22.0.1 文件站還沒有看到，產品現況表的版本先不改。
- Concert：文件站的 What's new 最上面仍是 3.1.0.4（Last Updated 2026-12-22）。2026-12-31 的安全公告寫的 Concert Software 3.2.0（Protect 3.2.0、Platform 3.0.5）與 Platform 的 3.0.5-patch01、3.0.4.1-patch01，文件站還沒有看到說明；3.2.0 的文件頁今天沒有去找。
- Black Duck SCA：仍是 2026.11.0。
- Coverity：仍是 2026.12.0，在 https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-current-release-notes.html 。
- Seeker：仍是 2026.5.1。
- Vault：release notes 頁最上面仍是 2.2.3。GitHub 的發行頁和昨天相同。
- NeuVector：release notes 最新仍是 5.7.0。
- Confluent Platform：release notes 頁最上面仍是 8.4，最新的 patch 仍是 8.4.2（2027-01-01 寫過）。安全公告清單最上面和昨天相同。
- GCM：文件站的 release notes 仍是 2.0.0 的文件；https://www.ibm.com/docs/en/quantum-safe-cm/2.1.0?topic=release-notes 今天仍然找不到頁面。找到之後要確認文件網址有沒有換，再決定要不要改來源清單。
- Bob：IDE Changelog 最上面仍是 2.4.0；Shell Changelog 最上面仍是 2.2.0。今天沒有新的。
- CI/CD（Harbor）：發行頁和昨天相同，仍記 v2.15.5（另有 v2.16.0）。
- 3scale：仍是 2.16.5，今天沒有新的。

## 六、IBM 安全公告的查詢名稱

今天用 https://www.ibm.com/support/pages/securityapp/api/search?q=<產品名> 查，下面 10 個產品都有回應，10 個查詢都和昨天相同，沒有新的公告。

- WebSphere Application Server：查詢名稱「WebSphere Application Server」，最新一筆仍是 node/7302928（2026-12-29）。
- WebSphere Liberty：Liberty 的查詢名稱（WebSphere Application Server Liberty）的查詢結果和昨天相同，仍查不到 node/7302928；產品頁的最新一筆仍是 node/7302928（2026-12-29），是 2026-12-31 從 WebSphere Application Server 的查詢讀到的。
- MQ：查詢名稱「IBM MQ」，最新一筆仍是 node/7284889、node/7284887 與 node/7284538。
- Instana：查詢名稱「Instana」，最新一筆仍是 node/7303316（2026-12-31）。今天這個查詢回傳的筆數和昨天不同（去掉重複後 86 筆，昨天 75 筆），多出來的都是較早的公告。
- Turbonomic：查詢名稱「Turbonomic」，最新一筆仍是 node/7302398（2026-12-23）。這份公告同時點名 IBM Concert platform，但用 Concert 的查詢名稱查不到。
- Concert：查詢名稱「IBM Concert Software」，最新仍是 2026-12-31 的四筆：node/7303313、node/7303320、node/7303319、node/7303318。
- Guardium Cryptography Manager (GCM)：查詢名稱「Guardium Cryptography Manager」，最新一筆仍是 node/7302797（2026-12-28）。用新名稱 IBM Quantum Safe Cryptography Manager 查不查得到公告，今天沒有試。
- Quantum Safe Explorer (QSE)：查詢名稱「Quantum Safe Explorer」，最新一筆仍是 node/7300655。
- Vault：查詢名稱「Vault」，最新一筆仍是 node/7296773。
- Bob：查詢名稱「IBM Bob」，最新一筆仍是 node/7303276（2026-12-31）。

## 七、其他觀察

- 今天的來源仍是 110 個，沒有增減，110 個都打開過。比對紀錄今天沒有改，110 個都和昨天相同。
- 今天有更新的產品 0 項；昨天是 4 項（Instana、Concert、Bob、Confluent Platform），今天都回到無更新。
- 來源頁面今天值得記的兩處，都不算產品更新：IBM Security Bulletins 入口的 Instana 查詢，回傳的筆數和昨天不同（去掉重複後 86 筆，昨天 75 筆），最上面仍是 node/7303316；Red Hat 的安全資料（CSAF）2026-12-30 之後有 4 筆公告（RHSA-2026:123222、RHSA-2026:123223、RHSA-2026:123224、RHSA-2026:123225），是 Ansible Automation Platform 的，不是我們追蹤的產品。
- CISA KEV 以今天抓的 JSON 為準：catalogVersion 2026.12.31，1883 筆，和昨天相同，沒有新增也沒有移除。
- CVE 查證：今天寫出編號的 CVE 共 5 個：Forgejo 的 1 個（CVE 第一則）、元大證券 OneAPI 的 1 個與哈瑪星 MeetingHub 的 3 個（CVE 第二則，內容在台灣段）。NVD 與 EPSS 在 02:08 到 02:10 查（NVD API、FIRST 的 EPSS API，EPSS 的資料日期是 2027-01-01）；KEV 用今天抓的清單（catalogVersion 2026.12.31）比對，5 個都不在清單上；Red Hat 的 CVE 資料 5 個都查了，5 個都回 404。
- CVE-2026-159194（Forgejo）：NVD 的狀態是 Deferred，9.9 是 MITRE 給的。TWCERT/CC 的四個（CVE-2026-162317、CVE-2026-161467、CVE-2026-161468、CVE-2026-161469）：NVD 的狀態都是 Received，分數都是 TWCERT/CC 給的。
- CVE-2026-162317 的兩個分數差很多（CVSS 4.0 的 8.2、CVSS 3.1 的 5.9），照來源各自寫，沒有判斷。
- 報導裡有、但今天沒有寫出編號的 CVE：The Hacker News 彙整文章（ThreatsDay）裡的其他項目；Red Hat 那 4 筆 Ansible Automation Platform 公告的編號。這些今天沒有查證紀錄，所以不寫編號。OpenSSH 10.7 的那一段，文章本身沒有給編號。
- 今天最需要注意的一件事選的是新知識第一則（Foxit），不是 CVE：這一則沒有 CVE 編號，所以摘要頁那一格沒有安全查證紀錄。
- 要請 George 決定的一件事（2027-01-01 提出，還沒有回覆）：Concert 的公告寫的修正版是 Concert Software 3.2.0，文件站的 What's new 最上面仍是 3.1.0.4。產品現況表的版本沒有改（維持 3.1.0.4）。我的做法是等文件站出現 3.2.0 再改，和 Turbonomic 8.22.0、GCM 2.1.0.0 的處理相同。
- 要請 George 決定的一件事（2027-01-01 提出，還沒有回覆）：Confluent Platform 8.4.2 的發布日 changelog 只寫「December 2026」。產品總表的「原廠最近一次更新」寫 2026-12（版本），紀錄的日期也只寫到月份。這樣寫可不可以，請 George 決定。
- 要請 George 決定的一件事（2026-12-31 提出，還沒有回覆）：WebSphere 的 Java SDK 公告（node/7302928）標題與受影響產品都寫了 Liberty，但用 Liberty 的查詢名稱查不到。2026-12-31 兩項都算有更新。
- 要請 George 決定的一件事（2026-12-26 提出，還沒有回覆）：HCL AppScan on Cloud 的最新一筆標「New on December 27, 2026」，2026-12-26 讀到時比當天晚一天。那天照來源頁面寫，產品現況表的「原廠最近一次更新」寫 2026-12-27（版本）。這樣處理對不對，請 George 決定；決定前照來源頁面寫。
- 要請 George 決定的一件事（2026-12-25 提出，還沒有回覆）：同一份 IBM 公告（node/7302398）同時點名 Turbonomic 與 Concert 時，Concert 要不要也算有更新。2026-12-25 兩項都算有更新。
- 要請 George 決定的一件事（2026-12-14 提出，還沒有回覆）：JFrog Artifactory 的 Self-Managed 版號每天都讀不到（要登入），其他工具都沒有更新的日子，CI/CD 整項要列無更新還是無法確認。今天其他 11 個工具都沒有更新，整項照先前的做法列為無更新，JFrog 單獨標示無法確認。
- GCM 改名：晨報的產品名稱今天仍寫 GCM。26 項產品的名稱定在 products.yaml，要不要改成 QSCM 由 George 決定。IBM 文件站今天仍然沒有 2.1.0 的頁面；我的建議仍是等文件站出 2.1.0 的頁面、看到正式名稱後再改。
- JBoss EAP：「原廠最近一次更新」仍是 2026-12-21，那一筆是 RHBA（修正公告）。RHBA 要不要算進「公告」，12-21 已經提過，等 George 決定；決定前照「安全公告來源頁上最新的一筆」寫。
- Harbor：公告寫「v2.15.4 is the latest release」，來源頁先前記的是 v2.15.5（另有 v2.16.0）。兩邊對不起來，原因還沒有查清楚，產品頁不改。
- HashiCorp 的安全公告清單用一般方式讀回 429、Confluent 的安全公告清單回 403，都改用瀏覽器開得起來，最上面和昨天相同。
- Red Hat 文件站（docs.redhat.com）、IBM 文件站與 Black Duck 文件站的頁面用瀏覽器開：版本與 Last Updated 都和昨天相同。
- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有嘗試登入。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- 新聞來源：iThome 的訂閱來源沒有日期，日期取自各篇文章的頁面。2027-01-01 是元旦假期，iThome 當天的文章裡沒有看到台灣的資安事件，台灣段改用 TWCERT/CC 2026-12-29、2026-12-30 的兩份漏洞公告（先前的晨報沒有寫過）。
- 各則讀到哪裡：新知識第一、二則讀的是 The Hacker News 的報導全文；第三則讀的是 Kubernetes 部落格的文章全文。CVE 第一則讀的是 The Hacker News 彙整文章裡的一段與 NVD 的紀錄；第二則是台灣段兩份公告的查證結果。台灣兩則讀的是 TWCERT/CC 的公告全文。AI 第一則讀的是 The Hacker News 的報導，第二則讀的是 iThome 的報導。深入主題讀的是 Confluent Platform 8.4 的 release notes。讀的都是抓下來的正文，長的文章沒有每一段都逐字核對。原廠或當事者的原文都沒有打開：Foxit 的公告與 Huntress 的分析、ProjectDiscovery 的說明與 SafeDep、StepSecurity、Wiz 的原文、KEP-5683、Forgejo 的安全公告與 Codeberg 的說明、元大證券與哈瑪星科技的公告、Anthropic 的公告與 Sift 的聲明、Mooth 的報告與 OpenAI 的回應、KIP-1191 與 KIP-1323。
- 出自記憶、今天沒有查文件的句子，正文裡都有標明：Nuclei 會自動更新範本；Kafka Connect 有自己的 DLQ 設定。
- 今天抓了、讀了但沒有寫的：The Hacker News 關於 Zapier 資料外洩的報導、AntChat 的報導；iThome 編號 181860（Group-IB 的 CaravanCrawler）、181858、181862 等幾篇；Hugging Face 與 Matrix 的各一篇文章。
- 深入主題是主題線 4（事件串流），接昨天的主題線 3。本主題線今天沒有新消息，寫的是 Confluent Platform 8.4 的 share group dead-letter queue（KIP-1191）；只讀了 release notes，KIP 原文沒有打開，沒有實際測試。
- 今天是星期六，沒有本週回顧與本週動手題（只有星期五有），也沒有週末補看（只有星期一有）。

### 今天沒有重新打開的來源

今天沒有。110 個來源今天都打開過。

今天打開後失敗的來源（1 個）：

- NeuVector：打不開，最新一筆 5.6.4（2026-10）。 網址：https://documentation.suse.com/cloudnative/security/latest/en/5x.html（回 404）

## 建立基準時看到的安全公告（不算當天更新）

今天沒有。

## 沒有更新到的產品頁

沒有。24 個產品頁今天更新了日期與狀態；今天沒有產品有更新，沒有產品頁加新的紀錄。Software Risk Manager (SRM) 是無法確認，產品頁今天沒有變動，「最後檢查」維持「—」；CMC 沒有公開來源，內容不需要變動。
