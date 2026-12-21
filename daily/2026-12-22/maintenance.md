# 清單維護｜2026-12-22

[← 今日摘要](README.md)｜[產品動態](products.md)｜[新知識](knowledge.md)｜[深入主題](deep-dive.md)｜[CVE](cve.md)｜[台灣 IT](taiwan.md)｜[AI](ai.md)｜[清單維護](maintenance.md)｜[26 項產品現況](../../products/README.md)

## 來源清單修正（products.yaml）

今天沒有修正，沒有送 PR。

- 今天沒有把任何來源由未確認改成已確認。
- 今天沒有新增來源。Red Hat 的 RHSA 頁面、CVE 資料與 IBM 的四份安全公告今天為了核對內容開過，都是從清單裡的來源點進去的下一層，沒有加進清單。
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
- CI/CD：讀得到，最新一筆 v1.19.0（2026-11-30）；2026-12-14 發布 LTS 修補版 v1.18.1、v1.15.7、v1.12.5、v1.9.11、v1.6.10（2026-12-14）。 網址：https://github.com/tektoncd/pipeline/releases
- CI/CD：讀得到，最新一筆 GHSA-wjxp-xrpv-xpff（最新一筆 2026-04-21）（2026-04-21）。 網址：https://github.com/tektoncd/pipeline/security/advisories
- CI/CD：讀得到，最新一筆 v3.6.7 / v3.5.13 / v3.4.19（2026-12-15）。 網址：https://github.com/argoproj/argo-cd/releases
- CI/CD：讀得到，最新一筆 GHSA-32j2-vqvw-hj3m（同一天另有 GHSA-43vj-mr2c-f2gw、GHSA-fjhc-m6c2-3224、GHSA-88wr-8qw5-5gwv）（2026-12-15）。 網址：https://github.com/argoproj/argo-cd/security/advisories
- CI/CD：讀得到，最新一筆 v2.10.2（2026-12-10）。 網址：https://github.com/fluxcd/flux2/releases
- CI/CD：讀得到，最新一筆 GHSA-mwcp-qpcg-fr7c（2026-08-11）。 網址：https://github.com/fluxcd/flux2/security/advisories
- CI/CD：讀得到，最新一筆 v2.15.5（另有 v2.16.0）（2026-11-12）。 網址：https://github.com/goharbor/harbor/releases
- CI/CD：讀得到，最新一筆 GHSA-x955-mxjx-g5cj（依發布日排序的第一筆，2026-10-28；先前記的是 GHSA-w5fq-xrhj-j7g2）（2026-10-28）。 網址：https://github.com/goharbor/harbor/security/advisories
- CI/CD：讀得到，最新一筆 3.99.2（2026-12-10）。 網址：https://help.sonatype.com/en/release-notes.html
- CI/CD：打得開，頁面沒有可比對的清單，最新一筆 Self-managed 7.173.27（2026-12-13 在舊頁面最後一次讀到；2026-12-14 起新的入口頁沒有版本清單，Self-Managed 發行說明要登入）（2026-11-24）。 網址：https://docs.jfrog.com/release-info/docs/get-started-with-release-notes
- CI/CD：讀得到，最新一筆 CVE-2026-82329（2026-08-28）。 網址：https://docs.jfrog.com/release-info/docs/jfrog-security-advisories
- Vault：讀得到，最新一筆 2.2.2（2026-11-11）。 網址：https://developer.hashicorp.com/vault/docs/updates/release-notes
- Vault：讀得到，最新一筆 2.2.2。 網址：https://github.com/hashicorp/vault/blob/main/CHANGELOG.md
- Vault：讀得到，最新一筆 HCSEC-2026-64（Updated: December 17, 2026；HashiCorp CI 系統的安全更新，不限單一產品；Vault 專屬的最新一筆仍是 HCSEC-2026-60）（2026-12-17）。 網址：https://discuss.hashicorp.com/c/security/52
- Vault：打得開，頁面沒有可比對的清單。 網址：https://www.hashicorp.com/en/trust/security
- Bob：讀得到，最新一筆 2.3.0（2026-10）。 網址：https://bob.ibm.com/docs/ide/changelog
- Bob：讀得到，最新一筆 2.1.0（2026-11）。 網址：https://bob.ibm.com/docs/shell/changelog
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/
- Bob：讀得到，最新一筆 How the Bob model router works（2026-11-04）。 網址：https://bob.ibm.com/blog/rss.xml
- Rancher / RKE2：讀得到，最新一筆 v2.15.5（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.15/en/release-notes/v2.15.3.html
- Rancher / RKE2：讀得到，最新一筆 v2.12.17（2026-12-17）。 網址：https://documentation.suse.com/cloudnative/rancher-manager/v2.12/en/release-notes/v2.12.9.html
- Rancher / RKE2：讀得到，最新一筆 v1.37.3+rke2r1（2026-12-02）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.37.X.html
- Rancher / RKE2：讀得到，最新一筆 v1.35.11+rke2r1（2026-12-02）。 網址：https://documentation.suse.com/cloudnative/rke2/latest/en/release-notes/v1.35.X.html
- Rancher / RKE2：讀得到，最新一筆 CVE-2026-144838（同一天另有 CVE-2026-144836、CVE-2026-144837）（2026-12-16）。 網址：https://ranchermanager.docs.rancher.com/reference-guides/rancher-security/security-advisories-and-cves
- Rancher / RKE2：讀得到，最新一筆 GHSA-x7xj-jvwp-97rv（最新一筆 2024-10-25）（2024-10-25）。 網址：https://github.com/rancher/rke2/security
- Rancher / RKE2：打得開，頁面沒有可比對的清單，查詢名稱「Rancher / RKE2」。 網址：https://www.suse.com/support/security/rancher-security/
- NKP：讀得到，查詢名稱「NKP」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Confluent Platform：讀得到，最新一筆 Confluent Platform 8.4（最新 patch 8.4.1；Last updated: Nov 12, 2026）（2026-11-12）。 網址：https://docs.confluent.io/platform/current/release-notes/index.html
- Confluent Platform：讀得到，最新一筆 CVE-2026-123633 and CVE-2026-12307 NGINX Vulnerabilities Notification（無 CONFSA 編號）；有編號的最新是 CONFSA-2026-38（2026-11-19）。 網址：https://support.confluent.io/hc/en-us/sections/360008413952-Security-Advisories-and-Security-Release-Notes
- Palsys One：讀得到，最新一筆 New on December 17, 2026（2026-12-17）。 網址：https://help.hcl-software.com/appscan/ASoC/appseccloud_whats_new_cm.html
- Palsys One：讀得到，查詢名稱「Palsys One」，最新一筆 2.2.0。 網址：https://help.hcl-software.com/appscan/360/2.2.0/360_whats_new.html
- MQ：讀得到，查詢名稱「MQ」，最新一筆 node/7284889（與 node/7284887、node/7284538 同為 2026-12-08）（2026-12-08）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Liberty：讀得到，查詢名稱「WebSphere Liberty」，最新一筆 node/7300800（另有 node/7300780，只影響 traditional；node/7300776，只影響 Liberty）（2026-12-15）。 網址：https://www.ibm.com/support/pages/bulletin/
- WebSphere Application Server：讀得到，查詢名稱「WebSphere Application Server」，最新一筆 node/7300800（另有 node/7300780，只影響 traditional；node/7300776，只影響 Liberty）（2026-12-15）。 網址：https://www.ibm.com/support/pages/bulletin/
- Vault：讀得到，查詢名稱「Vault」，最新一筆 node/7296773（2026-11-13）。 網址：https://www.ibm.com/support/pages/bulletin/
- Instana：讀得到，查詢名稱「Instana」，最新一筆 node/7301829（2026-12-21）。 網址：https://www.ibm.com/support/pages/bulletin/
- Concert：讀得到，查詢名稱「Concert」，最新一筆 node/7166857(IBM Concert);node/7301954、node/7301953(IBM Concert Software)（2026-12-21）。 網址：https://www.ibm.com/support/pages/bulletin/
- Guardium Cryptography Manager (GCM)：讀得到，查詢名稱「GCM」，最新一筆 node/7301833（2026-12-21）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，查詢名稱「QSE」，最新一筆 node/7300655（2026-12-15）。 網址：https://www.ibm.com/support/pages/bulletin/
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 node/7298642（2026-11-30）。 網址：https://www.ibm.com/support/pages/security-bulletin-ibm-quantum-safe-explorer-affected-multiple-vulnerabilities-1
- Bob：讀得到，查詢名稱「Bob」，最新一筆 node/7296453（與 node/7296454 同為 2026-11-12）（2026-11-12）。 網址：https://www.ibm.com/support/pages/bulletin/
- Turbonomic：讀得到，查詢名稱「Turbonomic」，最新一筆 node/7300048（2026-12-12）。 網址：https://www.ibm.com/support/pages/bulletin/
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
- Concert：讀得到，最新一筆 3.1.0.3（2026-11-06）。 網址：https://www.ibm.com/docs/en/concert/3.1.x?topic=notes-whats-new
- Concert：讀得到，最新一筆 3.0.1.1（2026-08-25）。 網址：https://www.ibm.com/docs/en/concert/3.0.x?topic=notes-whats-new
- Concert：打得開，頁面沒有可比對的清單。 網址：https://www.ibm.com/new/roadmaps/concert
- Guardium Cryptography Manager (GCM)：有轉址，讀得到，最新一筆 2.0.0（2026-06-06），轉到 https://www.ibm.com/docs/en/guardium-cm/2.0.0?topic=release-notes。 網址：https://www.ibm.com/docs/en/guardium-cm/2.0.x?topic=release-notes
- Quantum Safe Explorer (QSE)：讀得到，最新一筆 2.4.0.0（讀自 What's new 頁）（2026-12-18）。 網址：https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=release-notes
- OpenShift：有轉址，讀得到，最新一筆 5.0（errata 已發 5.0.6，RHSA-2026:115074；文件站的 release notes 今天沒有重新讀）（2026-12-16），轉到 https://docs.redhat.com/en/documentation/openshift_container_platform/5.0。 網址：https://docs.redhat.com/en/documentation/openshift_container_platform/
- OpenShift：讀得到，查詢名稱「OpenShift」，最新一筆 RHSA-2026:120655（NFD Operator hardening update，Important，2026-12-21）；同一天另有 NFD Operator 的 RHSA-2026:120654、RHSA-2026:120653、RHSA-2026:120652、RHSA-2026:120650、RHSA-2026:120647，TALM 的 RHSA-2026:120608（4.21）、RHSA-2026:120553（4.19）、RHSA-2026:120180（4.20）、RHSA-2026:120175（4.18），MicroShift 的 RHSA-2026:116865、RHSA-2026:114144，以及 RHSA-2026:116564（4.17.62 packages）；5.0 到 4.19 各線最新仍是 2026-12-16 的 5.0.6、4.22.27、4.21.47、4.20.51、4.19.60（2026-12-21）。 網址：https://access.redhat.com/errata-search/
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
- CI/CD：有轉址，讀得到，最新一筆 1.25（errata 已發 1.25.0，RHEA-2026:117101；文件入口轉到 1.24）；1.24 線 errata 已發 1.24.5（RHSA-2026:117886）；1.23 線 errata 已發 1.23.5（RHSA-2026:105922）（2026-12-17），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/1.24。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/
- CI/CD：有轉址，讀得到，最新一筆 1.23 線 errata 已發 1.23.0（RHEA-2026:117123；文件入口轉到 1.23，頁面標示內容還在整理）；1.22 線 1.22.7（RHSA-2026:115665）、1.21 線 1.21.11（RHSA-2026:115664）、1.20 線 1.20.14（RHSA-2026:112664）（2026-12-16），轉到 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/1.23。 網址：https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/
- NKP：讀得到，最新一筆 清單最上面五份的日期都是 Dec 18, 2026：#0064（High，Version 1.5，NKP 不受影響）、#0061（Critical，Version 1.6）、#0065（High，沒有讀）、#0066（Critical，Version 1.2，CVE-2026-123007、CVE-2026-123633）、#0069（Critical，Version 1.2，CVE-2026-139281）（2026-12-18）。 網址：https://portal.nutanix.com/page/security/security-advisories/list
- NKP：讀得到，查詢名稱「NKP#release」，最新一筆 Nutanix Kubernetes Platform (NKP) 2.19（2026-10-20）。 網址：https://next.nutanix.com/product-updates
- Black Duck SCA：讀得到，最新一筆 2026.11.0（2026-12-15）。 網址：https://docs.blackduck.com/r/blackduck/latest/black-duck-documentation/black-duck-sca-release-notes.html
- Black Duck SCA：打得開，頁面沒有可比對的清單，查詢名稱「Black Duck SCA#security」，最新一筆 政策頁（無公告清單）。 網址：https://www.blackduck.com/company/legal/security-commitments.html
- Coverity：讀得到，最新一筆 Coverity 2026.9.1（2026-11-24）。 網址：https://docs.blackduck.com/r/coverity/latest/coverity-documentation/coverity-2026.9.1-release-notes.html
- Coverity：讀得到，最新一筆 December 2026（頁面 Last Updated 12/18/2026）（2026-12-18）。 網址：https://docs.blackduck.com/r/polaris/black-duck-polaris-platform/polaris-release-notes.html
- Coverity：讀得到，查詢名稱「Coverity#release」，最新一筆 Dec 4, 2026：Black Duck Named a Leader in the 2026 Gartner® Magic Quadrant™ for Application Security Testing for Ninth Consecutive Year（2026-12-04）。 網址：https://news.blackduck.com/
- Coverity：讀得到，查詢名稱「Coverity#security」，最新一筆 Critical CVE-2026-1496: Coverity Connect Security Patch Available。 網址：https://www.blackduck.com/blog/coverity-connect-cve-2026-1496-security-advisory.html
- Seeker：讀得到，最新一筆 2026.5.1（2026-07-07）。 網址：https://docs.blackduck.com/r/seeker/latest/release-notes/release-notes.html
- Rancher / RKE2：讀得到，最新一筆 GHSA-8x6f-2v58-x6p7（2026-10-29）。 網址：https://github.com/rancher/rancher/security/advisories
- Software Risk Manager (SRM)：打得開，頁面沒有可比對的清單。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- NeuVector：讀得到，最新一筆 5.7.0（2026-11）。 網址：https://open-docs.neuvector.com/releasenotes/5x
- Software Risk Manager (SRM)：讀得到，最新一筆 v1.91.0（2026-11-17）。 網址：https://github.com/codedx/srm-k8s/releases

