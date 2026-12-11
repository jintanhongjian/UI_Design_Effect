# UI 设计效果术语手册

> 根据本地 Google 搜索 AI 模式网页存档整理；保留原始条目的说明、代码、解析、对照表与内嵌图片。原文为 AI 生成内容，代码可能是片段，需要结合项目补齐结构、状态管理和依赖并验证浏览器兼容性。

> 图片是原网页内嵌的搜索结果缩略图，作为风格参考，并非下方代码的实测截图；图像版权归各自权利人，再利用前请核实授权。原网页未保存的完整来源和高分辨率原图不在此手册中。

## 阅读与使用

- 点击索引进入效果条目；每个条目保留原有术语说明、参考图、代码和效果解析。
- 代码块按原文呈现，CSS、HTML 和 JavaScript 片段可能需要组合；原文未提供完整演示时，不视为可直接运行的完整组件。
- 索引中的英文名称可作为 AI 生成或检索关键词；各条的提示词为整理时补充的通用模板，不是原文实测提示词。
- 尊重 `prefers-reduced-motion`、键盘操作和对比度；上线前检查性能与目标浏览器支持情况。

## 完整效果索引

### 01–04

- [1. 毛玻璃拟态 (Glassmorphism)](#effect-001)
- [2. 便当盒网格布局 (Bento Grid)](#effect-002)
- [3. 新拟态 / 软界面 (Neumorphism / Soft UI)](#effect-003)
- [4. 弥散渐变 / 网格渐变 (Mesh Gradient)](#effect-004)

### 05–08

- [5. 渐变流光边框 (Glowing Gradient Border)](#effect-005)
- [6. 骨架屏流光加载 (Skeleton Shimmer)](#effect-006)
- [7. 胶片颗粒噪点质感 (Noise / Grain Texture)](#effect-007)
- [8. 磁吸交互按钮 (Magnetic Button)](#effect-008)

### 09–12

- [9. 流动渐变文字 (Kinetic Gradient Text)](#effect-009)
- [10. 聚光灯悬停卡片 (Spotlight Hover Card)](#effect-010)
- [11. 3D 视差倾斜卡片 (3D Perspective Tilt Card)](#effect-011)
- [12. 桌面端原生亚克力 / 活力透视材质 (Native Acrylic & Vibrancy)](#effect-012)

### 13–16

- [13. 灵动变形胶囊 (Dynamic Morphing Pill)](#effect-013)
- [14. 滑动分段控制器 (Sliding Segmented Control)](#effect-014)
- [15. 浮动标签输入框 (Floating Label Input)](#effect-015)
- [16. 材质水波纹点击反馈 (Material Ripple Effect)](#effect-016)

### 17–20

- [17. 纯 CSS 滚动驱动进度条 (Scroll-Driven Reading Progress Bar)](#effect-017)
- [18. 脉冲呼吸状态指示点 (Pulsing Status Dot)](#effect-018)
- [19. 数字滚动计数器 (Animated Number Counter)](#effect-019)
- [20. 无限循环无缝跑马灯 (Infinite Seamless Marquee)](#effect-020)

### 21–24

- [21. 平滑网格手风琴折叠 (Smooth Grid Accordion)](#effect-021)
- [22. 多层视差滚动 (Multi-Layer Parallax Scroll)](#effect-022)
- [23. 列表边缘渐隐遮罩 (Scroll Edge Fade Mask)](#effect-023)
- [24. 极光发光分隔线 (Luminous Gradient Divider)](#effect-024)

### 25–28

- [25. 景深堆叠通知卡片 (Stacked Toast Notifications)](#effect-025)
- [26. 命令面板焦点背板 (Command Palette Spotlight Backdrop)](#effect-026)
- [27. 汉堡菜单形变关闭图标 (Morphing Hamburger-to-X Icon)](#effect-027)
- [28. 礼花粒子爆发按钮 (Confetti Burst Celebration)](#effect-028)

### 29–32

- [29. SVG 路径自绘打勾动效 (SVG Stroke Self-Drawing Checkmark)](#effect-029)
- [30. 环形渐变进度仪表 (Circular Gradient Progress Ring)](#effect-030)
- [31. 粘滞液态融合效果 (Gooey Metaball Effect)](#effect-031)
- [32. 处理前后分屏对比滑块 (Before / After Split Comparison Slider)](#effect-032)

### 33–36

- [33. 流式打字机与脉冲光标 (Typewriter Stream & Blinking Caret)](#effect-033)
- [34. 遮罩裁切上滑揭示 (Masked Line Reveal)](#effect-034)
- [35. 滚动逐行点亮阅读文本 (Scroll-Driven Text Scrub Highlight)](#effect-035)
- [36. 全息镭射金属箔质感 (Holographic Iridescent Foil)](#effect-036)

### 37–40

- [37. 拖拽排序幽灵占位预览 (Drag-and-Drop Ghost Placeholder)](#effect-037)
- [38. 暗黑极简隐形滚动条 (Minimalist Overlay Scrollbar)](#effect-038)
- [39. 拟物微立体快捷键微标 (3D Keycap Shortcut Badge)](#effect-039)
- [40. 悬浮程序坞波形放大 (Floating Dock Wave Magnification)](#effect-040)

### 41–44

- [41. 3D 空间双面翻转卡片 (3D Space Double-Sided Flip Card)](#effect-041)
- [42. 邻近光感网格边框 (Proximity Border Glow Grid)](#effect-042)
- [43. 毛玻璃悬浮提示气泡 (Glassmorphic Floating Tooltip)](#effect-043)
- [44. 弹簧物理阻尼切换开关 (Spring Physics Toggle Switch)](#effect-044)

### 45–48

- [45. 扇形叠层牌组轮播 (Fanning Stacked Card Deck)](#effect-045)
- [46. 画框内图片平滑微放大 (Contained Image Hover Zoom)](#effect-046)
- [47. 滚动吸顶收缩导航栏 (Shrinking Sticky Header)](#effect-047)
- [48. 输入框聚焦柔光外环 (Focus Ring Ambient Glow)](#effect-048)

### 49–52

- [49. 空状态悬浮呼吸插画 (Floating Empty State Illustration)](#effect-049)
- [50. 锥形渐变旋转加载环 (Conic Gradient Spinning Loader)](#effect-050)
- [51. 多态变形操作按钮 (Stateful Morphing Action Button)](#effect-051)
- [52. 流体波浪水位进度条 (Fluid Wave Liquid Progress)](#effect-052)

### 53–56

- [53. 胶囊形轮播分页指示点 (Morphing Pill Pagination Dots)](#effect-053)
- [54. 可展开折叠面包屑路径 (Collapsible Breadcrumb Trail)](#effect-054)
- [55. 步骤条流动进度连线 (Animated Stepper Connector Line)](#effect-055)
- [56. 磨砂悬浮胶囊导航岛 (Floating Glass Pill Navbar)](#effect-056)

### 57–60

- [57. 音频波形跳动指示条 (Audio Waveform Equalizer Bars)](#effect-057)
- [58. 点阵网格无限画布背景 (Infinite Dot Grid Canvas Background)](#effect-058)
- [59. 悬浮画中画迷你窗口 (Floating Picture-in-Picture Mini Player)](#effect-059)
- [60. 双向扫光链接下划线 (Directional Sweep Link Underline)](#effect-060)

## 按组件与场景查找

每项按主要用途归入一个类别，部分效果也可用于其他场景。

### 背景、材质与视觉装饰

- [1. 毛玻璃拟态 (Glassmorphism)](#effect-001)
- [4. 弥散渐变 / 网格渐变 (Mesh Gradient)](#effect-004)
- [7. 胶片颗粒噪点质感 (Noise / Grain Texture)](#effect-007)
- [12. 桌面端原生亚克力 / 活力透视材质 (Native Acrylic & Vibrancy)](#effect-012)
- [23. 列表边缘渐隐遮罩 (Scroll Edge Fade Mask)](#effect-023)
- [24. 极光发光分隔线 (Luminous Gradient Divider)](#effect-024)
- [31. 粘滞液态融合效果 (Gooey Metaball Effect)](#effect-031)
- [58. 点阵网格无限画布背景 (Infinite Dot Grid Canvas Background)](#effect-058)

### 布局、容器与空间效果

- [2. 便当盒网格布局 (Bento Grid)](#effect-002)
- [10. 聚光灯悬停卡片 (Spotlight Hover Card)](#effect-010)
- [11. 3D 视差倾斜卡片 (3D Perspective Tilt Card)](#effect-011)
- [21. 平滑网格手风琴折叠 (Smooth Grid Accordion)](#effect-021)
- [22. 多层视差滚动 (Multi-Layer Parallax Scroll)](#effect-022)
- [25. 景深堆叠通知卡片 (Stacked Toast Notifications)](#effect-025)
- [41. 3D 空间双面翻转卡片 (3D Space Double-Sided Flip Card)](#effect-041)
- [42. 邻近光感网格边框 (Proximity Border Glow Grid)](#effect-042)
- [45. 扇形叠层牌组轮播 (Fanning Stacked Card Deck)](#effect-045)
- [46. 画框内图片平滑微放大 (Contained Image Hover Zoom)](#effect-046)

### 按钮、表单与交互反馈

- [3. 新拟态 / 软界面 (Neumorphism / Soft UI)](#effect-003)
- [8. 磁吸交互按钮 (Magnetic Button)](#effect-008)
- [15. 浮动标签输入框 (Floating Label Input)](#effect-015)
- [16. 材质水波纹点击反馈 (Material Ripple Effect)](#effect-016)
- [27. 汉堡菜单形变关闭图标 (Morphing Hamburger-to-X Icon)](#effect-027)
- [28. 礼花粒子爆发按钮 (Confetti Burst Celebration)](#effect-028)
- [37. 拖拽排序幽灵占位预览 (Drag-and-Drop Ghost Placeholder)](#effect-037)
- [43. 毛玻璃悬浮提示气泡 (Glassmorphic Floating Tooltip)](#effect-043)
- [44. 弹簧物理阻尼切换开关 (Spring Physics Toggle Switch)](#effect-044)
- [48. 输入框聚焦柔光外环 (Focus Ring Ambient Glow)](#effect-048)
- [51. 多态变形操作按钮 (Stateful Morphing Action Button)](#effect-051)

### 导航、路径与界面控件

- [13. 灵动变形胶囊 (Dynamic Morphing Pill)](#effect-013)
- [14. 滑动分段控制器 (Sliding Segmented Control)](#effect-014)
- [26. 命令面板焦点背板 (Command Palette Spotlight Backdrop)](#effect-026)
- [38. 暗黑极简隐形滚动条 (Minimalist Overlay Scrollbar)](#effect-038)
- [40. 悬浮程序坞波形放大 (Floating Dock Wave Magnification)](#effect-040)
- [47. 滚动吸顶收缩导航栏 (Shrinking Sticky Header)](#effect-047)
- [53. 胶囊形轮播分页指示点 (Morphing Pill Pagination Dots)](#effect-053)
- [54. 可展开折叠面包屑路径 (Collapsible Breadcrumb Trail)](#effect-054)
- [55. 步骤条流动进度连线 (Animated Stepper Connector Line)](#effect-055)
- [56. 磨砂悬浮胶囊导航岛 (Floating Glass Pill Navbar)](#effect-056)
- [60. 双向扫光链接下划线 (Directional Sweep Link Underline)](#effect-060)

### 文本、排版与展示

- [9. 流动渐变文字 (Kinetic Gradient Text)](#effect-009)
- [20. 无限循环无缝跑马灯 (Infinite Seamless Marquee)](#effect-020)
- [33. 流式打字机与脉冲光标 (Typewriter Stream & Blinking Caret)](#effect-033)
- [34. 遮罩裁切上滑揭示 (Masked Line Reveal)](#effect-034)
- [35. 滚动逐行点亮阅读文本 (Scroll-Driven Text Scrub Highlight)](#effect-035)
- [36. 全息镭射金属箔质感 (Holographic Iridescent Foil)](#effect-036)
- [39. 拟物微立体快捷键微标 (3D Keycap Shortcut Badge)](#effect-039)

### 状态、加载与数据反馈

- [5. 渐变流光边框 (Glowing Gradient Border)](#effect-005)
- [6. 骨架屏流光加载 (Skeleton Shimmer)](#effect-006)
- [17. 纯 CSS 滚动驱动进度条 (Scroll-Driven Reading Progress Bar)](#effect-017)
- [18. 脉冲呼吸状态指示点 (Pulsing Status Dot)](#effect-018)
- [19. 数字滚动计数器 (Animated Number Counter)](#effect-019)
- [29. SVG 路径自绘打勾动效 (SVG Stroke Self-Drawing Checkmark)](#effect-029)
- [30. 环形渐变进度仪表 (Circular Gradient Progress Ring)](#effect-030)
- [49. 空状态悬浮呼吸插画 (Floating Empty State Illustration)](#effect-049)
- [50. 锥形渐变旋转加载环 (Conic Gradient Spinning Loader)](#effect-050)
- [52. 流体波浪水位进度条 (Fluid Wave Liquid Progress)](#effect-052)
- [57. 音频波形跳动指示条 (Audio Waveform Equalizer Bars)](#effect-057)

### 媒体与图像对比

- [32. 处理前后分屏对比滑块 (Before / After Split Comparison Slider)](#effect-032)
- [59. 悬浮画中画迷你窗口 (Floating Picture-in-Picture Mini Player)](#effect-059)

## AI 生成术语与提示词用法

将条目中的英文术语作为视觉关键词，并补充对象、风格、颜色、布局、状态、技术栈和约束。例如：

```text
设计一个 [组件]，采用 [英文效果术语]，使用 [配色] 和 [布局]；包含默认、悬停、聚焦、禁用和移动端状态，保持文字对比度，并提供减少动态效果的方案。
```

代码生成时可增加：“使用语义化 HTML、CSS 和必要的 JavaScript；提供完整可运行示例，支持键盘交互，并说明浏览器兼容性。” 涉及图片生成时，需自行检查生成结果与素材授权。

## 效果图鉴与代码

### 第 1 组：效果 01–04

<a id="effect-001"></a>
#### 1. 毛玻璃拟态 (Glassmorphism)

**视觉参考图**（网页原有缩略图）

![Glassmorphism UI Design for beginners - YouTube](<UI设计效果术语手册_图片/cf062e113bd383445eef.jpg>)
![Glassmorphism UI - new design trend used by Apple & Microsoft](<UI设计效果术语手册_图片/8912e8a3c5a8831b3445.jpg>)
![Glassmorphism – Guide to Visual Hierarchy | UXMISFIT.COM](<UI设计效果术语手册_图片/ca8b810051672b2ba6bb.jpg>)
![Glassmorphism Dashboard | UI DESIGN :: Behance](<UI设计效果术语手册_图片/a39a41cce967737b1c93.jpg>)
![Glassmorphism UI - the newest trend by Apple and Microsoft in user ...](<UI设计效果术语手册_图片/13c61fbc2574026fb643.jpg>)
![Glassmorphism Design Skill File | TypeUI](<UI设计效果术语手册_图片/d9cc6b6a1a799da6f1ea.jpg>)
![Glassmorphism designs, themes, templates and downloadable ...](<UI设计效果术语手册_图片/5cd694a5459b227ee396.jpg>)
![What is glassmorphism? How to create glassmorphic designs ...](<UI设计效果术语手册_图片/4ecfe767be06ff44918e.jpg>)

- 术语说明：通过背景模糊（Backdrop Blur）、半透明填充与高光细边框，模拟磨砂玻璃悬浮在彩色背景之上的层级视觉效果。常用于弹窗、导航栏及仪表盘卡片。
- 代码示例 (CSS)：

```css
.glass-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}
```

- 代码效果解析：容器呈现半透明质感，其下方的背景元素会被柔和虚化（模糊半径 12px）；1px 半透明白边模拟玻璃边缘的反光，使卡片与底层背景产生明显的前后景深。

<a id="effect-002"></a>
#### 2. 便当盒网格布局 (Bento Grid)

**视觉参考图**（网页原有缩略图）

![Modern Bento Grid Layout | Figma](<UI设计效果术语手册_图片/0a2cc985a24e8630414b.jpg>)
![Elevating UI/UX with the Bento Grid Design! by TecOrb ...](<UI设计效果术语手册_图片/47822b4fc83349ccb982.jpg>)
![Bento Grid - Template by @alexclmb | Figma](<UI设计效果术语手册_图片/f50f8eefcb6ff6858020.jpg>)
![Bento Grids](<UI设计效果术语手册_图片/09cdafedb3e864fa47a7.jpg>)
![Sexy Bento Grid Layout (free template) - Webflow](<UI设计效果术语手册_图片/3c85f7f22e223d108816.jpg>)
![Bento Box Portrait Grid System for InDesign by Stephen Kelman on ...](<UI设计效果术语手册_图片/63cc00664e2d5c8f950d.jpg>)
![Embracing the Bento Grid: A Modern Approach to UI Layouts](<UI设计效果术语手册_图片/0d42fb635a0816326120.jpg>)
![Bento grid design by Vineet UI/UX Designer on Dribbble](<UI设计效果术语手册_图片/db656d323485578746e6.jpg>)

- 术语说明：灵感源于日式便当盒，利用大小不一的矩形卡片进行模块化拼接。通过统一的圆角、固定间距和主次分明的网格跨度（Span），高效展示多维度功能与数据。
- 代码示例 (CSS)：

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.bento-item-large {
  grid-column: span 2;
  grid-row: span 2;
  border-radius: 20px;
  background: #1e1e24;
}
.bento-item-small {
  border-radius: 20px;
  background: #2b2b36;
}
```

- 代码效果解析：页面自动划分为整齐的 3 列网格，核心展示模块横向和纵向各占 2 格成为视觉焦点，其余小模块自动填充剩余空隙，所有模块保持严格对齐的 16px 呼吸感间距。

<a id="effect-003"></a>
#### 3. 新拟态 / 软界面 (Neumorphism / Soft UI)

**视觉参考图**（网页原有缩略图）

![Neumorphism: The art of shadow and light - Justinmind](<UI设计效果术语手册_图片/7547a5aaa5ef3dee2e0d.jpg>)
![Neumorphism in user interfaces | SquarePlanet](<UI设计效果术语手册_图片/f5aa40e9b014bbc9d057.jpg>)
![Neumorphism Profile Card UI Design using only HTML & CSS by ...](<UI设计效果术语手册_图片/7ec0cd56959a696583be.jpg>)
![Neumorphism UI design recipe, examples, AI guidelines ...](<UI设计效果术语手册_图片/01218c00b2025c1289f5.jpg>)
![Neumorphic Button Click Hover and Clicked Design – CodeMyUI](<UI设计效果术语手册_图片/582ef13984063296506a.jpg>)
![Neumorphism: The art of shadow and light - Justinmind](<UI设计效果术语手册_图片/c613bb720fce10801350.jpg>)
![Page 11 | Neumorphism ui button Images - Free Download on ...](<UI设计效果术语手册_图片/e0b185ad168302f5f924.jpg>)
![Neumorphism soft ui buttons set design template 16896011 Vector ...](<UI设计效果术语手册_图片/fe887f5360ad1391b51c.jpg>)

- 术语说明：摒弃传统投影，利用与背景完全同色的组件表面，通过左上角亮色高光投影与右下角暗色阴影的组合，营造组件从背景材质中“物理挤压凸起”或“凹陷”的触感。
- 代码示例 (CSS)：

```css
.neumorphic-btn {
  background: #e0e5ec;
  border-radius: 16px;
  border: none;
  /* 凸起状态：左上亮阴影 + 右下暗阴影 */
  box-shadow: 8px 8px 16px #b8b9be, 
             -8px -8px 16px #ffffff;
  transition: all 0.2s ease;
}
.neumorphic-btn:active {
  /* 按下凹陷状态：转为内阴影 */
  box-shadow: inset 6px 6px 12px #b8b9be, 
              inset -6px -6px 12px #ffffff;
}
```

- 代码效果解析：按钮与 #e0e5ec 背景融为一体，依靠双侧反向阴影产生柔和的立体浮雕感；点击瞬间外阴影切换为 inset 内阴影，模拟物理按键被按下去的真实阻尼反馈。

<a id="effect-004"></a>
#### 4. 弥散渐变 / 网格渐变 (Mesh Gradient)

**视觉参考图**（网页原有缩略图）

![Mesh Gradients: A UI Technique Deep Dive (w/ Examples)](<UI设计效果术语手册_图片/ce15ddb17099c1467f9e.jpg>)
![Mesh | Create beautiful mesh gradients](<UI设计效果术语手册_图片/6e6f0ddf46f616e5e4ee.jpg>)
![Mesh Gradients | Figma](<UI设计效果术语手册_图片/b8ca5cdd64a9a14cfd39.jpg>)
![Mesh Gradients Collection - Free UI Kit - UI STORE DESIGN](<UI设计效果术语手册_图片/6842030544999e6ec345.jpg>)
![Mesh gradients | Jetpack Compose | Android Developers](<UI设计效果术语手册_图片/97de291a6b4bb3bfae30.jpg>)
![Page 8 | Abstract blurred gradient mesh background PSD, High ...](<UI设计效果术语手册_图片/6985f0d0752164975585.jpg>)
![Futuristic Landing Page Background Gradient Mesh Stock Vector ...](<UI设计效果术语手册_图片/1a142d5b8670e3bc18ba.jpg>)
![Color Flow - Advanced Mesh Gradient Generator & Editor - UI UX ...](<UI设计效果术语手册_图片/3d3f47e0809daffd5d0d.jpg>)

- 术语说明：突破传统线性或径向渐变的生硬过渡，在画布多个坐标点放置不同色块并进行高强度高斯模糊混合，形成如丝绸、极光般自然流动的多彩背景。
- 代码示例 (CSS)：

```css
.mesh-bg {
  background-color: #ff9a9e;
  background-image: 
    radial-gradient(at 15% 20%, #a18cd1 0px, transparent 55%),
    radial-gradient(at 85% 15%, #fbc2eb 0px, transparent 50%),
    radial-gradient(at 75% 85%, #8fd3f4 0px, transparent 55%),
    radial-gradient(at 20% 80%, #fad0c4 0px, transparent 50%);
}
```

- 代码效果解析：四个角落与边缘分别生成紫、粉、蓝、暖橘四种色彩光晕，并向中心柔和消散融合，消除明显的色彩分界线，常作为现代 AI 产品或 Landing Page 的首屏氛围背景。

#### 核心效果对比速查

| 效果名称 | 核心 CSS 属性 | 适用组件 / 场景 | 注意事项 |
| --- | --- | --- | --- |
| 毛玻璃拟态 | backdrop-filter: blur() | 悬浮卡片、侧边栏、导航栏 | 底层背景需有丰富色彩或图形才能体现通透感 |
| 便当盒网格 | display: grid + grid-column: span | 官网特性介绍、个人主页、数据看板 | 移动端需通过媒体查询退化为单列布局 |
| 新拟态 | 双重 box-shadow (正负偏移) | 播放器控件、智能家居面板、开关按钮 | 对比度较低，重要表单操作需慎用以防无障碍问题 |
| 弥散渐变 | 多重 radial-gradient 叠加 | 首屏背景 (Hero Section)、登录页底图 | 叠加文字时需注意局部亮度变化，保证文字可读性 |

### 第 2 组：效果 05–08

<a id="effect-005"></a>
#### 5. 渐变流光边框 (Glowing Gradient Border)

**视觉参考图**（网页原有缩略图）

![Magic Card](<UI设计效果术语手册_图片/26cd987725119bbaef98.jpg>)
![CSS3 Glowing Gradient Border Card UI Design | Html CSS - YouTube](<UI设计效果术语手册_图片/d007a530088e9fbd079b.jpg>)
![25 CSS Glassmorphism Cards — Free Live Demos | CodeFronts](<UI设计效果术语手册_图片/3375d901d42138ba9a5e.jpg>)
![Glowing Effect Component for React & Tailwind | Aceternity UI](<UI设计效果术语手册_图片/0cfd8a927badfd6643f7.jpg>)
![Project · Create Responsive Glowing Gradient Border Card with ...](<UI设计效果术语手册_图片/2dfb087c029bd5a812bb.jpg>)
![Neon Gradient Cards - Linear Style | Figma](<UI设计效果术语手册_图片/7e3a40c6fee2d9f3a3f4.jpg>)
![A glowing dark card UI element with a soft teal and yellow ambient ...](<UI设计效果术语手册_图片/343ba399799d1fd54dad.jpg>)
![15 CSS Glowing Border Buttons — Free Live Demos | CodeFronts](<UI设计效果术语手册_图片/d70b765d77763dcaa902.jpg>)

- 术语说明：暗黑模式（Dark Mode）下极具科技感的容器强调手法，常见于 Linear、Vercel 等现代软件界面。通过锥形渐变（conic-gradient）或双层背景遮罩，在深色卡片边缘勾勒出极具能量感的霓虹高光线条，常结合旋转动画或鼠标坐标追踪。
- 代码示例 (CSS)：

```css
.glow-card {
  position: relative;
  background: #0f111a;
  border-radius: 16px;
  padding: 24px;
  /* 利用双层背景实现渐变边框效果 */
  border: 1px solid transparent;
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  background-image: 
    linear-gradient(#0f111a, #0f111a), 
    linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, transparent 100%);
  box-shadow: 0 0 24px rgba(139, 92, 246, 0.15);
}
```

- 代码效果解析：卡片内部保持深邃的 #0f111a 纯暗背景，边缘呈现从左上角蓝色向紫色过渡、并在右下角自然消隐的 1px 发光细线，外侧伴有微弱的紫色环境光晕，瞬间提升卡片的精密工业感。

<a id="effect-006"></a>
#### 6. 骨架屏流光加载 (Skeleton Shimmer)

**视觉参考图**（网页原有缩略图）

![Skeleton Loading Screen Shimmer Effect Sweeping Stock Footage ...](<UI设计效果术语手册_图片/2e1e117e028a5a326657.jpg>)
![Shimmer UI Loading (placeholder preview of your content)](<UI设计效果术语手册_图片/d95f911280c8752e050f.png>)
![Handling React loading states with React Loading Skeleton ...](<UI设计效果术语手册_图片/47e5da02ac4d1fccfa1a.jpg>)
![Upgrade progress loading with a skeleton and shimmer effect in ...](<UI设计效果术语手册_图片/5f77f4d08e49273630a3.jpg>)
![Skeleton Shimmer example for React | Motion](<UI设计效果术语手册_图片/31f4f5f09b954cf82562.jpg>)
![Skeleton Shimmer (Loading Animation) - Plugin builders - Bubble ...](<UI设计效果术语手册_图片/ac9ef99d8c9ef814e957.jpg>)
![Skeleton Shimmer Effect by Nebula Plugin | Bubble](<UI设计效果术语手册_图片/2ed7c5a970a324f4b50e.jpg>)
![shimmer · GitHub Topics · GitHub](<UI设计效果术语手册_图片/114e66c32d0cac088e13.jpg>)

- 术语说明：替代传统旋转菊花图（Spinner）的现代加载态模式。在数据请求完成前，先用灰色色块勾勒出页面与卡片的大致轮廓，并辅以从左向右扫过的微光动画（Shimmer），有效降低用户的等待焦虑与页面跳动感（CLS）。
- 代码示例 (CSS)：

```css
.skeleton-box {
  background: #22252e;
  border-radius: 8px;
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.08) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

- 代码效果解析：占位色块内部有一道柔和的半透明白色高光带，以 1.5s 为周期从左至右平滑扫过，模拟光线掠过表面的动态，向用户清晰传达“内容正在高速加载中”的状态。

<a id="effect-007"></a>
#### 7. 胶片颗粒噪点质感 (Noise / Grain Texture)

**视觉参考图**（网页原有缩略图）

![Grain Noise Texture Background Graphic by TiveCreate · Creative ...](<UI设计效果术语手册_图片/bcad10adbfa82cb3f13c.jpg>)
![Noise texture Images - Free Download on Magnific (formerly Freepik)](<UI设计效果术语手册_图片/1392349976eb129a2a78.jpg>)
![Grain Vector & Layered Graphics - Envato](<UI设计效果术语手册_图片/c9666e5248ed6433e9b4.jpg>)
![1,423 noise texture ideal Images & Stock Photos | Dreamstime](<UI设计效果术语手册_图片/a01e0f655b2c5d196302.jpg>)
![I tried designing and coding grainy textures for a week - YouTube](<UI设计效果术语手册_图片/3729baca47e17886fc5e.jpg>)
![Noise Grain Texture Projects :: Photos, videos, logos, illustrations ...](<UI设计效果术语手册_图片/11b3ff80822d5a636bbd.jpg>)
![Noise texture Images - Free Download on Magnific (formerly Freepik)](<UI设计效果术语手册_图片/34f1169bac20bef3ac23.jpg>)
![132,117 Fine Grain Texture Royalty-Free Images, Stock Photos ...](<UI设计效果术语手册_图片/1bc670311ec7afb62501.jpg>)

- 术语说明：纯数字生成的渐变或大面积纯色背景往往显得过于“塑料”或出现色彩断层（Color Banding）。在图层顶部叠加一层低透明度的细微颗粒噪点（通常使用 SVG feTurbulence 滤镜生成），能赋予界面复古印刷品或磨砂金属的真实物理肌理。
- 代码示例 (HTML / CSS)：

```css
.grain-surface {
  position: relative;
  background: linear-gradient(135deg, #1e293b, #0f172a);
}
.grain-surface::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.06;
  pointer-events: none;
  /* 内联 SVG 噪点滤镜，无需外部图片资源 */
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://w3.org id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}
```

- 代码效果解析：平滑的深蓝渐变表面覆盖了一层肉眼隐约可见的细腻颗粒，消除了屏幕显示的生硬感；由于设置了 pointer-events: none，该遮罩层完全不会阻挡底层按钮或文字的鼠标点击交互。

<a id="effect-008"></a>
#### 8. 磁吸交互按钮 (Magnetic Button)

**视觉参考图**（网页原有缩略图）

![Magnetic Glow Button with Pure CSS! Make your buttons feel alive ...](<UI设计效果术语手册_图片/6719a3ab0a38afaddbff.jpg>)
![Animated UI Components for Your Website · AnimatedWebs](<UI设计效果术语手册_图片/869e240bd05188b9cc90.jpg>)
![Magnetic Button | Aceternity UI](<UI设计效果术语手册_图片/300cca6ef65d9fb55aec.png>)
![Magnetic SVG Button Animation with GSAP | HTML CSS JavaScript ...](<UI设计效果术语手册_图片/92892eb5dffc40fab6b7.jpg>)
![36 CSS Button Hover Effects — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/6d9f155b48b84f55968e.jpg>)
![Magnetic Glow Button with Pure CSS! Make your buttons feel alive ...](<UI设计效果术语手册_图片/15d0c8960d4ec0a4d7a4.jpg>)
![Magnetic Glow Button with Pure CSS! Make your buttons feel alive ...](<UI设计效果术语手册_图片/803910a97990427a629a.jpg>)
![Button glow on hover - Webflow](<UI设计效果术语手册_图片/9a22731f932d5ae9886f.jpg>)

- 术语说明：一种带有物理引力反馈的微交互效果。当鼠标光标靠近或悬停在按钮热区上方时，按钮会仿佛受到磁铁吸引般向光标方向产生小幅位移；当光标移开时，按钮通过弹性阻尼动画回弹归位。
- 代码示例 (CSS + JS)：

```css
.magnetic-btn {
  display: inline-block;
  padding: 14px 28px;
  border-radius: 999px;
  background: #3b82f6;
  color: #fff;
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.25s ease;
}
.magnetic-btn:hover {
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.45);
}
```

```javascript
const btn = document.querySelector('.magnetic-btn');
btn.addEventListener('mousemove', (e) => {
  const rect = btn.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
  btn.style.transform = `translate(${x}px, ${y}px)`;
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = 'translate(0px, 0px)';
});
```

- 代码效果解析：鼠标在按钮区域移动时，按钮中心以 0.3 的阻尼系数实时跟随指针偏移，同时底部亮起蓝色光晕；指针离开瞬间，按钮平滑回弹至原点，带来极强跟手性与高级感。

#### 扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 渐变流光边框 | 双层 background-clip / conic-gradient | AI 特性卡片、会员定价卡、主行动按钮 | 暗黑模式下对比度与高级感最佳，浅色模式慎用 |
| 骨架屏流光 | 线性渐变背景 + @keyframes 位移 | 列表页、仪表盘面板、图文信息流 | 骨架结构需与真实加载后的布局高度保持一致 |
| 胶片颗粒噪点 | 内联 SVG feTurbulence 伪元素叠加 | 极简官网背景、海报卡片、渐变色块 | 透明度建议控制在 0.03 ~ 0.08 之间，避免影响文字清晰度 |
| 磁吸交互按钮 | mousemove 坐标计算 + translate | 桌面端核心 CTA 按钮、悬浮工具栏图标 | 仅在桌面端（支持 Hover）启用，移动端触屏设备需自动禁用 |

### 第 3 组：效果 09–12

<a id="effect-009"></a>
#### 9. 流动渐变文字 (Kinetic Gradient Text)

**视觉参考图**（网页原有缩略图）

![Kinetic Typography — UI Design Style: Live Demo, Palette & CSS](<UI设计效果术语手册_图片/5da4590c38bf74fe2f69.png>)
![Kinetic Typography – AI Animated Text Generator | UX Pilot](<UI设计效果术语手册_图片/fdff0b45b36f6a4e070c.jpg>)
![Kinetic Typography, Titles ft. kinetic typography & motion graphics ...](<UI设计效果术语手册_图片/79359733a36a61090cbf.jpg>)
![Stop Scrolling: Kinetic Typography Is Redefining UX | Raw.Studio](<UI设计效果术语手册_图片/d2df42da37066f3db258.jpg>)
![AI Kinetic Typography Generator | Topview](<UI设计效果术语手册_图片/c3ddf53e346cf3a45195.jpg>)
![Bold Typography Titles Text | MOGRT, Titles ft. kinetic typography ...](<UI设计效果术语手册_图片/74e58e63f146d41b1b8f.jpg>)
![The best kinetic typography | Creative Bloq](<UI设计效果术语手册_图片/74b4156e6ec05d8bcda5.jpg>)
![Kinetic Typography | Animated Text Titles for Premiere Pro, Titles ft ...](<UI设计效果术语手册_图片/91f13ae8d29b21c95346.jpg>)

- 术语说明：将大尺寸标题的填充色替换为高饱和度渐变背景，并通过 background-clip: text 将背景裁剪进文字笔画内部，配合缓慢循环的位移关键帧，使主视觉标题呈现如液态金属或极光流淌般的视觉焦点。
- 代码示例 (CSS)：

```css
.gradient-text {
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(90deg, #38bdf8, #818cf8, #c084fc, #38bdf8);
  background-size: 200% auto;
  color: transparent;
  -webkit-background-clip: text;
  background-clip: text;
  animation: textFlow 4s linear infinite;
}

@keyframes textFlow {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}
```

- 代码效果解析：文字本体透明，底层的蓝紫渐变色带透过字体轮廓显现，并以 4s 为周期无缝向右流动循环，常用于官网 Hero 主标题或 AI 产品的核心功能宣言。

<a id="effect-010"></a>
#### 10. 聚光灯悬停卡片 (Spotlight Hover Card)

**视觉参考图**（网页原有缩略图）

![CSS Spotlight Card Hover Effect — Free CSS Code & Live Demo ...](<UI设计效果术语手册_图片/4e3529f425a31a57c4e8.jpg>)
![SpotLight Glow Cards - Elementor, CSS & JS Tutorial - DMmotionarts](<UI设计效果术语手册_图片/2c00df37653a1006f500.jpg>)
![How to Create a Spotlight Card Hover Effect with Tailwind CSS - Cruip](<UI设计效果术语手册_图片/3be8718224fc9576a88c.jpg>)
![This CSS Cursor Glow Effect Looks Incredible - YouTube](<UI设计效果术语手册_图片/c40fa41e23fb6e0e50d2.jpg>)
![18 CSS Gradient UI Designs — Live Demos | CodeFronts](<UI设计效果术语手册_图片/5eb0b5b083d6da822c08.jpg>)
![Spotlight Cards | UI Layouts](<UI设计效果术语手册_图片/5f1f2bbd3766dc7686ba.png>)
![Divi Spotlight Card | Interactive Glowing Effects](<UI设计效果术语手册_图片/764f8444883d234996c4.jpg>)
![15 CSS 3D Tilt Hover Cards — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/49f1e878a8a5f10acd40.jpg>)

- 术语说明：一种模拟物理手电筒照明的暗黑模式交互效果。卡片表面在鼠标移入时生成一束柔和的径向渐变光斑（Radial Gradient），并实时追踪光标坐标移动，照亮卡片的深色纹理与相邻边框。
- 代码示例 (CSS + JS)：

```css
.spotlight-card {
  position: relative;
  background: #14161f;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;
}
.spotlight-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    350px circle at var(--x, 50%) var(--y, 50%),
    rgba(99, 102, 241, 0.18),
    transparent 80%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}
.spotlight-card:hover::before {
  opacity: 1;
}
```

```javascript
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});
```

- 代码效果解析：鼠标悬停卡片时，光标正下方亮起半径 350px 的靛蓝色柔光，光晕边缘自然羽化融入 #14161f 暗色背景；通过 CSS 自定义变量（--x, --y）更新坐标，避免频繁重排，性能极高。

<a id="effect-011"></a>
#### 11. 3D 视差倾斜卡片 (3D Perspective Tilt Card)

**视觉参考图**（网页原有缩略图）

![15 CSS 3D Tilt Hover Cards — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/5c8b80db8f490c40afde.jpg>)
![3D Card Hover Tilt Effect for React | Aceternity UI](<UI设计效果术语手册_图片/6de0731421d83719e961.jpg>)
![Make your UI interactive with a **3D Tilt Card Effect!** Learn how ...](<UI设计效果术语手册_图片/7b4980148878730d5205.jpg>)
![CSS Glassmorphism 3D Tilt Card Hover | HTML & CSS Tutorial ...](<UI设计效果术语手册_图片/b25913db74c00c50c3aa.jpg>)
![3D Tilt Card for React with Hover Glare · beUI](<UI设计效果术语手册_图片/3edf4c9f617c79077d5d.jpg>)
![How to design an interactive 3D tilt card in @framer 1. Launch the ...](<UI设计效果术语手册_图片/4d91e6aade9f84e34969.jpg>)
![Tilt Card — Free Component for Framer](<UI设计效果术语手册_图片/eda67f419322e9dd3f9b.jpg>)
![Make your UI interactive with a **3D Tilt Card Effect!** Learn how ...](<UI设计效果术语手册_图片/0c585e85de0ae84fa2d2.jpg>)

- 术语说明：利用 CSS perspective（透视景深）与 rotateX / rotateY 空间旋转，使卡片根据鼠标在卡片上的偏移象限产生真实的物理倾角，模拟手持实体卡片或金属徽章在光源下翻转的立体感。
- 代码示例 (CSS + JS)：

```css
.tilt-wrapper {
  perspective: 1000px;
}
.tilt-card {
  border-radius: 16px;
  background: linear-gradient(145deg, #1e293b, #0f172a);
  transition: transform 0.15s ease-out;
  transform-style: preserve-3d;
}
```

```javascript
const card = document.querySelector('.tilt-card');
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
});
card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateY(0deg) rotateX(0deg)';
});
```

- 代码效果解析：当鼠标移向卡片右上角时，卡片右上角向屏幕内部下沉、左下角向屏幕外侧翘起（最大偏转角 10°）；鼠标离开时卡片平滑恢复水平状态，适合展示虚拟会员卡、游戏道具或精选作品集。

<a id="effect-012"></a>
#### 12. 桌面端原生亚克力 / 活力透视材质 (Native Acrylic & Vibrancy)

**视觉参考图**（网页原有缩略图）

![PrismGlass - Obsidian Plugin](<UI设计效果术语手册_图片/7ca1a44f3759531bd30c.jpg>)
![Liquid Glass Effect Sidebar UI Design by Imran Hossen on Dribbble](<UI设计效果术语手册_图片/f2beb6f6470c9b554fe4.jpg>)
![Glassmorphism - Mac sidebar navigation - Light & Dark mode by ...](<UI设计效果术语手册_图片/31dd05adddad8a37b4da.jpg>)
![How to Turn Liquid Glass into a Solid Interface - TidBITS](<UI设计效果术语手册_图片/b543db8144c08442cf8d.jpg>)
![Liquid Glass Sidebar UI by Mari Chubina on Dribbble](<UI设计效果术语手册_图片/72898e95f3f1009ea248.jpg>)
![PrismGlass - Obsidian Plugin](<UI设计效果术语手册_图片/90d36cff9ce69c9b70a9.jpg>)
![VS Code vibrancy for macOS and acrylic for Windows 10 : r/vscode](<UI设计效果术语手册_图片/1b36295744a3c4317382.jpg>)
![Glassmorphism - Mac sidebar navigation - Light & Dark mode by ...](<UI设计效果术语手册_图片/5a73fd6209801022a75b.jpg>)

- 术语说明：专为桌面客户端（如 Electron、Tauri、原生 macOS/Windows 应用）设计的窗口级半透明效果。区别于网页局部的 backdrop-filter，它直接穿透应用窗口捕获操作系统底层壁纸与其他软件窗口的色彩并进行高斯模糊与饱和度增强，使侧边栏或无边框窗口无缝融入桌面环境。
- 代码示例 (CSS + Electron 主进程)：

```javascript
// Electron BrowserWindow 配置示例
const mainWindow = new BrowserWindow({
  width: 1000,
  height: 700,
  transparent: true,
  titleBarStyle: 'hiddenInset', // macOS 隐藏标题栏保留红绿灯
  vibrancy: 'sidebar',          // macOS 原生侧边栏透视材质
  backgroundMaterial: 'acrylic' // Windows 11 原生亚克力材质
});
```

```css
/* 渲染层对应区域必须设为透明或低透明度背景 */
.native-sidebar {
  background: rgba(24, 24, 28, 0.45);
  -webkit-app-region: drag; /* 允许拖拽透明标题栏区域 */
}
```

- 代码效果解析：应用左侧导航栏不再是死板的纯色块，而是隐约透出桌面壁纸的柔和色温；同时顶部集成无边框拖拽区，让桌面应用具备与系统原生软件（如 Finder、设置面板）一致的高级融合感。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 流动渐变文字 | background-clip: text + 渐变位移 | 官网首屏主标题、数据大屏核心数字 | 仅用于短句标题，长段落使用会严重降低阅读效率 |
| 聚光灯悬停卡片 | 径向渐变 + CSS 变量实时追踪 | 暗黑模式网格卡片、功能矩阵列表 | 搭配细微的 1px 半透明边框，光斑扫过边缘时质感最佳 |
| 3D 视差倾斜卡片 | perspective + rotateX/Y | 会员卡片、数字藏品、封面展示 | 旋转角度建议限制在 ±10° ~ ±15° 以内，过度倾斜易产生眩晕感 |
| 原生亚克力材质 | 窗口透明 + 系统级 vibrancy / acrylic | 桌面客户端侧边栏、悬浮指令面板 (Command Palette) | 需注意底层壁纸过亮或过暗时的文字对比度自适应 |

### 第 4 组：效果 13–16

<a id="effect-013"></a>
#### 13. 灵动变形胶囊 (Dynamic Morphing Pill)

**视觉参考图**（网页原有缩略图）

![Morphing Liquid Glass pill in Figma (Smart animate) #Shorts ...](<UI设计效果术语手册_图片/4b9fbac0e5993849628c.jpg>)
![Dynamic Island Animation by Harish on Dribbble](<UI设计效果术语手册_图片/eb3f3dbb364514b0256e.jpg>)
![I made a notch compatible equivalent of the dynamic island interface ...](<UI设计效果术语手册_图片/19dd24c595d7b97bfbfa.jpg>)
![Design dynamic Live Activities - WWDC23 - Videos - Apple Developer](<UI设计效果术语手册_图片/c4adc2fd1e00a60aba09.jpg>)
![Dynamic Release Island - Vibrant Design](<UI设计效果术语手册_图片/0fb3dd923e0eb5f4301c.jpg>)
![Apple's morphing 'Dynamic Island' iPhone 14 Pro 'pill' is genius](<UI设计效果术语手册_图片/c22098884838c96e16a3.jpg>)
![The Dynamic Island: A Genius UI or a Plain Gimmick? | by Krupesh ...](<UI设计效果术语手册_图片/b10582be911bdd221527.jpg>)
![Siri Uses Pill Shape to Hide the Dynamic Island in iOS 27, But ...](<UI设计效果术语手册_图片/3a4f62ff6a2a2b584166.jpg>)

- 术语说明：灵感源自苹果灵动岛（Dynamic Island）的容器变形模式。常态下收起为紧凑的药丸形状态指示器（如后台任务进度、音乐播放或 AI 生成状态），触发交互或状态变更时，通过带物理回弹的贝塞尔曲线平滑扩展为完整的信息面板。
- 代码示例 (CSS)：

```css
.morph-pill {
  width: 140px;
  height: 36px;
  border-radius: 24px;
  background: #111318;
  color: #fff;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  transition: all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.morph-pill.expanded {
  width: 340px;
  height: 110px;
  border-radius: 28px;
}
```

- 代码效果解析：添加 .expanded 类名后，黑色胶囊容器在 0.45s 内同时向四周膨胀并带有轻微的弹性过冲（Overshoot），圆角同步适配大尺寸卡片轮廓，既节省顶部空间又让状态切换充满生命力。

<a id="effect-014"></a>
#### 14. 滑动分段控制器 (Sliding Segmented Control)

**视觉参考图**（网页原有缩略图）

![5 switches that feel alive. Toggles, segmented controls, tabs, a ...](<UI设计效果术语手册_图片/884b29871f96799c2373.jpg>)
![Segmented Control UI Component Interactions by Chatto](<UI设计效果术语手册_图片/aa85d9c528fff3249ad6.jpg>)
![Sliding Dark Mode Segmented Tabs by shawn.](<UI设计效果术语手册_图片/af99f042a72568983cbf.jpg>)
![Hybrid Tab Bar + Segmented Control by Ionut Zamfir on Dribbble](<UI设计效果术语手册_图片/1051109a355867507cd3.jpg>)
![Sliding Dark Mode Segmented Tabs by shawn.](<UI设计效果术语手册_图片/aa8152dcaeaee3ce71e4.jpg>)
![Segmented Control - Create UI](<UI设计效果术语手册_图片/bb21b02caf673773062d.jpg>)
![Tabs / Segment Control - UI Component | Figma](<UI设计效果术语手册_图片/4038ebad8a569ab9869d.jpg>)
![Tab & Segmented control component by UnifiedUI on Dribbble](<UI设计效果术语手册_图片/7062f4ce764171bab6b7.jpg>)

- 术语说明：替代传统生硬下划线 Tab 的现代选项卡组件。所有选项置于同一圆角轨道内，当前选中项下方衬有一个带微投影的高亮滑块，切换选项时滑块沿水平轴线丝滑平移至目标位置。
- 代码示例 (CSS + JS)：

```css
.segmented-track {
  position: relative;
  display: inline-flex;
  background: #1e2028;
  padding: 4px;
  border-radius: 12px;
}
.segmented-thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: 80px;
  background: #323644;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
}
.segmented-btn {
  position: relative;
  z-index: 1;
  width: 80px;
  color: #e2e8f0;
  background: transparent;
  border: none;
}
```

```javascript
// 点击第 index 个选项时平滑移动滑块
function selectTab(index) {
  document.querySelector('.segmented-thumb').style.transform = `translateX(${index * 80}px)`;
}
```

- 代码效果解析：文字按钮层级（z-index: 1）悬浮于滑块之上；点击任意标签时，底层灰色圆角矩形滑块以阻尼缓动平移对齐，清晰建立“单选互斥”的空间心智模型。

<a id="effect-015"></a>
#### 15. 浮动标签输入框 (Floating Label Input)

**视觉参考图**（网页原有缩略图）

![How to Recreate the Material Design Floating Label | Envato Tuts+](<UI设计效果术语手册_图片/38ebb5d6e70b9202aef4.png>)
![How to Recreate the Material Design Floating Label | Envato Tuts+](<UI设计效果术语手册_图片/731247539ecd77a13978.png>)
![Let's create a floating label input with HTML and CSS only - DEV ...](<UI设计效果术语手册_图片/846c7687ae0a6cd7dbdc.jpg>)
![Floating Form Labels | Figma](<UI设计效果术语手册_图片/c5ec1042b19339045f5e.jpg>)
![Material Design Text Fields Are Badly Designed — Smashing ...](<UI设计效果术语手册_图片/babce6aa45b15d3b3e11.png>)
![How to Recreate the Material Design Floating Label | Envato Tuts+](<UI设计效果术语手册_图片/c0e32ff8c188136e2094.png>)
![Input Field Floating Label Animation (CSS only) - Webflow](<UI设计效果术语手册_图片/b456f3b945569de58ab3.jpg>)
![Material UI Kit - Floating Label Text Fields](<UI设计效果术语手册_图片/5b8c4fd32bd0738792b3.jpg>)

- 术语说明：兼顾极简视觉与表单可用性的输入框交互模式。未输入时，字段名称（Label）作为占位符居于输入框内部；一旦用户聚焦或输入内容，标签自动缩小并上浮至边框顶部，避免输入后忘记当前栏位含义。
- 代码示例 (HTML + CSS)：

```html
<div class="float-field">
  <input type="text" id="email" placeholder=" " required />
  <label for="email">电子邮箱</label>
</div>
```

```css
.float-field {
  position: relative;
}
.float-field input {
  width: 100%;
  padding: 16px 12px 6px;
  border: 1px solid #3f3f46;
  border-radius: 10px;
  background: transparent;
  color: #fff;
}
.float-field label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none;
  transition: all 0.2s ease;
}
/* 聚焦或输入框非空（:not(:placeholder-shown)）时标签上浮 */
.float-field input:focus ~ label,
.float-field input:not(:placeholder-shown) ~ label {
  top: 10px;
  font-size: 11px;
  color: #60a5fa;
}
```

- 代码效果解析：借助纯 CSS :not(:placeholder-shown) 选择器，无需任何 JavaScript 监听即可判断输入状态；光标点入瞬间，提示文字平滑缩小并上移至输入框左上角，高亮为蓝色。

<a id="effect-016"></a>
#### 16. 材质水波纹点击反馈 (Material Ripple Effect)

**视觉参考图**（网页原有缩略图）

![Ripple Effect Button | Figma](<UI设计效果术语手册_图片/7df00873785ba830b591.jpg>)
![Create Reusable Button Component With Ripple Effect](<UI设计效果术语手册_图片/9512c7bf68a4816b5c9f.jpg>)
![How to Recreate the Ripple Effect of Material Design Buttons | CSS ...](<UI设计效果术语手册_图片/eae030cdae0da4e888f9.png>)
![Ripple effect material design by Dharmraj Narvare on Dribbble](<UI设计效果术语手册_图片/14271960d22b6da7a690.jpg>)
![Simple Material Design Ripple Effect \[CSS/JS\] - YouTube](<UI设计效果术语手册_图片/e91ce1da3c2108f7ad00.jpg>)
![Material Design Button Ripple Click Effect Using Vanilla JavaScript ...](<UI设计效果术语手册_图片/34241068dc123412ee4f.jpg>)
![Button Ripple Effect on Click Using CSS3 & Vanilla Javascript ...](<UI设计效果术语手册_图片/2a5223ab68076dfb0198.jpg>)
![Android Ripple Effect Button by Adam Yale for DeveloperTown on ...](<UI设计效果术语手册_图片/ee8f44a37d5be3e507bc.png>)

- 术语说明：源自 Google Material Design 的经典触觉反馈效果。点击按钮瞬间，以鼠标光标（或手指触点）的精确坐标为圆心，生成一道半透明圆形光波向四周迅速扩散并淡出，精准确认点击落点。
- 代码示例 (CSS + JS)：

```css
.ripple-btn {
  position: relative;
  overflow: hidden;
  padding: 12px 24px;
  border-radius: 10px;
  background: #2563eb;
  color: #fff;
  border: none;
}
.ripple-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
  transform: scale(0);
  animation: rippleSpread 0.6s linear;
  pointer-events: none;
}
@keyframes rippleSpread {
  to { transform: scale(4); opacity: 0; }
}
```

```javascript
document.querySelector('.ripple-btn').addEventListener('click', function (e) {
  const circle = document.createElement('span');
  const d = Math.max(this.clientWidth, this.clientHeight);
  const rect = this.getBoundingClientRect();
  circle.style.width = circle.style.height = `${d}px`;
  circle.style.left = `${e.clientX - rect.left - d / 2}px`;
  circle.style.top = `${e.clientY - rect.top - d / 2}px`;
  circle.classList.add('ripple-circle');
  this.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
});
```

- 代码效果解析：无论用户点击按钮左侧还是边缘，白色半透明水波纹都会从鼠标点击的准确像素位置向外扩张至覆盖整个按钮并彻底消散，随后自动销毁 DOM 节点防止内存堆积。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 灵动变形胶囊 | 弹性 cubic-bezier + 宽高过渡 | 顶部通知中心、AI 后台生成进度条 | 内部文字需配合 opacity 延迟淡入，避免形变中文字挤压换行 |
| 滑动分段控制器 | 绝对定位滑块 + translateX | 视图切换（列表/看板）、计费周期（月付/年付） | 选项数量建议控制在 2 ~ 4 个，过多会导致滑块过窄 |
| 浮动标签输入框 | CSS :not(:placeholder-shown) | 登录注册表单、设置面板参数录入 | input 必须保留空格占位符 placeholder=" " 才能触发选择器 |
| 水波纹点击反馈 | 动态注入 span + scale 扩散 | 提交按钮、列表行点击、工具栏图标 | 动画结束务必用 setTimeout 或 animationend 清理节点 |

### 第 5 组：效果 17–20

<a id="effect-017"></a>
#### 17. 纯 CSS 滚动驱动进度条 (Scroll-Driven Reading Progress Bar)

**视觉参考图**（网页原有缩略图）

![18 CSS Scroll Progress Bar — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/faffe19d95de46448ef2.jpg>)
![Scroll Progress Indicator | Wix App Market | Wix.com](<UI设计效果术语手册_图片/1f3f6286493d7faf0042.jpg>)
![Browse thousands of Scroll Progress Indicator images for design ...](<UI设计效果术语手册_图片/70d93dcfba0f0ff36df1.jpg>)
![Scroll Progress — Component for Framer](<UI设计效果术语手册_图片/97a4c84a6020ff3b3bfb.jpg>)
![Scroll Progress Indicator | Wix App Market | Wix.com](<UI设计效果术语手册_图片/aa12aeafbd42d5b88a30.jpg>)
![Pros and cons of progress indicator as a scroll bar | by Varun R ...](<UI设计效果术语手册_图片/e7e77c53e17616f30e39.jpg>)
![Scroll Bar Evolution - AUTHOR: @uxui_artemonik Brought to you by ...](<UI设计效果术语手册_图片/22fbfc272d20aa5706da.jpg>)
![Scroll Bar Evolution - AUTHOR: @uxui_artemonik Brought to you by ...](<UI设计效果术语手册_图片/b03cf6cdcb60e213d85b.jpg>)

- 术语说明：固定在视口顶部边缘（通常 2px ~ 4px 高度）的细长进度指示条，随用户向下滚动页面实时向右延伸，精准映射当前长文阅读或长列表浏览的百分比进度。现代浏览器已支持纯 CSS animation-timeline: scroll() 原生驱动，零 JS 性能开销。
- 代码示例 (CSS)：

```css
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6);
  transform-origin: left center;
  transform: scaleX(0);
  animation: growProgress linear forwards;
  animation-timeline: scroll(root block);
  z-index: 9999;
}

@keyframes growProgress {
  to { transform: scaleX(1); }
}
```

- 代码效果解析：页面位于顶部时进度条宽度缩放为 0；随着滚动条下移，GPU 合成器直接驱动 scaleX 从 0 线性拉伸至 1，在视口最上方绘制出一条丝滑的蓝紫渐变进度线，完全不占用主线程资源。

<a id="effect-018"></a>
#### 18. 脉冲呼吸状态指示点 (Pulsing Status Dot)

**视觉参考图**（网页原有缩略图）

![Free Green Pulse Dot Animation by Saim | LottieFiles](<UI设计效果术语手册_图片/d12f5040e40322c7d4fe.png>)
![Free Live pulse animation Animation by Jose Vittone | LottieFiles](<UI设计效果术语手册_图片/6e1a5ebaddf9adcc1dd1.png>)
![Animated Live Status Indicator With Blinking Dot On Transparent ...](<UI设计效果术语手册_图片/6d3ffed78b081b02b5fe.jpg>)
![CSS Status Indicators with Pulsing Animation - DEV Community](<UI设计效果术语手册_图片/141bf36b59e12e866e2b.jpg>)
![Live Badge Pulsing Animation - Download GIF, Lottie JSON for ...](<UI设计效果术语手册_图片/498cdb7df19df4f26ca1.jpg>)
![Live Badge Pulsing Animation - Download GIF, Lottie JSON for ...](<UI设计效果术语手册_图片/0b1d1f94cdd1489f1ed2.jpg>)
![Free dot pulsing Animations](<UI设计效果术语手册_图片/f47cb589ad850ea68e85.jpg>)
![1,974 Live Badge Stock Video Footage - 4K and HD Video Clips ...](<UI设计效果术语手册_图片/a719e44a45d06f3b43a8.jpg>)

- 术语说明：用于传达“实时在线”、“服务运行中”、“直播推流”或“任务执行中”的高辨识度微动效。在实心圆点外层叠加一圈向外扩散并逐渐透明的同色光环，无需文字即可向用户传递鲜活的系统实时状态。
- 代码示例 (CSS)：

```css
.status-dot {
  position: relative;
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #10b981;
}
.status-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: #10b981;
  animation: pulseRing 1.8s cubic-bezier(0.24, 0, 0.38, 1) infinite;
}

@keyframes pulseRing {
  0% { transform: scale(1); opacity: 0.75; }
  100% { transform: scale(2.8); opacity: 0; }
}
```

- 代码效果解析：中心 10px 翠绿色圆点保持静止清晰，伪元素 ::after 每隔 1.8s 从中心向外放大 2.8 倍并同步淡出，形成类似雷达波扩散的柔和呼吸节奏。

<a id="effect-019"></a>
#### 19. 数字滚动计数器 (Animated Number Counter)

**视觉参考图**（网页原有缩略图）

![Best Number Counter Websites | Free Examples & Designs - Webflow](<UI设计效果术语手册_图片/c435683f756d97928b33.png>)
![Rolling Number: Smooth Interruptible Number Animations in ...](<UI设计效果术语手册_图片/ad23919acdc374b86269.jpg>)
![25 CSS Number Counter Animations — Free | CodeFronts](<UI设计效果术语手册_图片/7e61fb17fb53d97e47d3.jpg>)
![@sfinterface/numbers — rolling numbers for React (free open ...](<UI设计效果术语手册_图片/f523ecc87dc0d8cac5d8.jpg>)
![Counter - Animated Number Counter For Your Website](<UI设计效果术语手册_图片/acb681c21a12df5401d7.jpg>)
![Rolling Counter Animation | Figma](<UI设计效果术语手册_图片/2943f01643b75d0721e5.png>)
![Animated numeric counter | Figma](<UI设计效果术语手册_图片/f617055ebd9d21cd2b6c.jpg>)
![Browse thousands of Number Counter images for design inspiration ...](<UI设计效果术语手册_图片/57d90337cf245bfe7b8a.png>)

- 术语说明：数据看板（Dashboard）与官网核心指标区的经典动态展示手法。当指标进入视口或数值更新时，数字从 0（或旧值）以先快后慢的缓动曲线（Ease-Out）快速跳动递增至目标值，极大增强数据增长的视觉冲击力。
- 代码示例 (CSS + JS)：

```css
.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  /* 开启等宽数字，防止跳动时宽度左右抖动 */
  font-variant-numeric: tabular-nums;
}
```

```javascript
function animateCounter(el, target, duration = 1200) {
  const startTime = performance.now();
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(easeOut * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
```

- 代码效果解析：通过 font-variant-numeric: tabular-nums 锁定每个数字字符的水平宽度，确保数字从 0 飙升至目标值（如 12,850）的过程中，千分位逗号与末尾单位纹丝不动，并在接近终点时优雅减速定格。

<a id="effect-020"></a>
#### 20. 无限循环无缝跑马灯 (Infinite Seamless Marquee)

**视觉参考图**（网页原有缩略图）

![Best Marquee Websites | Free Examples & Designs - Webflow](<UI设计效果术语手册_图片/d55ec309932a84a2253e.png>)
![Infinite Logo Marquee - Webflow](<UI设计效果术语手册_图片/4937d34e9749220700ff.png>)
![12 CSS Infinite Marquees — Live Demos | CodeFronts](<UI设计效果术语手册_图片/8797e2c9000ca302e572.jpg>)
![Infinite Marquee logos - Webflow](<UI设计效果术语手册_图片/e744b048f63fb6cd36ac.jpg>)
![Infinite Marquee Prototype | Figma](<UI设计效果术语手册_图片/68af8b5482494da315d4.jpg>)
![Create infinite slider/marquee/ticker in Webflow (NO CODE) - YouTube](<UI设计效果术语手册_图片/5b18ccbebef0b4955b0b.jpg>)
![Infinite Marquee | Community Components | 21st](<UI设计效果术语手册_图片/1941a7d0809905d9a29b.jpg>)
![Fab Marquee Scrolling Text - Scrolling announcement bar: marquee ...](<UI设计效果术语手册_图片/2197f43fb199ddd4efaf.jpg>)

- 术语说明：常用于展示合作伙伴 Logo 墙、用户好评卡片墙或实时行情播报条。通过首尾拼接两组完全相同的内容轨道，配合左右边缘渐变透明遮罩（mask-image），实现永不中断、首尾无接缝的平滑横向巡航效果。
- 代码示例 (CSS)：

```css
.marquee-wrapper {
  overflow: hidden;
  display: flex;
  /* 左右两侧边缘渐隐过渡 */
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
.marquee-track {
  display: flex;
  gap: 32px;
  width: max-content;
  animation: scrollMarquee 20s linear infinite;
}
.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

@keyframes scrollMarquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```

- 代码效果解析：轨道内放置双份完全相同的 Logo 列表，动画向左平移总宽度的 50% 时恰好与第二份起点重合，瞬间重置实现无感无限循环；鼠标悬停时自动暂停滚动，方便用户查看具体条目。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 滚动驱动进度条 | animation-timeline: scroll() | 长文档阅读页、协议条款、教程指南 | 仅用 scaleX 变换，避免修改 width 触发页面重排 |
| 脉冲呼吸状态点 | 伪元素 ::after + scale 透明度动画 | 服务器监控、聊天在线状态、AI 推理中提示 | 页面存在大量列表项时，仅对活跃状态开启动画以节省电量 |
| 数字滚动计数器 | requestAnimationFrame + tabular-nums | 数据大屏 KPI、销售额统计、性能跑分 | 务必添加 tabular-nums 属性消除数字跳动时的水平抖动 |
| 无限循环跑马灯 | 双份列表 + translateX(-50%) + mask-image | 品牌客户墙、特性标签带、新闻快讯条 | 需支持 hover 暂停及尊重系统 prefers-reduced-motion 减弱动态设置 |

### 第 6 组：效果 21–24

<a id="effect-021"></a>
#### 21. 平滑网格手风琴折叠 (Smooth Grid Accordion)

**视觉参考图**（网页原有缩略图）

![Expand & Collapse Animation for Accordion in Jetpack Compose ...](<UI设计效果术语手册_图片/d5f7c8ad25d10b478f66.jpg>)
![Accordion Expand Collapse Animation CSS — CodeHim](<UI设计效果术语手册_图片/657c8d7759a936055029.png>)
![Minimal Collapse – Animated Accordion Component | Figma](<UI设计效果术语手册_图片/5bece4a376e541cfcebb.jpg>)
![Expand/Collapse All - Easy Accordion](<UI设计效果术语手册_图片/cac341df79927bb52d7e.jpg>)
![How To Implement Accordion UI Design: Pros, Cons, and Tips (2026 ...](<UI设计效果术语手册_图片/48c724a6d862cbbbb7fa.jpg>)
![Accordion UI design: 6 ways to show more on tap Chevron ...](<UI设计效果术语手册_图片/7bb9b25ee95b1b437845.jpg>)
![Accordions in UI design | Nick Babich](<UI设计效果术语手册_图片/6ea8a8ca102ff2dc8257.jpg>)
![#ux #design | Vitaly Friedman | 15 comments](<UI设计效果术语手册_图片/e52524c88d0c8f0fc89a.jpg>)
![Expand/Collapse All - Easy Accordion](<UI设计效果术语手册_图片/f19d4231143a90f84ba4.jpg>)
![Accordion using Material Design and Bootstrap — CodeHim](<UI设计效果术语手册_图片/1046ea63d0c6ecc55d11.jpg>)

- 术语说明：传统 CSS 无法直接对 height: auto 进行平滑过渡动画。现代 CSS 利用 grid-template-rows 从 0fr 过渡到 1fr 的特性，无需 JavaScript 计算任何高度，即可实现长短不一的折叠面板在展开与收起时的丝滑高度自适应动画。
- 代码示例 (CSS)：

```css
.accordion-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s cubic-bezier(0.25, 1, 0.5, 1);
}
.accordion-item.open .accordion-body {
  grid-template-rows: 1fr;
}
.accordion-inner {
  overflow: hidden;
}
```

- 代码效果解析：面板默认行高轨道为 0fr，配合内部元素的 overflow: hidden 实现完全折叠隐藏；一旦父级添加 .open 类名，网格轨道在 0.35s 内按物理阻尼曲线平滑撑开至内容实际高度，彻底告别写死 max-height 导致的动画延迟或文本截断问题。

<a id="effect-022"></a>
#### 22. 多层视差滚动 (Multi-Layer Parallax Scroll)

**视觉参考图**（网页原有缩略图）

![A little depth goes a long way... Here's how to create a Parallax ...](<UI设计效果术语手册_图片/16e59f12effa5055bdc2.jpg>)
![Elevate Your Website with the Depth and Movement of Parallax ...](<UI设计效果术语手册_图片/8f892b3887db9df2b1be.jpg>)
![Parallax Scrolling Effect with the Chain Trigger](<UI设计效果术语手册_图片/d3e05db952da90cd7e69.jpg>)
![Parallax scrolling: What it is and 10 examples](<UI设计效果术语手册_图片/63387e52ce71f9b9485f.jpg>)
![Parallax scrolling: What it is and 10 examples](<UI设计效果术语手册_图片/ac4f298f4e12d95d99fd.png>)
![Elevate Your Website with the Depth and Movement of Parallax ...](<UI设计效果术语手册_图片/caa98bc2c63c8aac7c69.jpg>)
![15 Parallax Scrolling Examples for Web Design | Framer](<UI设计效果术语手册_图片/d38e599bc5c2e1cc5d3a.jpg>)
![Parallax Scrolling Animation: Parallax Layers · Shotreel](<UI设计效果术语手册_图片/cd3734c00a53a2bd7b7e.jpg>)
![15 Best Parallax Effect Website Examples (2026)](<UI设计效果术语手册_图片/a0d0c16fb3e8d0f04b57.jpg>)
![parallax · GitHub Topics · GitHub](<UI设计效果术语手册_图片/3749686e131214a3cd68.jpg>)

- 术语说明：模拟人眼观察真实世界时的空间透视规律（近大远小、近快远慢）。页面滚动时，背景图层以较慢的速度位移，而前景元素以正常或更快的速度移动，在二维屏幕上营造出极具沉浸感的立体空间纵深。
- 代码示例 (CSS + JS)：

```css
.parallax-hero {
  position: relative;
  height: 500px;
  overflow: hidden;
}
.parallax-bg {
  position: absolute;
  inset: -15% 0;
  background: url('bg.jpg') center/cover no-repeat;
  will-change: transform;
}
```

```javascript
const bg = document.querySelector('.parallax-bg');
window.addEventListener('scroll', () => {
  const offset = window.scrollY * 0.35;
  bg.style.transform = `translate3d(0, ${offset}px, 0)`;
}, { passive: true });
```

- 代码效果解析：背景图层上下预留 15% 溢出边距防止穿帮；用户向下滚动页面时，背景图仅跟随 35% 的滚动距离缓慢下移，前景文字与卡片则以 100% 速度向上滑过，形成鲜明的前后景分离层次。

<a id="effect-023"></a>
#### 23. 列表边缘渐隐遮罩 (Scroll Edge Fade Mask)

**视觉参考图**（网页原有缩略图）

![CSS Masking](<UI设计效果术语手册_图片/6d5c41d39c0a0b2ea1e1.jpg>)
![18 CSS Gradient UI Designs — Live Demos | CodeFronts](<UI设计效果术语手册_图片/a40d3c0e8136bbc6f891.jpg>)
![CSS Masking](<UI设计效果术语手册_图片/8bf89892800a4975579c.jpg>)
![html - CSS Div Fade Scroll Styling - Stack Overflow](<UI设计效果术语手册_图片/8ef9e7322e864e25741e.jpg>)
![mask-image - Effects - Tailwind CSS](<UI设计效果术语手册_图片/25e369c3831fc47d6266.jpg>)
![Scroll-Edge Fade (Scroll Shadow) — NameThatUI](<UI设计效果术语手册_图片/e6e2f66120341515bfc4.png>)
![Transparent Gradient Mask Overlays, Fading Camera Borders for ...](<UI设计效果术语手册_图片/52ca04db165befe58c81.jpg>)
![How to put a gradient fade mask on an image in Figma | by Gareth ...](<UI设计效果术语手册_图片/d6a04e4d10b77c1de9c1.jpg>)
![Easy Gradient Mask | Figma](<UI设计效果术语手册_图片/b4f5822a5ef07a0b3786.jpg>)
![swiftui - How can I fade out a ScrollView? - Stack Overflow](<UI设计效果术语手册_图片/12477f43fdbce9810cbc.jpg>)

- 术语说明：在聊天记录框、长侧边栏或歌词滚动列表中，直接切断滚动区域往往显得生硬。通过 CSS mask-image 在容器顶部与底部施加透明度渐变，使滚动出边界的文字与卡片自然溶解于任意复杂背景（包括渐变或图片背景）之中。
- 代码示例 (CSS)：

```css
.fade-scroll-list {
  max-height: 320px;
  overflow-y: auto;
  padding: 24px 0;
  /* 顶部与底部各留出 28px 的透明渐隐过渡区 */
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    #000 28px,
    #000 calc(100% - 28px),
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    #000 28px,
    #000 calc(100% - 28px),
    transparent 100%
  );
}
```

- 代码效果解析：列表上下边缘各出现一条 28px 宽度的羽化渐隐带；与传统的覆盖半透明背景色遮罩不同，mask-image 直接作用于元素本身的 Alpha 通道，即便底层是动态弥散渐变背景也能完美融合。

<a id="effect-024"></a>
#### 24. 极光发光分隔线 (Luminous Gradient Divider)

**视觉参考图**（网页原有缩略图）

![Gradient divider Images - Free Download on Magnific (formerly ...](<UI设计效果术语手册_图片/81c958804a958699a498.jpg>)
![105,986 Blue Divider Royalty-Free Images, Stock Photos & Pictures ...](<UI设计效果术语手册_图片/a642ebd06ed03eed44dc.jpg>)
![Free CSS Dividers & HR Styles — 8 Sets Plus 30 Community ...](<UI设计效果术语手册_图片/086eaffd07224837d366.jpg>)
![Neon divider Images - Free Download on Magnific (formerly Freepik)](<UI设计效果术语手册_图片/d9fa1baccf0bc27d2831.jpg>)
![Modern Divider Line Images – Browse 62,498 Stock Photos, Vectors ...](<UI设计效果术语手册_图片/7fba920221c6267ff4df.jpg>)
![12,055 Ui Divider Royalty-Free Images, Stock Photos & Pictures ...](<UI设计效果术语手册_图片/14d00a10cb34a96086b8.jpg>)
![Neon divider Images - Free Download on Magnific (formerly Freepik)](<UI设计效果术语手册_图片/b3bf8558959eacdcc02c.jpg>)
![26 CSS Dividers — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/fe0fa82e0d6d2a54947d.jpg>)
![Gradient divider Vectors - Download Free High-Quality Vectors ...](<UI设计效果术语手册_图片/024683e1431f27cf44f7.jpg>)

- 术语说明：暗黑模式（Dark Mode）模块划分的精致细节手法。摒弃整条贯穿屏幕的实线 border-bottom，改用中间高亮发光、向左右两端渐变为完全透明的 1px 细线，既明确划分了功能区块，又保持了暗色界面的轻盈与通透感。
- 代码示例 (CSS)：

```css
.luminous-divider {
  height: 1px;
  width: 100%;
  border: none;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(99, 102, 241, 0.25) 25%,
    rgba(165, 180, 252, 0.85) 50%,
    rgba(99, 102, 241, 0.25) 75%,
    transparent 100%
  );
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.35);
}
```

- 代码效果解析：一条纤细的线条在容器正中央凝聚出明亮的淡紫微光，随后向两侧优雅消散为透明，常作为导航栏底边、弹窗标题下划线或官网章节过渡的视觉锚点。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 平滑网格手风琴 | grid-template-rows: 0fr -> 1fr | FAQ 问答列表、侧边栏多级折叠菜单 | 纯 CSS 硬件加速过渡，子容器必须设置 overflow: hidden |
| 多层视差滚动 | translate3d + 滚动比例系数 | 品牌故事长页、产品特性展示首屏 | 监听滚动务必加 { passive: true }，避免阻塞页面滑动 |
| 列表边缘渐隐遮罩 | mask-image 线性透明度渐变 | AI 对话流、日志终端窗口、歌词滚屏 | 需为列表上下增加对应高度的 padding，防止首尾项永久半透明 |
| 极光发光分隔线 | 中心高亮 linear-gradient + 微光晕 | 暗黑模式面板分割、表单区块间距线 | 适合深色背景，浅色背景下需改为低饱和度灰蓝渐变 |

### 第 7 组：效果 25–28

<a id="effect-025"></a>
#### 25. 景深堆叠通知卡片 (Stacked Toast Notifications)

**视觉参考图**（网页原有缩略图）

![Toast notifications stacking by Aditya Udayakumar on Dribbble](<UI设计效果术语手册_图片/7ea19c6085ff5b2ecdf3.jpg>)
![Animated Toast Notifications for React · beUI](<UI设计效果术语手册_图片/4539d0bc9bd6ccf64480.jpg>)
![Create User-Friendly Notifications with Tailwind CSS and Alpine JS](<UI设计效果术语手册_图片/2d33febe4f2e3da3f1c7.jpg>)
![Toast: Stacked notifications example for Vue | Motion](<UI设计效果术语手册_图片/dac3e181dfb9579aa0bd.jpg>)
![Your toast notifications are all improvising: one vanishes in 2 ...](<UI设计效果术语手册_图片/055e301725c19d3b0370.jpg>)
![How to Use Toast Messages in React Native (TypeScript ...](<UI设计效果术语手册_图片/7db0ee569b1234a16429.jpg>)
![Display Toast Messages with Smooth Slide/Fade Animations ...](<UI设计效果术语手册_图片/ac0228e9d35b240b75d4.jpg>)
![Toast UI design, how long each toast stays and how they stack ...](<UI设计效果术语手册_图片/bf5ebff306cbb45f4f44.jpg>)

- 术语说明：现代 SaaS 与桌面应用（如 Sonner 组件库标杆交互）的全局消息提示模式。多条通知触发时不再纵向占满半个屏幕，而是按纵深向后层叠缩放、露出一截顶部边缘；当鼠标悬停在通知堆栈上时，所有卡片平滑展开为完整列表方便逐条查看。
- 代码示例 (CSS)：

```css
.toast-stack {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 320px;
}
.toast-card {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 14px 16px;
  border-radius: 12px;
  background: #18181b;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s ease;
}
/* 堆叠态：后方卡片向上露边并逐级缩小 */
.toast-card[data-index="1"] { transform: translateY(-10px) scale(0.95); opacity: 0.85; }
.toast-card[data-index="2"] { transform: translateY(-20px) scale(0.90); opacity: 0.65; }

/* 悬停堆栈时全部纵向展开 */
.toast-stack:hover .toast-card[data-index="1"] { transform: translateY(-68px) scale(1); opacity: 1; }
.toast-stack:hover .toast-card[data-index="2"] { transform: translateY(-136px) scale(1); opacity: 1; }
```

- 代码效果解析：最新通知居于最前方清晰展示，旧通知向后退缩形成克制的 10px 阶梯叠层，既不遮挡主工作区内容，又通过露出边缘提示“还有历史消息”，悬停瞬间丝滑展开。

<a id="effect-026"></a>
#### 26. 命令面板焦点背板 (Command Palette Spotlight Backdrop)

**视觉参考图**（网页原有缩略图）

![Command palette — Untitled UI by Jordan Hughes® on Dribbble](<UI设计效果术语手册_图片/a4e886a9374048a31e11.jpg>)
![Command Palette UI Design, 8 States and 10 Teardowns ...](<UI设计效果术语手册_图片/0d5dc35cb43317eb0754.jpg>)
![Command Palette UI Design, 8 States and 10 Teardowns ...](<UI设计效果术语手册_图片/a7d9edff1c2dca6be86f.jpg>)
![Command Palette | UX Patterns #1. Welcome to the UX Patterns ...](<UI设计效果术语手册_图片/3ebf4687ff43a0405b5e.jpg>)
![Modal | Bridge UI](<UI设计效果术语手册_图片/9a1c5217bd8c88d8db7f.jpg>)
![UI: Blurred background when modals open obscures content · Issue ...](<UI设计效果术语手册_图片/81abdf8ef318f950813b.jpg>)
![22 CSS Glassmorphism — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/fca3f6635649e38f1863.jpg>)
![Command Palette UI Design, 8 States and 10 Teardowns ...](<UI设计效果术语手册_图片/e375125886a741de6ddd.jpg>)

- 术语说明：全局快捷键（Cmd/Ctrl + K）唤起指令搜索框时的模态层设计规范。底层全屏覆盖低透明暗色遮罩与适度背景虚化（Dim & Blur），同时面板本体以微缩放（0.96 -> 1）与极短缓动快速弹出，将用户视觉焦点瞬间锁定在搜索输入框。
- 代码示例 (CSS)：

```css
.cmdk-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(9, 10, 15, 0.55);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: start center;
  padding-top: 14vh;
  animation: fadeIn 0.18s ease-out;
}
.cmdk-dialog {
  width: min(560px, 92vw);
  background: #14161d;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  animation: popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes popIn {
  from { opacity: 0; transform: scale(0.96) translateY(-8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
```

- 代码效果解析：面板固定于视口上方黄金分割处（14vh），避免展开搜索结果列表时弹窗上下剧烈跳动；6px 轻微模糊保留底层工作区空间感的同时有效弱化文字干扰。

<a id="effect-027"></a>
#### 27. 汉堡菜单形变关闭图标 (Morphing Hamburger-to-X Icon)

**视觉参考图**（网页原有缩略图）

![Animation Futuristic Menu Using HTML CSS JS Next Level Cool ...](<UI设计效果术语手册_图片/f69f403fe27c2512475e.jpg>)
![3 JavaScript Menu Icons: Fast Morphing Hamburger UI](<UI设计效果术语手册_图片/c31a681cd29120088f17.png>)
![Navicon Transformicons: Animated Navigation Icons with CSS ...](<UI设计效果术语手册_图片/cd10df4b9338e24c3515.jpg>)
![Hamburger Menu to X – CodeMyUI](<UI设计效果术语手册_图片/5f6d6ae86c3cbfde882e.jpg>)
![Animated Hamburger Menu Tutorial - CSS Effects - YouTube](<UI设计效果术语手册_图片/f8ced4ae081ab493eed7.jpg>)
![Morphing Hamburger Menu With Pure CSS/CSS3 | CSS Script](<UI设计效果术语手册_图片/9943777ec7cab0034ae1.jpg>)
![Animated Hamburger Menu Using HTML CSS Cool Navigation ...](<UI设计效果术语手册_图片/9e34dba70e81b2fda6cc.jpg>)
![Basic, Intermediate & Pro animated hamburger icons - YouTube](<UI设计效果术语手册_图片/845d6c2b00df3632fbd2.jpg>)

- 术语说明：通过纯粹的 CSS 几何变换将三道横线图标（Menu）无缝演变为叉号关闭图标（Close）。点击触发时，中间横线向中心收缩淡出，上下两道横线分别向中心平移并顺/逆时针旋转 45°，建立“同一按钮控制开关”的直观因果关系。
- 代码示例 (CSS)：

```css
.burger-btn {
  width: 32px;
  height: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
}
.burger-btn span {
  display: block;
  width: 22px;
  height: 2px;
  background: #f8fafc;
  border-radius: 2px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease;
}
.burger-btn.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger-btn.active span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.burger-btn.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
```

- 代码效果解析：上下横线移动距离（7px）精确等于线高（2px）与间距（5px）之和，确保旋转 45° 后两条斜线严格交汇于按钮几何中心，形成标准对称的关闭叉号。

<a id="effect-028"></a>
#### 28. 礼花粒子爆发按钮 (Confetti Burst Celebration)

**视觉参考图**（网页原有缩略图）

![Browse thousands of Button Confetti images for design inspiration ...](<UI设计效果术语手册_图片/165b1012fefe68c3b436.png>)
![18+ Confetti Components for React & Tailwind | 21st](<UI设计效果术语手册_图片/0075171a3b96a4178c0f.jpg>)
![Confetti Toggle — Free Component for Framer](<UI设计效果术语手册_图片/5631c6f60f0f879711dc.jpg>)
![18+ Confetti Components for React & Tailwind | 21st](<UI设计效果术语手册_图片/50039c441a169f7ffb4c.png>)
![Confetti Animation in CSS on Button Click — CodeHim](<UI设计效果术语手册_图片/88cc5329e3064f6c981e.png>)
![Interactive confetti button with vibrant click animations Colorful ...](<UI设计效果术语手册_图片/1c3847293ec28783c1ee.jpg>)
![Interactive confetti button with vibrant click animations Colorful ...](<UI设计效果术语手册_图片/ed937f92f5b1b18e99c7.jpg>)
![Interactive confetti button with vibrant click animations Colorful ...](<UI设计效果术语手册_图片/ae84c2ae0cfbe4d0c5ad.jpg>)

- 术语说明：用于关键正向里程碑（如支付成功、任务全部清空、首次创建项目或发布上线）的情绪化微交互。点击按钮瞬间，从按钮中心向四周抛射出多彩几何纸屑粒子，随后受重力曲线下落并淡出，给予用户强烈的情感正向奖励。
- 代码示例 (CSS + JS)：

```css
.confetti-piece {
  position: fixed;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  pointer-events: none;
  animation: burstFall 0.9s cubic-bezier(0.15, 0.85, 0.35, 1) forwards;
}
@keyframes burstFall {
  0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
  100% { transform: translate(var(--tx), var(--ty)) rotate(360deg) scale(0.4); opacity: 0; }
}
```

```javascript
function launchConfetti(btn) {
  const rect = btn.getBoundingClientRect();
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('span');
    const angle = (Math.PI * 2 * i) / 24;
    const dist = 60 + Math.random() * 60;
    p.className = 'confetti-piece';
    p.style.left = `${rect.left + rect.width / 2}px`;
    p.style.top = `${rect.top + rect.height / 2}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--ty', `${Math.sin(angle) * dist + 40}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}
```

- 代码效果解析：每次点击向 360° 圆周方向发射 24 枚随机射程的彩色纸屑，并在纵向位移 --ty 上叠加 +40px 重力下坠偏移，同时伴随自旋与缩小消散，轻量零依赖即可实现欢快的庆祝仪式感。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 景深堆叠通知 | 绝对定位 translateY + 逐级 scale | 全局操作反馈、异步任务完成提示 | 默认最多展示 3 层堆叠，超出部分隐藏以防视觉杂乱 |
| 命令面板焦点背板 | backdrop-filter: blur() + scale 入场 | 快捷键搜索框 (Cmd+K)、全局操作台 | 弹窗定位宜靠上（如 12vh~15vh），避免搜索列表变化导致中心偏移 |
| 汉堡菜单形变图标 | 三线 span 位移 + ±45° 旋转 | 移动端抽屉开关、可折叠侧边栏触发器 | 严格计算线高与间距之和作为平移量，保证叉号中心完全重合 |
| 礼花粒子爆发按钮 | 三角函数抛物线坐标 + CSS 变量动画 | 支付完成、首次引导通关、发布成功按钮 | 仅用于低频高价值正向节点，高频按钮使用会造成视觉疲劳 |

### 第 8 组：效果 29–32

<a id="effect-029"></a>
#### 29. SVG 路径自绘打勾动效 (SVG Stroke Self-Drawing Checkmark)

**视觉参考图**（网页原有缩略图）

![Success Check Animation CSS — CodeHim](<UI设计效果术语手册_图片/f9f26203766570bc68d5.png>)
![29 Tailwind CSS Checkboxes — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/1062d1d33ee28048b56b.jpg>)
![SVG Icon Animation Tutorial | Draw & Fill SVG with CSS (No ...](<UI设计效果术语手册_图片/82e159996184a9a055dd.jpg>)
![Animated Success Checkmark SVG CSS - CodeShack](<UI设计效果术语手册_图片/26f38039941633eea835.png>)
![成功对勾动画Prompt — 即用UI 动效| UIGrammer](<UI设计效果术语手册_图片/a642165e8fc4f6577a2f.png>)
![20 CSS SVG Stroke Buttons — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/905d33d9723429abe62d.jpg>)
![How I Made An Animated SVG Check Mark – paulvincentrudolph](<UI设计效果术语手册_图片/6be0c91138c371ec4019.png>)
![Tick Mark Animation With Bold Stroke • After Effects Template ...](<UI设计效果术语手册_图片/508bbd34e4e1d97e4992.jpg>)

- 术语说明：表单提交成功、支付完成或任务勾选时的标志性确认动效。利用 SVG 路径的 stroke-dasharray（虚线总长度）与 stroke-dashoffset（虚线偏移量），使对勾线条仿佛由一支隐形画笔从左向右一笔绘出，比静态弹出图标更具完成仪式感。
- 代码示例 (HTML + CSS)：

```html
<svg class="check-svg" viewBox="0 0 52 52">
  <circle class="check-circle" cx="26" cy="26" r="24" fill="none" />
  <path class="check-mark" fill="none" d="M14 27l7 7 16-16" />
</svg>
```

```css
.check-svg {
  width: 56px;
  height: 56px;
}
.check-circle {
  stroke: #10b981;
  stroke-width: 3;
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: drawStroke 0.5s ease-out forwards;
}
.check-mark {
  stroke: #10b981;
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: drawStroke 0.3s ease-out 0.35s forwards;
}
@keyframes drawStroke {
  to { stroke-dashoffset: 0; }
}
```

- 代码效果解析：外圈圆环率先用 0.5s 逆时针自绘闭合，紧接着延迟 0.35s 后内部圆角对勾一气呵成划出；通过 stroke-linecap: round 消除折角毛刺，呈现温润细腻的矢量动画。

<a id="effect-030"></a>
#### 30. 环形渐变进度仪表 (Circular Gradient Progress Ring)

**视觉参考图**（网页原有缩略图）

![SVG Gradients: Solving Curved Challenges - Browser London](<UI设计效果术语手册_图片/e45fa9cc7c188f0c5ac1.jpg>)
![Circular Progress Bar in React: A Practical Guide | ogBlocks](<UI设计效果术语手册_图片/c65261709c85c4d9011f.jpg>)
![Gradient Stat Ring — Free HTML CSS JS Progress Ring Snippet](<UI设计效果术语手册_图片/9a91d0fb2779b85d8988.jpg>)
![Animated Radial Progress Bars With jQuery, SVG And CSS3 | Free ...](<UI设计效果术语手册_图片/4a92d78d900b11ee8957.jpg>)
![Create a Custom Circular Progress Bar with React and Tailwind CSS](<UI设计效果术语手册_图片/ddaab3195c34c9d5f0a6.jpg>)
![SVG Gradients: Solving Curved Challenges - Browser London](<UI设计效果术语手册_图片/ad1388694167cc12347e.jpg>)
![Circular progress indicator, set of black and grey loading ring charts ...](<UI设计效果术语手册_图片/af95f66197788fe0ee55.jpg>)
![javascript - SVG Arc Progress bar with constant stroke-dasharray ...](<UI设计效果术语手册_图片/f265118a69491fa6a7a4.png>)

- 术语说明：数据仪表盘（Dashboard）、系统资源监控（CPU/内存占用）及倒计时组件的紧凑型可视化形态。底层放置低对比度环形轨道，顶层叠加带有线性或锥形渐变的圆弧进度条，通过动态计算圆周长偏移量精确映射百分比数值。
- 代码示例 (HTML + CSS)：

```html
<svg class="ring-svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#818cf8" />
    </linearGradient>
  </defs>
  <circle class="ring-track" cx="50" cy="50" r="42" />
  <circle class="ring-fill" cx="50" cy="50" r="42" style="--percent: 75;" />
</svg>
```

```css
.ring-svg {
  width: 110px;
  height: 110px;
  transform: rotate(-90deg); /* 将起点从3点钟旋转至12点钟方向 */
}
.ring-svg circle {
  fill: none;
  stroke-width: 8;
}
.ring-track {
  stroke: rgba(255, 255, 255, 0.08);
}
.ring-fill {
  stroke: url(#ringGrad);
  stroke-linecap: round;
  /* 半径42的圆周长约为 2 * π * 42 ≈ 264 */
  stroke-dasharray: 264;
  stroke-dashoffset: calc(264 - (264 * var(--percent)) / 100);
  transition: stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
```

- 代码效果解析：容器旋转 -90deg 使进度严格从正上方 12 点钟方向顺时针推进；只需修改内联变量 --percent 的值，圆弧长度便会按 264 周长比例平滑伸缩，两端呈圆润胶囊头样式。

<a id="effect-031"></a>
#### 31. 粘滞液态融合效果 (Gooey Metaball Effect)

**视觉参考图**（网页原有缩略图）

![Metaball / Gooey Effect in Jetpack Compose using RenderEffect | by ...](<UI设计效果术语手册_图片/0955e88d5f314adfb496.jpg>)
![Milad-Akarie/gooey: A layout-agnostic gooey/metaball ... - GitHub](<UI设计效果术语手册_图片/6ce89266513b29f479da.jpg>)
![React Ai Gooey Blob Component - Lightswind UI](<UI设计效果术语手册_图片/4e875db17a77afb67b7e.jpg>)
![Gooey Effect Loader Animation with CSS & SVG Filters! Building a ...](<UI设计效果术语手册_图片/61405e660eda2e228af6.jpg>)
![Build a Fluid Gooey Liquid Menu with HTML CSS & JavaScript ...](<UI设计效果术语手册_图片/0b625bdc8666fe04ffe7.jpg>)
![Gooey Blob Animation with Pure CSS: A Step-by-Step Tutorial | TikTok](<UI设计效果术语手册_图片/0a3bfd676549e9fcff61.jpg>)
![Fluid Liquid Glass Blob Metaball Morphing Stock Footage Video ...](<UI设计效果术语手册_图片/14fbc5947e2dce8b7b21.jpg>)
![Create Gooey Effect with SVG Filter | CSS Animation Effects - YouTube](<UI设计效果术语手册_图片/97b3b50e011fe2c5c067.jpg>)

- 术语说明：模拟水银滴或粘稠液体相互靠近时产生表面张力拉丝并融为一体的有机动效。原理是在父容器上先施加高斯模糊（blur）使相邻元素边缘重叠，再通过高对比度（contrast）滤镜将半透明模糊边缘重新锐化为清晰的液态轮廓。
- 代码示例 (CSS)：

```css
.gooey-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 140px;
  background: #0b0d13;
  /* 核心：先模糊融合边缘，再用高对比度锐化边界 */
  filter: blur(10px) contrast(22);
}
.gooey-blob {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #6366f1;
}
.gooey-blob.satellite {
  width: 32px;
  height: 32px;
  animation: orbitMerge 2.4s ease-in-out infinite alternate;
}
@keyframes orbitMerge {
  0% { transform: translateX(-45px); }
  100% { transform: translateX(45px); }
}
```

- 代码效果解析：小圆球左右往返穿过中心大圆球时，两球边缘在接近瞬间自动拉出粘稠的液桥并融合成单一水滴，分离时又像水银般拉断回弹，常用于 AI 语音助手波纹球或悬浮菜单展开动效。

<a id="effect-032"></a>
#### 32. 处理前后分屏对比滑块 (Before / After Split Comparison Slider)

**视觉参考图**（网页原有缩略图）

![Comparison Slider | Figma](<UI设计效果术语手册_图片/0158c8effeda4f97384f.jpg>)
![How to add a Before and After Image Slider in Webflow | Flowbase](<UI设计效果术语手册_图片/238d8fda0b8e9dff1995.jpg>)
![Before and after image slider - add comparison widget to website ...](<UI设计效果术语手册_图片/1103ec17bf060599a075.jpg>)
![Before/ After Image Slider | Figma](<UI设计效果术语手册_图片/cae018422c23a96bb15d.jpg>)
![Before & After Slider – Compare Two Images Online](<UI设计效果术语手册_图片/9cabb1b365efa5c98131.jpg>)
![SPLIT SCREEN UI](<UI设计效果术语手册_图片/22b2931bc550d01e15d2.jpg>)
![\[V6\] Before and After Images element - Help Center](<UI设计效果术语手册_图片/815440f086da7b8b3b2c.jpg>)
![Splitzo – Before & After Photo Comparison Slider – Plugin WordPress](<UI设计效果术语手册_图片/74d33dc9d36612f158ec.jpg>)

- 术语说明：AI 图像增强、修图软件、建筑改造及界面改版展示的标配交互组件。上下两层重叠放置完全对齐的“原始图”与“效果图”，通过拖拽垂直分割手柄实时修改顶层图片的 clip-path 裁剪区域，实现直观的局部细节对比。
- 代码示例 (HTML + CSS + JS)：

```html
<div class="compare-box">
  <img src="after.jpg" alt="处理后" />
  <img src="before.jpg" alt="处理前" class="before-img" />
  <div class="split-handle"></div>
</div>
```

```css
.compare-box {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 14px;
  user-select: none;
}
.compare-box img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.before-img {
  clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0);
}
.split-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos, 50%);
  width: 2px;
  background: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  pointer-events: none;
}
```

```javascript
const box = document.querySelector('.compare-box');
box.addEventListener('pointermove', (e) => {
  if (e.buttons !== 1 && e.pointerType === 'mouse') return;
  const rect = box.getBoundingClientRect();
  const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
  box.style.setProperty('--pos', `${pct}%`);
});
```

- 代码效果解析：使用现代 clip-path: inset(...) 裁剪顶层图片而非修改容器宽度，确保左右两张图片在滑动过程中始终保持 1:1 像素级重合不发生挤压变形；配合 pointermove 同时兼容桌面端鼠标拖拽与触屏滑动。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| SVG 路径自绘打勾 | stroke-dasharray + dashoffset | 支付成功弹窗、任务清单勾选、步骤完成态 | 可通过 path.getTotalLength() 动态获取复杂路径精确长度 |
| 环形渐变进度仪表 | SVG <linearGradient> + 圆周长偏移 | 系统资源监控、学习完成率、倒计时器 | 外层 <svg> 需旋转 -90deg 才能让进度从正上方 12 点钟起算 |
| 粘滞液态融合效果 | filter: blur() contrast() 滤镜组合 | AI 语音状态球、创意加载动画、悬浮发散菜单 | 滤镜父容器必须设置纯色不透明背景，且内部避免放置清晰文字 |
| 处理前后分屏滑块 | clip-path: inset() + pointermove | AI 画质修复对比、滤镜预览、UI 改版展示 | 切勿通过改 width 裁剪图片，否则会导致底层图片横向压缩变形 |

### 第 9 组：效果 33–36

<a id="effect-033"></a>
#### 33. 流式打字机与脉冲光标 (Typewriter Stream & Blinking Caret)

**视觉参考图**（网页原有缩略图）

![Blinking Cursor | Figma](<UI设计效果术语手册_图片/7537c6da6ffc74021243.png>)
![YouTube](<UI设计效果术语手册_图片/c75955b02f81e051f41d.jpg>)
![Typing Text - Animate UI](<UI设计效果术语手册_图片/014a984e8b07e56544cf.jpg>)
![Simple Blinking Cursor GIF Animation | Figma](<UI设计效果术语手册_图片/8e3f3a65887267859207.jpg>)
![Blinking Cursor Editable Video Templates - Envato](<UI设计效果术语手册_图片/8bbbcea6303c8c4d3588.jpg>)
![Pixel Film Studios Introduces Typewriter — Realistic Typing ...](<UI设计效果术语手册_图片/652190da8c4e07a9d32c.jpg>)
![Easy Typewriter Effect in After Effects (With Cursor) | TikTok](<UI设计效果术语手册_图片/cdb12f488cb4449d4570.jpg>)
![Typewriter Animation That Handles Anything You Throw at It | CSS ...](<UI设计效果术语手册_图片/8beebf4165fd5d2df50f.png>)
![Typewriter Text: Typing Effect | Wix App Market | Wix.com](<UI设计效果术语手册_图片/5f6dbf572c765d7c8eea.jpg>)
![Free Typewriter Text with Blinking Cursor | After Effects Template](<UI设计效果术语手册_图片/39f8bd2e01b776b83f31.jpg>)

- 术语说明：AI 对话助手（LLM Streaming）、代码演示终端及首屏动态标语的标志性交互。通过逐字追加字符配合末端高频闪烁的竖线或方块光标，模拟人类实时敲击键盘或大模型逐 Token 推理输出的即时现场感。
- 代码示例 (CSS + JS)：

```css
.typewriter-text {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1.25rem;
  color: #f8fafc;
}
.typewriter-text::after {
  content: "▋";
  margin-left: 4px;
  color: #38bdf8;
  animation: caretBlink 0.85s steps(2, start) infinite;
}
@keyframes caretBlink {
  to { visibility: hidden; }
}
```

```javascript
function typeStream(el, text, speed = 45) {
  let i = 0;
  el.textContent = "";
  const timer = setInterval(() => {
    el.textContent += text.charAt(i++);
    if (i >= text.length) clearInterval(timer);
  }, speed);
}
```

- 代码效果解析：文字以 45ms/字 的均匀节奏逐一显现，末尾跟随一枚亮蓝色方块光标以 steps(2) 硬切频率闪烁，相比连续淡入淡出更能传递系统“正在实时响应”的活跃状态。

<a id="effect-034"></a>
#### 34. 遮罩裁切上滑揭示 (Masked Line Reveal)

**视觉参考图**（网页原有缩略图）

![A great tutorial from @ayzz.thedesigner on how to make an On ...](<UI设计效果术语手册_图片/2670490762b6ea49fc98.jpg>)
![Text Reveal Animations - Webflow](<UI设计效果术语手册_图片/62c09599781785f10d89.png>)
![GSAP Text Animation Effects with Copy-Paste Code](<UI设计效果术语手册_图片/3eae60792ade30b0dc1c.jpg>)
![Text Reveal Animated: masked split text animation for Framer](<UI设计效果术语手册_图片/848f4cdbab78809e989d.jpg>)
![Animation Targets: Masking – Slider Revolution](<UI设计效果术语手册_图片/6b192ad6c002d98091e6.jpg>)
![Mask Text Reveal Animation in After Effects | Track Matte - AE ...](<UI设计效果术语手册_图片/f64d419584c042edc901.jpg>)
![How to Create Text Reveal Animations in Elementor with GSAP](<UI设计效果术语手册_图片/deac72784df354aa307f.jpg>)
![Text and Logo Behind Mask Reveal - After Effects Tutorial - YouTube](<UI设计效果术语手册_图片/78abd1b99291beea5d11.jpg>)
![Revealing Images With CSS Mask Animations — Smashing Magazine](<UI设计效果术语手册_图片/988a40c5be1ff22603d7.jpg>)
![Text Reveal Animated — Component for Framer](<UI设计效果术语手册_图片/89a9ef12ea4b55b0d63b.jpg>)

- 术语说明：高端品牌官网与作品集入场动画中最具电影感的排版技巧。将每行标题包裹在 overflow: hidden 的裁切容器中，初始状态下文字向下偏移 110% 藏于底部边界之外，触发入场时文字从无形的地平线向上破土滑出并减速定格。
- 代码示例 (HTML + CSS)：

```html
<div class="reveal-mask">
  <h2 class="reveal-line">构建下一代桌面智能工作流</h2>
</div>
```

```css
.reveal-mask {
  overflow: hidden;
  padding-bottom: 4px; /* 为汉字底部笔画与西文下伸部(g/y/p)预留裁切余量 */
}
.reveal-line {
  margin: 0;
  transform: translateY(110%);
  animation: slideUpReveal 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes slideUpReveal {
  to { transform: translateY(0); }
}
```

- 代码效果解析：文字在向上滑动过程中被外层 .reveal-mask 干净利落地裁切，不会出现生硬的透明度突变；配合 cubic-bezier(0.16, 1, 0.3, 1) 强减速曲线，标题仿佛从纸面缝隙中优雅升起。

<a id="effect-035"></a>
#### 35. 滚动逐行点亮阅读文本 (Scroll-Driven Text Scrub Highlight)

**视觉参考图**（网页原有缩略图）

![Scroll Text Highlight - GSAP Effect | GSAP Vault](<UI设计效果术语手册_图片/d41d34fa22187a8e5d10.png>)
![Best Highlight Text On Scroll Websites | Free Examples & Designs ...](<UI设计效果术语手册_图片/92fcfe9ec365c79a7cc9.jpg>)
![Scroll Text Highlight - GSAP Effect | GSAP Vault](<UI设计效果术语手册_图片/8af502dd7c7782ab6a57.jpg>)
![Text opacity & unique text highlight on scroll - Awwwards](<UI设计效果术语手册_图片/8594d22655b5d566a3f1.jpg>)
![Browse thousands of Scroll Reveal images for design inspiration ...](<UI设计效果术语手册_图片/54409c40d9dda8a5424d.jpg>)
![Scroll highlight example & tutorial for JavaScript | Motion](<UI设计效果术语手册_图片/28ba7fb75fda73d37e81.jpg>)
![Scroll-Based Text Reveal Effect Using Pure CSS (No JS, No Motion ...](<UI设计效果术语手册_图片/9711b2701e990e9be859.jpg>)
![Text reveal - Marquee Addons](<UI设计效果术语手册_图片/416dc2a45f4db10af441.jpg>)
![Scroll-based Text Highlight - Awwwards](<UI设计效果术语手册_图片/48088a04d9620f60e490.jpg>)
![Text opacity & unique text highlight on scroll - Awwwards](<UI设计效果术语手册_图片/27fee4cf184c7f184385.jpg>)

- 术语说明：常见于苹果产品介绍页（Apple Product Page）与长文核心观点宣言区的沉浸式阅读动效。段落默认处于低对比度暗灰状态，随着用户向下滚动页面，高亮亮度如同聚光灯般自左向右、自上而下逐字逐句将文字“点亮”为纯白。
- 代码示例 (CSS)：

```css
.scrub-paragraph {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.45;
  /* 利用双层背景色差模拟渐进式点亮 */
  color: rgba(255, 255, 255, 0.2);
  background: linear-gradient(90deg, #ffffff 50%, rgba(255, 255, 255, 0.2) 50%);
  background-size: 200% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  animation: textScrub linear forwards;
  animation-timeline: view();
  animation-range: entry 20% cover 55%;
}

@keyframes textScrub {
  to { background-position: 0% 0; }
}
```

- 代码效果解析：借助现代 CSS animation-timeline: view()，当段落进入视口 20% 至 55% 区间时，纯白背景位置从 100% 平滑推向 0%，引导用户视线自然跟随高亮前沿逐行精读核心卖点。

<a id="effect-036"></a>
#### 36. 全息镭射金属箔质感 (Holographic Iridescent Foil)

**视觉参考图**（网页原有缩略图）

![Browse thousands of Holographic UI images for design inspiration ...](<UI设计效果术语手册_图片/8bb738f0dee6c72d1f6e.jpg>)
![365,845 Iridescent Gradient Royalty-Free Images, Stock Photos ...](<UI设计效果术语手册_图片/ffa95ce0108be9bdee40.jpg>)
![Browse thousands of Iridescent Card images for design inspiration ...](<UI设计效果术语手册_图片/3c2bd94af86667b8d8cc.jpg>)
![Holographic Pearlescent Iridescent Conical Gradient Rounded ...](<UI设计效果术语手册_图片/925c3cb3a5927e45a748.jpg>)
![70,563 Hologram Card Royalty-Free Images, Stock Photos ...](<UI设计效果术语手册_图片/a4dc2628d04be6452fc3.jpg>)
![Holographic Ui Design](<UI设计效果术语手册_图片/2b5863ca717ae7c4bb29.jpg>)
![Creating Holographic Effects in CSS](<UI设计效果术语手册_图片/b03f886bfd2a0b6eb456.jpg>)
![Holographic Ui Design](<UI设计效果术语手册_图片/6cf87a3645a8b54d866b.jpg>)
![3d Glassmorphism User Profile Card With Pastel Holographic Avatar ...](<UI设计效果术语手册_图片/720684e5222c6d5d325b.jpg>)
![Holo-Chrome UI Design - Futuristic Holographic Components by ...](<UI设计效果术语手册_图片/7c32d3c234bc24acbbc3.jpg>)

- 术语说明：模拟实体收藏卡（Trading Card）、全息防伪贴纸或高级会员勋章在光线折射下的彩虹光谱变化。通过高饱和度的青、粉、金多色渐变叠加 mix-blend-mode: color-dodge（颜色减淡混合模式），使卡片表面呈现随视角或时间流转的金属光泽。
- 代码示例 (CSS)：

```css
.holo-badge {
  position: relative;
  display: inline-block;
  padding: 16px 28px;
  border-radius: 16px;
  background: #14161f;
  color: #fff;
  font-weight: 700;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.18);
}
.holo-badge::after {
  content: "";
  position: absolute;
  inset: -50%;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(56, 189, 248, 0.45) 42%,
    rgba(244, 114, 182, 0.45) 50%,
    rgba(250, 204, 21, 0.45) 58%,
    transparent 75%
  );
  mix-blend-mode: color-dodge;
  animation: holoShimmer 4s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes holoShimmer {
  0% { transform: translateX(-25%) rotate(10deg); }
  100% { transform: translateX(25%) rotate(10deg); }
}
```

- 代码效果解析：斜向彩虹光带以 color-dodge 混合模式掠过深色徽章表面，使文字与边框在光带扫过瞬间产生强烈的金属高光反射，非常适合 Pro 会员标识、成就徽章或限量版数字卡片。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 流式打字机光标 | 定时字符追加 + steps(2) 闪烁伪元素 | AI 对话流输出、终端演示、首屏动态副标题 | 播报完毕后建议移除或停止光标闪烁，避免长时间分散注意力 |
| 遮罩裁切上滑揭示 | 父级 overflow: hidden + translateY | 首屏大标题入场、章节标题动画 | 裁切容器底部需预留 4px~6px 内边距，防止字母下伸部被切掉 |
| 滚动逐行点亮文本 | animation-timeline: view() + 双色背景位移 | 产品核心价值宣言、长文引言区 | 不支持 view() 的旧版浏览器需提供默认高对比度文字颜色回退 |
| 全息镭射金属箔 | 多色斜向渐变 + mix-blend-mode: color-dodge | 会员等级徽章、成就勋章、虚拟权益卡 | 混合模式在纯黑或极暗底色上效果最锐利，浅色底图上会失效 |

### 第 10 组：效果 37–40

<a id="effect-037"></a>
#### 37. 拖拽排序幽灵占位预览 (Drag-and-Drop Ghost Placeholder)

**视觉参考图**（网页原有缩略图）

![Sortable List - Compose Design](<UI设计效果术语手册_图片/41315b0b2b589fdfb921.png>)
![Sortable List - Compose Design](<UI设计效果术语手册_图片/6d22cde9d8cbbd3c52d4.png>)
![Drag and drop / Patterns / Zendesk Garden](<UI设计效果术语手册_图片/8b46fc7d92897294121c.png>)
![Sortable List - Compose Design](<UI设计效果术语手册_图片/217ccadf48b189646dc0.jpg>)
![Designing a reorderable list component - Darin Senneff](<UI设计效果术语手册_图片/422a6f275a07f2085987.jpg>)
![Free Next.js Headless Drag-And-Drop Component: Sortable](<UI设计效果术语手册_图片/d7a98df48d1af3389b42.jpg>)
![Drag and Drop Sortable List Using ReactJS - GeeksforGeeks](<UI设计效果术语手册_图片/f7c7ed9b23c2133c697b.jpg>)
![Flexible jQuery Drag and Drop Sorting Plugin - Sortable | Free ...](<UI设计效果术语手册_图片/b4d02e3291fd1411a75c.jpg>)

- 术语说明：任务看板（Kanban）、侧边栏列表重排及低代码画布中的核心手势反馈。当用户抓取卡片拖动时，跟随指针的卡片微微倾斜并抬升投影（Ghost Dragging），而原列表插入位置同步让出一个带虚线边框的凹陷槽位，精准预示松手后的落点。
- 代码示例 (CSS)：

```css
/* 正在被抓取拖动的卡片态 */
.sortable-item.is-dragging {
  opacity: 0.92;
  transform: scale(1.02) rotate(1.5deg);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45);
  cursor: grabbing;
  z-index: 50;
}

/* 列表中的目标落点虚线槽位 */
.sortable-placeholder {
  height: 54px;
  border-radius: 12px;
  background: rgba(99, 102, 241, 0.08);
  border: 1.5px dashed rgba(99, 102, 241, 0.55);
  transition: all 0.2s ease;
}
```

- 代码效果解析：被抓起的条目通过 rotate(1.5deg) 与重投影模拟脱离平面的物理悬浮感，目标位置同步显示靛蓝色半透明虚线框，彻底消除用户“松手后卡片会插到哪一行”的心理不确定性。

<a id="effect-038"></a>
#### 38. 暗黑极简隐形滚动条 (Minimalist Overlay Scrollbar)

**视觉参考图**（网页原有缩略图）

![18 Custom Scrollbar CSS Examples with Code](<UI设计效果术语手册_图片/9b816afe1f4f1860ea49.jpg>)
![Dark Theme - White Space behind Scroll Bar - App Building - Retool ...](<UI设计效果术语手册_图片/2a11aa39f6ad07d8f6c2.jpg>)
![Browse thousands of UI Scrollbar images for design inspiration ...](<UI设计效果术语手册_图片/9b3f10373025e3e0588d.jpg>)
![Fluent Design style Combo Box and Scroll Bar for Java, JavaFX ...](<UI设计效果术语手册_图片/8ac5b5ca065bd3d6f7a1.png>)
![How to create a custom scrollbar with CSS in 5 mins](<UI设计效果术语手册_图片/34c1d618ff9b6b9c60b1.jpg>)
![Dark-mode aware scrollbars using CSS — Amit Merchant — A blog ...](<UI设计效果术语手册_图片/55b5bdb517942d78f95b.jpg>)
![How To Create Custom Scrollbar Using CSS In Just 2 Minutes ...](<UI设计效果术语手册_图片/d7a34670d8a7a0438fc2.jpg>)
![How to use the dark mode for the new homepage scroll bar ...](<UI设计效果术语手册_图片/18c57941c67417bd5680.png>)

- 术语说明：桌面端软件与暗黑模式 Web 应用的必备细节打磨。默认系统灰色滚动条在深色界面中极为突兀且占用布局宽度；通过自定义窄宽度轨道、透明底色以及圆角半透明滑块，使滚动条仅在鼠标靠近或滑动时柔和显现。
- 代码示例 (CSS)：

```css
.custom-scroll {
  overflow-y: auto;
  scrollbar-width: thin; /* Firefox 兼容 */
  scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
}
.custom-scroll::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
}
.custom-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.35);
}
```

- 代码效果解析：滚动条宽度收窄至精致的 6px 且轨道完全透明，滑块呈胶囊圆角融入暗色背景；鼠标悬停在滑块上时透明度提高至 0.35 方便精准拖拽，兼顾视觉纯净度与长列表操控性。

<a id="effect-039"></a>
#### 39. 拟物微立体快捷键微标 (3D Keycap Shortcut Badge)

**视觉参考图**（网页原有缩略图）

![20 Tailwind CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/4183e1f9cbdd52bb698b.jpg>)
![20 CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/19086d4615ba99a2e01f.jpg>)
![20 CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/aa8aa32859b35a662b67.jpg>)
![React Kbd: Show Keyboard Shortcuts as Key Caps](<UI设计效果术语手册_图片/9b6b12e3344474bd7dbd.png>)
![20 CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/f6ff8dd19da9c9632e19.jpg>)
![20 CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/53593f2946ea306b2a04.jpg>)
![20 CSS Kbd Keys — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/4d4225a2500b65fc0d8b.jpg>)
![Kbd - UI component library built on Shadcn and Base UI - UIAble](<UI设计效果术语手册_图片/32fd60d300aa804ab826.jpg>)

- 术语说明：效率工具、编辑器设置页与命令面板（Command Palette）中用于提示快捷键组合的 <kbd> 元素样式。通过在底部增加一条较厚的暗色内边框或硬边下投影，模拟机械键盘键帽的物理厚度，引导用户使用键盘高效操作。
- 代码示例 (HTML + CSS)：

```html
<div class="shortcut-hint">
  打开全局搜索 <kbd class="keycap">⌘</kbd> <kbd class="keycap">K</kbd>
</div>
```

```css
.keycap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #e2e8f0;
  background: #232632;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-bottom-width: 3px; /* 底部加厚模拟键帽底座厚度 */
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
```

- 代码效果解析：利用 border-bottom-width: 3px 零成本构建出键盘按键的立体台阶边缘，配合等宽字体居中对齐，在菜单项右侧和工具提示框（Tooltip）中具有极高的符号辨识度。

<a id="effect-040"></a>
#### 40. 悬浮程序坞波形放大 (Floating Dock Wave Magnification)

**视觉参考图**（网页原有缩略图）

![Mac-Style Floating Dock | Community Components | 21st](<UI设计效果术语手册_图片/6c410334c3dd2190cc45.jpg>)
![Magnify Dock — Free Component for Framer](<UI设计效果术语手册_图片/53b953c0c7968ae16864.jpg>)
![Magnetic Dock — a new Framer component. A macOS-style dock for ...](<UI设计效果术语手册_图片/2a3f423360a6403b9add.jpg>)
![Floating Dock | Aceternity UI](<UI设计效果术语手册_图片/bb3cb4f172a756ecbd65.png>)
![Your website deserves a macOS dock Sweep across it and the icons ...](<UI设计效果术语手册_图片/a6e01592f0c71f56df16.jpg>)
![Floating Dock Hover Card Stack Interaction by Seb Cornelius](<UI设计效果术语手册_图片/17e7a0c4831e10a7184a.jpg>)
![Floating Dock - UI Thing](<UI设计效果术语手册_图片/a8a074b7d3d50daa759a.jpg>)
![Mac-Style Floating Dock | Community Components | 21st](<UI设计效果术语手册_图片/cd4be1e379b3a1f5f70a.jpg>)

- 术语说明：灵感源于 macOS Dock 栏的经典物理光学放大交互。当鼠标指针在底部悬浮工具栏上水平滑过时，距离光标最近的图标放大倍率最高，两侧相邻图标按高斯分布距离依次递减放大，形成平滑连续的波浪形视觉焦点。
- 代码示例 (CSS + JS)：

```css
.dock-bar {
  display: inline-flex;
  align-items: flex-end;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 20px;
  background: rgba(24, 26, 34, 0.75);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.dock-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #3b82f6;
  transform-origin: bottom center;
  transition: transform 0.12s ease-out;
}
```

```javascript
const dock = document.querySelector('.dock-bar');
const icons = dock.querySelectorAll('.dock-icon');
dock.addEventListener('mousemove', (e) => {
  icons.forEach(icon => {
    const rect = icon.getBoundingClientRect();
    const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
    // 距离越近缩放越大，最大放大 1.45 倍，影响半径 120px
    const scale = Math.max(1, 1.45 - (dist / 120) * 0.45);
    icon.style.transform = `scale(${scale})`;
  });
});
dock.addEventListener('mouseleave', () => {
  icons.forEach(icon => icon.style.transform = 'scale(1)');
});
```

- 代码效果解析：所有图标设置 transform-origin: bottom center，放大时统一向上凸起而不撑开底部边缘；光标横向扫过瞬间，图标阵列宛如水面涟漪般顺滑起伏，极大提升桌面端快捷入口的把玩质感。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 拖拽排序幽灵占位 | 倾斜缩放态 + 虚线边框槽位 | 任务看板、自定义工具栏、图层列表 | 拖拽过程建议禁用列表项内部的复杂文本选中（user-select: none） |
| 暗黑极简滚动条 | ::-webkit-scrollbar + scrollbar-width | 侧边栏目录、代码预览框、聊天窗口 | 滑块宽度不宜低于 5px，否则鼠标用户难以精准点击拖动 |
| 拟物微立体快捷键微标 | 底部加厚边框 border-bottom-width | 菜单快捷键提示、帮助中心、搜索框徽标 | 需根据用户系统（macOS ⌘ vs Windows Ctrl）动态渲染对应键位符号 |
| 悬浮程序坞波形放大 | mousemove 距离衰减函数 + bottom center | 桌面端底部悬浮栏、画布快捷工具箱 | 仅在支持鼠标悬停（@media (hover: hover)）的桌面设备启用 |

### 第 11 组：效果 41–44

<a id="effect-041"></a>
#### 41. 3D 空间双面翻转卡片 (3D Space Double-Sided Flip Card)

**视觉参考图**（网页原有缩略图）

![AMAZING 3D Flip Card Hover Effect Learn how to build a stunning ...](<UI设计效果术语手册_图片/45a0d3186ae3556c0a65.jpg>)
![Build a 360° 3D Flip Card Animation with HTML & CSS - YouTube](<UI设计效果术语手册_图片/acb7611710e9c684402a.jpg>)
![3D Flip Card on Hover using only HTML & CSS](<UI设计效果术语手册_图片/c9634053db4d151a8c4d.jpg>)
![3D Flip Card using HTML & CSS | Flip on Hover - YouTube](<UI设计效果术语手册_图片/3c04bf7b0fc7da7d7886.jpg>)
![3D Card Flip with Touch & Mouse Drag – TouchFlip3D-Web | CSS ...](<UI设计效果术语手册_图片/5c43106c530f39e3e486.jpg>)
![Building a 3D Card Flip Animation with CSS Houdini — SitePoint](<UI设计效果术语手册_图片/dc0b20b5c298b8873da4.jpg>)
![15 CSS 3D Tilt Hover Cards — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/5c8b80db8f490c40afde.jpg>)
![3D Rotating Card Animation using HTML & CSS ‍   In this post, I ...](<UI设计效果术语手册_图片/ad0d535d1cedfd6793f5.jpg>)

- 术语说明：利用 CSS 3D 空间透视（perspective）、transform-style: preserve-3d 与 backface-visibility: hidden 实现的实体正反面卡片翻转效果。常用于闪卡学习（Flashcards）、账号密码正面展示与背面安全码切换，或商品详情快速预览。
- 代码示例 (HTML + CSS)：

```html
<div class="flip-scene">
  <div class="flip-card">
    <div class="flip-face front">正面概览</div>
    <div class="flip-face back">背面详情</div>
  </div>
</div>
```

```css
.flip-scene {
  width: 240px;
  height: 150px;
  perspective: 1000px;
}
.flip-card {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.flip-scene:hover .flip-card {
  transform: rotateY(180deg);
}
.flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  display: grid;
  place-items: center;
}
.flip-face.front { background: #1e293b; }
.flip-face.back { background: #3b82f6; transform: rotateY(180deg); }
```

- 代码效果解析：背面图层预先绕 Y 轴旋转 180deg 并隐藏背面可见性；鼠标悬停瞬间，整个双面容器在 1000px 景深空间内平滑翻转半周，正反两面无缝交替且不会出现镜像文字穿帮。

<a id="effect-042"></a>
#### 42. 邻近光感网格边框 (Proximity Border Glow Grid)

**视觉参考图**（网页原有缩略图）

![Spotlight Card Hover Effect in JavaScript A glowing spotlight that ...](<UI设计效果术语手册_图片/4935c193c325a98598d8.jpg>)
![Glowing Effect Component for React & Tailwind | Aceternity UI](<UI设计效果术语手册_图片/0cfd8a927badfd6643f7.jpg>)
![Glowing Border Effect on Mouse Hover Using React Js & CSS by ...](<UI设计效果术语手册_图片/2876676c030f3ca28d61.jpg>)
![How to Create a Spotlight Card Hover Effect with Tailwind CSS - Cruip](<UI设计效果术语手册_图片/3be8718224fc9576a88c.jpg>)
![Hover Spotlight Card — Component for Framer](<UI设计效果术语手册_图片/88fc7d4dd2708be369c6.jpg>)
![BentoFlow — Free Component for Framer](<UI设计效果术语手册_图片/426d6517e12fb762e702.jpg>)
![Hover Border Gradient | Aceternity UI](<UI设计效果术语手册_图片/5ac55bd97a697435985c.png>)
![This Grid Hover Effect Will Upgrade Your UI | Figma Tutorial ...](<UI设计效果术语手册_图片/82083b29702af4cb5d5f.jpg>)

- 术语说明：区别于单张卡片内部的聚光灯（第 10 项），该效果作用于整组 Bento 网格的“边框层”。当鼠标在网格面板间游走时，不仅当前卡片边框亮起，相邻未悬停卡片的靠近边缘也会被同一束虚拟光源同时照亮，营造浑然一体的精密玻璃工艺质感。
- 代码示例 (CSS + JS)：

```css
.glow-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.grid-cell {
  position: relative;
  padding: 1px; /* 留出 1px 边框显露通道 */
  border-radius: 16px;
  background: radial-gradient(
    280px circle at var(--gx, -500px) var(--gy, -500px),
    rgba(129, 140, 248, 0.85),
    rgba(255, 255, 255, 0.08) 70%
  );
}
.grid-cell-inner {
  background: #11131a;
  border-radius: 15px;
  padding: 24px;
  height: 100%;
}
```

```javascript
const grid = document.querySelector('.glow-grid');
grid.addEventListener('mousemove', (e) => {
  grid.querySelectorAll('.grid-cell').forEach(cell => {
    const rect = cell.getBoundingClientRect();
    cell.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    cell.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  });
});
```

- 代码效果解析：外层 .grid-cell 承担光源背景，内层 .grid-cell-inner 遮住中心区域仅留出 1px 缝隙；鼠标经过两张卡片之间的 12px 间隙时，左右两侧的相邻边框会被同时点亮，视觉连贯性极强。

<a id="effect-043"></a>
#### 43. 毛玻璃悬浮提示气泡 (Glassmorphic Floating Tooltip)

**视觉参考图**（网页原有缩略图）

![Social Icons with Hover Tooltip Built with pure **HTML & CSS ...](<UI设计效果术语手册_图片/a3951edc9a23e8239e92.jpg>)
![20+ CSS Tooltips: Free Code Snippets & Examples](<UI设计效果术语手册_图片/f381af1f0440e9462494.png>)
![Make Your Website Look Premium with This Floating Menu UI ...](<UI设计效果术语手册_图片/ef793e5a23107ddf8433.jpg>)
![Glass Tooltip for React | Glassy UI](<UI设计效果术语手册_图片/1456fde347e36cb63fd1.jpg>)
![Glassmorphism tooltip PSD, High Quality Free PSD Templates for ...](<UI设计效果术语手册_图片/53dfe250230945584e97.jpg>)
![JUNGHERZ/GlassKit: A modern glassmorphism CSS ... - GitHub](<UI设计效果术语手册_图片/b8c8ce909c553b617431.jpg>)
![34 CSS Floating Buttons — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/1857db9346ac43dc7e83.jpg>)
![2,411 Arrow Glassmorphism Royalty-Free Images, Stock Photos ...](<UI设计效果术语手册_图片/4ddd0137f34adf3a1333.jpg>)

- 术语说明：工具栏图标、数据图表节点或截断文本的轻量化辅助说明气泡。结合高模糊度磨砂背景、微弱高光描边与极短的弹簧上浮入场动效（scale(0.95) translateY(4px) -> scale(1) translateY(0)），在复杂画布上方提供清晰又不遮挡视线的解释层。
- 代码示例 (CSS)：

```css
.tooltip-trigger {
  position: relative;
}
.glass-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  white-space: nowrap;
  color: #f8fafc;
  background: rgba(24, 26, 34, 0.78);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  opacity: 0;
  pointer-events: none;
  transform: translateX(-50%) translateY(4px) scale(0.95);
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}
.tooltip-trigger:hover .glass-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}
```

- 代码效果解析：默认状态下提示框透明且下沉 4px 并禁用鼠标事件（pointer-events: none）；悬停触发器瞬间，气泡轻盈上浮并恢复 100% 尺寸，磨砂材质使底层界面轮廓隐约可辨。

<a id="effect-044"></a>
#### 44. 弹簧物理阻尼切换开关 (Spring Physics Toggle Switch)

**视觉参考图**（网页原有缩略图）

![Popmotion Spring Toggle Switch — Spring vs Ease Comparison ...](<UI设计效果术语手册_图片/bc21920cd8a2f5de50e1.jpg>)
![Skeuomorphic Bouncing Toggle Switch! A realistic UI animation ...](<UI设计效果术语手册_图片/aa0cb69a0da311c48b37.jpg>)
![47 CSS Toggle Switches — Free Live Demos | CodeFronts](<UI设计效果术语手册_图片/2b3100f94d4a1f2d605a.jpg>)
![Animated Toggle Switch | Figma](<UI设计效果术语手册_图片/f827f3b757940a2382b0.jpg>)
![Toggle Animation by SapientArtist ☀️ on Dribbble](<UI设计效果术语手册_图片/982da5b89012f767913d.jpg>)
![Toggle Button Animation: CSS Toggle Switch | Tweenyard](<UI设计效果术语手册_图片/0d5ad0db717ea2ae234b.jpg>)
![How To Animate A Toggle Switch | SVGator Tutorial](<UI设计效果术语手册_图片/2bf418d0b1b9a8ade02a.jpg>)
![The complete introduction to React spring](<UI设计效果术语手册_图片/cf4253780b4ffcf7c1c3.png>)

- 术语说明：设置面板与偏好配置中最常用的二元状态控件（On/Off）。在标准滑动圆钮基础上加入按压拉伸（Active Stretch）与微过冲回弹缓动（Spring Overshoot），点击瞬间圆钮先横向微微拉长再弹出归位，赋予数字开关真实机械拨杆的清脆触感。
- 代码示例 (HTML + CSS)：

```html
<label class="spring-switch">
  <input type="checkbox" />
  <span class="switch-track"></span>
</label>
```

```css
.spring-switch input { display: none; }
.switch-track {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 28px;
  border-radius: 999px;
  background: #334155;
  cursor: pointer;
  transition: background 0.3s ease;
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.2s ease;
}
.spring-switch:active .switch-track::after {
  width: 27px; /* 按下瞬间圆钮横向微拉伸，模拟物理形变 */
}
.spring-switch input:checked + .switch-track {
  background: #3b82f6;
}
.spring-switch input:checked + .switch-track::after {
  transform: translateX(20px);
}
```

- 代码效果解析：纯 CSS <input type="checkbox"> 驱动无需任何脚本；用户按下鼠标尚未松开时，白色圆钮横向拉伸 5px 蓄力，松手切换瞬间伴随弹性回弹跃迁至右侧轨道，轨道底色同步转为亮蓝。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 3D 空间双面翻转卡片 | preserve-3d + backface-visibility | 记忆闪卡、会员卡正反面、快速详情预览 | 触发容器需套在静止外层 .flip-scene 上，避免翻转途中鼠标脱离触发器导致鬼畜抖动 |
| 邻近光感网格边框 | 外层光源背景 + 内层 1px 遮罩边距 | 暗黑模式特性矩阵、定价方案对比网格 | 鼠标监听事件建议挂载在公共父容器上，减少事件监听器数量 |
| 毛玻璃悬浮提示气泡 | backdrop-filter: blur() + scale 入场 | 图标工具栏、快捷键提示、截断文本全称 | 必须设置 pointer-events: none，防止气泡遮挡相邻按钮的悬停触发 |
| 弹簧物理切换开关 | :active 宽度拉伸 + 过冲贝塞尔曲线 | 系统偏好设置、功能开关、暗黑模式切换 | 需保留原生 <input type="checkbox"> 语义以支持键盘 Space 键无障碍切换 |

### 第 12 组：效果 45–48

<a id="effect-045"></a>
#### 45. 扇形叠层牌组轮播 (Fanning Stacked Card Deck)

**视觉参考图**（网页原有缩略图）

![Stacked Card Animation | Figma](<UI设计效果术语手册_图片/57adac8f03e4f5f2ad7e.jpg>)
![Infinite Card Swipe Animation | Figma](<UI设计效果术语手册_图片/cf3d9e140b97edef118a.jpg>)
![Stacked Cards - Looping Cards - SwiftUI - YouTube](<UI设计效果术语手册_图片/e1b855c4547e439acaa0.jpg>)
![Cards Stack Slider Template | Swiper Studio](<UI设计效果术语手册_图片/6d700ba1a225a7f26040.jpg>)
![\[SwiftUI\] Swipeable Card Stack](<UI设计效果术语手册_图片/1b9c1a78921c2ef01f6a.png>)
![Swipeable Card Stack by Abdelaziz Mostafa | Dribbble](<UI设计效果术语手册_图片/2a9d50e00a433fe2e724.jpg>)
![cardstack · GitHub Topics · GitHub](<UI设计效果术语手册_图片/1aacc11bc9ce810959b3.jpg>)
![Card stack UI interaction by shivani goel on Dribbble](<UI设计效果术语手册_图片/1515e222d2290b447b98.jpg>)

- 术语说明：常见于新手引导卡（Onboarding）、每日灵感推荐或数字资产卡包。多张卡片沿 Z 轴重叠摆放，后方卡片依次向右或向上偏移、缩小并微弱旋转，呈现如扑克牌扇形展开的立体层次；点击或滑动顶层卡片时，卡牌向侧边飞出，后方卡牌顺势补位升起。
- 代码示例 (CSS)：

```css
.card-deck {
  position: relative;
  width: 260px;
  height: 340px;
}
.deck-item {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
}
.deck-item[data-layer="0"] { z-index: 3; transform: translate(0, 0) rotate(0deg); }
.deck-item[data-layer="1"] { z-index: 2; transform: translate(18px, 8px) rotate(4deg) scale(0.95); opacity: 0.85; }
.deck-item[data-layer="2"] { z-index: 1; transform: translate(34px, 16px) rotate(8deg) scale(0.90); opacity: 0.65; }
```

- 代码效果解析：通过 data-layer 控制每张卡片的层级、translate 偏移量与旋转倾角；交互切换时只需轮换属性索引，三张卡片便会自动沿弧线丝滑补位，在有限弹窗空间内营造丰富的物理叠层感。

<a id="effect-046"></a>
#### 46. 画框内图片平滑微放大 (Contained Image Hover Zoom)

**视觉参考图**（网页原有缩略图）

![The smooth hover-zoom every portfolio and online shop uses — in ...](<UI设计效果术语手册_图片/211a43b5dfa03fe6a31d.jpg>)
![20 CSS Image Hover Effects — Free Live Demos & Copy-Paste ...](<UI设计效果术语手册_图片/d7a7cbfb35545aa51fe1.jpg>)
![20 Tailwind CSS Image Hover Effects | CodeFronts](<UI设计效果术语手册_图片/a92d2bfe2883401ad004.jpg>)
![20 Tailwind CSS Image Hover Effects | CodeFronts](<UI设计效果术语手册_图片/09ecfaf9f08e43857f03.jpg>)
![CSS Image Zoom and Rotate Hover Effect — Complete Tutorial | by ...](<UI设计效果术语手册_图片/d3f7e2b296499384cd76.jpg>)
![CSS Image Zoom and Rotate Hover Effect — Complete Tutorial | by ...](<UI设计效果术语手册_图片/7fc791fb867e66043552.jpg>)
![5 Hover Effects You Can Create With Aspect Ratio And Framing In ...](<UI设计效果术语手册_图片/bd123552851ae9591c7f.jpg>)
![The smooth hover-zoom every portfolio and online shop uses — in ...](<UI设计效果术语手册_图片/1fbef35c7eb3ac059601.jpg>)

- 术语说明：电商商品卡片、文章封面图与设计作品集最经典的高级悬停反馈。外层画框固定尺寸并开启 overflow: hidden 与圆角裁切，鼠标悬停时内部图片以慢速平滑曲线放大 1.06 ~ 1.12 倍，画框外部尺寸保持绝对静止不挤压周边排版。
- 代码示例 (HTML + CSS)：

```html
<div class="media-frame">
  <img src="cover.jpg" alt="封面图" />
</div>
```

```css
.media-frame {
  width: 320px;
  height: 200px;
  border-radius: 16px;
  overflow: hidden;
  /* 解决部分浏览器圆角+transform放大瞬间溢出圆角的问题 */
  transform: translateZ(0);
}
.media-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}
.media-frame:hover img {
  transform: scale(1.08);
}
```

- 代码效果解析：外层 .media-frame 添加 transform: translateZ(0) 强制开启独立的合成层圆角裁剪，避免图片放大过渡期间四角短暂溢出的常见渲染瑕疵；0.55s 强减速曲线让画面推近显得沉稳克制。

<a id="effect-047"></a>
#### 47. 滚动吸顶收缩导航栏 (Shrinking Sticky Header)

**视觉参考图**（网页原有缩略图）

![CSS Shrinking Sticky Header, No JavaScript | Pure CSS](<UI设计效果术语手册_图片/3487eff12bcecf9569c6.jpg>)
![Make Your Divi Sticky Header Shrink When Scrolling](<UI设计效果术语手册_图片/20f0287efa56eb53d711.jpg>)
![Scroll-Driven Animations in CSS: No JavaScript Required](<UI设计效果术语手册_图片/7ff422d7be5999cb47d0.png>)
![Sticky Header That Shrinks on Scroll — Theory & Implementation ...](<UI设计效果术语手册_图片/e30eeca8ce1bc49aacb4.jpg>)
![Sticky Header | Imagely](<UI设计效果术语手册_图片/c040a9000de7502e1a31.jpg>)
![SwiftUI Tutorial – Scaling Header](<UI设计效果术语手册_图片/78240efb74fd601739ec.jpg>)
![Swap to sticky header on scroll within the same frame workaround ...](<UI设计效果术语手册_图片/b8b8aa668211ecb66d04.jpg>)
![Browse thousands of Shrinking Header images for design ...](<UI设计效果术语手册_图片/36a7810f96b63d49a4a3.jpg>)

- 术语说明：兼顾首屏品牌大气感与长页浏览阅读面积的自适应导航栏设计。页面位于顶部时导航栏拥有充裕的上下留白（如 80px 高度）且背景透明；一旦向下滚动超过阈值，导航栏自动收缩为紧凑高度（如 56px），同时浮现毛玻璃背景与底部分割线。
- 代码示例 (CSS + JS)：

```css
.site-header {
  position: sticky;
  top: 0;
  height: 80px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  z-index: 100;
}
.site-header.is-scrolled {
  height: 56px;
  background: rgba(15, 17, 26, 0.78);
  backdrop-filter: blur(12px);
  border-bottom-color: rgba(255, 255, 255, 0.08);
}
```

```javascript
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 40);
}, { passive: true });
```

- 代码效果解析：滚动超过 40px 后，导航栏垂直高度平滑收窄 24px，腾出更多垂直阅读视口；同步激活的半透明磨砂底色确保下方滚过的图文不会干扰导航文字识别。

<a id="effect-048"></a>
#### 48. 输入框聚焦柔光外环 (Focus Ring Ambient Glow)

**视觉参考图**（网页原有缩略图）

![Glowing Neon Infinity Loading Animation with HTML & CSS ...](<UI设计效果术语手册_图片/d75f36b81007bd8ca8b6.jpg>)
![20 CSS Neon Effects — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/521c686a49bf8c15577d.jpg>)
![Neon Pulse](<UI设计效果术语手册_图片/7c7718a9c9d957e2dd9b.jpg>)
![Neon Pulse — Free CSS Code & Live Demo | CodeFronts](<UI设计效果术语手册_图片/e4db2887fdb29eba7f5b.jpg>)
![CSS Neon Range Slider Glowing UI Pure HTML & CSS Modern ...](<UI设计效果术语手册_图片/d7c6675feb1d9c4c0c92.jpg>)
![Meet the Neon Orbit Loader — a futuristic loading animation built ...](<UI设计效果术语手册_图片/2a600ae46c54fddd9a9a.jpg>)
![Circuit Neon UI Kit — Neon HUD + UI Sounds by HappyToonsStudio](<UI设计效果术语手册_图片/bb09b290e664e0be6394.png>)
![Neon futuristic dashboard Vectors - Download Free High-Quality ...](<UI设计效果术语手册_图片/eb03f6d8e6192808fbae.jpg>)

- 术语说明：现代表单与 AI 对话输入框的核心激活态反馈（类似 Tailwind CSS ring 体系）。当用户点击输入框准备输入时，除了边框颜色高亮外，外部平滑扩散出一圈 3px ~ 4px 低透明度品牌色光环（box-shadow 零模糊扩展），在不触发布局抖动的前提下明确当前键盘焦点位置。
- 代码示例 (CSS)：

```css
.glow-input {
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  color: #f8fafc;
  background: #14161f;
  border: 1px solid rgba(255, 255, 255, 0.14);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.glow-input:focus {
  border-color: #6366f1;
  /* 第一层：3px 实体半透明光环；第二层：柔和环境扩散光晕 */
  box-shadow: 
    0 0 0 3px rgba(99, 102, 241, 0.25),
    0 0 20px rgba(99, 102, 241, 0.18);
}
```

- 代码效果解析：使用 box-shadow 替代加粗 border-width，保证输入框聚焦瞬间内部文字与周围表单元素完全不发生 1px 像素位移；双层阴影兼顾了无障碍高对比度边界与暗黑模式氛围感。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 扇形叠层牌组轮播 | 绝对定位 + 阶梯 translate/rotate/scale | 新手引导步骤卡、灵感推荐卡片组 | 后方层级卡片建议关闭点击事件，仅允许顶层卡片响应交互 |
| 画框内图片微放大 | 父级 overflow: hidden + scale(1.08) | 作品集封面、电商商品图、文章缩略图 | 父级添加 transform: translateZ(0) 可防止圆角在动画期间短暂失效 |
| 滚动吸顶收缩导航 | position: sticky + 滚动高度阈值切换 | 官网顶部导航、文档站目录顶栏 | 过渡时长宜控制在 0.25s ~ 0.3s，过慢会让人感觉页面响应迟钝 |
| 输入框聚焦柔光环 | 双层 box-shadow (spread + blur) | AI 提示词输入框、全局搜索框、表单控件 | 保留 outline: none 的同时必须提供高对比度聚焦光环以满足无障碍规范 |

### 第 13 组：效果 49–52

<a id="effect-049"></a>
#### 49. 空状态悬浮呼吸插画 (Floating Empty State Illustration)

**视觉参考图**（网页原有缩略图）

![Empty States Illustrations-IP空状态 | Figma](<UI设计效果术语手册_图片/9de5908091212e31e289.jpg>)
![Empty State Animations by Mobiquity Design on Dribbble](<UI设计效果术语手册_图片/3068e61e0f71ce5088e3.png>)
![Empty State Illustrations Freebies | Figma](<UI设计效果术语手册_图片/327d7736f63ad21293e0.jpg>)
![Empty state ui Images - Free Download on Magnific (formerly Freepik)](<UI设计效果术语手册_图片/59a09649e6b4ed79f502.jpg>)
![Empty state ui design Vectors - Download Free High-Quality Vectors ...](<UI设计效果术语手册_图片/8650c5396894df73e761.jpg>)
![Empty State Illustrations | Figma](<UI设计效果术语手册_图片/2bd9ee908a8b1719a1b3.png>)
![Empty States | Aceternity UI Blocks](<UI设计效果术语手册_图片/c270ba7377558a5ce84e.jpg>)
![Empty State illustration by Iftikhar Shaikh for Inara Studio on Dribbble](<UI设计效果术语手册_图片/7ab28610a73985693b51.jpg>)

- 术语说明：首次使用无历史记录、搜索无匹配结果或收件箱清空时的情感化界面设计。通过让中心插画或图标以极轻柔的幅度上下失重漂浮，配合底部同步呼吸缩放的地面投影，消除纯静态文字带来的挫败感与冷清感。
- 代码示例 (HTML + CSS)：

```html
<div class="empty-stage">
  <div class="empty-icon">📦</div>
  <div class="empty-shadow"></div>
</div>
```

```css
.empty-stage {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.empty-icon {
  font-size: 48px;
  animation: gentleFloat 3s ease-in-out infinite;
}
.empty-shadow {
  width: 36px;
  height: 6px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.35);
  filter: blur(2px);
  animation: shadowPulse 3s ease-in-out infinite;
}
@keyframes gentleFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
@keyframes shadowPulse {
  0%, 100% { transform: scale(1); opacity: 0.45; }
  50% { transform: scale(0.75); opacity: 0.2; }
}
```

- 代码效果解析：图标上浮至最高点时，底部椭圆投影同步缩小变淡，严格遵循真实物理光学规律，赋予二维空状态页面温润细腻的空间立体呼吸感。

<a id="effect-050"></a>
#### 50. 锥形渐变旋转加载环 (Conic Gradient Spinning Loader)

**视觉参考图**（网页原有缩略图）

![CSS Spinning Ring Loader — Free CSS Code & Live Demo ...](<UI设计效果术语手册_图片/6a427c74b518c85e8b3e.jpg>)
![The Spinning Circle That Keeps You Sane (Or Drives You Crazy ...](<UI设计效果术语手册_图片/9180c7c7b0704bc1d41b.jpg>)
![CSS Gradient Conic Spinner — Free CSS Code & Live Demo ...](<UI设计效果术语手册_图片/fe75483b856b9463b461.jpg>)
![25 CSS Spinners — Free Pure-CSS Loading Spinners & Code ...](<UI设计效果术语手册_图片/0ca3d69e1feb07343d65.jpg>)
![AI Loading Animations CSS - CodeShack](<UI设计效果术语手册_图片/f8217e48c2d859053f3a.png>)
![A loading spinner with pure CSS conic-gradient paints the colors, a ...](<UI设计效果术语手册_图片/5b66dacde114c9cc6b4e.jpg>)
![When loading looks this good, you don't mind waiting A creative ...](<UI设计效果术语手册_图片/abd69e8faa659a35333b.jpg>)
![A loading spinner with pure CSS conic-gradient paints the colors, a ...](<UI设计效果术语手册_图片/560959cfa070ba4d32f0.jpg>)

- 术语说明：替代单色半圆弧旋转菊花图的现代加载指示器。利用 CSS conic-gradient（锥形渐变）从完全透明平滑过渡到高饱和品牌色，再配合 mask 径向遮罩挖空圆心，形成带有彗星拖尾光晕的流畅旋转光环。
- 代码示例 (CSS)：

```css
.conic-spinner {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 15%, #38bdf8 75%, #818cf8 100%);
  /* 挖空中心区域，保留 4px 圆环厚度 */
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 0);
  animation: spinRing 0.9s linear infinite;
}
@keyframes spinRing {
  to { transform: rotate(360deg); }
}
```

- 代码效果解析：纯单标签 div 实现，无需额外伪元素或 SVG；彗星头部色彩饱满明亮、尾部自然隐入背景，在深色界面与按钮内部加载态中表现尤为精致。

<a id="effect-051"></a>
#### 51. 多态变形操作按钮 (Stateful Morphing Action Button)

**视觉参考图**（网页原有缩略图）

![Free Animated Checkmark with Confetti Animation by Nattu Adnan ...](<UI设计效果术语手册_图片/77f407986002b72dd00e.png>)
![Free Green Gradient Success Checkmark with Confetti Celebration ...](<UI设计效果术语手册_图片/7a70395a726851cc58c8.jpg>)
![Payment Successful Confetti | Webflow Components](<UI设计效果术语手册_图片/e55b65564a41fd01002f.jpg>)
![18+ Confetti Components for React & Tailwind | 21st](<UI设计效果术语手册_图片/50039c441a169f7ffb4c.png>)
![10+ React Buttons](<UI设计效果术语手册_图片/16220efaa2cfe6b16a7a.jpg>)
![Successful loading check with confetti \[Lottie File\] by Mie Nakae on ...](<UI设计效果术语手册_图片/070f5e29da0d4cdee439.jpg>)
![Successful Check Confetti Animation - Download GIF, Lottie JSON ...](<UI设计效果术语手册_图片/4ce5aa6b6328e1d75ae2.jpg>)
![Successful loading check with confetti \[Lottie File\] by Mie Nakae on ...](<UI设计效果术语手册_图片/1c66ea7878ffd683d99e.jpg>)

- 术语说明：表单保存、文件上传或支付提交按钮的一体化状态演进模式。点击瞬间按钮宽度向中心收拢为正圆形加载态，接口返回成功后平滑舒展并切换为翠绿色对勾完成态，全流程在按钮原地闭环完成，避免额外弹窗打断操作流。
- 代码示例 (CSS)：

```css
.morph-action-btn {
  width: 160px;
  height: 44px;
  border-radius: 12px;
  background: #3b82f6;
  color: #fff;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
/* 加载中：收拢为正圆胶囊 */
.morph-action-btn.is-loading {
  width: 44px;
  border-radius: 50%;
  background: #1e293b;
  pointer-events: none;
}
/* 完成态：舒展为成功绿 */
.morph-action-btn.is-success {
  width: 140px;
  border-radius: 999px;
  background: #10b981;
}
```

- 代码效果解析：借助弹性贝塞尔曲线 cubic-bezier(0.34, 1.56, 0.64, 1)，按钮在“常规 → 圆形加载 → 绿色确认”三态切换间具备 Q 弹的物理收缩与舒展张力，同时锁定 pointer-events: none 天然防止重复提交。

<a id="effect-052"></a>
#### 52. 流体波浪水位进度条 (Fluid Wave Liquid Progress)

**视觉参考图**（网页原有缩略图）

![Animated Wave Progress Bar | HTML CSS JS - YouTube](<UI设计效果术语手册_图片/d82a185df534ed70e606.jpg>)
![Liquid Progress Bar Animation with Neumorphic Glow | HTML, CSS ...](<UI设计效果术语手册_图片/59171531b5b165072cbc.jpg>)
![Loading Bar Wave Water Loading Bar Stock Footage Video (100 ...](<UI设计效果术语手册_图片/16299c2c07e2f688f687.jpg>)
![Liquid Progress Indicator With JavaScript And Canvas - fluid-meter ...](<UI设计效果术语手册_图片/8783ca8ba092c4f2909f.jpg>)
![22 CSS Progress Bars — Copy Paste Code | CodeFronts](<UI设计效果术语手册_图片/fac03427f5f441fc8739.jpg>)
![Animated Liquid Progress Bar Dynamic Water Stock Footage Video ...](<UI设计效果术语手册_图片/6ffae7430abd728b1134.jpg>)
![Complex Animations in Flutter: Creating a Dynamic Circular Water ...](<UI设计效果术语手册_图片/49ca60771c9eb12e3160.jpg>)
![40+ CSS Progress Bars: Free Code Snippets & Examples](<UI设计效果术语手册_图片/3b7d85d8ac605f2c4a76.jpg>)

- 术语说明：常见于云盘存储空间配额、电池电量监测、健康饮水目标及文件上传大屏组件。在圆形或胶囊容器中，利用超大圆角矩形（border-radius: 42%）持续自转并随进度百分比抬升垂直高度，低成本模拟出水波晃动上升的拟物动态。
- 代码示例 (HTML + CSS)：

```html
<div class="liquid-orb" style="--level: 65%;">
  <span class="liquid-label">65%</span>
</div>
```

```css
.liquid-orb {
  position: relative;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #0f172a;
  border: 2px solid rgba(56, 189, 248, 0.4);
  overflow: hidden;
  display: grid;
  place-items: center;
}
.liquid-orb::before {
  content: "";
  position: absolute;
  width: 200%;
  height: 200%;
  top: calc(100% - var(--level));
  left: -50%;
  background: linear-gradient(180deg, #38bdf8, #2563eb);
  border-radius: 42%;
  animation: waveSpin 4.5s linear infinite;
  transition: top 0.6s ease;
}
.liquid-label {
  position: relative;
  z-index: 1;
  font-weight: 700;
  color: #fff;
}
@keyframes waveSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

- 代码效果解析：一个略微不规则的圆角正方形（border-radius: 42%）在圆形视窗底部匀速旋转，其边缘弧度起伏恰好形成自然起伏的蓝色波浪水面；修改 --level 变量即可平滑驱动水位升降。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 空状态悬浮呼吸插画 | 异步 translateY + 底部投影缩放 | 无搜索结果页、空文件夹、首次引导提示 | 动画周期宜放缓至 3s ~ 4s，保持克制宁静的陪伴感 |
| 锥形渐变旋转加载环 | conic-gradient + radial-gradient 遮罩 | 局部数据刷新、卡片内加载状态、同步按钮 | 比传统 border-top 旋转单色环更具现代光影层次 |
| 多态变形操作按钮 | 宽高 transition + 状态类名切换 | 表单提交、支付确认、云端保存按钮 | 加载态务必禁用点击事件，防止网络抖动导致重复请求 |
| 流体波浪水位进度 | 超大圆角矩形旋转 + overflow: hidden | 存储空间占用、下载进度球、电量/电量目标卡 | 中心百分比数字需设置 z-index: 1 及文字阴影以保证水波穿过时的可读性 |

### 第 14 组：效果 53–56

<a id="effect-053"></a>
#### 53. 胶囊形轮播分页指示点 (Morphing Pill Pagination Dots)

**视觉参考图**（网页原有缩略图）

![Page Control UI: Definition, Features, & Design Styles – Baymard](<UI设计效果术语手册_图片/a2b1ff39e571334b9ad1.jpg>)
![Morphing Page Dots | Community Components | 21st](<UI设计效果术语手册_图片/b62eb81f4e56b8562a9d.jpg>)
![Dot Pagination Carousel — Free HTML CSS JS Slide Carousel ...](<UI设计效果术语手册_图片/20be505433e9e917f6bd.jpg>)
![Browse thousands of Carousel Pagination images for design ...](<UI设计效果术语手册_图片/cf7cc2ff74f6216f247e.png>)
![Carousel indicator by Redigma on Dribbble](<UI设计效果术语手册_图片/ca92807d8c3c006d321f.png>)
![Carousel indicator by Redigma on Dribbble](<UI设计效果术语手册_图片/b911f07c1ff3e73b94d6.png>)
![Page Indicator Exploration by Oleg Frolov on Dribbble](<UI设计效果术语手册_图片/eb4ccdc83f5337a89808.jpg>)
![Page Control UI: Definition, Features, & Design Styles – Baymard](<UI设计效果术语手册_图片/9421eedaca1e57c0e73f.jpg>)

- 术语说明：图片轮播（Carousel）与新手引导页（Onboarding）底部的现代化分页指示器。区别于仅靠颜色区分的等大圆点，当前激活项会沿水平轴线平滑拉伸为一颗长条胶囊（Pill），非激活项则保持紧凑圆点，显著强化“当前页码焦点”与“滑动方向预期”。
- 代码示例 (CSS)：

```css
.pagination-dots {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.page-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: width 0.35s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.3s ease;
}
.page-dot.active {
  width: 26px;
  background: #38bdf8;
}
```

- 代码效果解析：切换索引时，原激活胶囊平滑收缩回 8px 暗灰圆点，目标圆点同步横向拉伸为 26px 亮蓝胶囊，两者在 Flexbox 布局中自动挤压让位，呈现出极佳的橡皮筋弹性连贯感。

<a id="effect-054"></a>
#### 54. 可展开折叠面包屑路径 (Collapsible Breadcrumb Trail)

**视觉参考图**（网页原有缩略图）

![Navigation UX Design: Types & Best Practices | by Design Studio UI ...](<UI设计效果术语手册_图片/3cc82fc92542951c5f81.jpg>)
![Blazor Breadcrumb component | Telerik UI for Blazor](<UI设计效果术语手册_图片/e276a511556ab8db2833.png>)
![39 CSS Breadcrumbs — Free Live Demos | CodeFronts](<UI设计效果术语手册_图片/341e3cd35f35459809ea.jpg>)
![Breadcrumb Navigation: Do You Really Need It? | Design Shack](<UI设计效果术语手册_图片/b47234c984e7583e638b.jpg>)
![BOOTSTRAP 4 BREADCRUMB NAVIGATION](<UI设计效果术语手册_图片/7cebbbf1c963568160e1.jpg>)
![Breadcrumbs Prototype | Figma](<UI设计效果术语手册_图片/f3e974a1b14a808042af.jpg>)
![Breadcrumbs UI design when they help and when they hurt real UX ...](<UI设计效果术语手册_图片/ddd1f421dd1ab147adf3.jpg>)
![Breadcrumb Navigation / Tabs by Kevin Dukkon on Dribbble](<UI设计效果术语手册_图片/0928459097ac5cdffbe2.jpg>)

- 术语说明：深层文件夹目录、知识库树状文档及复杂后台管理系统的空间自适应路径导航。当层级超过 4 级时，中间层级自动收拢为一枚省略号胶囊按钮（…），避免长路径换行破坏顶栏高度；点击省略号后平滑展开完整路径层级。
- 代码示例 (HTML + CSS)：

```html
<nav class="breadcrumb">
  <a href="#">工作台</a>
  <span>/</span>
  <button class="crumb-ellipsis" onclick="this.parentElement.classList.add('expanded')">…</button>
  <span class="crumb-hidden"><a href="#">设计系统</a> / <a href="#">组件规范</a> /</span>
  <span class="crumb-current">按钮动效</span>
</nav>
```

```css
.breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #94a3b8;
}
.crumb-ellipsis {
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
  border: none;
  cursor: pointer;
}
.crumb-hidden { display: none; }
.breadcrumb.expanded .crumb-ellipsis { display: none; }
.breadcrumb.expanded .crumb-hidden { display: inline-flex; gap: 8px; animation: fadeIn 0.25s ease; }
.crumb-current { color: #f8fafc; font-weight: 600; }
```

- 代码效果解析：常态下仅保留“根目录 / … / 当前页”三段核心视觉锚点，点击 … 徽标瞬间切换为完整路径并伴随轻柔淡入，兼顾窄屏紧凑度与深层路径溯源需求。

<a id="effect-055"></a>
#### 55. 步骤条流动进度连线 (Animated Stepper Connector Line)

**视觉参考图**（网页原有缩略图）

![\[ProgressStepper\] - indicate progress between (long-running) steps ...](<UI设计效果术语手册_图片/a41d7ee2a259cada79b9.jpg>)
![Stepper UI Design using HTML CSS JavaScript Clean. Responsive ...](<UI设计效果术语手册_图片/fffd28aef39ebbdd5a97.jpg>)
![12 CSS Steppers — Free Live Demos & Code | CodeFronts](<UI设计效果术语手册_图片/db7ccc48b81de488eaf4.jpg>)
![Stepper Component – Visual Progress Tracker by fajari bagas on ...](<UI设计效果术语手册_图片/937293895bcdb173dc33.jpg>)
![12 CSS Steppers — Free Live Demos & Code | CodeFronts](<UI设计效果术语手册_图片/27bce91bafb74dd8d522.jpg>)
![Progress Stepper with Count by Amy Chang on Dribbble](<UI设计效果术语手册_图片/7b652891c25b8072c179.png>)
![Progress Bar ( Stepper ) UI Design by Himanshu kandpal on Dribbble](<UI设计效果术语手册_图片/21e536131fc00cb58799.jpg>)
![Types of progress bars - AUTHOR: @giglio_designs Brought to you ...](<UI设计效果术语手册_图片/b490269446c197cc6550.jpg>)

- 术语说明：多步骤注册向导、订单追踪及自动化工作流节点（Workflow）的状态流转视觉语言。相邻圆形节点之间铺设双层轨道：底层为暗灰静态背景线，顶层为品牌色高亮进度线，完成当前步骤时高亮线自左向右平滑注满并点亮下一节点。
- 代码示例 (CSS)：

```css
.step-connector {
  position: relative;
  flex: 1;
  height: 3px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  overflow: hidden;
}
.step-connector::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #3b82f6, #10b981);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.step-connector.completed::after {
  transform: scaleX(1);
}
```

- 代码效果解析：利用 GPU 加速的 scaleX(0 -> 1) 从左侧端点向右推进色彩填充，当进度条抵达右端瞬间配合下一节点圆环变色，形成清晰连贯的“水流注满管道”引导体验。

<a id="effect-056"></a>
#### 56. 磨砂悬浮胶囊导航岛 (Floating Glass Pill Navbar)

**视觉参考图**（网页原有缩略图）

![Floating navigation | Figma](<UI设计效果术语手册_图片/007289715ac2dd58c316.jpg>)
![Glassmorphism Bottom Navigation Bar – Mobile Tab Bar UI Kit by ...](<UI设计效果术语手册_图片/36cceded7cdc916cba29.jpg>)
![Medium: Building a Liquid Glass Floating Bottom Nav for iOS 26 and ...](<UI设计效果术语手册_图片/5ef2142230c8b810485a.jpg>)
![Glassmorphic Bottom Navigation in Jetpack Compose](<UI设计效果术语手册_图片/a181e5ce7a76fdf309ba.jpg>)
![Exploring different ways to design mobile bottom navigation From ...](<UI设计效果术语手册_图片/6aaf1e134e39ba1029a4.jpg>)
![Glassmorphism Bottom Bar Animation -Mobile UI Concept by ...](<UI设计效果术语手册_图片/ec4847fb4ef2e2b6f16f.jpg>)
![From Glassmorphism to Curved Dock styles, bottom navigation sets ...](<UI设计效果术语手册_图片/4c3906d44967b621df05.jpg>)
![Navigation bar glassmorphism ui design | Premium PSD](<UI设计效果术语手册_图片/5d0ca3fa80a1f07fc131.jpg>)

- 术语说明：现代移动 App（如 iOS 液态玻璃底部栏）与全屏画布工具（如 Figma / Miro 底部工具坞）的高级悬浮导航形态。摒弃通栏贴边底栏，改用四周留白、圆角胶囊轮廓的半透明磨砂岛屿悬浮于视口底部，使底层画布内容在四周边缘自然流淌穿过。
- 代码示例 (CSS)：

```css
.floating-nav-island {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border-radius: 999px;
  background: rgba(20, 22, 30, 0.72);
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
  z-index: 200;
}
.nav-island-item {
  padding: 8px 16px;
  border-radius: 999px;
  color: #94a3b8;
  transition: all 0.2s ease;
}
.nav-island-item.active {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}
```

- 代码效果解析：导航岛通过 backdrop-filter: blur(16px) saturate(160%) 增强底层色彩饱和度，既避免了通栏底栏对画布面积的切割，又通过悬浮投影与内嵌激活胶囊保持极高的操作辨识度。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 胶囊形轮播指示点 | width 过渡 + 圆角矩形变形 | 欢迎引导页、Banner 轮播、教程卡片组 | 建议为每个指示点增加透明点击热区（padding），提升触控命中率 |
| 可展开折叠面包屑 | 条件显隐切换 + 省略号徽标 | 多级文件夹浏览、复杂后台子页面 | 移动端屏幕过窄时可进一步简化为仅显示“返回上一级”按钮 |
| 步骤条流动连线 | scaleX(0 -> 1) + transform-origin: left | 结账流程、入驻向导、流水线节点图 | 连线填充动画时长（约 0.4s）宜略早于下一节点的点亮动效 |
| 磨砂悬浮胶囊导航岛 | 居中固定定位 + blur + 饱和度增强 | 桌面端白板工具栏、现代移动 App 底部导航 | 底部需预留安全区距离（如 env(safe-area-inset-bottom)）防遮挡 |

### 第 15 组：效果 57–60

<a id="effect-057"></a>
#### 57. 音频波形跳动指示条 (Audio Waveform Equalizer Bars)

**视觉参考图**（网页原有缩略图）

![Instagram](<UI设计效果术语手册_图片/1086fee745f319c66564.jpg>)
![Sound Wave Animation - Download GIF, Lottie JSON for Mobile ...](<UI设计效果术语手册_图片/efa374eb4c44c96caca9.jpg>)
![Audio waveform ui element Vectors - Download Free High-Quality ...](<UI设计效果术语手册_图片/443e2cd57ac1c72e8235.jpg>)
![Animated Equalizer Images – Browse 11,692 Stock Photos, Vectors ...](<UI设计效果术语手册_图片/655bf51e714a3be61b8e.jpg>)
![Audio Wave Animation - Download GIF, Lottie JSON for Mobile ...](<UI设计效果术语手册_图片/9f7026aa2830c00cbd15.png>)
![The Equalizer That Actually Listens: A Web Audio Analyser Deep ...](<UI设计效果术语手册_图片/ccb3141a4f9d73328793.jpg>)
![Audio Equalizer Sound Wave Spectrum Progress Stock Footage ...](<UI设计效果术语手册_图片/0d028910b363b1613f44.jpg>)
![Futuristic Audio Waveform Interface Elements Modern Stock Vector ...](<UI设计效果术语手册_图片/9cc282364fee48fa89ac.jpg>)

- 术语说明：音乐播放器、语音输入录音弹窗（Voice Input）、播客列表及 AI 实时语音对话的经典动态声波反馈。通过多根垂直胶囊条错峰执行 scaleY 上下缩放关键帧，无需复杂音频采样即可模拟出富有律动的声音频谱效果。
- 代码示例 (HTML + CSS)：

```html
<div class="equalizer">
  <span style="--d: 0.1s"></span>
  <span style="--d: 0.3s"></span>
  <span style="--d: 0.0s"></span>
  <span style="--d: 0.4s"></span>
  <span style="--d: 0.2s"></span>
</div>
```

```css
.equalizer {
  display: inline-flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
}
.equalizer span {
  width: 3px;
  height: 100%;
  border-radius: 999px;
  background: #38bdf8;
  transform-origin: bottom center;
  animation: waveBounce 0.8s ease-in-out var(--d) infinite alternate;
}
@keyframes waveBounce {
  0% { transform: scaleY(0.25); }
  100% { transform: scaleY(1); }
}
```

- 代码效果解析：利用 GPU 加速的 scaleY 替代修改 height，并通过内联变量 --d 为每根音柱注入错落延迟，使 5 根细条呈现出高低起伏、实时收音的鲜活声波节奏。

<a id="effect-058"></a>
#### 58. 点阵网格无限画布背景 (Infinite Dot Grid Canvas Background)

**视觉参考图**（网页原有缩略图）

![Grid & Dot Background Patterns for Tailwind | Aceternity UI](<UI设计效果术语手册_图片/c436fcde273b08206eba.jpg>)
![Ui dots Vectors - Download Free High-Quality Vectors | Magnific ...](<UI设计效果术语手册_图片/9cb73e899a01eac41195.jpg>)
![Modern Dot Grid — Free Component for Framer](<UI设计效果术语手册_图片/a8b93f5b8042b834f56a.png>)
![Modern dot grid Images - Free Download on Magnific (formerly ...](<UI设计效果术语手册_图片/4a75e39d89856690c555.jpg>)
![VR HUD futuristic grid interface with line and dot patterns ...](<UI设计效果术语手册_图片/c5179fcb980b9f5dad42.jpg>)
![Modern dot grid Images - Free Download on Magnific (formerly ...](<UI设计效果术语手册_图片/6e02f29860ae7c3b0ef8.jpg>)
![190+ CSS Grid Examples: Free Code Snippets for Layout Architecture](<UI设计效果术语手册_图片/9f9c73b8663f4dbabac9.png>)
![Background grids, from paper to display | by Taras Brizitsky | UX ...](<UI设计效果术语手册_图片/1bb907e599dedf3544cd.png>)

- 术语说明：可视化节点编辑器（如 ComfyUI、Coze 工作流）、无限白板画布及低代码设计工具的标志性空间坐标系背景。使用纯 CSS radial-gradient 重复平铺微小圆点，并配合边缘径向渐隐遮罩，在提供精准对齐参考的同时保持画布纯净低干扰。
- 代码示例 (CSS)：

```css
.dot-canvas {
  width: 100%;
  height: 360px;
  background-color: #0b0d13;
  background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px);
  background-size: 20px 20px;
  /* 四周边缘渐隐，避免点阵在容器边框处生硬截断 */
  -webkit-mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 60%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 60%, transparent 100%);
}
```

- 代码效果解析：每隔 20px 自动绘制一颗 1px 微光圆点，无需加载任何 SVG 或 PNG 背景贴图；容器缩放或平移时只需同步调整 background-size 与 background-position，即可实现无损矢量级无限画布视觉。

<a id="effect-059"></a>
#### 59. 悬浮画中画迷你窗口 (Floating Picture-in-Picture Mini Player)

**视觉参考图**（网页原有缩略图）

![Android Picture-in-Picture: Floating Video Window UI by Johnrick ...](<UI设计效果术语手册_图片/3031c7db06f5936afb53.jpg>)
![Android Picture-in-Picture: Floating Video Window UI by Johnrick ...](<UI设计效果术语手册_图片/03b38632f7dd85119587.jpg>)
![Picture-in-Picture Floating Player by Parisa ui on Dribbble](<UI设计效果术语手册_图片/55e9811ee93dcb76e2ee.jpg>)
![Picture in Picture - Floating player - Chrome Web Store](<UI设计效果术语手册_图片/0bb8f8b183c210600ecd.jpg>)
![Picture-in-Picture Floating Player #ui #uidesign #iphone #menu](<UI设计效果术语手册_图片/819d87ed2bdc6da3f7eb.jpg>)
![Picture in Picture - floating video player - Chrome Web Store](<UI设计效果术语手册_图片/fe008b14dc61bb33cf83.jpg>)
![Android Picture-in-Picture: Floating Video Window UI by Johnrick ...](<UI设计效果术语手册_图片/a5f51e613ac5b0720720.jpg>)
![Picture in Picture - Floating player - Chrome Web Store](<UI设计效果术语手册_图片/6bd645a57e3b34c55179.jpg>)

- 术语说明：视频会议、直播伴侣、在线课程及后台下载监控卡片的跨页面常驻悬浮模式。小窗以高优先级层级（z-index）悬浮于主工作区角落，配备重度环境投影与顶层半透明悬停控制栏，鼠标移入时才浮现播放/关闭按钮，日常保持纯净画面。
- 代码示例 (CSS)：

```css
.pip-window {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 280px;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  background: #090a0f;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
  z-index: 900;
}
.pip-controls {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent 60%);
  opacity: 0;
  transition: opacity 0.2s ease;
}
.pip-window:hover .pip-controls {
  opacity: 1;
}
```

- 代码效果解析：小窗严格锁定 16 / 9 黄金比例并辅以 1px 微光描边，确保在暗色界面上也能与底层窗口清晰分离；控制栏仅在悬停时渐显，兼顾画面沉浸感与快捷操控。

<a id="effect-060"></a>
#### 60. 双向扫光链接下划线 (Directional Sweep Link Underline)

**视觉参考图**（网页原有缩略图）

![How to Draw Underline Link Hover Effect | HTML & CSS - YouTube](<UI设计效果术语手册_图片/782e7308d7a627c8a16b.jpg>)
![26 CSS Link Effects — Live Demos & Code | CodeFronts](<UI设计效果术语手册_图片/68264358a56922a132f3.jpg>)
![Underline CSS transition effect - Design Lab Themes](<UI设计效果术语手册_图片/71e43f50731223cea69a.png>)
![The underline that sweeps on hover Every clean nav bar uses this ...](<UI设计效果术语手册_图片/26f592d27784e8fe2207.jpg>)
![26 CSS Link Effects — Live Demos & Code | CodeFronts](<UI设计效果术语手册_图片/279418d5b703cdc25c1a.jpg>)
![26 CSS Link Effects — Live Demos & Code | CodeFronts](<UI设计效果术语手册_图片/c16225e7adc451644444.jpg>)
![Magnetic Cursor Tail Effect Using HTML CSS & JavaScript | Full ...](<UI设计效果术语手册_图片/980e047afd669a25d3ed.jpg>)
![Links & Hover Effects – 8 Free CSS Sets Plus 32 Community ...](<UI设计效果术语手册_图片/0a39b89ae035ff66acb3.jpg>)

- 术语说明：导航菜单文字、文章内联参考链接及页脚跳转项的精致悬停反馈。区别于静态出现或瞬间变色的 text-decoration: underline，鼠标移入时下划线从左侧端点向右平滑铺开，移出时则向右端收起消失，形成具有方向流动感的丝滑笔画。
- 代码示例 (CSS)：

```css
.sweep-link {
  position: relative;
  display: inline-block;
  color: #e2e8f0;
  text-decoration: none;
  padding-bottom: 2px;
}
.sweep-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1.5px;
  background: #38bdf8;
  transform: scaleX(0);
  transform-origin: right center;
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
}
.sweep-link:hover::after {
  transform: scaleX(1);
  transform-origin: left center;
}
```

- 代码效果解析：通过巧妙切换常态（transform-origin: right）与悬停态（transform-origin: left）的变换基点，实现了“左进右出”的单向扫光轨迹，让极简文字链接瞬间具备高级编辑排版质感。

#### 本期扩充效果速查对比

| 效果名称 | 核心实现技术 | 适用组件 / 场景 | 性能与体验提示 |
| --- | --- | --- | --- |
| 音频波形跳动指示条 | 多柱 scaleY + 错峰 animation-delay | 语音识别录音状态、正在播放列表项 | 静止或暂停态建议切换为低高度静态条，传达明确的暂停状态 |
| 点阵网格无限画布 | radial-gradient 平铺 + 径向 mask-image | 工作流画布、思维导图、可视化编排器 | 点阵透明度宜控制在 0.12 ~ 0.18 之间，避免喧宾夺主干扰节点连线 |
| 悬浮画中画迷你窗口 | aspect-ratio: 16/9 + 悬停控制遮罩 | 视频教程小窗、实时预览窗口、会议悬浮窗 | 桌面端可配合 pointerdown/move 增加四角吸附拖拽能力 |
| 双向扫光链接下划线 | scaleX + 动态切换 transform-origin | 顶部导航文本项、文章正文引用链接 | 仅适用于单行短链接，多行折行文本建议改用原生 text-underline-offset |

## AI 提示词条目索引

以下关键词取自原条目名称；可代入上面的提示词模板。每项对应同编号的说明与参考图。

- [1. 毛玻璃拟态 (Glassmorphism)](#effect-001)：毛玻璃拟态 (Glassmorphism)
- [2. 便当盒网格布局 (Bento Grid)](#effect-002)：便当盒网格布局 (Bento Grid)
- [3. 新拟态 / 软界面 (Neumorphism / Soft UI)](#effect-003)：新拟态 / 软界面 (Neumorphism / Soft UI)
- [4. 弥散渐变 / 网格渐变 (Mesh Gradient)](#effect-004)：弥散渐变 / 网格渐变 (Mesh Gradient)
- [5. 渐变流光边框 (Glowing Gradient Border)](#effect-005)：渐变流光边框 (Glowing Gradient Border)
- [6. 骨架屏流光加载 (Skeleton Shimmer)](#effect-006)：骨架屏流光加载 (Skeleton Shimmer)
- [7. 胶片颗粒噪点质感 (Noise / Grain Texture)](#effect-007)：胶片颗粒噪点质感 (Noise / Grain Texture)
- [8. 磁吸交互按钮 (Magnetic Button)](#effect-008)：磁吸交互按钮 (Magnetic Button)
- [9. 流动渐变文字 (Kinetic Gradient Text)](#effect-009)：流动渐变文字 (Kinetic Gradient Text)
- [10. 聚光灯悬停卡片 (Spotlight Hover Card)](#effect-010)：聚光灯悬停卡片 (Spotlight Hover Card)
- [11. 3D 视差倾斜卡片 (3D Perspective Tilt Card)](#effect-011)：3D 视差倾斜卡片 (3D Perspective Tilt Card)
- [12. 桌面端原生亚克力 / 活力透视材质 (Native Acrylic & Vibrancy)](#effect-012)：桌面端原生亚克力 / 活力透视材质 (Native Acrylic & Vibrancy)
- [13. 灵动变形胶囊 (Dynamic Morphing Pill)](#effect-013)：灵动变形胶囊 (Dynamic Morphing Pill)
- [14. 滑动分段控制器 (Sliding Segmented Control)](#effect-014)：滑动分段控制器 (Sliding Segmented Control)
- [15. 浮动标签输入框 (Floating Label Input)](#effect-015)：浮动标签输入框 (Floating Label Input)
- [16. 材质水波纹点击反馈 (Material Ripple Effect)](#effect-016)：材质水波纹点击反馈 (Material Ripple Effect)
- [17. 纯 CSS 滚动驱动进度条 (Scroll-Driven Reading Progress Bar)](#effect-017)：纯 CSS 滚动驱动进度条 (Scroll-Driven Reading Progress Bar)
- [18. 脉冲呼吸状态指示点 (Pulsing Status Dot)](#effect-018)：脉冲呼吸状态指示点 (Pulsing Status Dot)
- [19. 数字滚动计数器 (Animated Number Counter)](#effect-019)：数字滚动计数器 (Animated Number Counter)
- [20. 无限循环无缝跑马灯 (Infinite Seamless Marquee)](#effect-020)：无限循环无缝跑马灯 (Infinite Seamless Marquee)
- [21. 平滑网格手风琴折叠 (Smooth Grid Accordion)](#effect-021)：平滑网格手风琴折叠 (Smooth Grid Accordion)
- [22. 多层视差滚动 (Multi-Layer Parallax Scroll)](#effect-022)：多层视差滚动 (Multi-Layer Parallax Scroll)
- [23. 列表边缘渐隐遮罩 (Scroll Edge Fade Mask)](#effect-023)：列表边缘渐隐遮罩 (Scroll Edge Fade Mask)
- [24. 极光发光分隔线 (Luminous Gradient Divider)](#effect-024)：极光发光分隔线 (Luminous Gradient Divider)
- [25. 景深堆叠通知卡片 (Stacked Toast Notifications)](#effect-025)：景深堆叠通知卡片 (Stacked Toast Notifications)
- [26. 命令面板焦点背板 (Command Palette Spotlight Backdrop)](#effect-026)：命令面板焦点背板 (Command Palette Spotlight Backdrop)
- [27. 汉堡菜单形变关闭图标 (Morphing Hamburger-to-X Icon)](#effect-027)：汉堡菜单形变关闭图标 (Morphing Hamburger-to-X Icon)
- [28. 礼花粒子爆发按钮 (Confetti Burst Celebration)](#effect-028)：礼花粒子爆发按钮 (Confetti Burst Celebration)
- [29. SVG 路径自绘打勾动效 (SVG Stroke Self-Drawing Checkmark)](#effect-029)：SVG 路径自绘打勾动效 (SVG Stroke Self-Drawing Checkmark)
- [30. 环形渐变进度仪表 (Circular Gradient Progress Ring)](#effect-030)：环形渐变进度仪表 (Circular Gradient Progress Ring)
- [31. 粘滞液态融合效果 (Gooey Metaball Effect)](#effect-031)：粘滞液态融合效果 (Gooey Metaball Effect)
- [32. 处理前后分屏对比滑块 (Before / After Split Comparison Slider)](#effect-032)：处理前后分屏对比滑块 (Before / After Split Comparison Slider)
- [33. 流式打字机与脉冲光标 (Typewriter Stream & Blinking Caret)](#effect-033)：流式打字机与脉冲光标 (Typewriter Stream & Blinking Caret)
- [34. 遮罩裁切上滑揭示 (Masked Line Reveal)](#effect-034)：遮罩裁切上滑揭示 (Masked Line Reveal)
- [35. 滚动逐行点亮阅读文本 (Scroll-Driven Text Scrub Highlight)](#effect-035)：滚动逐行点亮阅读文本 (Scroll-Driven Text Scrub Highlight)
- [36. 全息镭射金属箔质感 (Holographic Iridescent Foil)](#effect-036)：全息镭射金属箔质感 (Holographic Iridescent Foil)
- [37. 拖拽排序幽灵占位预览 (Drag-and-Drop Ghost Placeholder)](#effect-037)：拖拽排序幽灵占位预览 (Drag-and-Drop Ghost Placeholder)
- [38. 暗黑极简隐形滚动条 (Minimalist Overlay Scrollbar)](#effect-038)：暗黑极简隐形滚动条 (Minimalist Overlay Scrollbar)
- [39. 拟物微立体快捷键微标 (3D Keycap Shortcut Badge)](#effect-039)：拟物微立体快捷键微标 (3D Keycap Shortcut Badge)
- [40. 悬浮程序坞波形放大 (Floating Dock Wave Magnification)](#effect-040)：悬浮程序坞波形放大 (Floating Dock Wave Magnification)
- [41. 3D 空间双面翻转卡片 (3D Space Double-Sided Flip Card)](#effect-041)：3D 空间双面翻转卡片 (3D Space Double-Sided Flip Card)
- [42. 邻近光感网格边框 (Proximity Border Glow Grid)](#effect-042)：邻近光感网格边框 (Proximity Border Glow Grid)
- [43. 毛玻璃悬浮提示气泡 (Glassmorphic Floating Tooltip)](#effect-043)：毛玻璃悬浮提示气泡 (Glassmorphic Floating Tooltip)
- [44. 弹簧物理阻尼切换开关 (Spring Physics Toggle Switch)](#effect-044)：弹簧物理阻尼切换开关 (Spring Physics Toggle Switch)
- [45. 扇形叠层牌组轮播 (Fanning Stacked Card Deck)](#effect-045)：扇形叠层牌组轮播 (Fanning Stacked Card Deck)
- [46. 画框内图片平滑微放大 (Contained Image Hover Zoom)](#effect-046)：画框内图片平滑微放大 (Contained Image Hover Zoom)
- [47. 滚动吸顶收缩导航栏 (Shrinking Sticky Header)](#effect-047)：滚动吸顶收缩导航栏 (Shrinking Sticky Header)
- [48. 输入框聚焦柔光外环 (Focus Ring Ambient Glow)](#effect-048)：输入框聚焦柔光外环 (Focus Ring Ambient Glow)
- [49. 空状态悬浮呼吸插画 (Floating Empty State Illustration)](#effect-049)：空状态悬浮呼吸插画 (Floating Empty State Illustration)
- [50. 锥形渐变旋转加载环 (Conic Gradient Spinning Loader)](#effect-050)：锥形渐变旋转加载环 (Conic Gradient Spinning Loader)
- [51. 多态变形操作按钮 (Stateful Morphing Action Button)](#effect-051)：多态变形操作按钮 (Stateful Morphing Action Button)
- [52. 流体波浪水位进度条 (Fluid Wave Liquid Progress)](#effect-052)：流体波浪水位进度条 (Fluid Wave Liquid Progress)
- [53. 胶囊形轮播分页指示点 (Morphing Pill Pagination Dots)](#effect-053)：胶囊形轮播分页指示点 (Morphing Pill Pagination Dots)
- [54. 可展开折叠面包屑路径 (Collapsible Breadcrumb Trail)](#effect-054)：可展开折叠面包屑路径 (Collapsible Breadcrumb Trail)
- [55. 步骤条流动进度连线 (Animated Stepper Connector Line)](#effect-055)：步骤条流动进度连线 (Animated Stepper Connector Line)
- [56. 磨砂悬浮胶囊导航岛 (Floating Glass Pill Navbar)](#effect-056)：磨砂悬浮胶囊导航岛 (Floating Glass Pill Navbar)
- [57. 音频波形跳动指示条 (Audio Waveform Equalizer Bars)](#effect-057)：音频波形跳动指示条 (Audio Waveform Equalizer Bars)
- [58. 点阵网格无限画布背景 (Infinite Dot Grid Canvas Background)](#effect-058)：点阵网格无限画布背景 (Infinite Dot Grid Canvas Background)
- [59. 悬浮画中画迷你窗口 (Floating Picture-in-Picture Mini Player)](#effect-059)：悬浮画中画迷你窗口 (Floating Picture-in-Picture Mini Player)
- [60. 双向扫光链接下划线 (Directional Sweep Link Underline)](#effect-060)：双向扫光链接下划线 (Directional Sweep Link Underline)

## 原始资料与边界

- 原始网页为本地保存的 Google 搜索 AI 模式存档，不随仓库发布。原始存档含多轮回复、搜索结果和网页控件；本手册整理其中 60 个编号效果及对应的速查表。
- 原文没有提供独立 AI 绘图提示词、代码运行截图或完整项目时，本手册不会将参考图描述为代码运行结果；上文提供的是可自行调整的提示词模板。
- 图像为网页内嵌预览，不保证来源、准确性或后续可用性；涉及第三方素材时应自行核验使用权。
