# YOUMI · V10.9B

[中文](README.md) · [Download the review package](https://github.com/liangziGit/YOUMI/releases/tag/v10.9B) · [Report in Chinese](Documentation/YOUMI_V109B.pdf)

YOUMI is a research humanoid with 30 modeled output axes. This snapshot evaluates how the standing assembly folds into a transport pose without reducing the broad arm diffuser panels.

| Standing | Folded |
| --- | --- |
| ![Standing](Images/standing.png) | ![Folded](Images/fold.png) |

The standing envelope is 271.58 × 488.22 × 1292.54 mm (depth × width × height). The final folded envelope is 415.89 × 488.22 × 753.31 mm. The sampled path reaches a width of 550.54 mm. Estimated mass is 29.55 kg nominal or 32.79 kg in the heavier scenario, including the battery. These are not measurements of a physical build.

Download **YOUMI-v10.9B-review.zip** from the release, not the automatic source archive. Open the two GLB previews or import the STEP files in millimetres. Both use the same V10.7 hardware, with 240 solids each. V10.9B is the folding revision. The STL files are assembled previews, not print plates.

The [validation data](Validation) describe 651 discrete samples, not continuous collision certification. See the [travel limits](BOM/travel.csv) and [ankle closure checks](BOM/ankle.csv) for unresolved issues. This is a design review, not a manufacturing release, a procurement list or an executable motion controller.

Benchmark context: [Unitree R1](https://www.unitree.com/R1/) and its [public motion description](https://github.com/unitreerobotics/unitree_ros/tree/master/robots/r1_description). Third-party marks and models belong to their respective owners.
