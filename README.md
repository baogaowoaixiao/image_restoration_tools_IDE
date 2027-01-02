# OpticsLab 图像复原工具箱

[打开工具箱](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/)

课程工程项目。工具箱在浏览器本地处理图像，提供窗函数、Haar 小波、BM3D、Restormer、光学系统修复（OpticsLab）、频域陷波、TM-BSN 原版教师和学生融合版。首页样图默认使用 2048 × 1536 和模拟高斯噪声（σ=15），上传照片默认不添加模拟噪声。上传照片后，两种 TM-BSN 和 Restormer 保留原比例，其他方法沿用 4∶3 居中裁切。输出像素数不代表恢复了同等数量的真实细节。

## 算法原理与通俗讲解

点击页首「算法原理」或在本地首页地址后加 `?demo=study`。从总览图选择算法，调整 FIR、Haar、维纳、分区融合和 PSNR 示例。教学参数与实验台分开。方法按钮沿用当前图片，带 ↗ 的实验预设在新标签页打开。按 Esc 返回实验台。

讲解使用浏览器原生 MathML，图示随 `study/` 一起提供。请将该目录与首页一同保留。分区示例裁自本站的人像、古建筑和花朵样图。已有 Node.js、Playwright 和 Chrome 时，可运行 `node experiments/study.cjs` 检查讲解和实验跳转。

## 三图与评分

原图、加噪图、复原图始终同时显示。未加噪时，中图标为「输入图 · 未加噪」，可一键叠加高斯噪声。查看同输入对照、导出 CSV 或保存三图时均可核对评分。

四项指标以左图为参考，亮度范围 0–255。PSNR 和 SSIM 越高表示越接近原图。MAE 统计逐像素亮度差的绝对值均值。GMAE 统计水平、垂直相邻亮度差相对参考的绝对误差，按所有相邻像素对取平均，每对计一次。两种误差越低越好。未加噪输入与原图相同，PSNR 为 ∞，SSIM 为 1。无干净参考时，这些数值只能反映相对输入的改动。

## 照片尺寸和细节保护

两种 TM-BSN 和 Restormer 共用 8 位 RGB 工作图。上传新照片时，长边上限重置为 2048 像素，小图不放大。可在「算法参数」改为 512 或 1024 像素。切换这三种模型时尺寸不变，「保存复原图」导出当前计算尺寸。高清导出如需使用本次结果，请选择「当前复原图」。

模拟噪声按亮度差加入 RGB 后统一裁到 0–255 并取整。Restormer 提取该输入的亮度并保留输入色度。三种方法均按实际 8 位 RGB 输出的亮度评分。与仍使用浮点观测的传统方法切换时，清空同输入记录。

两种 TM-BSN 默认在模型推理后进行细节保护，原始权重和 256 × 256 推理分块保持不变。对拼接后的亮度残差逐像素统计 5 × 5 滑动窗口的均值与方差。纯模拟高斯噪声使用设定强度，其他情况通过对角 Haar 系数估计噪声。细节权重随超出噪声的局部方差增加，最高为 0.95。该步骤只读取观测与网络输出，可能保留一部分颗粒。三图下方的「细节保护」按钮可切换原始和处理后结果，无需重新推理。两者分别记录评分，共用本次计算耗时。

运行 `node experiments/photo.cjs ../TM-BSN/ckpt` 可检查上传尺寸、模型切换、细节保护及导出。

## TM-BSN 原版教师

[打开教师示例](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?demo=teacher) 与学生融合示例使用同一张雪地赤狐，计算尺寸为 512 × 384，亮度模拟高斯噪声 σ=15，种子 201。选择「TM-BSN 教师网络」，关闭细节保护即可查看原始网络输出。模型训练针对真实相机噪声，模拟高斯噪声下可能损失纹理，评分也可能下降。

