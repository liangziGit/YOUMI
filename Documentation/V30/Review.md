# YOUMI V30 | 数字样机评审

本版把两个固定舵机布置在胸颈交界，颈顶差动采用 20:36 减速。新长短杆在踝前后方向对齐、曲柄分侧。保留 23° 雷达倾角。大腿与小腿换成渐变曲面，胸壳和雷达托板减重，电池最大量规到 2280 卡背面由 1 增到 7 mm。整机 28.498 kg，零位质心 733.26 mm，相对 V29 升高约 0.62 mm。未放行加工，所有曲线仅供数字评审。

## 查看
- Documentation/YOUMI_V30.docx 和 PDF：13 页图表、参考来源、接口边界、驱动安装坐标与 45 项询价 BOM。comparison.pdf 为四张大图。
- CAD/V30.step：毫米，308 实体，轻微屈臂。CAD/step 为 35 个本轮更新件的零位坐标；fit 内 32 个 STL 已移至打印坐标，零件不等于采购件，独立 PLA 量规不可承载电池。DXF 只用于比图。紧固件、舵盘延长支承、预紧锁定、限位和实际线缆均未定型。重用 V29 等零件名维持对应关系。
- BOM/motors26.csv：本体中心；rod_points.csv 中的 YOUMI 坐标是曲柄原点及杆端位置，不可当电机中心。R1 来源为 unitreerobotics/unitree_ros 的 robots/r1_description/R1.urdf，缓存 SHA256 bbbb069452b16f8a1e1cace210324741ab635cefe3eb173b2425985df4e14b0b。
- Validation/rod_sweep.csv：双足均载、准静态；loom_selected.csv 是直径 6 mm 导线的第三条试验路径（loom_fixed、loom_curve 为前两次）；未验证疲劳寿命。servo.csv 为正弦轨迹等效逆动力学；neck_sweep.csv 及 sim/neck.csv 的 13 至 20 度是超工作区筛查，不能用作命令。W30 及 W34 的 clearance.csv 每 100 ms 抽查；配合面排除列表见 mates.csv。

## 回放
使用 Python、NumPy、MuJoCo 3.3.7。解压后在根目录执行 `python play.py --check` 验证结构；`python play.py --case W30 --speed 3` 回放，W34 为更快试验。回放使用内置自由基座轨迹；双掌刚性负载计入原始求解，未画出负载。URDF 和 MJCF 仅保留等效关节，不求解带弹性或并联踝闭链，不可直接下发轨迹。sim 内 state 为秒和 qpos；effort 为秒和等效关节转矩，按 axes.csv 去掉基座后排序。

## 选择依据
- W30 总载 1 kg，36 步 / 91 s / 2.626 m；W34 相同负重 36 步 / 80 s / 2.626 m。W30 的最大 10 秒髋和膝 RMS 负荷更小。2 kg 只跑 12 步。测试是平地慢走，不能外推到真实负重快走。
- 基线 P30 腰角略大；U30 空载 1.6 秒每步和 Z3 负重 2.0 秒每步失稳提前停机。gaits.csv 是 17 个试验的结果，complete 只表示到时，不保证限速、间隙和温升。失败试验不用于电机定额。旧控制器结果见 sim/stable/balance.csv。
- 首轮小腿收口从 100 提至 112 mm 后消除 45.5° 起的擦碰；电池托架补耳后与胸壳恢复接触。507 对放松姿态包围盒候选的实体公共体积筛查，没有超过 0.01 mm³ 的交叠。接触不证明固定、强度或公差合格。
- 待办：定制舵盘转接与外支承、核定带型和高柔线，取得电机低速热曲线，复核 15 mm 散热片与供电，做侧载和球头台架、独立急停及防跌测试。
