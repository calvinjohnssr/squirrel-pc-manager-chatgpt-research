# Muse review request — Windows distribution

Please review the Microsoft Store MSIX route for a paid, proprietary Squirrel PC Manager. The Store signs certified packages. A direct-download EXE requires its own trusted publisher signature. Microsoft Artifact Signing Public Trust is the fallback to evaluate for direct downloads. No paid service has been authorized.

A local x64 MakeAppx rehearsal using placeholder identity succeeded. Only the executable, three logo assets and package metadata were included. No package was submitted or certified. The rehearsal still contains a development licensing trust root and must stay internal.

Please check Store eligibility for the full-trust desktop app, administrator workflows, trial and paid entitlement integration, privacy disclosures, packaged file paths, and how to keep development trust roots and test switches out of production. Recommend a packaged acceptance test plan. Do not publish or change pricing.

[Microsoft signing options](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options) · [Store requirements](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies) · [Account types](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account)
