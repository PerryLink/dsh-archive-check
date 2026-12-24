# dsh-archive-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

संस्करणित नियम पैक (AR-001…AR-007) के विरुद्ध मेटाडेटा पूर्णता, अभिलेखागार कोड अद्वितीयता, मद अनुक्रम निरंतरता, प्रतिधारण अवधि और निर्माण तिथियों के लिए अभिलेख रजिस्टरों की पंक्ति-दर-पंक्ति जाँच करें।

![dsh-archive-check tool card](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## अवलोकन

`dsh-archive-check` अभिलेखागार कर्मचारियों और प्रशासनिक टीमों के लिए एक स्थानीय, केवल-पठन DeepSeek Harness (DSH) चेकर प्लगइन है। यह `rules/archive-check.yaml` के विरुद्ध JSON/YAML अभिलेख रजिस्टरों (`fonds`, `year` और मद पंक्तियों) का मूल्यांकन करता है, और अनिवार्य मेटाडेटा फ़ील्ड, अभिलेख कोड अद्वितीयता, संख्यात्मक अनुक्रम अंतराल, संस्थागत प्रतिधारण शब्दावली, निर्माण तिथियों और स्थानांतरण समय-सीमा में सटीक पंक्ति-व-कॉलम विसंगतियाँ दिखाता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. बंडल नमूने के साथ चलाएँ

चैट में DeepSeek Harness से पूछें:

> बंडल किए गए नमूने पर यह जाँच चलाएँ और बताएँ कि कितनी समस्याएँ मिलीं और उनकी गंभीरता स्तर क्या हैं।

या रिपॉजिटरी की क्विकस्टार्ट स्क्रिप्ट चलाएँ:

```bash
node samples/quickstart/run.mjs --check
```

प्लगइन `samples/quickstart/input/AR-001-unsafe.json` का मूल्यांकन करता है और स्पष्ट `skipped` प्रविष्टियों के साथ निष्कर्ष रिपोर्ट करता है।

![dsh-archive-check quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **7 डेटा-संचालित नियम (AR-001…AR-007)**: `rules/archive-check.yaml` में परिभाषित और लोड पर सत्यापित, जिससे कोड बदले बिना नियम बदले जा सकते हैं।
- **यांत्रिक ID और अनुक्रम जाँच**: `AR-002` रिक्त स्थान अनदेखा कर अभिलेख कोड अद्वितीयता जाँचता है; `AR-004` शुद्ध संख्यात्मक अनुक्रमों में डुप्लिकेट और अंतराल पहचानता है।
- **कॉन्फ़िगर करने योग्य प्रतिधारण और स्थानांतरण अवधि**: `AR-003` अपरिचित शब्दों को आपकी संस्थागत `retentionTerms` सूची (प्रति-कॉल भी पास की जा सकती है) से बाहर के शब्दों से अलग करता है; `AR-007` `transferAfterYears` से अधिक पुराने रिकॉर्ड चिह्नित करता है।
- **साक्ष्य-सीमित गंभीरता और कोई मूक पास नहीं**: `derived-from-principle` `warn` पर और `institutional-configuration` `info` पर सीमित हैं; अनकॉन्फ़िगर संस्थागत सूचियाँ चुपचाप पास होने के बजाय `skipped` रिपोर्ट करती हैं।

## कार्यप्रणाली

शून्य नेटवर्क या LLM कॉल के साथ पूरी तरह ऑफ़लाइन केवल-पठन ESM के रूप में चलते हुए, टूल रजिस्टर पार्स करता है, `AR-001…AR-007` चलाता है और अनिवार्य अस्वीकरण के साथ संरचित `findings`, `skipped` व `warnings` आउटपुट करता है।

![dsh-archive-check workflow](docs/assets/dsh-archive-check-flow-v5-light.svg)

## कमांड, टूल्स और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `archive_check` | R0 (केवल-पठन) | AR-001…AR-007 के विरुद्ध JSON/YAML अभिलेख रजिस्टरों का मूल्यांकन करता है और संरचित विसंगति रिपोर्ट लौटाता है |

सभी 7 नियमों और नियम-स्तरीय पैरामीटर (`requiredFields`, `retentionTerms`, `checkSequence`, `requireHeader`, `transferAfterYears`, `requireFormedAt`) के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`rules/archive-check.yaml` के साथ तुरंत काम करता है। `cordis.patch.yml` में `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` या `timeoutMs` (डिफ़ॉल्ट `120000`) ओवरराइड करें। पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पठन और ऑफ़लाइन**: स्रोत रजिस्टरों को कभी नहीं बदलता, शून्य नेटवर्क कॉल करता है और किसी बाहरी मॉडल को कॉल नहीं करता।
- **केवल विसंगति सहायक**: कानूनी अनुपालन निर्णय या प्रतिधारण अवधि निर्धारण के बिना शाब्दिक और संरचनात्मक अंतर चिह्नित करता है।
- **प्रारूप सीमाएँ**: `AR-005` चीनी-अंक तिथियों को अपठनीय बताता है; `AR-004` केवल शुद्ध संख्यात्मक मद संख्याओं पर अनुक्रम निरंतरता जाँचता है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **6,016** (2026-10-07 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-archive-check); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- `archive_check` कॉल करने से पहले चैट में Excel रजिस्टरों को JSON/YAML में बदलें।
- प्राप्तकर्ता अभिलेखागार स्तर के अनुसार `AR-007` `transferAfterYears` कॉन्फ़िगर करें (जैसे केंद्रीय/प्रांतीय के लिए `20`, काउंटी अभिलेखागार के लिए `10`)।
- [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack gongwen`) के माध्यम से अन्य आधिकारिक-दस्तावेज़ चेकर्स के साथ इंस्टॉल करें।

## सामान्य प्रश्न

**प्र: क्या अनकॉन्फ़िगर `requiredFields` या `retentionTerms` चुपचाप पास हो जाते हैं?**
उ: नहीं। दोनों डिफ़ॉल्ट रूप से खाली हैं और कॉन्फ़िगर होने तक स्पष्ट रूप से `skipped` रिपोर्ट करते हैं (`AR-003` कॉल के समय एक बार के शब्द भी स्वीकार करता है)।

**प्र: क्या `AR-002` केवल रिक्त स्थान में भिन्न डुप्लिकेट अभिलेख कोड पकड़ता है?**
उ: हाँ। अद्वितीयता तुलना के दौरान रिक्त स्थान अनदेखा किए जाते हैं।

**प्र: क्या मेरी अभिलेख फ़ाइलें कभी बदली या अपलोड की जाती हैं?**
उ: नहीं। प्लगइन पूरी तरह स्थानीय और केवल-पठन है।

## इकोसिस्टम और इंटरऑपरेबिलिटी

- [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) में `gongwen` डोमेन पैक का हिस्सा।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन्स देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
