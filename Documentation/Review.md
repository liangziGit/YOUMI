# YOUMI V10.9B · 模型与数据说明

## 文件关系

- 完整下载包的 CAD/standing.step 来自 V10.7 的 body107.step，CAD/folded.step 来自 V10.9B 的 fold109b.step。站姿是几何基准，收纳版使用同一套零件。不要叠加这两份装配。
- 站姿、收纳的 GLB 供快速预览。STEP 与 STL 使用 mm，GLB 按格式约定使用 m。两份 STEP 均为静态装配，不含原生 SolidWorks 配合树。
- 坐标系：+X 向前、+Y 向机器人自身左侧、+Z 向上。角度单位为度。灯板颜色仅为识别标记。
- BOM 目录含原版本的关节、几何估重、驱动器和行程数据。RS00N 为项目代号；驱动器条目不是采购批准。头部、手、部分支承及线束仍有简化。
- [报告](YOUMI_V109B.pdf) 中的宇树 R1 仅作比较，源自[规格页](https://www.unitree.com/cn/R1/)和[公开模型](https://github.com/unitreerobotics/unitree_ros/tree/master/robots/r1_description)，试排结果不是厂商箱规。

## 复核顺序

1. 核对 ZIP 的 SHA-256，再解压。包内 SHA256SUMS.txt 按相对路径记录每个文件的摘要，不含清单自身。
2. 核对 Validation/standing.json、folded.json 中的 STEP 摘要、实体数与外廓。STEP 极值与网格采样极值会略有不同。
3. Validation/groups.json 记录刚体分组；pose0 至 pose325 为各阶段位姿。choice.json 依次为髋折角、膝折角、踝俯仰、胸倾、肩展、肘、肩俯仰、上臂轴转和腕俯仰。轨迹 q 是插值参数，不是秒数或可下发指令。
4. near.csv 仅覆盖选定部位，检索半径 16 mm。名义路径跟叉至胸甲约 15.02 mm，外侧板至肘架约 8.75 mm。全程排除同刚体和指定配合对，不能当作全局间隙保证。
5. perturb、corners、asym、slope 用于分析末态扰动与间隙敏感性。单轴行程与闭链限制请读 BOM/travel.csv 和 ankle.csv。不能由折叠路径推断全行程达标。

## 设计边界

这些数据未覆盖实物回驱、软材变形、线束弯折、限位与运输锁、惯性冲击、负载、疲劳和温升。折叠外接盒不是运输箱净尺寸。大臂和小臂使用大面积扩散板，膝、踝和小腿不加灯。