## 二、失效或搬家的網址

今天沒有新的。下面是先前就有、今天仍然一樣的：

- OpenShift Pipelines：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_pipelines/ 和昨天相同，轉到 1.25 的文件。入口網址本身沒有失效，不改來源清單。
- OpenShift GitOps：文件站入口 https://docs.redhat.com/en/documentation/red_hat_openshift_gitops/ 和昨天相同，轉到 1.23 的文件。入口網址本身沒有失效，不改來源清單。
- GCM：release notes 的網址今天仍轉到 https://www.ibm.com/docs/en/quantum-safe-cm/2.0.0 底下的頁面，讀得到，頁面 Last Updated 2026-06-06。網址沒有失效，不改來源清單。
- CI/CD（JFrog Artifactory）：發行說明入口頁 https://docs.jfrog.com/release-info/docs/get-started-with-release-notes 打得開，但 Self-Managed 的版本資訊放在要登入的 Authenticated Release Notes，公開頁面上看不到版號。JFrog Artifactory 今天仍列為無法確認；CI/CD 的其他 11 個工具今天都確認沒有更新，整項列為無更新。比對紀錄維持 2026-12-13 讀到的 Self-managed 7.173.27（2026-11-24）。沒有嘗試登入。
- NeuVector：https://documentation.suse.com/cloudnative/security/latest/en/5x.html 今天仍回 404。products.yaml 已在 11-22 改用 https://open-docs.neuvector.com/releasenotes/5x （PR #38），這個舊網址只留在比對紀錄裡，今天讀新網址，最新仍是 5.7.0。

