# NEO STUDIO — Phase 01 (Space Foundation)

ဒီ Folder က NEO STUDIO ရဲ့ Phase 01 Preview ဖြစ်ပါတယ်။

## ပါဝင်တဲ့အရာများ
- Three.js ES Modules (build step မလို)
- Deep-space background နှင့် sparse stars
- Earth sphere, cloud layer, blue Fresnel atmosphere
- Moon sphere
- Mouse / touch OrbitControls
- Reset Camera
- အခြေခံ Adaptive Pixel Ratio

## GitHub Pages မှာ တင်နည်း
1. GitHub မှာ `Livenonl` repository ကိုဖွင့်ပါ။
2. လက်ရှိ Live Site ကို မထိခိုက်စေချင်ရင် branch အသစ်တစ်ခုကို GitHub UI မှာ `phase-01-space-foundation` လို့ ဖန်တီးပါ။
3. ZIP ကိုဖြည်ပြီး `index.html`, `style.css`, `js/` ကို repository root ထဲတင်ပါ။
4. လက်ရှိဖိုင်တွေကို မအစားထိုးချင်ရင် branch အသစ်မှာသာ တင်ပါ။
5. Preview အတွက် GitHub Pages ကို branch/folder သတ်မှတ်နိုင်သည့်အခါ branch အသစ်ကို သုံးပါ။

## သတိပြုရန်
- Three.js ကို jsDelivr CDN မှ load လုပ်သည်။
- Earth / Moon texture များကို Three.js public example texture repository မှ load လုပ်သည်။
- ပထမဆုံးဖွင့်ချိန်တွင် Internet လိုအပ်သည်။
- Texture URL တစ်ခု load မဖြစ်ပါက fallback material အရောင်ကို ပြမည်။
- လက်ရှိ Phase 01 သည် Space Foundation Preview ဖြစ်ပြီး Island / Cabin / Interior မပါသေးပါ။
- Production မှာ အသုံးမပြုခင် texture source နှင့် license ကို ပြန်စစ်ပါ။
