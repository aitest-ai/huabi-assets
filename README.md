# 畫筆素材庫

骨架 129 種、世界 39 個。

| 檔案 | 內容 |
|---|---|
| catalog.html | 目錄頁，點兩下用瀏覽器打開就能翻看和試動作 |
| skeletons.csv / skeletons.json | 骨架資料表（Excel 可直接開 csv）；json 另含每個點的預設位置 |
| worlds.csv / worlds.json | 世界與可以畫的種類 |
| huabi-skeleton.js | 骨架程式，單一檔案 |
| samples/ | 每種骨架一張去背範例圖 |
| 超能力 | 20 種，在 huabi-skeleton.js 的 `POWER.draw(g,key,t,{cx,foot,w,h},drawSelf,cast)`，任何角色都能裝 |
| worlds_src/ | 後來新增世界的原始檔（不含共用引擎，不能單獨執行） |

## 在新網頁使用骨架

```html
<canvas id="c" width="600" height="600"></canvas>
<script src="huabi-skeleton.js"></script>
<script>
const img=new Image();
img.onload=()=>{
  const R=RIG.make(img,'dino');          // 第三個參數可放調整過的點位
  const x=document.getElementById('c').getContext('2d');
  const t0=performance.now();
  (function f(now){
    const t=(now-t0)/1000;
    RIG.draw(R,'walk',t,t*7,.5);         // walk / wave / jump / dance / idle
    x.clearRect(0,0,600,600);x.drawImage(R.out,0,0);
    requestAnimationFrame(f);
  })(t0);
};
img.src='samples/dino.png';              // 換成孩子畫的去背圖
</script>
```

用 file:// 直接開時，瀏覽器可能不准讀圖片檔，請放到網頁伺服器上，或改用 data URL。
圖片要去背，角色朝右（正面的種類除外），放置說明見資料表。