## 三、新找到的來源

今天沒有。

## 四、第一次檢查、只建立基準的來源

今天沒有。

## 五、版本選單出現的新版本

今天版本來源頁上沒有新的主要版本、次要版本或修補版版本號。安全公告裡出現兩個文件站還沒有的版本號：GCM 的 2.1.0.0（改名為 IBM Quantum Safe Cryptography Manager）與 Concert Protect 的 3.1.0.5。

- OpenShift：2026-12-21 有 TALM 四份、NFD Operator 六份、MicroShift 兩份與 4.17.62 packages 一份，共 13 份 RHSA，都是 Operator、extras 或套件的更新。5.0 到 4.19 各線的叢集版本沒有新的修補版，產品現況表的版本維持 5.0.6。MicroShift 的 4.19.59 與 4.18.64、packages 的 4.17.62 都不是比主線新的版本號。
- Instana：自架的 Standard Edition 仍是 1.16.1；SaaS 仍是 1.0.329；Custom Edition 仍是 1.13.1。今天的安全公告寫 Classic Edition 修在 1.0.329，這個版本號 12-19 已經記過。
- QSE：What's new 頁最上面仍是 2.4.0.0。
- NKP：產品更新頁最新仍是 NKP 2.19；安全公告清單和昨天相同。
- Rancher / RKE2：Rancher 各線與 RKE2 各線的版本清單都和昨天相同；RKE2 的 GitHub 發行頁出現 v1.38.0-rc1+rke2r1（2026-12-18），是候選版本，不算。
- CI/CD（OpenShift Pipelines）：errata 最上面仍是 1.24.5 的 RHSA-2026:118008；文件站入口今天轉到 1.25 的文件。
- CI/CD（OpenShift GitOps）：沒有新版本。
- CI/CD（Argo CD）：三條線仍是 v3.6.7、v3.5.13、v3.4.19。
- CI/CD（GitHub Actions）：actions/runner 最新仍是 v2.339.1。
- CI/CD（GitLab）：最新仍是 19.6.4。
- CI/CD（Jenkins）：LTS 最新仍是 2.580.3。
- CI/CD（Tekton）：Pipelines 最新仍是 v1.18.1。
- CI/CD（Nexus Repository）：最新仍是 3.99.2。
- JFrog Artifactory：Self-Managed 的版號今天讀不到，產品現況維持 2026-12-13 讀到的 7.173.27。
- Palsys One：HCL AppScan on Cloud 的 What's new 最上面仍是 New on December 17, 2026。
- JBCS httpd：最新仍是 2.4.62 SP9。
- JBoss EAP：文件最上面仍是 8.1 Update 9.1；Red Hat Product Errata 的篩選最上面換成 RHBA-2026:120616（2026-12-21，8.1 在 RHEL 9 的容器映像），另有 RHBA-2026:120615 與 RHBA-2026:120266（7.4 ELS），都是 RHBA，只看了標題，不是新的版本號。
- WebSphere Application Server：最新仍是 9.0.5.29 與 8.5.5.31。
- WebSphere Liberty：最新仍是 26.0.0.11。
- MQ：兩頁的 Last Updated 仍是 2026-10-22 與 2026-05-07。
- Turbonomic：最新仍是 8.21.5。
- Concert：文件站的 What's new 最上面仍是 3.1.0.3（Last Updated 2026-11-10）。今天兩份安全公告寫的修正版是 Protect 3.1.0.5、Platform 3.0.4.1、Concert 2.4.0 for Sov Core 2.4.0-prerelease06，文件站還沒有看到說明，產品現況表的版本先不改。
- Black Duck SCA：仍是 2026.11.0。
- Coverity：地端版仍是 2026.9.1；Polaris 的 release notes 頁面日期仍是 12/18/2026。
- Seeker：仍是 2026.5.1。
- Vault：最新仍是 2.2.2。
- NeuVector：release notes 最新仍是 5.7.0。
- Confluent Platform：安全公告清單最上面和昨天相同。
- GCM：文件站的 release notes 仍是 2.0.0 的文件。安全公告 node/7301833 寫修正版是 IBM Quantum Safe Cryptography Manager 2.1.0.0，2.1.0 的文件頁今天沒有找到；找到之後要確認文件網址有沒有換，再決定要不要改來源清單。

