# 第十一届凤凰花季毕业影展 · 影片海报索引 H5

纯静态单页 H5，无框架、无构建步骤，可直接推送 GitHub 部署。共收录 **43 部影片**，分剧情片 / 纪录片 / 短视频 / AIGC短片四大类。

---

## 一、部署到 GitHub Pages

1. 在 GitHub 新建仓库（例如 `phoenix-film-fest`），把本目录内**全部文件与子目录**推上去：

   ```bash
   git init
   git add .
   git commit -m "凤凰花季毕业影展影片海报索引"
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```

2. 仓库 → **Settings → Pages** → **Build and deployment** → Source 选 `Deploy from a branch`，Branch 选 `main`、目录选 `/(root)` → Save。
3. 等约 1 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`。

本地预览：在本目录执行 `python3 -m http.server 8000`，浏览器打开 `http://localhost:8000`。
**不要直接双击 `index.html`**，本地文件协议会限制部分资源加载。

---

## 二、目录结构

```
phoenix-film-fest/
├── index.html                 单页四级视图
├── css/style.css              主视觉渐变配色、横竖屏响应式、翻边动画
├── js/films.js                片单数据（改片单只改这个文件）
├── js/main.js                 视图切换、手势、翻页、目录条、提示逻辑
├── assets/
│   ├── cover-v.jpeg           竖版封面主视觉（最终 2:1 版，亦用作分类页背景）
│   ├── cover-h.jpeg           横版封面主视觉
│   ├── posters/p01…p43.jpeg   影片海报长图（960px 宽轻量版）
│   └── thumbs/t01…t43.jpeg    影片列表按钮背景（影片明信片画面段，保留原亮度）
└── README.md
```

---

## 三、页面结构与交互

| 层级 | 内容 |
|---|---|
| 第一级 | 封面。竖屏用 `cover-v`，横屏用 `cover-h`，随屏幕方向自动切换；点击进入 |
| 第二级 | 四大类目录，背景为最终版主视觉。竖屏单列、横屏 2×2，按钮高度已收窄；大类名 21px（原 31px 的 2/3） |
| 第三级 | 该大类影片列表。按钮高度 76px（原 152px 的一半）；片名 **22px**（竖屏 390px 实测能让 43 个片名全部单行显示的最大字号）与投稿学校小字**整体在按钮内上下左右居中**、两行均居中对齐；背景取该片明信片的画面段，保留接近正常的亮度，文字靠投影保证清晰 |
| 第四级 | 海报长图。上下滑动查看整张图 |

- **翻页**：左滑下一张、右滑上一张；整页沿竖直侧边翻转（翻边，非卷角），翻过来露出的背面为主视觉渐变。全站底色与横屏留白同为这一渐变。
- **末张提醒**：非最后大类的末张提示「再滑一次进入下一单元」，再左滑进入下一大类第一张；最后一个大类的末张提示「已是最后一张」，不再跳转。
- **提示样式**：首次进入海报页显示手势引导「← 左右滑动切换影片　·　上下滑动查看海报」；所有引导与提醒滞留 2 秒，渐显渐隐。
- **返回**：下拉返回手势已取消；海报页顶部固定两个「色块 + 1px 最细白框线」的圆角按钮「回到单元」「回到总目录」；右上角只显示一句话「单元 x/y」（如「剧情片 1/17」），不再显示片名。
- **横屏**：左侧新增可收起目录条，两级结构（大类 → 具体影片），点击片名直接进入对应海报；目录条为浮层，不挤压布局。横屏海报宽度为屏幕 70%、居中，左右各 15% 留白填充主色渐变；竖屏海报保持最大显示宽度。
- **桌面端**：另有左右箭头按钮、鼠标拖拽、键盘 `←` `→`（`Esc` 回到大类），方便 14 寸电脑查看。

---

## 四、维护片单

打开 `js/films.js`，`window.FILM_DATA` 含 `categories`（四大类及其顺序）与 `films`（全部影片，按目录顺序排列）。每部影片字段：

| 字段 | 说明 |
|---|---|
| `id` | 编号，同时决定 `pNN.jpeg` / `tNN.jpeg` 文件名 |
| `title` | 片名，**含书名号**，列表按钮直接显示 |
| `school` | 投稿学校，列表按钮小字 |
| `cat` / `catId` | 大类中文名 / 内部标识，决定归到哪个目录 |
| `poster` | 海报长图路径 |
| `thumb` | 按钮背景图路径 |
| `cropTop` | 早期从长图裁切按钮背景的起始比例（0–1）；按钮图现已改用明信片，此字段保留但不再生效 |