使用 [Park 等的官方实现](https://github.com/parkjun210/TM-BSN/tree/efde5a84e3ffa70258d4a1f460c581e2cc94d4ee) 和 [TMBSN_SIDD.pth](https://github.com/parkjun210/TM-BSN/blob/efde5a84e3ffa70258d4a1f460c581e2cc94d4ee/ckpt/TMBSN_SIDD.pth)，共 1,350,339 个可训练参数。浏览器首次下载约 10 MB 权重，也可在算法参数中导入原文件。经 SHA-256 核验后仅复制固定张量字节，不反序列化 Python 对象。仓库中的 teacher.json.js 仅保存计算图结构和参数偏移。

沿用 [benchmark_sidd.py](https://github.com/parkjun210/TM-BSN/blob/efde5a84e3ffa70258d4a1f460c581e2cc94d4ee/benchmark_sidd.py) 的默认 h=2、pad=16。RGB 归一化到 0–1，按 256 × 256 分块，尾部不足一块时镜像补齐。每块额外反射填充 16 像素，按四个旋转方向依次运行共享的三角掩膜卷积，移位、逆旋转后按通道拼接，逐点输出 RGB。未使用学生网络、校正器或其他去噪方法。分块边界可能出现接缝。评价沿用工具箱亮度指标，不能直接与 SIDD 榜单分数比较。

### 核对浏览器与 PyTorch 输出

在仓库根目录运行。将作者仓库检出到相邻目录 TM-BSN，固定版本为 efde5a84e3ffa70258d4a1f460c581e2cc94d4ee。需要 Chrome、Playwright、Node.js，以及 Python 的 PyTorch、NumPy、Pillow。以下命令使用一个新的临时目录保存对照图。

```sh
mkdir teacher-check
node experiments/teacher.cjs teacher-check ../TM-BSN/ckpt/TMBSN_SIDD.pth
python experiments/check_teacher.py ../TM-BSN teacher-check/left.png teacher-check/right.png
```

验证程序用官方网络独立计算同一张加噪图。逐通道最大允许差 1 灰度级，平均绝对误差须小于 0.001。仅在重新生成计算图时需要运行 `python experiments/export_teacher.py ../TM-BSN`，生成环境为 PyTorch 2.8.0、ONNX 1.18.0。

## TM-BSN 学生融合版

[打开改进版 TM-BSN 示例](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?demo=fusion) 使用 512 × 384 的雪地赤狐和模拟高斯噪声。上传照片时会取消模拟噪声，保留当前改进版 TM-BSN 选项。在「算法参数」可选 512、1024 或 2048 像素宽度。内置样图使用 4∶3，上传照片按长边限制等比例缩放。

| 处理过程 | 单路输出 | 融合权重 |
| --- | --- | --- |
| 原版学生 | TM-BSN 的 SIDD 蒸馏学生 | 25% |
| 混合噪声 | 第八轮风险版 | 25% |
| 手机噪声 | 第九轮风险版 | 25% |
| 三方向 | 第九轮方向、亮度、色彩校正 | 25% |

四路共用冻结学生，每个 256 × 256 图块计算原始、四次扰动和三次翻转的响应。校正器用 51 维特征，每个校正版本取三个训练种子的平均权重。RGB 结果先用浮点数等权平均再截断到 8 位。边界不齐时反射填充，推理后裁回原尺寸，分块边界可能出现接缝。网页的模拟噪声在亮度上叠加，输入按对比区的 RGB 图像转换，PSNR 和 SSIM 仍比较亮度。普通照片没有干净参考图，不能从与输入的差异推断真实增益。

模型在浏览器的独立线程运行，支持停止。大图耗时较长，建议先试算。首次需要下载运行库、项目的 ONNX 校正器和 [TM-BSN 作者的 NBSN_SIDD.pth](https://github.com/parkjun210/TM-BSN/blob/efde5a84e3ffa70258d4a1f460c581e2cc94d4ee/ckpt/NBSN_SIDD.pth)。学生参数从固定版本的 jsDelivr 或 GitHub 获取，校验 SHA-256 后在本地组装，不上传照片，也不执行 Python 反序列化。无法联网时可在「算法参数 → 手动加载学生权重」导入该文件。本站不再分发学生参数。

- [Park 等，TM-BSN 论文](https://arxiv.org/abs/2604.04484) · [上游实现](https://github.com/parkjun210/TM-BSN) · [SIDD](https://abdokamel.github.io/sidd/) · [BSDS500](https://www2.eecs.berkeley.edu/Research/Projects/CS/vision/grouping/resources.html)
- 本项目的三路校正采用配对参考图训练。研究原型，不能保证每张照片都有改善。保存当前复原图可得到融合结果，高清导出需将来源设为「当前复原图」。
- 已有 Node、Chrome 和 Playwright 时，可执行 `node experiments/fusion.cjs /path/to/NBSN_SIDD.pth` 在本机检查四路预览、融合及导出。

## 做了什么

- 从窗函数和局部噪声估计出发，比较去噪、频域抑制及单图分区方法。
- 实现 光学系统修复（OpticsLab） 的模拟多帧反演，并分别关掉新增曝光、标定修正、残差修正等步骤，检查收益来源。
- 在同一界面提供复原结果、中间图、抑制分量、同输入评分和参数导出；将常用照片处理和模拟实验分开。
- 提供原比例超分辨率预览、风险提示和 PNG 导出。移动端可请求相机拍照，也支持导入 2 至 8 张照片做配准融合。相机入口通过浏览器模拟文件输入验证，尚未完成手机真机测试和自动连拍。

BM3D、Restormer 和 ONNX Runtime 是已有方法或依赖。项目工作集中在实现接入、条件选择、复原流程及对照实验。

## 建议演示顺序

| 入口 | 固定条件与本次实测 | 说明 |
| --- | --- | --- |
| [单频条纹](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?case=sine) | 同一幅古建筑、幅度 43、仅陷波，+38.86 dB | 稳定窄峰可以从观测中分离 |
| [椭圆波](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?case=ellipse) | 仅换干扰形态，0.00 dB | 曲线波没有可靠的全局窄峰 |
| [无干扰织物](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?case=fabric) | 未加干扰，误删 2 对峰 | 规则原纹理也可能形成强峰 |
| [四帧基线](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?case=four) → 仅加第五帧 → 完整方案 | 古建筑、种子 201，同一四帧输入。32.916 → 32.599 → 33.195 dB | 新增曝光可能带入误差，比较完整方案时需说明还改变了标定和残差修正 |

以上为 2048 × 1536 的亮度比较，其中部分参考图由低分辨率素材插值获得。局部细节是否属实仍需真值或独立观测支持。在模拟实验中可打开「同输入对照」导出 CSV。首次使用 Restormer 需下载模型，建议现场演示上述实例时保留同一浏览器标签页。

## 证据和复现

- [高清陷波实测](experiments/notch-hd.csv) 使用 24 幅内置素材，分别测试单频、椭圆和无干扰。单频平均 +39.34 dB，24 幅改善；椭圆平均 −0.063 dB，0 幅改善；无干扰条件下 1 幅被误处理。
- [高清多帧演示记录](experiments/phase-field-hd.csv) 包含三次固定参数计算。三个实验的四帧交织输入相同。完整方案较四帧基线提高 0.279 dB。
- 课程报告另保留前期 15 组模拟多帧的配对消融、1,032 次波纹处理记录以及留出照片的单图超分辨率实验。这些历史数据使用原先的网格和设置，与此处高清复测分开解释。

用 Chrome 或 Edge 打开仓库根目录的 `index.html` 可运行基础功能。正式演示建议使用上方 GitHub Pages。测试脚本依赖 Node.js、Chrome 和 Playwright。以下命令使用本地素材，生成一个新的 CSV 文件。

```sh
npm install --no-save playwright@1.62.1
node experiments/notch-hd.cjs notch-hd-run.csv
```

## 最大难点与下一步

原始纹理与干扰可能在同一频带重叠，单张照片又不能补回曝光、采样和压缩时已丢失的信息。下一步优先采集真机静态与运动连拍，固定视场比较最佳单帧与配准融合，记录局部细节、重影和耗时。随后以全局陷波为对照，检验局部频率跟踪能否压低椭圆波，同时减少对无干扰织物与文字的误删。
