# YOUMI · V39

[七版对比与资料下载](https://liangzigit.github.io/YOUMI/) · [最新结构报告](Documentation/V39/YOUMI_V39.pdf) · [Word](Documentation/V39/YOUMI_V39.docx) · [电机位置](BOM/V39/motors26.csv) · [询价 BOM](BOM/V39/RFQ.csv) · [高清三视图](Documentation/V39/YOUMI_V39_views.png) · [胸腔剖面](Documentation/V39/section.png)

| 版本 | 结构评审 | 整机 | 试形 | 仿真 |
| --- | --- | --- | --- | --- |
| V39 | [渐收腿壳与低位电池舱](Documentation/V39/Review.md) | [STEP](Models/V39/YOUMI-v39-body.zip) | [分件](Models/V39/YOUMI-v39-fit.zip) | [仿真包](Models/V39/YOUMI-v39-simulation.zip) |
| V38 | [圆颈与腿型](Documentation/V38/Review.md) | [STEP](Models/V38/YOUMI-v38-body.zip) | [分件](Models/V38/YOUMI-v38-fit.zip) | [仿真包](Models/V38/YOUMI-v38-simulation.zip) |
| V37 | [膝座加强与底垫快换](Documentation/V37/Review.md) | [STEP](Models/V37/YOUMI-v37-body.zip) | [分件](Models/V37/YOUMI-v37-fit.zip) | [仿真包](Models/V37/YOUMI-v37-simulation.zip) |
| V36 | [透光臂壳、TPU 与一体小腿](Documentation/V36/Review.md) | [STEP](Models/V36/YOUMI-v36-body.zip) | [分件](Models/V36/YOUMI-v36-fit.zip) | [仿真包](Models/V36/YOUMI-v36-simulation.zip) |
| V35 | [肩肘与髋膝收口、后罩](Documentation/V35/Review.md) | [STEP](Models/V35/YOUMI-v35-body.zip) | [分件](Models/V35/YOUMI-v35-fit.zip) | [仿真包](Models/V35/YOUMI-v35-simulation.zip) |
| V34 | [曲面面罩、内收相机和嵌光](Documentation/V34/Review.md) | [STEP](Models/V34/YOUMI-v34-body.zip) | [分件](Models/V34/YOUMI-v34-fit.zip) | [仿真包](Models/V34/YOUMI-v34-simulation.zip) |

![V39 三视图](Documentation/V39/YOUMI_V39_views.png)

| 膝内侧固定端 | 可拆橡胶垫 |
| --- | --- |
| ![膝座](docs/media/37-bracket.webp) | ![可拆橡胶垫](docs/media/37-change.webp) |

数字样机未放行生产。2 kg 等效负载对照慢走完成 36 步；增加摆臂后完成 48 步。20 N 侧推提前停止。原基线迈步及转向提前中止。肘膝间隙、后罩防夹、透明件光学与紧固强度需实测。

## V33

[English](README_EN.md) · [整机与试形包](https://github.com/liangziGit/YOUMI/releases/tag/v33) · [Word](Documentation/V33/YOUMI_V33.docx) · [PDF](Documentation/V33/YOUMI_V33.pdf) · [电机位置](BOM/V33/motors26.csv) · [询价 BOM](BOM/V33/RFQ.csv)

![V32 与 V33 全身对照](Images/V33/plate-1.png)

[上身外壳分解](Images/V33/plate-4.png) · [三种表面处理](Images/V33/plate-5.png)（A 为评审模型，B 和 C 仅调整渲染材质）

[头肩与胸腰](Images/V33/plate-2.png) · [背面、下蹲和慢走](Images/V33/plate-3.png) · [结构与限制](Documentation/V33/Review.md) · [30 件试形清单](BOM/V33/fit.csv)

头部、圆肩、双臂、腰髋、膝盖和鞋面重塑，驱动位置不变。平地 2 kg 等效负重慢走仿真完成，原始迈步和转向控制仍失稳。仅供评审与无动力试形。

## V32

[English](README_EN.md) · [V32 模型和试配包](https://github.com/liangziGit/YOUMI/releases/tag/v32) · [Word](Documentation/V32/YOUMI_V32.docx) · [PDF](Documentation/V32/YOUMI_V32.pdf) · [电机位置](BOM/V32/motors26.csv) · [询价 BOM](BOM/V32/RFQ.csv)

![V31 与 V32 腿部对比](Images/V32/plate-1.png)

[四件壳体与踝部开口](Images/V32/plate-2.png) · [站立、下蹲和慢走](Images/V32/plate-3.png) · [试配与限制](Documentation/V32/Review.md) · [截面对比](Validation/V32/sections.csv)

大腿与膝前护片合并，小腿在离地 140 mm 处由 76.0 收到 55.6 mm，后连杆不变。2 kg 等效负重慢走仿真完成，直接迈步和转向基线仍失败。仅供无动力试配，未放行加工。

## V31

[English](README_EN.md) · [V31 评审包](https://github.com/liangziGit/YOUMI/releases/tag/v31) · [Word](Documentation/V31/YOUMI_V31.docx) · [PDF](Documentation/V31/YOUMI_V31.pdf) · [26 个驱动位置](BOM/V31/motors26.csv) · [询价 BOM](BOM/V31/RFQ.csv)

![两列齿轮与颈顶差动](Images/V31/plate-2.png)

[整机与膝盖](Images/V31/plate-1.png) · [电池与计算模块](Images/V31/plate-3.png) · [负重与温升估计](Images/V31/plate-4.png) · [台架和回放说明](Documentation/V31/Review.md)

导管内径 16 mm，双列直齿减速，颈顶锥齿差动。2 kg 与 4 kg 等效负重各完成 36 步仿真；12 N 单脚支撑侧推失败。仅限无动力试配，未放行生产。

## V30

[English](README_EN.md) · [V30 评审包](https://github.com/liangziGit/YOUMI/releases/tag/v30) · [Word](Documentation/V30/YOUMI_V30.docx) · [PDF](Documentation/V30/YOUMI_V30.pdf) · [电机位置](BOM/V30/motors26.csv) · [询价 BOM](BOM/V30/RFQ.csv)

![整机与腿部](Images/V30/plate-1.png)

[颈顶差动](Images/V30/plate-2.png) · [直列双踝](Images/V30/plate-3.png) · [负重步态](Images/V30/plate-4.png) · [试验记录与回放说明](Documentation/V30/Review.md)

两台固定舵机跨胸颈交界，线束后置，转角受限。最大电池包络到 M.2 卡为 7 mm。双手共 1 kg 的平地仿真完成 36 步，整机未获加工放行。

## V29

[English](README_EN.md) · [完整评审包](https://github.com/liangziGit/YOUMI/releases/tag/v29) · [Word](Documentation/V29/YOUMI_V29.docx) · [PDF](Documentation/V29/YOUMI_V29.pdf) · [26 台电机坐标](BOM/V29/motors26.csv) · [询价清单](BOM/V29/RFQ.csv)

![V29 上胸舵机与颈部传动剖视图](Images/V29/plate-1.png)

[高位双踝](Images/V29/plate-2.png) · [电机排布](Images/V29/plate-3.png) · [整机](Images/V29/plate-4.png) · [前倾雷达](Images/V29/plate-5.png) · [步态数据](Validation/V29/gaits.csv) · [试验与回放说明](Documentation/V29/Review.md)

两台颈部舵机下移到上胸。双踝驱动各上移 38 mm，雷达前倾 23°。2.7 kg 电池工况下，平地慢步模型 120 秒前进 1.58 m，髋侧摆与膝相对仿真限幅余量 11.4% / 22.0%。仅供数字评审，实机行走、舵机传动、供电、热和强度未验证。请勿直接投产。

## YOUMI · V28

[English](README_EN.md) · [下载 V28 评审包](https://github.com/liangziGit/YOUMI/releases/tag/v28) · [Word](Documentation/V28/YOUMI_V28.docx) · [PDF](Documentation/V28/YOUMI_V28.pdf) · [26 台电机坐标](BOM/V28/motors26.csv) · [询价 BOM](BOM/V28/RFQ.csv)

![V28 外壳与驱动](Images/V28/plate-1.png)

后抽电池仓预留 192 × 82 × 124 mm（宽 × 深 × 高），头顶雷达下沉 40 mm，小腿一体前壳宽 80 mm，五处灯板。四枚小腿探头迁到下腹和骨盆。2.7 kg 电池工况，模型质量约 28.72 kg。

[电池抽出图](Images/V28/plate-2.png) · [电机位置图](Images/V28/plate-3.png) · [配重测试](Validation/V28/packs.csv) · [模型与验证范围](Documentation/V28/Review.md)

V28 为数字样机。4.2 kg 配重工况下膝指令触发仿真限幅。未实测续航、热、强度和行走，不用于直接加工、接电或采购。请从 Release 获取完整模型，历史资料不与本版混用。

# 历史版本 · V10.9B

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