- **排序**：`films` 数组顺序即显示顺序，同类影片必须排在一起。当前严格按排片表 Excel 行序，同类相聚。
- **换海报**：直接替换 `assets/posters/pNN.jpeg`（保持编号）；按钮背景替换 `assets/thumbs/tNN.jpeg`（现取自影片明信片，替换时保持 960×360 横条比例）。
- **换封面**：竖版 `cover-v.jpeg` 已是最终 2:1 版，横版 `cover-h.jpeg` 沿用此前提供的横版主视觉；文件名不变即可替换。分类页背景直接引用 `cover-v.jpeg`，换图会自动同步。

---

## 五、编号对照表

| 编号 | 片名 | 分类 | 投稿学校 | 海报文件 | 按钮图 |
|---|---|---|---|---|---|
| 01 | 《婚礼录像指南》 | 剧情片 | 中国传媒大学、厦门大学 | `assets/posters/p01.jpeg` | `assets/thumbs/t01.jpeg` |
| 02 | 《日落后的二十分钟》 | 剧情片 | 河北传媒学院 | `assets/posters/p02.jpeg` | `assets/thumbs/t02.jpeg` |
| 03 | 《好好再见》 | 剧情片 | 台湾艺术大学 | `assets/posters/p03.jpeg` | `assets/thumbs/t03.jpeg` |
| 04 | 《凯旋归山！》 | 剧情片 | 中国传媒大学 | `assets/posters/p04.jpeg` | `assets/thumbs/t04.jpeg` |
| 05 | 《弹珠汽水女孩》 | 剧情片 | 台湾艺术大学 | `assets/posters/p05.jpeg` | `assets/thumbs/t05.jpeg` |
| 06 | 《叔叔不太熟》 | 剧情片 | 台湾玄奘大学 | `assets/posters/p06.jpeg` | `assets/thumbs/t06.jpeg` |
| 07 | 《从》 | 剧情片 | 台湾开南大学 | `assets/posters/p07.jpeg` | `assets/thumbs/t07.jpeg` |
| 08 | 《禁区》 | 剧情片 | 台湾玄奘大学 | `assets/posters/p08.jpeg` | `assets/thumbs/t08.jpeg` |
| 09 | 《爱尸禁》 | 剧情片 | 台湾艺术大学 | `assets/posters/p09.jpeg` | `assets/thumbs/t09.jpeg` |
| 10 | 《重塑人生》 | 剧情片 | 北京电影学院 | `assets/posters/p10.jpeg` | `assets/thumbs/t10.jpeg` |
| 11 | 《刘悠悠的脑内革命》 | 剧情片 | 北京电影学院 | `assets/posters/p11.jpeg` | `assets/thumbs/t11.jpeg` |
| 12 | 《演算 · 爱》 | 剧情片 | 台湾义守大学 | `assets/posters/p12.jpeg` | `assets/thumbs/t12.jpeg` |
| 13 | 《艾瑞亚》 | 剧情片 | 台湾义守大学 | `assets/posters/p13.jpeg` | `assets/thumbs/t13.jpeg` |
| 14 | 《非蜚》 | 剧情片 | 台湾开南大学 | `assets/posters/p14.jpeg` | `assets/thumbs/t14.jpeg` |
| 15 | 《生日》 | 剧情片 | 山西大学 | `assets/posters/p15.jpeg` | `assets/thumbs/t15.jpeg` |
| 16 | 《风从海上来》 | 剧情片 | 西安美术学院 | `assets/posters/p16.jpeg` | `assets/thumbs/t16.jpeg` |
| 17 | 《滤镜之下》 | 剧情片 | 厦门理工学院 | `assets/posters/p17.jpeg` | `assets/thumbs/t17.jpeg` |
| 18 | 《老板你看起来好像大学生》 | 纪录片 | 福建师范大学 | `assets/posters/p18.jpeg` | `assets/thumbs/t18.jpeg` |
| 19 | 《向南之鱼》 | 纪录片 | 澳门科技大学 | `assets/posters/p19.jpeg` | `assets/thumbs/t19.jpeg` |
| 20 | 《亲爱的》 | 纪录片 | 上海交通大学、香港大学 | `assets/posters/p20.jpeg` | `assets/thumbs/t20.jpeg` |
| 21 | 《最后的送行者》 | 纪录片 | 台湾玄奘大学 | `assets/posters/p21.jpeg` | `assets/thumbs/t21.jpeg` |
| 22 | 《潮向何方》 | 纪录片 | 泉州师范学院 | `assets/posters/p22.jpeg` | `assets/thumbs/t22.jpeg` |
| 23 | 《大棚之下》 | 纪录片 | 宁德师范学院 | `assets/posters/p23.jpeg` | `assets/thumbs/t23.jpeg` |
| 24 | 《白青长》 | 纪录片 | 台湾中国文化大学 | `assets/posters/p24.jpeg` | `assets/thumbs/t24.jpeg` |
| 25 | 《车载百味，情暖山乡》 | 纪录片 | 福建理工大学 | `assets/posters/p25.jpeg` | `assets/thumbs/t25.jpeg` |
| 26 | 《归潮》 | 纪录片 | 厦门大学 | `assets/posters/p26.jpeg` | `assets/thumbs/t26.jpeg` |
| 27 | 《夏天的路口》 | 纪录片 | 清华大学、新疆艺术学院 | `assets/posters/p27.jpeg` | `assets/thumbs/t27.jpeg` |
| 28 | 《竹堑神采-境福宫》 | 纪录片 | 台湾铭传大学 | `assets/posters/p28.jpeg` | `assets/thumbs/t28.jpeg` |
| 29 | 《竹堑神采-竹莲寺》 | 纪录片 | 台湾铭传大学 | `assets/posters/p29.jpeg` | `assets/thumbs/t29.jpeg` |
| 30 | 《全员拍摄中》 | 短视频 | 华侨大学 | `assets/posters/p30.jpeg` | `assets/thumbs/t30.jpeg` |
| 31 | 《转播星球》 | 短视频 | 台湾铭传大学 | `assets/posters/p31.jpeg` | `assets/thumbs/t31.jpeg` |
| 32 | 《第二次遇见江西》 | 短视频 | 台湾玄奘大学 | `assets/posters/p32.jpeg` | `assets/thumbs/t32.jpeg` |
| 33 | 《静在少林》 | 短视频 | 华侨大学 | `assets/posters/p33.jpeg` | `assets/thumbs/t33.jpeg` |
| 34 | 《开吃了！闽南碗糕》 | 短视频 | 厦门大学嘉庚学院 | `assets/posters/p34.jpeg` | `assets/thumbs/t34.jpeg` |
| 35 | 《不只方向盘》 | 短视频 | 台湾中国文化大学 | `assets/posters/p35.jpeg` | `assets/thumbs/t35.jpeg` |
| 36 | 《23点59分 妈阁前》 | AIGC短片 | 澳门科技大学 | `assets/posters/p36.jpeg` | `assets/thumbs/t36.jpeg` |
| 37 | 《捉“鬼”》 | AIGC短片 | 河北美术学院 | `assets/posters/p37.jpeg` | `assets/thumbs/t37.jpeg` |
| 38 | 《AI你在心口难开》 | AIGC短片 | 厦门大学 | `assets/posters/p38.jpeg` | `assets/thumbs/t38.jpeg` |
| 39 | 《瓷生》 | AIGC短片 | 华侨大学 | `assets/posters/p39.jpeg` | `assets/thumbs/t39.jpeg` |
| 40 | 《王阳明的传奇一生》 | AIGC短片 | 莆田学院 | `assets/posters/p40.jpeg` | `assets/thumbs/t40.jpeg` |
| 41 | 《灼雪》 | AIGC短片 | 厦门大学 | `assets/posters/p41.jpeg` | `assets/thumbs/t41.jpeg` |
| 42 | 《山海渡》 | AIGC短片 | 燕京理工学院 | `assets/posters/p42.jpeg` | `assets/thumbs/t42.jpeg` |
| 43 | 《潮信灯篙》 | AIGC短片 | 河北传媒学院 | `assets/posters/p43.jpeg` | `assets/thumbs/t43.jpeg` |

