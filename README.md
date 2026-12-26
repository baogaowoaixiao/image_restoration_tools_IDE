# PhaseLab 图像复原工具箱

[打开工具箱](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/) · [开始成果演示](https://baogaowoaixiao.github.io/image_restoration_tools_IDE/?demo=study)

课程工程项目。工具箱在浏览器本地处理图像，提供窗函数、Haar 小波、BM3D、Restormer、PhaseLab 和频域陷波。日常模式默认以 2048 × 1536 计算、无模拟噪声，保存对比区修复图会保留 4∶3 裁切。要保留照片原比例，请使用「高清导出」中的「上传原文件」。输出像素数不代表恢复了同等数量的真实细节。

## 做了什么

- 从窗函数和局部噪声估计出发，比较去噪、频域抑制及单图分区方法。
- 实现 PhaseLab 的模拟多帧反演，并分别关掉新增曝光、标定修正、残差修正等步骤，检查收益来源。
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
