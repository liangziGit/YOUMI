# YOUMI · V38

[Compare V33–V38](https://liangzigit.github.io/YOUMI/) · [V38 report (Chinese)](Documentation/V38/YOUMI_V38.pdf) · [CAD and simulation](Models/V38/) · [Motor positions and BOM](BOM/V38/)

Engineering review only. The slow 2 kg payload simulation completed 36 steps. Baseline stepping and turning stopped early. Elbow, knee and guard clearances need physical tests.

## V33

[中文](README.md) · [CAD, fit and simulation packages](https://github.com/liangziGit/YOUMI/releases/tag/v33) · [Design report (Chinese)](Documentation/V33/YOUMI_V33.pdf) · [Actuator locations](BOM/V33/motors26.csv) · [Fit list](BOM/V33/fit.csv)

![V32 and V33 at the same scale](Images/V33/plate-1.png)

[Exploded upper body](Images/V33/plate-4.png) · [Three finishes](Images/V33/plate-5.png) (A is the reference model. B and C change only the rendered materials.)

[Head and torso](Images/V33/plate-2.png) · [Back and motion views](Images/V33/plate-3.png) · [Test notes](Documentation/V33/Review.md)

Rounded head, shoulder, arm, waist, knee and shoe surfaces retain the existing actuator locations. The simulated 2 kg slow walk completed, but the baseline stride and turn lost balance. For review and unpowered fit checks only.

## V32

[中文](README.md) · [V32 review assets](https://github.com/liangziGit/YOUMI/releases/tag/v32) · [Review PDF (Chinese)](Documentation/V32/YOUMI_V32.pdf) · [Actuator locations](BOM/V32/motors26.csv) · [Section widths](Validation/V32/sections.csv)

![V31 and V32 leg shells](Images/V32/plate-1.png)

Each thigh now incorporates the knee visor. At 140 mm above the floor, the shin shell narrows from 76.0 to 55.6 mm. The exposed links are unchanged. The 2 kg slow gait simulation completed, but the baseline stride and turn stopped early. Unpowered fit checks only, not approved for fabrication or operation.

## V31

[中文](README.md) · [V31 archive](https://github.com/liangziGit/YOUMI/releases/tag/v31) · [Design review](Documentation/V31/YOUMI_V31.pdf) · [Motor positions](BOM/V31/motors26.csv) · [Trials](Validation/V31/gaits.csv)

![V31 geared neck](Images/V31/plate-2.png)

Two geared branches, a 16 mm cable bore and separate hand-fit fixtures. The floating-base model completed 36 slow steps at both 2 kg and 4 kg of added mass. Lateral 12 N disturbances failed. This is not a hardware test or production release.

## V30

[中文](README.md) · [V30 review archive](https://github.com/liangziGit/YOUMI/releases/tag/v30) · [Report](Documentation/V30/YOUMI_V30.pdf) · [Motor positions](BOM/V30/motors26.csv) · [Validation](Validation/V30/gaits.csv)

![V30 neck differential](Images/V30/plate-2.png)

The two fixed servos straddle the chest roof. This digital prototype has in-line ankle drives and 7 mm clearance between the maximum battery envelope and the M.2 card. The 36-step simulation with a 1 kg payload is a slow, level-ground test only. Not released for fabrication.

## V29

[中文](README.md) · [Download the V29 review](https://github.com/liangziGit/YOUMI/releases/tag/v29) · [Report](Documentation/V29/YOUMI_V29.pdf) · [Motor list](BOM/V29/motors26.csv) · [RFQ](BOM/V29/RFQ.csv) · [Walk data](Validation/V29/gaits.csv)

![V29 upper chest and neck drive](Images/V29/plate-1.png)

Two neck servos now sit inside the upper chest. Both ankle drives on each shin move up 38 mm. The scanner tilts forward 23 degrees. The 36-step simulation covers 1.58 m in 120 s on level ground. This is a digital review, not a hardware test or a build authorization. Extract the release and run `python play.py --case G38` with NumPy and MuJoCo 3.3.7.

## YOUMI · V28

[中文](README.md) · [Download V28](https://github.com/liangziGit/YOUMI/releases/tag/v28) · [Report](Documentation/V28/YOUMI_V28.pdf) · [Drive locations](BOM/V28/motors26.csv) · [RFQ](BOM/V28/RFQ.csv)

![V28 assembly and drives](Images/V28/plate-1.png)

V28 reserves a 192 × 82 × 124 mm battery cavity (width, depth, height). The scanner sits 40 mm lower. Four ultrasonic modules move from the shins to the abdomen and pelvis. The model has five light board envelopes and 26 body drives. The 4.2 kg ballast case clips knee torque in simulation. This is a digital review, not a validated prototype or a build authorization.

# Archive · V10.9B

[中文](README.md) · [Download the review package](https://github.com/liangziGit/YOUMI/releases/tag/v10.9B) · [Report in Chinese](Documentation/YOUMI_V109B.pdf)

YOUMI is a research humanoid with 30 modeled output axes. This snapshot evaluates how the standing assembly folds into a transport pose without reducing the broad arm diffuser panels.

| Standing | Folded |
| --- | --- |
| ![Standing](Images/standing.png) | ![Folded](Images/fold.png) |

The standing envelope is 271.58 × 488.22 × 1292.54 mm (depth × width × height). The final folded envelope is 415.89 × 488.22 × 753.31 mm. The sampled path reaches a width of 550.54 mm. Estimated mass is 29.55 kg nominal or 32.79 kg in the heavier scenario, including the battery. These are not measurements of a physical build.

Download **YOUMI-v10.9B-review.zip** from the release, not the automatic source archive. Open the two GLB previews or import the STEP files in millimetres. Both use the same V10.7 hardware, with 240 solids each. V10.9B is the folding revision. The STL files are assembled previews, not print plates.

The [validation data](Validation) describe 651 discrete samples, not continuous collision certification. See the [travel limits](BOM/travel.csv) and [ankle closure checks](BOM/ankle.csv) for unresolved issues. This is a design review, not a manufacturing release, a procurement list or an executable motion controller.

Benchmark context: [Unitree R1](https://www.unitree.com/R1/) and its [public motion description](https://github.com/unitreerobotics/unitree_ros/tree/master/robots/r1_description). Third-party marks and models belong to their respective owners.