---

## 六、本次数据的处理结论

1. **排片表**：`排片表（V14）.xlsx` 含两个工作表，共 41 条影片记录（12 月 4 日 22 条、12 月 5 日 19 条）。分类不在独立列，而写在 B 列「单 元」块首，已向下继承。
2. **海报压缩包**：共 43 张，文件名按「作品简介_片名.jpg」解码还原。
3. **新增影片识别**：严格片名比对出现 3 处不一致，逐一核对后结论如下——
   - `不止方向盘`（压缩包文件名）：打开该海报，上面印的片名是 **《不只方向盘》**，与排片表一致，属文件名笔误，**不是新增影片**，按排片表归回「短视频」单元，投稿学校台湾中国文化大学。
   - **《竹堑神采-境福宫》《竹堑神采-竹莲寺》：确认为不在排片表里的 2 部新增影片**，海报标注「专题片」「台湾铭传大学」，按你的指定归入纪录片，排在纪录片末尾。
   - 因此 41（表内）+ 2（新增）= 43 张海报，数量吻合。
4. **开幕影片单元**：排片表中另有「开幕影片」单元 4 部，按你的逐部指定分配——《婚礼录像指南》《日落后的二十分钟》《好好再见》归剧情片，《23点59分 妈阁前》归 AIGC短片。
5. **分类名映射**：排片表原文「AIGC作品」→ 页面「AIGC短片」；「剧情片 / 纪录片 / 短视频」保持原名。
6. **一处数据出入供你核对**：《不只方向盘》海报上标注「纪录片」，但排片表把它放在「短视频」单元，本站按排片表归入短视频。如需改，把 `js/films.js` 中该条的 `cat` / `catId` 改成 `纪录片` / `doc`，并调整它在数组中的位置即可。
7. **竖版封面**：已替换为你提供的最终 2:1 版（1182×2364），同时用作四大类目录页背景；横版封面 `cover-h.jpeg` 沿用此前提供的横版主视觉，未改动。