## 六、IBM 安全公告的查詢名稱

今天用 https://www.ibm.com/support/pages/securityapp/api/search?q=<產品名> 查，下面 10 個產品都有回應，10 個查詢裡 3 個有新的公告（Instana、Concert、GCM），其餘 7 個和昨天相同。

- WebSphere Application Server：查詢名稱「WebSphere Application Server」，最新一筆仍是 node/7300800、node/7300780 與 node/7300776（都是 2026-12-15）。
- WebSphere Liberty：查詢名稱「WebSphere Liberty」，最新一筆仍是 node/7300800、node/7300780 與 node/7300776（都是 2026-12-15）。
- MQ：查詢名稱「IBM MQ」，最新一筆仍是 node/7284889、node/7284887 與 node/7284538。
- Instana：查詢名稱「Instana」，最新一筆換成 node/7301829（2026-12-21，High）。
- Turbonomic：查詢名稱「Turbonomic」，最新一筆仍是 node/7300048。
- Concert：查詢名稱「IBM Concert Software」，最新一筆換成 node/7301954 與 node/7301953（都是 2026-12-21）。
- Guardium Cryptography Manager (GCM)：查詢名稱「Guardium Cryptography Manager」，最新一筆換成 node/7301833（2026-12-21，Medium）。公告寫產品改名為 IBM Quantum Safe Cryptography Manager；用新名稱查不查得到公告，今天沒有試。
- Quantum Safe Explorer (QSE)：查詢名稱「Quantum Safe Explorer」，最新一筆仍是 node/7300655。
- Vault：查詢名稱「Vault」，最新一筆仍是 node/7296773。
- Bob：查詢名稱「IBM Bob」，最新一筆仍是 node/7296453。

