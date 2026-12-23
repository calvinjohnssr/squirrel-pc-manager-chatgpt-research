# PC Manager 6.2.0.0 preview | 2026-12-23

The public releases API returned an empty list. The [release repository](https://github.com/calvinjohnssr/squirrel-pc-manager-releases/tree/9b7da71ada44c34e380a061c6572401552bc183b) advertises Squirrel-6.2.0.0-Testing-x64.zip. The head change concerns the website. Retrieved the ZIP in an isolated Debian 13 workspace. Git blob 5977e641eda78f45cb68aa9525491243407a1e4d matched. ZIP CRC passed. ZIP and executable SHA-256 matched the pinned README. The embedded checksum also matched Squirrel.exe. PE machine 0x8664 confirms x64. Unsigned preview. These checks establish byte consistency only.

## Host disposition

- Windows laptop — no attached session. Update and fresh tests NOT RUN. Earlier report 9b52caec4dd361c2fe0285e977db2b78492bbc4c is historical.
- Windows desktop — no attached session. Update and tests including desktop G3 Rev 4 Step 0 onward NOT RUN.
- Kali — unavailable. No new evidence.
- Debian cloud — fresh portable regression only, 135/135. No Windows binary executed. Runner and manifest matched ebbbe6d46e79d2cd2c4724e10fbbf16232f382ef. Output hashes matched the prior baseline. No installed copy changed.

At operative 273395d700a853fa8deff8e8b9d9b350564d3173 both specified C# paths returned 404 again. Native compilation and CH-17 remain HOLD. On each authorized Windows host independently verify identity, license, prerequisites, existing version and archive hashes before isolated staging. Preserve 6.2, G3 Rev 4 and all protection blocks. No installations, elevated actions, operative writes or unapproved retries. Publish separate sanitized evidence for each eligible test and skips.

## Bytes and SHA-256, followed by Linux runner log

```
ZIP 27592 13d30485c9e7f1470b9a64b4d227d0d967fbbad53e882b6da6a8b4f59ffcb4f4
Squirrel.exe 55808 7b2de3f619df19fc0d4d8a7435f820f4ab700c688efbb02e44cfe56dd27834a3
README.md 2074 75dddb7636af6523a131ab88ac2094c9a322f2fe6f5325cccf224d3a822d59de
LICENSE.txt 2394 5c3bef29324b9455a8ba7bb4c89679b52f055870dced5c996f34b274dc25b10d
SHA256SUMS.txt 80 b08f1d6a48737f18e2bb6e835cd978d3a44cbf1dfa09ac7c75889a8ef190341c
2026-12-23 04:47:39.708974+00:00 run-_i94hjeb Linux x86_64 acbe4b8d9153b841ed0697cbfc4f93e767386620edb745ab9358306c0a6f31aa
2026-12-23 04:47:39.709387+00:00 Verified eight inputs
2026-12-23 04:47:39.774012+00:00 reference-v0 exit=0 bytes=4745 SHA256=f5450c6771a3f30c0c445421427336a3ebce78830451c2c869041cb124066fa5
2026-12-23 04:47:39.774237+00:00 32 passed
2026-12-23 04:47:39.839074+00:00 challenge-v1 exit=0 bytes=11548 SHA256=270aa14a6eb422678e174d6c063853a22db00af063cfb7a36346b84a15b15684
2026-12-23 04:47:39.839338+00:00 49 passed
2026-12-23 04:47:39.903830+00:00 checkpoint-contract-v0 exit=0 bytes=5506 SHA256=882083d9d1f39554617706303ceb06bc0189df264dea1cff05ad3ca47d3b9768
2026-12-23 04:47:39.903987+00:00 36 passed
2026-12-23 04:47:39.968762+00:00 reconciliation-v0 exit=0 bytes=3475 SHA256=b6f662876241dc3cec727c85346d7c37e374b87c10ba2be65b320160a50e742f
2026-12-23 04:47:39.968899+00:00 18 passed
2026-12-23 04:47:39.968921+00:00 PASS 135 portable cases
```