---

## 七、图片规格

| 类别 | 规格 | 体积 |
|---|---|---|
| 影片海报 `posters/` | **宽 960px**，由原始 1182px 素材一次重采样编码（非二次压缩）；JPEG 质量 78、渐进式、4:2:0 | 平均约 656 KB / 张，共约 27.6 MB（原 47.8 MB，省 42%） |
| 按钮背景 `thumbs/` | 960×360，逐张从影片明信片挑「画面多、文字少」的区域裁切，**不压暗**、保留原图亮度 | 平均约 56 KB / 张 |
| 列表按钮排版 | 竖屏 76px 高（横屏 65px）；片名 22px、学校 14px，两者整体在按钮内上下左右居中且均居中对齐、不换行 | — |
| 海报页滚动 | flex 流内纯 2D 容器；翻页时才启用 3D；图片解码后淡入、预取延后低优先级 | — |
| 封面 `cover-h.jpeg` | 2560×1440 | 459 KB |
| 封面 `cover-v.jpeg` | 1182×2364（最终 2:1 版，亦为分类页背景） | 576 KB |

海报采用按需加载（当前张 + 预取相邻张），列表按钮图使用懒加载，移动端不会一次拉完整包。

> **关于压缩**：为便于上传，43 张海报已从 1182px / 约 1.1 MB 重压到 960px / 约 656 KB。已按竖屏手机 DPR3 屏（1170 物理像素）实测对比，960px 在手机端放大约 1.2 倍，片名、片长、主创等小字与 1182px 版肉眼无差。若日后需要更高分辨率，从原始素材重新导出 1182px 版同名替换 `pNN.jpeg` 即可，代码无需改动。

> **滚动与加载（已修复）**：海报页滚动容器改为与影片列表同构的 flex 流内纯 2D 元素；3D 翻页只在动画的 620ms 内临时启用，避免常驻合成层吞掉滚轮/触摸滚动、或把超长图顶成 GPU 纹理造成马赛克与卡顿。图片改为 `decode()` 完成后淡入、预取延后且低优先级，加载期间显示「正在加载海报…」占位，不再出现渐进式 JPEG 的低清阶段。

> **电脑端上下滑动（已修复）**：桌面横屏时海报容器按设计只占中间 70% 宽，两侧渐变留白属于 `#view-poster`，而 `body` 是 `overflow:hidden`——鼠标停在留白处或顶部条时，滚轮事件落不到滚动容器上，浏览器不会滚动；鼠标按住上下拖拽在桌面浏览器里也不会产生原生滚动（上一轮只验证了手机竖屏 390×844 小视口的中心点，因此漏掉了桌面横屏）。现在在海报视图层接管 `wheel`（捕获阶段、全区域生效，展开的目录条除外），把滚轮/触控板位移直接交给滚动容器；同时支持鼠标按住上下拖拽、方向键 ↑↓、PageUp/PageDown、空格、Home/End。左右拖拽翻页与手机原生触摸滚动均保持不变。
