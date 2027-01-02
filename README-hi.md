# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **द्वि-अक्षीय गोपनीयता सूचना**: `अक्ष 1 निष्पादन अलगाव: Plugin Local-Only (शून्य प्लगइन नेटवर्क)` × `अक्ष 2 एंड-टू-एंड डेटा सीमा: Egress: Unknown (Host-Managed)`।

संस्करणित नियम पैक (AR-001…AR-007) पर अभिलेखीय फाइलिंग रजिस्टर की पंक्ति-दर-पंक्ति जाँच करें — मेटाडेटा पूर्णता, अभिलेख कोड विशिष्टता, संख्यात्मक क्रम निरंतरता, प्रतिधारण अवधि और निर्माण तिथियों की विसंगतियाँ चिह्नित करें।

![dsh-archive-check टूल कार्ड](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## अवलोकन

`dsh-archive-check` अभिलेखपालों और प्रशासनिक कर्मचारियों के लिए एक स्थानीय, केवल-पठन DeepSeek Harness (DSH) प्लगइन है। यह JSON/YAML अभिलेख रजिस्टर को `rules/archive-check.yaml` के विरुद्ध जाँचकर आवश्यक फ़ील्ड, कोड विशिष्टता, अनुक्रम अंतराल, संस्थागत प्रतिधारण शब्दावली, निर्माण तिथियों और स्थानांतरण समय-सीमा की विसंगतियाँ सटीक पंक्ति व कॉलम सहित लौटाता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. बंडल नमूने के साथ चलाएँ

चैट में DeepSeek Harness से पूछें:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

या रिपॉजिटरी स्क्रिप्ट चलाएँ:

```bash
node samples/quickstart/run.mjs --check
```

प्लगइन `samples/quickstart/input/AR-001-unsafe.json` का मूल्यांकन करता है और स्पष्ट `skipped` प्रविष्टियों सहित निष्कर्ष रिपोर्ट करता है।

![dsh-archive-check त्वरित शुरुआत उदाहरण](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **7 डेटा-संचालित नियम (AR-001…AR-007)**: `rules/archive-check.yaml` में परिभाषित और लोड पर सत्यापित।
- **यांत्रिक कोड व अनुक्रम जाँच**: `AR-002` रिक्त स्थान को अनदेखा कर कोड विशिष्टता जाँचता है; `AR-004` शुद्ध संख्यात्मक आइटम अनुक्रम में डुप्लिकेट व अंतराल पकड़ता है।
- **कॉन्फ़िगरेबल प्रतिधारण व स्थानांतरण शर्तें**: `AR-003` अपरिचित शर्तों को संस्थागत `retentionTerms` से अलग करता है; `AR-007` `transferAfterYears` (जैसे 20/10 वर्ष) से परे रिकॉर्ड फ़्लैग करता है।
- **साक्ष्य-सीमित गंभीरता और कोई मौन पास नहीं**: `derived-from-principle` की सीमा `warn` और `institutional-configuration` की सीमा `info` है; अनकॉन्फ़िगर सूचियाँ `skipped` में रिपोर्ट होती हैं।

## यह कैसे काम करता है

शून्य नेटवर्क या बाहरी मॉडल कॉल के साथ केवल-पठन ESM के रूप में चलता है, `AR-001…AR-007` चलाता है और `findings`, `skipped`, `warnings` व अस्वीकरण लौटाता है।

![dsh-archive-check वर्कफ़्लो](docs/assets/dsh-archive-check-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `archive_check` | R0 (केवल-पठन) | JSON/YAML अभिलेख रजिस्टर को AR-001…AR-007 पर जाँचकर संरचित विसंगति रिपोर्ट लौटाता है |

सभी 7 नियमों व पैरामीटर के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`rules/archive-check.yaml` के साथ तुरंत चलता है। `cordis.patch.yml` में `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` या `timeoutMs` (डिफ़ॉल्ट `120000`) ओवरराइड करें। पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पठन और ऑफ़लाइन**: मूल रजिस्टर में कोई बदलाव नहीं, शून्य नेटवर्क कॉल, कोई बाहरी मॉडल नहीं।
- **केवल विसंगति सहायता**: कानूनी अनुपालन निर्णय या प्रतिधारण अवधि तय नहीं करता।
- **प्रारूप सीमाएँ**: `AR-005` चीनी-अंक तिथियों को अपार्सनीय बताता है; `AR-004` केवल शुद्ध संख्यात्मक आइटम संख्याओं की निरंतरता जाँचता है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड के अनुकूल) · Node.js `^24.22.3 || >=26.13.1` · ऑफ़लाइन केवल-पठन नियम जाँचकर्ता
<!-- /automd:compat -->

## एक्सटेंशन और उन्नत उपयोग

- `archive_check` चलाने से पहले Excel रजिस्टर को चैट में JSON/YAML में बदलें।
- अभिलेखागार स्तर के अनुसार `AR-007` का `transferAfterYears` (`20` या `10`) सेट करें।
- `dsh-check-pack` के माध्यम से `./install-pack.sh --pack gongwen` के साथ इंस्टॉल करें।

## FAQ

**प्रश्न: क्या अनकॉन्फ़िगर `requiredFields` या `retentionTerms` चुपचाप पास हो जाते हैं?**
उत्तर: नहीं। दोनों डिफ़ॉल्ट रूप से खाली रहते हैं और स्पष्ट रूप से `skipped` रिपोर्ट करते हैं।

**प्रश्न: क्या `AR-002` केवल स्पेस से भिन्न डुप्लिकेट कोड पकड़ता है?**
उत्तर: हाँ। तुलना के समय व्हाइटस्पेस को अनदेखा किया जाता है।

**प्रश्न: क्या मेरी फ़ाइलें कभी बदली या अपलोड की जाती हैं?**
उत्तर: नहीं। प्लगइन पूरी तरह स्थानीय और केवल-पठन है।

## इकोसिस्टम और इंटरऑपरेबिलिटी

- `dsh-check-pack` के `gongwen` डोमेन पैक का हिस्सा।
- सभी PerryLink प्लगइन [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` निष्पादित करता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।