## 七、其他觀察

- 今天的來源仍是 110 個，沒有增減。比對紀錄有改的 5 個：OpenShift 的 Red Hat Product Errata、Instana 的 IBM 安全公告、Concert 的 IBM 安全公告、GCM 的 IBM 安全公告、JBoss EAP 的 Red Hat Product Errata。其餘 105 個相同。
- 今天有更新的產品 4 項：OpenShift、Instana、Concert、GCM。四項都是安全公告。
- 要請 George 決定的一件事（2026-12-14 提出，還沒有回覆）：JFrog Artifactory 的 Self-Managed 版號每天都讀不到（要登入），其他工具都沒有更新的日子，CI/CD 整項要列無更新還是無法確認。今天就是這種日子，照現行做法列為無更新，JFrog 單獨標示無法確認。George 決定前維持現狀。
- GCM 改名：晨報的產品名稱今天仍寫 GCM。26 項產品的名稱定在 products.yaml，要不要改成 QSCM 由 George 決定；我的建議是等文件站出 2.1.0 的頁面、看到正式名稱後再改。
- CVE 查證：今天寫出編號的 CVE 共 29 個。NVD 與 EPSS 在 02:15 到 02:19 查（NVD API、FIRST 的 EPSS API）；KEV 用今天抓的清單（catalogVersion 2026.12.18）比對；Red Hat 的 CVE 資料只查了 5 個（CVE-2026-155150、CVE-2026-155240、CVE-2026-133354、CVE-2026-78667、CVE-2026-111943）。
- CVE-2026-155150 在 NVD 仍然查不到紀錄（API 回 totalResults 0），EPSS 也沒有分數，照實寫「查無紀錄」。
- CVE-2026-155240 在 Red Hat 的分數狀態是 draft。
- 公告裡有、但今天沒有逐一查證所以沒有寫出編號的 CVE：GCM 的 98 個、Concert 的 14 個、OpenShift RHSA-2026:116564 的 2 個。
- OpenShift：NFD Operator 的六份 RHSA 只打開了 RHSA-2026:120655 與 RHSA-2026:120647；TALM 的四份讀了公告頁；11 份 RHBA 只看了標題。Red Hat 的公告資料（CSAF）今天對這些新公告回 404，內容讀的是公告網頁。更新沒有實際安裝。
- OpenShift：Red Hat Security Bulletins 頁最上面仍是 RHSB-2026-024，和昨天相同。
- JBoss EAP：「原廠最近一次更新」今天改成 2026-12-21，那一筆是 RHBA（修正公告）。RHBA 要不要算進「公告」，12-21 已經提過，等 George 決定；決定前照「安全公告來源頁上最新的一筆」寫。
- CI/CD（GitLab）：iThome 報導 GitLab 19.7 在 12月17日發布；GitLab Releases 來源頁今天讀到的最新一筆仍是 19.6.4。兩邊不一致，原因沒有查清楚，產品頁維持 19.6.4。
- Rancher / RKE2：RKE2 的 GitHub 發行頁最上面仍是候選版本，沒有當成更新，比對紀錄不改。
- Confluent Platform：安全公告頁用一般方式讀回 403，改用瀏覽器開，清單最上面和昨天相同。
- HashiCorp 的安全公告清單用一般方式讀回 429，改用瀏覽器開得起來，最上面和昨天相同。
- Red Hat 文件站（docs.redhat.com）用一般方式讀回 403，都改用瀏覽器開。
- Software Risk Manager (SRM)：release notes 要登入才看得到，沒有嘗試登入。 網址：https://docs.blackduck.com/p/softwareriskmanagement
- CISA KEV：catalogVersion 2026.12.18，共 1861 筆，和昨天讀到的相同。
- 新聞來源：SUSE 的訂閱來源今天仍回 404，沒有從它取任何內容；BleepingComputer 回 403；iThome 的訂閱來源沒有日期，日期取自各篇文章的頁面。
- 各則讀到哪裡：新知識第一則讀了 iThome 報導全文，第二則讀了前大半，第三則讀了 The Hacker News 報導的前半；CVE 兩則讀的是報導，原廠公告沒有打開；台灣 IT 第一則讀了前半、第二則讀了大部分；AI 第一則讀了 OpenAI 公告的前約三分之一，第二則讀了 TechCrunch 報導全文。
- 深入主題是主題線 2（軟體供應鏈與應用安全），接昨天的主題線 1。SLSA 的規格頁與 GitHub 的說明頁都沒有日期，所以這一篇的來源日期留空。
- 今天是星期二，沒有本週回顧與本週動手題。

### 今天沒有重新打開的來源

今天沒有。110 個來源今天都打開過。

今天打開後失敗的來源（1 個）：

- NeuVector：打不開，最新一筆 5.6.4（2026-10）。 網址：https://documentation.suse.com/cloudnative/security/latest/en/5x.html（回 404）

## 建立基準時看到的安全公告（不算當天更新）

今天沒有。

## 沒有更新到的產品頁

沒有。24 個產品頁今天更新了日期與狀態；OpenShift、Instana、Concert、GCM 四頁各加了 2026-12-22 的紀錄；JBoss EAP 一頁更新了安全公告來源的最新一筆。Software Risk Manager (SRM) 是無法確認，CMC 沒有公開來源，這兩頁的內容不需要變動，「最後檢查」維持「—」。
