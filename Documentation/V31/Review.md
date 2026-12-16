# YOUMI V31 | 齿轮颈、收紧膝盖和负重测试

**仅供数字评审与无动力试配。未实测，未放行加工、带载通电或整机行走。** 本轮 318 个参考实体，26 轴、双 O6、RK3588 加独立 Jetson Orin。完整资料见 [V31 发布包](https://github.com/liangziGit/YOUMI/releases/tag/v31)。

## 先看这几项

- 颈根两台 ST-3045-C001 固定。双列 m0.8、20/30/32/36 齿，轴距 20.09 / 24.89 / 27.29 mm。三次外啮合，减速 1.8，实际舵机正负方向需标定。顶端三件 24 齿近似锥轮，导管内径 11 改 16 mm，外径 20。不能连续回转。
- 先看 CAD/bench/Spur31.step。PLA 可试印 gear_fixture、bushing0 到 3 和四个 *_flat。由松到紧调三轴，手转看整圈卡点、回差、轴向游隙和衬套磨耗。孔位见 Validation/fixture.csv。轴套外径预留直径间隙 0.3，台架间隙不能直接用作工作公差。螺栓及垫片未建。
- CAD/bench/Neck31.step 含独立底板和试验托盘，不带整机壳。25T 仅做 Ø5.9 圆形量规，不是花键。不可用模型中的光孔传扭。尚需原厂舵盘、止转、锁止、轴承公差、护罩、限位、等效载荷和线缆寿命验证。8 mm 线束假设下局部弯曲半径仅 9.72 mm。
- 零位估算质量 28.410 kg，重心高 732.52 mm。比 V30 减少 88 g、降低 0.75 mm。含雷达高 1391.06 mm（STEP 精确边界）。电池下降 4 mm，Orin 下降 5 mm。最大平放量规 184 × 117 × 72 mm，M.2 净距 7 mm，后盖零余量，非电池采购尺寸。膝盖总宽从 282 收到 275 mm；小腿前片与壳体合并，未减薄主承力壁。
- 双手合计 2 kg（W32）和 4 kg（W37）各完成 36 步慢走，105 秒，约 2.625 m。髋侧摆峰值 17.51 / 18.69 N·m，距 20 N·m 仿真限幅约 12.5% / 6.6%。非持续额定能力。2 kg 时双向 5 N 胸部扰动完成，双向 12 N 失败。4 kg 仅作压力测试，非手部抓握能力。
- 六块/足接触。热网络是绕组和外壳两节点假设，未与控制器耦合。重复 105 s 载荷谱外推 600 s，并非实测或连续 10 分钟行走。详见报告第 7 至 8 页和 Validation/thermal.csv。

## 评审包使用

在解压目录运行。环境：Python、NumPy、SciPy、MuJoCo 3.3.7。只在本地仿真，无硬件通信。

```text
python play.py --check
python play.py --case W32 --speed 4
python rerun.py W32 P1 P3
python thermal31.py
```

play 仅做状态回放；rerun 从每个案例的 10 Hz 目标节点、附加质量、地面摩擦和扰动参数重新进行 500 Hz 反馈与 0.5 ms 积分，报告与原始状态的最大差。不同平台或库版本可能发生浮点差异。gears31.py 使用 build123d 与 bd-warehouse 0.4.0 按 CAD/config.json 内 v31 重建试形齿轮；不生成量产加工刀路。

- 43 组动态试验。B2/C3 同为 2 kg 六步，分别采用旧/新步态参数。W31 至 W37 为负重及提速试验；Y30 为新版转向。P、M 为扰动，D 为压力中心裁剪试探，H、S 为增益试探，部分在施力前已经失败。completed 只表示跑满时长；另看 sat、max_speed 和接触数据。stable 保留未优化控制器的失败记录。
- pressure.csv 为接触求解器法向力和压力中心，trajectory.csv 中 cop 为请求值。demand.csv 的 request 是限幅前控制量，失败时会远超电机能力，不能当成实测输出。模拟不含握持、传动弹性、回差、线束、跌倒碰撞或厂商热降额；并联踝等效为两轴，另做几何闭链复算。
- BOM/motors26.csv 为驱动坐标，RFQ.csv 为整机询价，inventory.csv 与 fit.csv 不重复计价。旧部件 ID 延续至 V31。CAD 单件采用零位、主装配微屈；打印件平移至正坐标，必须在切片软件检查方向、支撑、裙边。紧固件及电接口未定型。
- 来源：[飞特](https://ftservo.github.io/ftservo-wiki/products/models/st-3045-c001/main/)、[因克斯](https://www.encos.cn/ProductInfoCategory?PageInfoId=0&categoryId=3203095)、[KHK](https://khkgears.net/new/gear_knowledge/gear-nomenclature/length-of-path-of-contact.html)、[maxon 热模型背景](https://www.maxongroup.com/medias/sys_master/root/8815460712478/DC-EC-Key-Information-14-EN-42-50.pdf)、[R1 URDF](https://github.com/unitreerobotics/unitree_ros/blob/master/robots/r1_description/R1.urdf)。
