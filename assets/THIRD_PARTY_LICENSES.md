# 第三方依赖与资产许可证清单

本清单随实现更新。所有第三方版本以 `pyproject.toml` 约束与 `uv.lock` 锁定为准。

## 机器人模型资产

| 资产 | 来源 | 版本/提交 | 许可证 | 本地路径 / 修改说明 |
| ---- | ---- | --------- | ------ | ------------------- |
| Franka Emika Panda MJCF 模型与网格 | MuJoCo Menagerie (`google-deepmind/mujoco_menagerie`, `franka_emika_panda/`) | commit `c78175e250ba36b0c131b8886bdce64eb77bb22a` | Apache-2.0（见 `assets/robots/franka_emika_panda/LICENSE`） | `assets/robots/franka_emika_panda/`；派生文件 `panda_torque.xml` 将 7 个手臂关节改为力矩执行器，保留夹爪位置伺服；质量/惯量/限位/几何未改动 |

## Python 依赖

| 包 | 用途 | 许可证（上游） | 锁定方式 |
| -- | ---- | -------------- | -------- |
| `mujoco` (3.4.0) | 物理仿真、运动学/动力学/碰撞查询、离屏 RGB-D 渲染 | Apache-2.0 | `pyproject.toml` + `uv.lock` |
| `numpy` (2.2.6) | 数值线性代数与数组 | BSD-3-Clause | 同上 |
| `scipy` (1.17.1) | 数值工具依赖（当前直接使用较少，作为基础科学计算栈保留） | BSD-3-Clause | 同上 |
| `opencv-python-headless` (5.1.0) | HSV 转换、形态学、连通域 | Apache-2.0（OpenCV）；wheel 打包第三方组件见其 LICENSE | 同上 |
| `pyyaml` (6.0.5) | 读取 `configs/session.yaml` | MIT | 同上 |
| `h5py` (3.16.0) | 记录 HDF5 轨迹/状态 | BSD-3-Clause | 同上 |
| `fastapi` (0.168.x) | Web 后端 REST/WebSocket 框架 | MIT | 同上 |
| `uvicorn` (0.58.x) | ASGI 服务器 | BSD-3-Clause | 同上 |
| `websockets` (17.x) | uvicorn 的 WebSocket 实现 | BSD-3-Clause | 同上 |
| `pydantic` (2.14.x) | 请求/响应模型校验 | MIT | 同上 |
| `httpx` (0.29.x) | 测试用 HTTP 客户端（`TestClient`） | BSD-3-Clause | dev 依赖，同上 |
| `pytest` / `pytest-cov` | 测试与覆盖率 | MIT / Apache-2.0 | 同上 |
| `ruff` | 代码检查 | MIT | 同上 |

## 前端依赖（`apps/web-console/package.json` + `package-lock.json`）

| 包 | 用途 | 许可证（上游） |
| -- | ---- | -------------- |
| `react` / `react-dom` (18.x) | 工作台 UI 框架 | MIT |
| `three` (0.170.x) | 三维场景渲染（WebGL） | MIT |
| `vite` (6.x) / `@vitejs/plugin-react` | 前端构建与开发服务器 | MIT |
| `typescript` (5.6.x) / `@types/*` | TypeScript 编译与类型定义 | Apache-2.0 / MIT |

构建产物 `apps/web-console/dist/` 已包含在仓库与 wheel 包数据中；重新构建需要 Node.js 18+（本机验证：Node 26.8 / npm 11.19）。

## 说明

- 本项目未引入任何 LLM 客户端 SDK；`OpenAICompatibleProvider` 仅使用 Python 标准库 `urllib` 访问 OpenAI 兼容的 chat completions 接口，默认不启用。
- 场景 XML、方块/容器几何与全部场景材质为项目自建。
