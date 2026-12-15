# YOUMI · V10.9B

[English](README_EN.md) · [下载 CAD 与完整评审包](https://github.com/liangziGit/YOUMI/releases/tag/v10.9B) · [设计报告 PDF](Documentation/YOUMI_V109B.pdf) · [质量表](BOM/mass.csv) · [关节行程](BOM/travel.csv)

YOUMI 是一台约 1.29 米高的折叠式人形机器人研究样机。这个版本关注同一套硬件怎样从站姿收纳，以及收纳时手臂、小腿与胸甲能留出多少空间。

| 站姿 | 收纳姿态 |
| :---: | :---: |
| ![站姿 CAD](Images/standing.png) | ![折叠 CAD](Images/fold.png) |

## 这一版的尺寸

| 项目 | 数值 | 数据来源 |
| --- | ---: | --- |
| 站姿，深 × 宽 × 高 | 271.58 × 488.22 × 1292.54 mm | [STEP 回读](Validation/standing.json) |
| 折叠末态，深 × 宽 × 高 | 415.89 × 488.22 × 753.31 mm | [STEP 回读](Validation/folded.json) |
| 折叠过程最大宽度 | 550.54 mm | [离散轨迹](Validation/trajectory.csv) |
| 质量预算，中值 / 偏重情景 | 29.55 / 32.79 kg | [含电池估算，未实称](BOM/mass.csv) |
| 输出坐标 | 30 | [关节位置与轴向](BOM/axes.csv) |

## 怎么看模型

1. 从 [Releases](https://github.com/liangziGit/YOUMI/releases/tag/v10.9B) 下载 **YOUMI-v10.9B-review.zip**。GitHub 自动生成的源码压缩包不含大型 CAD 文件。
2. 轻量浏览先打开 CAD/standing.glb 和 CAD/folded.glb。用 SolidWorks 或其他支持 STEP 的软件打开 CAD/standing.step 和 CAD/folded.step，按毫米导入。两份各 240 个实体，使用同一套 V10.7 硬件，区别是 V10.9B 的收纳姿态，不是两套零件。
3. 查看 [装配与验证说明](Documentation/Review.md) 和 [设计报告](Documentation/YOUMI_V109B.pdf)。STL 仅供外形查看，不是分件排盘或打印生产文件。

| 腰部转向 | 双腿回收 | 手臂收拢 | 侧面 |
| :---: | :---: | :---: | :---: |
| ![腰部](Images/waist.png) | ![双腿](Images/legs.png) | ![手臂](Images/arms.png) | ![侧面](Images/side.png) |

## 验证范围

名义轨迹筛查覆盖 651 个采样姿态，未报告跨组碰撞。没有验证连续扫掠、公差叠加、全部关节行程、承载、热管理或实机断电收纳。踝部闭链仍有无解点。请先查 [踝部数据](BOM/ankle.csv) 和 [未达行程](BOM/travel.csv)。

此仓库是公开的机械评审快照，不是生产放行、采购清单或机器人控制程序。参考模型与商标归各自权利人所有。未附第三方原始网格或供应商独立模型库。
