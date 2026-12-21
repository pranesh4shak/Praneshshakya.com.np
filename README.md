# Pranesh Shakya · Artist profile

Pranesh Shakya र Yechu Pichu का छानिएका २२ भिडियोसहितको नेपाली र अंग्रेजी वेबसाइट। HTML, CSS र JavaScript बाट सिधै चल्छ। छुट्टै सर्भर, build command वा YouTube API key चाहिँदैन।

## पहिले आफ्नै कम्प्युटरमा हेर्नुहोस्

ZIP खोलेर सबै फाइल एउटै फोल्डरमा निकाल्नुहोस्। `index.html` डबल क्लिक गर्नुहोस्। कम्प्युटरबाट फाइल खोल्दा भिडियो YouTube मा छुट्टै ट्याबमा खुल्छ। वेबसाइटमा राखेपछि यही पेजमा भिडियो हेर्न सकिन्छ। YouTube ले कुनै भिडियो अन्य साइटमा चलाउन रोक लगाएको छ भने प्लेयरको तल **Watch on YouTube** थिच्नुहोस्। भिडियो र Google Fonts चल्न इन्टरनेट चाहिन्छ।

## GitHub Pages मा प्रकाशन

1. [नयाँ repository](https://github.com/new) खोल्नुहोस्। नामका लागि `pranesh-site` प्रयोग गर्न सक्नुहुन्छ। GitHub Free मा **Public** छान्दा कोड, फोटो, थम्बनेल र इमेल सबैले हेर्न सक्छन्। प्रकाशन गर्नुअघि यी सामग्री जाँच्नुहोस्।
2. **Add file → Upload files** वा खाली repository मा **uploading an existing file** थिच्नुहोस्। ZIP फाइल वा बाहिरी फोल्डरको सट्टा त्यस भित्रका `index.html`, `style.css`, `app.js`, `catalog.js` र पूरा `assets` फोल्डर सँगै तान्नुहोस्। `README.md` र `.nojekyll` पनि राख्न सक्नुहुन्छ।
3. **Commit changes** थिच्नुहोस्। पहिलो तहमा `index.html` र `assets` सँगै हुनुपर्छ।
4. **Settings → Pages → Build and deployment** मा **Deploy from a branch** छान्नुहोस्। **main** र **/(root)** छानेर **Save** गर्नुहोस्।
5. प्रकाशन पूरा भएपछि **Settings → Pages → Visit site** थिच्नुहोस्। उदाहरणका लागि ठेगाना `https://USERNAME.github.io/pranesh-site/` हुन्छ। USERNAME को ठाउँमा repository मालिकको GitHub नाम आउँछ।
6. मोबाइलमा नेपाली बटन, भिडियो, च्यानल र सम्पर्क इमेल जाँच्नुहोस्। प्लेयरबाट बाहिर आउन × वा Esc प्रयोग गर्नुहोस्।

## आफ्नो चालु डोमेन जोड्दा

अहिलेको साइट जस्ताको तस्तै राखेर पहिले GitHub Pages को ठेगानामा जाँच्न सकिन्छ। यो प्याकेजमा आफैँ डोमेन फेर्ने CNAME फाइल राखिएको छैन।

1. पुरानो साइट र DNS रेकर्डको प्रतिलिपि सुरक्षित राख्नुहोस्। [GitHub मा डोमेन प्रमाणित गर्नुहोस्](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)।
2. नयाँ साइट सार्वजनिक गर्न तयार भएपछि **Settings → Pages → Custom domain** मा `www.praneshshakya.com.np` लेखेर **Save** गर्नुहोस्। यो चरण DNS परिवर्तन गर्नुअघि गर्नुहोस्।
3. DNS सेवामा `www` को CNAME लाई `USERNAME.github.io` मा मिलाउनुहोस्। त्यहाँ https वा repository को नाम नराख्नुहोस्। पहिल्यै अर्को वेबसाइटतर्फ गएको छ भने परिवर्तन गर्दा ट्राफिक नयाँ साइटमा सर्छ।
4. `praneshshakya.com.np` पनि नयाँ साइटमा पठाउनुपर्छ भने [GitHub को apex domain निर्देशन](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) अनुसार मात्र मुख्य डोमेनको रेकर्ड मिलाउनुहोस्। इमेलका MX र TXT जस्ता रेकर्ड जोगाउनुहोस्।
5. DNS जाँच सफल भएपछि उपलब्ध हुनासाथ **Enforce HTTPS** छान्नुहोस्। www सहित र बिना दुवै ठेगाना जाँच्नुहोस्।

## नयाँ डिजाइनका सुविधा

- मेरो रोजाइमा अघिल्लो र अर्को बटनले गीत छानिन्छ। बीचको प्ले बटनले छानिएको भिडियो खोल्छ। सुनौलो ध्वनि तरङ्ग सजावटका लागि हो। भिडियो अगाडि वा पछाडि गर्न युट्युब प्लेयर प्रयोग गर्नुहोस्।
- सेयर बटनले फोनको सेयर मेनु खोल्छ वा गीतको लिंक कपी गर्छ।
- मुख्य फोटो पुरानो वेबसाइटको तस्बिरलाई आधार मानेर एआईबाट स्टुडियो शैलीमा बनाइएको हो। परिचयमा पुरानो वास्तविक फोटो पनि छ।
- पहिलेकै फाइलहरूको ठाउँमा राख्नुअघि पुरानो प्याकेज सुरक्षित गर्नुहोस्। यो ZIP का फाइलहरू सँगै राख्नुहोस्।

## गीत बदल्ने र थप्ने

- `catalog.js` को सबैभन्दा माथिका ६ वटा भिडियो सुरुमा देखिन्छन्। नयाँ अपलोड आफैँ थपिँदैन। सूचीमा पहिलो स्थानमा नयाँ प्रविष्टि राखेर **Commit changes** थिच्नुहोस्।
- YouTube को लिंकमा `watch?v=` पछि आउने ११ अक्षरको video ID प्रयोग गर्नुहोस्। `type` मा `music`, `lyrics` वा `kids` छान्नुहोस्। Yechu Pichu को भिडियोका लागि `kids` प्रयोग गर्नुहोस्।
- उदाहरणको ढाँचा तल छ। एउटै भिडियो दोहोरिन नदिन ID, नाम र समय फेर्नुहोस्।

```js
{ id:'oZjkX9_gji0', type:'music', en:'Nugaya Duney', ne:'नुगया दुने', time:'5:28', remote:true },
```

- आफ्नै थम्बनेलका लागि `remote:true` हटाएर `assets/VIDEO_ID.webp` राख्नुहोस्। विशेष गीत बदल्न `spotlight` मा सूचीभित्रको ID राख्नुहोस्। JavaScript बन्द भएका दर्शकका लागि `index.html` को `id="on-repeat"` भित्रको लिंक, तस्बिर र नाम पनि मिलाउन सकिन्छ।
- इमेल, परिचय, च्यानल र सामाजिक सञ्जालका लिंक `index.html` मा छन्। नेपाली अनुवाद `data-ne` मा छ। बटनका केही शब्द `app.js` मा छन्। मुख्य रङ `style.css` को `--gold` हो।
- पुरानो साइटका #official, #music, #subscribe तथा #videos लिंकलाई नयाँ पेजका सम्बन्धित खण्डमा खुल्ने व्यवस्था छ।

## Site contents

The original portrait, social links and contact address come from the existing portfolio. The hero photograph is an AI-assisted studio treatment of that original portrait. The PS monogram and Shakya lettering are decorative wordmarks. Thumbnails and channel icons come from the supplied channels and portfolio. The Kathmandu sunset backdrop is an AI illustration. The Yechu Pichu channel panel uses project artwork. Videos stay on YouTube. The Artist’s picks section lets listeners step through six videos and share a YouTube link. When the device share menu is unavailable the site offers to copy the link or shows a selectable URL. The site remembers only the language choice locally and loads a YouTube privacy-enhanced player on request. The email link opens the visitor’s mail app. The Subscribe menu opens the selected YouTube channel for confirmation.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
