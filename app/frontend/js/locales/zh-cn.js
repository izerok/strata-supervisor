// Simplified Chinese (zh-CN) strings for the web UI. Keys are the English texts as they appear on the page;
// patterns match texts with values in them ($1, $2, ... in order). English is the source language: a text
// with no entry here stays English. Generated from the UI strings; edit freely, keep placeholders in order.

export const ZH_CN = {
 "(\\u201cParallel requests\\u201d in the config); \\u201crunning\\u201d counts the busy ones.": "（配置中的“并行请求”）；“运行中”统计忙碌的那些。",
 "(not downloaded yet)": "（尚未下载）",
 "(one host port is enough).": "（一个宿主机端口就够了）。",
 ", part read from the SSD": "，一部分从 SSD 读取",
 ", then choose that folder as your own model files in this config.": "，然后在本配置中把该文件夹选作你自己的模型文件。",
 ", which this image does not have (made by an image for another card or engine version). Strata writes them again; the model files are kept.": "，本镜像没有这个（由其他卡或引擎版本的镜像生成）。Strata 会重新写出；模型文件会保留。",
 ". A new model can be loaded only after it is stopped.": "。停下后才能加载新模型。",
 ". The API and the web UI need different ports.": "。API 与网页界面需要不同的端口。",
 ". The web UI shows it on request.": "。网页界面可按需显示它。",
 ". Unload it first.": "。请先卸载。",
 "0 = fit to the cards": "0 = 按卡适配",
 "0 or 1: this model answers one request at a time.": "0 或 1：该模型一次回答一个请求。",
 "1 ready": "1 个就绪",
 ": 'group' must be a list of [[group]] tables.": "：'group' 必须是 [[group]] 表的列表。",
 "; fp8 needs CUDA": "；fp8 需要 CUDA",
 "; leave it empty for this model.": "；该模型请留空。",
 "; the log says more.": "；日志里有更多信息。",
 "A context size such as 32k, 128k, 1m or a number of tokens.": "上下文大小，如 32k、128k、1m 或 token 数。",
 "A group needs a name.": "分组需要名称。",
 "A model is loaded or loading. Unload it first, so no file in use is deleted.": "已有模型加载或正在加载。请先卸载，以免删除正在使用的文件。",
 "A model is loaded or loading. Unload it first.": "已有模型加载或正在加载。请先卸载。",
 "A newer file of this model is available (re-run setup for it); the one you have keeps working and is not deleted.": "该模型有较新的文件可用（为它重新运行 setup）；现有文件继续可用且不会被删除。",
 "A quick test with the loaded model. Not saved.": "用已加载模型快速测试。不保存。",
 "A quick test with the loaded model. Pictures go along with a message (button, paste or drop). Not saved.": "用已加载模型快速测试。图片可随消息发送（按钮、粘贴或拖放）。不保存。",
 "A: all in VRAM": "A：全部在显存",
 "API key": "API 密钥",
 "Add pictures (or paste or drop them here)": "添加图片（或在此粘贴、拖放）",
 "Advanced": "高级",
 "Affected configs:": "受影响的配置：",
 "After a load, the right column shows the limits Strata gave the engine for this config (its context, cards and parallel requests).": "加载后，右栏会显示 Strata 为本配置给引擎的限额（其上下文、卡和并行请求）。",
 "After a load, the right column shows where the engine put the experts, from its log.": "加载后，右栏会根据引擎日志显示专家被放在哪里。",
 "All experts stay in RAM, including those on the cards. Uses the most RAM. No reads from the SSD.": "所有专家都留在内存中，包括卡上的那些。用内存最多。不读 SSD。",
 "An unload is already in progress.": "卸载已在进行中。",
 "An unload is in progress.": "卸载进行中。",
 "Architecture": "架构",
 "Asks Strata what loading this model would need: how much is still to download, and": "询问 Strata 加载该模型需要什么：还有多少要下载，以及",
 "At most": "至多",
 "At most 2000 characters.": "至多 2000 个字符。",
 "At most 32 lines.": "至多 32 行。",
 "Available:": "可用：",
 "B: VRAM + RAM": "B：显存 + 内存",
 "Balanced": "均衡",
 "Board": "主板",
 "Both": "两者",
 "By model": "按模型",
 "C: VRAM + RAM + SSD (slow)": "C：显存 + 内存 + SSD（慢）",
 "CPU threads for experts": "专家用 CPU 线程",
 "CPU threads work on the experts not on the card · 0 = off; answers stay the same": "CPU 线程处理不在卡上的专家 · 0 = 关；答案不变",
 "Cancel": "取消",
 "Cancel loading": "取消加载",
 "Card": "卡",
 "Cards": "卡",
 "Change": "更改",
 "Changes are only accepted from this page (Origin does not match Host).": "只接受来自本页面的更改（Origin 与 Host 不匹配）。",
 "Changes need Content-Type: application/json.": "更改需要 Content-Type: application/json。",
 "Chat": "对话",
 "Check download": "检查下载",
 "Checking the v3 file": "正在检查 v3 文件",
 "Choose a folder from the list.": "从列表中选择文件夹。",
 "Choose a model": "选择模型",
 "Choose a model.": "选择模型。",
 "Choose the folder with your GGUF files.": "选择存放 GGUF 文件的文件夹。",
 "Choose which of Strata's versions these files are.": "选择这些文件是 Strata 的哪个版本。",
 "Close": "关闭",
 "Close (Esc)": "关闭 (Esc)",
 "Close list": "关闭列表",
 "Coder": "Coder",
 "Coding": "编程",
 "Collapse all": "全部折叠",
 "Compact": "紧凑",
 "Configs that cannot be read": "无法读取的配置",
 "Container (Docker)": "容器 (Docker)",
 "Container OS": "容器操作系统",
 "Container RAM limit:": "容器内存上限：",
 "Container limit": "容器上限",
 "Container log": "容器日志",
 "Container now:": "容器当前：",
 "Context": "上下文",
 "Context cache (main card)": "上下文缓存（主卡）",
 "Conversation cache": "会话缓存",
 "Could not read a file:": "无法读取文件：",
 "Could not read the nvidia-smi output:": "无法读取 nvidia-smi 输出：",
 "Could not remove": "无法移除",
 "Could not start Strata's `strata models move-to-main`:": "无法启动 Strata 的 `strata models move-to-main`：",
 "Could not start Strata's `strata models update`:": "无法启动 Strata 的 `strata models update`：",
 "Could not start Strata's setup:": "无法启动 Strata 的 setup：",
 "Could not start strata launch:": "无法启动 strata launch：",
 "Could not write": "无法写入",
 "DFlash2 (fetches 0.8 GB once)": "DFlash2（一次性获取 0.8 GB）",
 "DFlash2 (fetches its drafter once)": "DFlash2（一次性获取其草稿模型）",
 "DFly2, built into the model file": "DFly2，内置于模型文件",
 "Dashboard": "仪表盘",
 "Delete": "删除",
 "Delete the group (its configs stay)": "删除分组（其配置保留）",
 "Delete these settings": "删除这些设置",
 "Delete this build's files": "删除此构建的文件",
 "Download": "下载",
 "Download and warnings": "下载与警告",
 "Draft layer": "草稿层",
 "Draft layer (MTP)": "草稿层 (MTP)",
 "Drafter": "草稿模型",
 "Drag to change the width; double-click for the default": "拖动改变宽度；双击恢复默认",
 "Driver": "驱动",
 "Drop pictures here": "把图片拖到这里",
 "Each group needs a name and a list of configs.": "每个分组需要名称和配置列表。",
 "Edit": "编辑",
 "Empty or a whole number of MiB, 0 to 262144.": "留空或 0 到 262144 的整数 MiB。",
 "Engine": "引擎",
 "Engine backend": "引擎后端",
 "Engine itself": "引擎本身",
 "Engine log": "引擎日志",
 "Engine settings": "引擎设置",
 "Enter": "发送",
 "Environment": "环境",
 "Estimate": "估算",
 "Every config is in a group. Drag one here to take it out of its group.": "每个配置都在某个分组里。把一个拖到这里可将其移出分组。",
 "Expand all": "全部展开",
 "Expert skip": "专家跳过",
 "Experts": "专家",
 "Experts in RAM": "内存中的专家",
 "Experts kept on a graphics card are left out of RAM. Uses much less RAM. No reads from the SSD.": "留在显卡上的专家不占内存。用内存少得多。不读 SSD。",
 "Experts on the cards": "卡上的专家",
 "Experts on the main card": "主卡上的专家",
 "Family": "系列",
 "Fastest": "最快",
 "File error:": "文件错误：",
 "Files": "文件",
 "First card": "第一张卡",
 "Fix the file by hand or open": "手动修复该文件或打开",
 "Flagship": "旗舰",
 "Folder": "文件夹",
 "Formatted": "格式化",
 "From the model files": "来自模型文件",
 "Full model": "完整模型",
 "GGUF file": "GGUF 文件",
 "GGUF version": "GGUF 版本",
 "Give exactly one card the role main.": "恰好给一张卡 main 角色。",
 "Give the settings a name.": "给设置起个名字。",
 "Graphics cards": "显卡",
 "Hardware": "硬件",
 "Hardware overview:": "硬件概览：",
 "Hide its configs": "隐藏其配置",
 "Hide its files": "隐藏其文件",
 "Hide key": "隐藏密钥",
 "Hide the configs": "隐藏配置",
 "High quality": "高质量",
 "Highest quality": "最高质量",
 "Host kernel": "宿主机内核",
 "Hy4-Flash also reads its Engram file from the SSD all the time, so it needs a fast SSD.": "Hy4-Flash 还一直从 SSD 读取其 Engram 文件，因此需要快速 SSD。",
 "KV format": "KV 格式",
 "Keeps up to N GiB of experts in RAM and reads the rest from the SSD when needed.": "在内存中保留至多 N GiB 专家，其余按需从 SSD 读取。",
 "Last request:": "上次请求：",
 "Later cards": "其余卡",
 "Launch": "启动",
 "Launch & Engine": "启动与引擎",
 "Launch output": "启动输出",
 "Less RAM": "更少内存",
 "Live figures show up when the model is ready.": "模型就绪后会显示实时数据。",
 "Load": "加载",
 "Loaded model": "已加载模型",
 "Logical threads": "逻辑线程",
 "Logs": "日志",
 "Loop (2 steps)": "Loop（2 步）",
 "Lossless": "无损",
 "MTP file": "MTP 文件",
 "Make a group of your own": "新建自己的分组",
 "Memory": "内存",
 "Memory tier": "内存层级",
 "Message (Enter sends, Shift+Enter for a new line; while an answer runs it waits in the queue)": "消息（Enter 发送，Shift+Enter 换行；回答进行中时会排队等待）",
 "Method not allowed.": "方法不允许。",
 "MiB used": "MiB 已用",
 "Model": "模型",
 "Model configs": "模型配置",
 "Models": "模型",
 "More than Strata offers for this model.": "超过 Strata 为该模型提供的上限。",
 "More than the model was trained for: allowed, but answers can get less reliable.": "超过模型训练长度：允许，但回答可能不那么可靠。",
 "Move to another group": "移到其他分组",
 "Move: prepare it once for Strata's faster engine": "移动：一次性为 Strata 更快的引擎做准备",
 "Moving: Strata prepares the model for its faster engine": "移动中：Strata 正在为其更快的引擎准备模型",
 "My groups": "我的分组",
 "NVFP4 (NVIDIA, trained for FP4)": "NVFP4（NVIDIA，为 FP4 训练）",
 "NVFP4 (NVIDIA’s version)": "NVFP4（NVIDIA 版）",
 "NVFP4 (Strata’s version)": "NVFP4（Strata 版）",
 "NVIDIA: start the container with --gpus all and install the NVIDIA driver plugin on Unraid (driver 580.65 or newer for cuda13). AMD: add --device /dev/kfd --device /dev/dri --group-add video. Then check that the image flavor matches the card.": "NVIDIA：用 --gpus all 启动容器，并在 Unraid 上安装 NVIDIA 驱动插件（cuda13 需驱动 580.65 或更新）。AMD：添加 --device /dev/kfd --device /dev/dri --group-add video。然后确认镜像 flavor 与卡匹配。",
 "Name": "名称",
 "Name of the new group:": "新分组的名称：",
 "New chat": "新对话",
 "New config": "新配置",
 "New group": "新分组",
 "No .gguf files in this folder. The shards of one model belong directly in it, not in sub-folders.": "该文件夹中没有 .gguf 文件。一个模型的分片应直接放在其中，而不是子文件夹里。",
 "No API_KEY was set, so a key was made and kept in": "未设置 API_KEY，因此生成了一个密钥并保存在",
 "No card query for backend": "后端无卡查询",
 "No cards found.": "未找到卡。",
 "No cards found. Strata chooses.": "未找到卡。由 Strata 选择。",
 "No engine log for this model yet.": "该模型尚无引擎日志。",
 "No engine log yet.": "尚无引擎日志。",
 "No folders in /models.": "/models 中没有文件夹。",
 "No launch of this model since the container started.": "容器启动以来该模型未启动过。",
 "No launch or update since the container started.": "容器启动以来未启动或更新过。",
 "No messages yet.": "尚无消息。",
 "No model configs yet. Use “New config”.": "尚无模型配置。使用“新配置”。",
 "No model is loaded.": "未加载模型。",
 "No model is loaded. Each model's last engine log is on its own page.": "未加载模型。每个模型的最后引擎日志在其自己的页面上。",
 "No model loaded in Strata.": "Strata 中未加载模型。",
 "No model was started by this UI.": "本界面未启动过模型。",
 "No request yet.": "尚无请求。",
 "No swap on the host.": "宿主机无交换。",
 "No values delivered by Strata for this model.": "Strata 未为该模型提供数值。",
 "No warnings.": "无警告。",
 "Normal": "普通",
 "Not found.": "未找到。",
 "Not in Strata's list. Check family and version below.": "不在 Strata 列表中。检查下面的系列和版本。",
 "Notes": "备注",
 "Notes are limited to": "备注上限为",
 "Nothing is known about": "不了解",
 "Nothing is loaded until you press Load on the model page.": "在模型页按“加载”之前不会加载任何东西。",
 "Nothing is mounted at /models.": "/models 处未挂载任何东西。",
 "Nothing yet.": "尚无。",
 "On several cards Strata sets none and the engine places the experts itself.": "多卡时 Strata 不设置，引擎自行放置专家。",
 "Only lowercase letters, digits, '-' and '_', starting with a letter (no capitals, no spaces).": "仅小写字母、数字、'-' 和 '_'，且以字母开头（无大写、无空格）。",
 "Only what no card holds": "仅卡装不下的部分",
 "Open": "打开",
 "Open the Hardware page": "打开硬件页",
 "Other models": "其他模型",
 "Own GGUF files": "自己的 GGUF 文件",
 "Own model files": "自己的模型文件",
 "PCI address": "PCI 地址",
 "PLE table": "PLE 表",
 "Package id": "包 id",
 "Parallel requests": "并行请求",
 "Phase": "阶段",
 "Physical cores": "物理核心",
 "Picture": "图片",
 "Pictures": "图片",
 "Pictures (vision)": "图片（视觉）",
 "Plan": "计划",
 "Port": "端口",
 "Ports in the container": "容器内端口",
 "Power": "功耗",
 "Power limit": "功耗上限",
 "Prepared Strata model": "已准备的 Strata 模型",
 "Queue": "队列",
 "Queue this message: it is sent when the answer has finished": "把此消息排队：回答结束后发送",
 "RAM budget": "内存预算",
 "RAM in total": "内存总计",
 "RAM mode": "内存模式",
 "Read from the SSD": "从 SSD 读取",
 "Reading the prompt": "正在读取提示词",
 "Reading the prompt now.": "正在读取提示词。",
 "Reads experts straight from the model files. The system frees this RAM when other programs need it. Uses the least fixed RAM.": "直接从模型文件读取专家。其他程序需要内存时系统会释放。固定内存占用最少。",
 "Remove": "移除",
 "Remove from the queue": "从队列移除",
 "Removed the run settings": "已移除运行设置",
 "Removes only the settings file. The model files in /data stay.": "仅移除设置文件。/data 中的模型文件保留。",
 "Rename the group": "重命名分组",
 "Requests wait for a free slot.": "请求等待空闲槽位。",
 "Run": "运行",
 "SSD reads": "SSD 读取",
 "Save": "保存",
 "Saved changes apply at the next load.": "保存的更改在下次加载时生效。",
 "Say which entry to delete.": "说明要删除哪一项。",
 "Seen at the last start": "上次启动时所见",
 "Send": "发送",
 "Send a Content-Length.": "请发送 Content-Length。",
 "Send the queued messages, one after the other": "依次发送排队的消息",
 "Set a version (e.g. Q2_0) or a folder with your own model files.": "设置版本（如 Q2_0）或存放你自己模型文件的文件夹。",
 "Set at the last start": "上次启动时设置",
 "Settings": "设置",
 "Settings must be an object.": "设置必须是对象。",
 "Show its configs": "显示其配置",
 "Show its files": "显示其文件",
 "Show only the bars": "仅显示条",
 "Show the answer as the model wrote it (to copy it as is)": "按模型原样显示回答（便于原样复制）",
 "Show the answer formatted": "格式化显示回答",
 "Show the changelog": "显示更新日志",
 "Show the configs": "显示配置",
 "Show the details": "显示详情",
 "Since the load:": "自加载以来：",
 "Small memory": "小内存",
 "Smallest": "最小",
 "Sockets": "插槽",
 "Source": "来源",
 "Speed": "速度",
 "Split over all cards": "分到所有卡",
 "Start checks": "启动检查",
 "Start checks failed: loading a model stays blocked until this is fixed and the container is restarted.": "启动检查失败：修复并重启容器前，加载模型一直被阻止。",
 "Stop": "停止",
 "Stop this answer; queued messages wait until you press Send": "停止此回答；排队消息等你按发送",
 "Strata Supervisor error:": "Strata Supervisor 错误：",
 "Strata Supervisor error: the web UI is not reachable.": "Strata Supervisor 错误：网页界面不可达。",
 "Strata Supervisor info:": "Strata Supervisor 信息：",
 "Strata Supervisor info: Stopped.": "Strata Supervisor 信息：已停止。",
 "Strata Supervisor info: The chat works only while this config is loaded. Load it first.": "Strata Supervisor 信息：对话仅在本配置加载时可用。请先加载。",
 "Strata Supervisor info: This config reads no pictures. Turn on “Pictures (vision)” in its Settings and load it again.": "Strata Supervisor 信息：本配置不读图片。在其设置中打开“图片（视觉）”并重新加载。",
 "Strata accepted this folder but did not say which model it is.": "Strata 接受了该文件夹，但未说明它是什么模型。",
 "Strata can prepare this model once for its faster main engine (about {minutes} min, {gb} GB of disk; nothing is downloaded, the files you have stay). Strata's own launch does not do it, so the button runs Strata's command strata models move-to-main for it.": "Strata 可一次性为其更快的引擎准备该模型（约 {minutes} 分钟，{gb} GB 磁盘；不下载任何东西，现有文件保留）。Strata 自己的 launch 不做这件事，因此该按钮为它运行 Strata 的命令 strata models move-to-main。",
 "Strata cannot move it now; see its note.": "Strata 现在无法移动它；见其备注。",
 "Strata cannot move this model now; the note on the Models page says why.": "Strata 现在无法移动该模型；「模型」页的备注说明了原因。",
 "Strata could not check this folder (exit code": "Strata 无法检查该文件夹（退出码",
 "Strata counted more RAM than this container has, so more is read from the SSD.": "Strata 计算的内存超过本容器拥有的，因此更多内容从 SSD 读取。",
 "Strata does not answer on its port right now (a model may be starting). Try again in a moment.": "Strata 现在不在其端口应答（模型可能正在启动）。稍后再试。",
 "Strata does not offer DFlash2 for this build on this card.": "Strata 不为此卡上的该构建提供 DFlash2。",
 "Strata downloads it again at their next load.": "Strata 会在其下次加载时重新下载。",
 "Strata error:": "Strata 错误：",
 "Strata error: no answer.": "Strata 错误：无应答。",
 "Strata has not downloaded a model yet.": "Strata 尚未下载模型。",
 "Strata info:": "Strata 信息：",
 "Strata is updating this model. Open the Models page.": "Strata 正在更新该模型。打开「模型」页。",
 "Strata measured:": "Strata 实测：",
 "Strata models": "Strata 模型",
 "Strata reported": "Strata 报告",
 "Strata settings": "Strata 设置",
 "Strata's /metrics on port": "端口上的 Strata /metrics",
 "Strata's choice": "Strata 的选择",
 "Strata's choice (DFlash2 on RTX 4090 and RTX 50, else the draft layer)": "Strata 的选择（RTX 4090 与 RTX 50 上 DFlash2，否则草稿层）",
 "Strata's choice (MTP file)": "Strata 的选择（MTP 文件）",
 "Strata's choice (as installed)": "Strata 的选择（按已安装）",
 "Strata's choice (auto)": "Strata 的选择（自动）",
 "Strata's choice (high)": "Strata 的选择（高）",
 "Strata's choice (measured at the first start)": "Strata 的选择（首次启动时实测）",
 "Strata's choice (off)": "Strata 的选择（关）",
 "Strata's choice: Strata picks the cards and their roles when the model loads. Pick a role on a card to set them yourself.": "Strata 的选择：加载模型时由 Strata 挑选卡及其角色。在一张卡上选角色即可自行设置。",
 "Strata's default": "Strata 的默认",
 "Strata's default (fp8 on NVIDIA, else fp16)": "Strata 的默认（NVIDIA 上 fp8，否则 fp16）",
 "Strata's default (int8)": "Strata 的默认（int8）",
 "Strata's figures": "Strata 的数据",
 "Strata's model family; empty only when the version is unique": "Strata 的模型系列；仅当版本唯一时可留空",
 "Strata's model list could not be read (exit code": "无法读取 Strata 的模型列表（退出码",
 "Strata's model list is not available. Type family and version below.": "Strata 的模型列表不可用。请在下面输入系列和版本。",
 "Strata's move finished:": "Strata 的移动完成：",
 "Strata's name for the version, e.g. Q2_0, IQ3_S, Gyro-S": "Strata 对版本的命名，如 Q2_0、IQ3_S、Gyro-S",
 "Strata's plan": "Strata 的计划",
 "Strata's setup": "Strata 的 setup",
 "Strata's setup cannot download": "Strata 的 setup 无法下载",
 "Strata's setup finished: the newer file for": "Strata 的 setup 完成：较新的文件",
 "Strata's setup is already updating model files.": "Strata 的 setup 已在更新模型文件。",
 "Strata's setup is updating model files.": "Strata 的 setup 正在更新模型文件。",
 "Strata's setup is updating model files. Wait until it has finished.": "Strata 的 setup 正在更新模型文件。请等它完成。",
 "Strata's update finished:": "Strata 的更新完成：",
 "Supervisor": "Supervisor",
 "Swap": "交换",
 "System": "系统",
 "System memory": "系统内存",
 "Test chat": "测试对话",
 "The API port placeholder is not running.": "API 端口占位程序未运行。",
 "The RAM budget can be at most": "内存预算至多",
 "The RAM budget must be 1 to 4096 GiB.": "内存预算必须是 1 到 4096 GiB。",
 "The body is not valid JSON.": "正文不是有效的 JSON。",
 "The body must be a JSON object.": "正文必须是 JSON 对象。",
 "The chunked request body is malformed.": "分块请求正文格式错误。",
 "The config folder is not known.": "配置文件夹未知。",
 "The data folder is not known.": "数据文件夹未知。",
 "The draft layer is off, so there is no drafter to choose: leave the drafter empty or turn the draft layer on.": "草稿层已关，因此没有草稿模型可选：把草稿模型留空或打开草稿层。",
 "The engine in this image cannot run on this computer:": "本镜像中的引擎无法在这台电脑上运行：",
 "The engine sees an NVIDIA card, but the container cannot use it. Start the container with --gpus all (needs the NVIDIA driver plugin on Unraid, or the NVIDIA Container Toolkit).": "引擎看到一张 NVIDIA 卡，但容器无法使用它。用 --gpus all 启动容器（Unraid 需 NVIDIA 驱动插件，或 NVIDIA Container Toolkit）。",
 "The estimate follows Strata's rules with sizes measured on one card; the real values come from the engine log after a load.": "估算遵循 Strata 的规则，大小在一张卡上测得；真实值来自加载后的引擎日志。",
 "The file cache (model files read at load) is not counted: the system frees it when RAM is needed.": "文件缓存（加载时读取的模型文件）不计入：需要内存时系统会释放它。",
 "The group name": "分组名",
 "The groups must be a list.": "分组必须是列表。",
 "The kernel lists no AMD compute device (": "内核未列出 AMD 计算设备（",
 "The memory figures on the model page are Strata's own.": "模型页上的内存数据是 Strata 自己的。",
 "The model folder must be an absolute path inside the container, e.g. /data/gguf/IQ3_S.": "模型文件夹必须是容器内的绝对路径，如 /data/gguf/IQ3_S。",
 "The model folder must be inside": "模型文件夹必须在",
 "The request body is missing a valid length or is too big.": "请求正文缺少有效长度或过大。",
 "The request body is too big.": "请求正文过大。",
 "The request has no valid Content-Length.": "请求没有有效的 Content-Length。",
 "The shards belong to different sets (their '-of-N' differs).": "分片属于不同的集合（其 '-of-N' 不同）。",
 "The start checks failed, so loading is blocked. See the problems at the top.": "启动检查失败，因此加载被阻止。见顶部的问题。",
 "The web UI cannot listen on port": "网页界面无法监听端口",
 "Their next load fails until the folder is back.": "其下次加载会失败，直到文件夹回来。",
 "Theme": "主题",
 "There are no settings for": "没有设置",
 "There is already a group called": "已有名为",
 "Thinking": "思考",
 "Thinking effort": "思考强度",
 "This CPU has no AVX2. The engine is built for AVX2 and may stop with 'illegal instruction'.": "此 CPU 没有 AVX2。引擎为 AVX2 构建，可能以 'illegal instruction' 停止。",
 "This config reads no pictures": "本配置不读图片",
 "This entry has no newer file (any more). Reload the page.": "该项没有（不再有）较新的文件。刷新页面。",
 "This entry is not in the lists (any more). Reload the page.": "该项不在（不再在）列表中。刷新页面。",
 "This host name is not allowed (ALLOWED_HOSTS).": "不允许此主机名 (ALLOWED_HOSTS)。",
 "This is an AMD card, but /dev/kfd is not in the container. Add: --device /dev/kfd --device /dev/dri --group-add video": "这是 AMD 卡，但 /dev/kfd 不在容器中。添加：--device /dev/kfd --device /dev/dri --group-add video",
 "This is an Intel card, but /dev/dri is not in the container. Add: --device /dev/dri": "这是 Intel 卡，但 /dev/dri 不在容器中。添加：--device /dev/dri",
 "This model is loaded. Saved changes apply at its next load.": "该模型已加载。保存的更改在其下次加载时生效。",
 "This model runs on the main card only.": "该模型仅在主卡上运行。",
 "Toggle sidebar": "切换侧边栏",
 "Turbo SSD": "Turbo SSD",
 "Ungrouped": "未分组",
 "Unknown settings:": "未知设置：",
 "Unload": "卸载",
 "Unload did not finish: the model is": "卸载未完成：模型为",
 "Unload the model first.": "请先卸载模型。",
 "Unloading.": "卸载中。",
 "Update available: v3 ({gb} GB). The v2 file you have keeps working until the new one is downloaded and checked; it is deleted last.": "有更新可用：v3（{gb} GB）。现有 v2 文件在新文件下载并检查前继续可用；它最后被删除。",
 "Update model": "更新模型",
 "Update runs Strata's command strata models update for it.": "更新为它运行 Strata 的命令 strata models update。",
 "Update will re-run the setup for it.": "更新会为它重新运行 setup。",
 "Update: download the newer file": "更新：下载较新的文件",
 "Updating: Strata's setup is downloading the newer file": "更新中：Strata 的 setup 正在下载较新的文件",
 "VRAM budget": "显存预算",
 "VRAM reserve": "显存预留",
 "VRAM reserve and RAM": "显存预留与内存",
 "VRAM reserve, first card": "显存预留，第一张卡",
 "VRAM reserve, later cards (none with these roles)": "显存预留，其余卡（这些角色下没有）",
 "VRAM unknown": "显存未知",
 "Vendor": "厂商",
 "Version": "版本",
 "Waiting for a request.": "等待请求。",
 "What does not fit in VRAM and RAM is read from the SSD while the model answers: that is much slower.": "装不进显存和内存的内容在模型回答时从 SSD 读取：那慢得多。",
 "What is this?": "这是什么？",
 "\\u201cStrata measured\\u201d is Strata's own test on this PC whether drafting pays off.": "“Strata 实测”是 Strata 在这台电脑上自测草稿是否划算。",
 "` did not finish; the log says more.": "` 未完成；日志里有更多信息。",
 "` gave no result; the log says more.": "` 未给出结果；日志里有更多信息。",
 "`strata components engine` gave no readable answer (exit code": "`strata components engine` 未给出可读应答（退出码",
 "`strata models list` gave no readable answer (exit code": "`strata models list` 未给出可读应答（退出码",
 "a few": "少数",
 "a folder in /models with the .gguf files of one model; Strata says which model it is": "/models 中存放一个模型 .gguf 文件的文件夹；Strata 会说明它是什么模型",
 "a folder under /models and choose that folder under \"GGUF file\".": "/models 下的文件夹，并在“GGUF 文件”下选择该文件夹。",
 "a header string is implausibly long": "头字符串长得不合理",
 "a part": "一部分",
 "advanced settings.": "高级设置。",
 "all passed": "全部通过",
 "although the files are on disk. Pick another version.": "尽管文件在磁盘上。请选择其他版本。",
 "and with pictures on. The engine, its buffers and the context cache come on top.": "且打开图片时。引擎、其缓冲区和上下文缓存另计。",
 "answered HTTP": "应答 HTTP",
 "booleans are not used in these files": "这些文件中不使用布尔值",
 "but they cannot be downloaded again.": "但它们无法再次下载。",
 "can be slower": "可能更慢",
 "cannot be loaded": "无法加载",
 "cannot be read (": "无法读取（",
 "cannot be read:": "无法读取：",
 "cannot write": "无法写入",
 "characters). Use": "个字符）。使用",
 "characters.": "个字符。",
 "container limit": "容器上限",
 "contains a control character.": "含有控制字符。",
 "context and engine": "上下文与引擎",
 "core id": "核心 id",
 "cpu_coexec must be 0 (off) or 1 to 64 threads.": "cpu_coexec 必须是 0（关）或 1 到 64 线程。",
 "does not fit there in RAM (or on the SSD). The other cards stay off.": "在内存（或 SSD）中装不下。其余卡保持关闭。",
 "download not finished": "下载未完成",
 "drafting is only for Qwen4-35B-A3B and the Qwen3.8-Flash-Next Coder; leave it empty for this model.": "草稿仅适用于 Qwen4-35B-A3B 和 Qwen3.8-Flash-Next Coder；该模型请留空。",
 "e.g. 32k, 128k or tokens": "如 32k、128k 或 token 数",
 "e.g. qwen": "如 qwen",
 "earlier request and not read again.": "更早的请求，不再重读。",
 "ended with exit code": "以退出码结束",
 "engine settings (--set) and notes": "引擎设置 (--set) 与备注",
 "exit code": "退出码",
 "extra_set must be a list of KEY=VALUE texts.": "extra_set 必须是 KEY=VALUE 文本的列表。",
 "faster engine available": "有更快的引擎可用",
 "fields, got": "个字段，得到",
 "first card in Strata's order · empty = Strata's default": "Strata 顺序中的第一张卡 · 留空 = Strata 的默认",
 "fit to the cards": "按卡适配",
 "fixed once saved": "保存后固定",
 "for this container": "为本容器",
 "fp16 (half of fp32)": "fp16（fp32 的一半）",
 "fp16 (twice int8)": "fp16（int8 的两倍）",
 "fp16 or fp8 on this backend; k8v8 and k8v4 need CUDA": "此后端 fp16 或 fp8；k8v8 与 k8v4 需要 CUDA",
 "fp32 (Strata's default)": "fp32（Strata 的默认）",
 "fp8 (a quarter of fp32)": "fp8（fp32 的四分之一）",
 "fp8 (half of fp16)": "fp8（fp16 的一半）",
 "from here. Download": "从这里。下载",
 "full precision, BF16 (41 GB, about 19 GB more)": "全精度，BF16（41 GB，约多 19 GB）",
 "has two roles.": "有两个角色。",
 "host, no container limit": "宿主机，无容器上限",
 "how hard it thinks before it answers; off answers at once. A request can still ask for another level.": "回答前思考多用力；关则立即回答。请求仍可要求其他级别。",
 "in VRAM": "在显存中",
 "in the header": "在头中",
 "in the last request": "在上次请求中",
 "in this request": "在本请求中",
 "int8 (default)": "int8（默认）",
 "is busy (": "被占用（",
 "is downloaded.": "已下载。",
 "is in two groups:": "在两个分组中：",
 "is missing). Is the amdgpu driver loaded on the host?": "缺失）。宿主机加载了 amdgpu 驱动吗？",
 "is mounted read-only, so the web UI cannot delete there. Mount it without :ro, or delete on the host.": "以只读方式挂载，因此网页界面无法在那里删除。不带 :ro 挂载，或在宿主机上删除。",
 "is not KEY=VALUE (no spaces, the key made of letters, digits, '_', '.', '-').": "不是 KEY=VALUE（无空格，键由字母、数字、'_'、'.'、'-' 组成）。",
 "is not a card role: use e.g. 0=main,1=helper (main, helper or off).": "不是卡角色：如 0=main,1=helper（main、helper 或 off）。",
 "is not a context size: e.g. 32k, 128k, 1m or a number of tokens.": "不是上下文大小：如 32k、128k、1m 或 token 数。",
 "is not a model family: lowercase letters, digits, '_', '.', '-'.": "不是模型系列：小写字母、数字、'_'、'.'、'-'。",
 "is not a number. Use a numeric user or group ID, e.g.": "不是数字。使用数字用户或组 ID，如",
 "is not a port number (1 to 65535).": "不是端口号（1 到 65535）。",
 "is not a valid model name: use lowercase letters, digits, '-' and '_', start with a letter, at most": "不是有效的模型名：使用小写字母、数字、'-' 和 '_'，以字母开头，至多",
 "is not a version: letters, digits, '_', '.', '-'.": "不是版本：字母、数字、'_'、'.'、'-'。",
 "is not known": "未知",
 "is not mapped to a host folder, so its content is lost when the container is removed. Add:": "未映射到宿主机文件夹，因此容器移除时其内容丢失。添加：",
 "is not writable (": "不可写（",
 "is only for": "仅适用于",
 "is set by the form or the launcher, not in the advanced list.": "由表单或启动器设置，不在高级列表中。",
 "is still loading.": "仍在加载。",
 "is the loaded model. Unload it first.": "是已加载的模型。请先卸载。",
 "is the v3 file now.": "现在是 v3 文件。",
 "its default": "其默认",
 "its files": "其文件",
 "k8v4 (23 % less than int8)": "k8v4（比 int8 少 23 %）",
 "k8v4 (less than int8)": "k8v4（比 int8 少）",
 "last request:": "上次请求：",
 "later cards · empty = Strata's default": "其余卡 · 留空 = Strata 的默认",
 "launch does not do it; start it on the Models page.": "launch 不做这件事；在「模型」页启动。",
 "leaves out experts that carry little of a token's weight; about 1 word in 60 differs": "略过对 token 权重贡献小的专家；约每 60 个词有 1 个不同",
 "little slower": "稍慢",
 "load unknown": "负载未知",
 "loading (downloading)": "加载中（下载中）",
 "loads it only where it pays": "仅在划算处加载",
 "lowercase, used for Strata's preset": "小写，用于 Strata 的预设",
 "manual download": "手动下载",
 "measured: running now": "实测：正在运行",
 "medium (faster, slightly less exact)": "中（更快，略不精确）",
 "model name": "模型名",
 "modes, reads from disk. The more are found in VRAM, the faster the answers.": "模式，从磁盘读取。在显存中找到的越多，回答越快。",
 "move of": "移动",
 "mtp 'auto' is only for Ling-3.2-Air and Qwen4-35B-A3B; leave it empty for Strata's choice.": "mtp 'auto' 仅适用于 Ling-3.2-Air 和 Qwen4-35B-A3B；留空为 Strata 的选择。",
 "must be 0 (Strata's choice) or 1 to 4096 GiB.": "必须是 0（Strata 的选择）或 1 到 4096 GiB。",
 "must be 0 to 262144 MiB.": "必须是 0 到 262144 MiB。",
 "must be a list of config names.": "必须是配置名列表。",
 "must be a whole number or empty.": "必须是整数或留空。",
 "must be a whole number.": "必须是整数。",
 "must be one of": "必须是其中之一",
 "must be text.": "必须是文本。",
 "no drafted tokens yet": "尚无草稿 token",
 "no limit set": "未设置上限",
 "no longer offered": "不再提供",
 "no longer offered by Strata": "Strata 不再提供",
 "no longer offered, Strata cannot load it": "不再提供，Strata 无法加载它",
 "no measurement": "无实测",
 "no model loaded": "未加载模型",
 "no usable .gguf files": "无可用 .gguf 文件",
 "no values delivered by Strata": "Strata 未提供数值",
 "none loaded": "未加载",
 "none on this engine": "此引擎上没有",
 "none, drafting is off": "无，草稿已关",
 "not a GGUF file": "不是 GGUF 文件",
 "not downloaded yet": "尚未下载",
 "not healthy:": "不健康：",
 "not loaded yet": "尚未加载",
 "not recognised": "未识别",
 "not used by this model": "该模型不使用",
 "not used: this model's engine keeps its own cache format": "不使用：该模型的引擎保留自己的缓存格式",
 "nvidia-smi failed (exit code": "nvidia-smi 失败（退出码",
 "nvidia-smi is not in the container. Start it with --gpus all; on Unraid the NVIDIA driver plugin must be installed.": "nvidia-smi 不在容器中。用 --gpus all 启动它；在 Unraid 上必须安装 NVIDIA 驱动插件。",
 "off (saves about 1 GB VRAM, slower)": "关（省约 1 GB 显存，更慢）",
 "off when the layers are split over several NVIDIA cards": "层分到多张 NVIDIA 卡时关",
 "old drafter, not used since Strata 0.2.23": "旧草稿模型，自 Strata 0.2.23 起不使用",
 "on (built into the model file)": "开（内置于模型文件）",
 "on (faster, may change answers)": "开（更快，可能改变回答）",
 "on (slower, fetches 0.15 GB)": "开（更慢，获取 0.15 GB）",
 "on disk": "在磁盘上",
 "on downloads the picture reader file with the model": "开会随模型下载图片阅读器文件",
 "on the cards and in RAM": "在卡上和内存中",
 "on, reader on the CPU": "开，阅读器在 CPU 上",
 "on, reader on the card": "开，阅读器在卡上",
 "on: it thinks before it answers (shown as reasoning). A request can still ask the other way.": "开：回答前先思考（显示为推理）。请求仍可要求另一种方式。",
 "one KEY=VALUE per line, passed as --set": "每行一个 KEY=VALUE，作为 --set 传入",
 "only with RAM budget or from the model files, slower": "仅内存预算或来自模型文件时，更慢",
 "or how many tokens are written of the request's maximum.": "或写出请求上限的多少 token。",
 "or more; 'openssl rand -hex 24' makes a good one.": "或更多；'openssl rand -hex 24' 可生成一个不错的。",
 "own GGUF": "自己的 GGUF",
 "parallel must be 0 (fit to the cards) or 1 to": "parallel 必须是 0（按卡适配）或 1 到",
 "passed with warnings": "通过但有警告",
 "pasted picture": "粘贴的图片",
 "placeholder (no model)": "占位程序（无模型）",
 "programs, set expert-vram=GiB (the experts' share of the card) under Advanced.": "程序，在「高级」下设置 expert-vram=GiB（专家占卡的份额）。",
 "q4 (11.5 GB)": "q4（11.5 GB）",
 "q4_0 (about half of int8)": "q4_0（约 int8 的一半）",
 "q8 (21.8 GB, more exact)": "q8（21.8 GB，更精确）",
 "reading the prompt": "正在读取提示词",
 "runs on Strata's main engine now.": "现在在 Strata 的主引擎上运行。",
 "sent no JSON object.": "未发送 JSON 对象。",
 "sent no JSON.": "未发送 JSON。",
 "size unknown": "大小未知",
 "status output has no state": "状态输出没有 state",
 "strata launch --plan ended with exit code": "strata launch --plan 以退出码结束",
 "strata:": "strata：",
 "that this image does not have (": "本镜像没有这个（",
 "the build's own table (Q8_0, 21.8 GB)": "构建自己的表（Q8_0，21.8 GB）",
 "the context cache of its 10 attention layers": "其 10 个注意力层的上下文缓存",
 "the context cache on the card: fp16 halves it, fp8 quarters it": "卡上的上下文缓存：fp16 使其减半，fp8 使其变为四分之一",
 "the draft layer (MTP)": "草稿层 (MTP)",
 "the draft layer is off, so there is no drafter to choose": "草稿层已关，因此没有草稿模型可选",
 "the engine's context cache": "引擎的上下文缓存",
 "the file ends inside its header": "文件在头内结束",
 "the header has implausibly many keys": "头有不合理地多的键",
 "the header is implausibly large": "头大得不合理",
 "the model goes over its reasoning a second time; Strata's own builds only": "模型把其推理再过一遍；仅 Strata 自己的构建",
 "the most RAM the engine may hold · 0 = the available RAM less 6 GiB": "引擎可占用的最多内存 · 0 = 可用内存减 6 GiB",
 "the most of the card the engine may use · 0 = what is free": "引擎可使用的卡的最多部分 · 0 = 空闲部分",
 "the same as docker logs": "与 docker logs 相同",
 "this build does not take that table; choose Strata's choice": "此构建不接受该表；选择 Strata 的选择",
 "this build reads no pictures with the installed engine: Strata switches them off": "此构建用已安装引擎不读图片：Strata 将其关闭",
 "this container run": "本次容器运行",
 "this model answers one request at a time": "该模型一次回答一个请求",
 "tier C only: skips a cold expert from the SSD once enough of the routing weight is covered": "仅层级 C：一旦路由权重覆盖足够，就跳过 SSD 上的冷专家",
 "to get the newer file of": "以获取较新的文件",
 "to get the v3 file.": "以获取 v3 文件。",
 "too big": "太大",
 "unknown value type": "未知值类型",
 "unreadable status output:": "不可读的状态输出：",
 "update available": "有更新可用",
 "update of": "更新",
 "vision must be 'off' or 'on' for this model: its engine has its own picture reader.": "该模型的 vision 必须是 'off' 或 'on'：其引擎有自己的图片阅读器。",
 "warnings such as a tight fit or a context beyond the trained length. Nothing is downloaded or started.": "诸如装得紧或上下文超过训练长度的警告。不下载或启动任何东西。",
 "web UI not reachable": "网页界面不可达",
 "what loading these settings would need": "加载这些设置需要什么",
 "what to run": "运行什么",
 "where the experts live; auto lets Strata choose from VRAM, RAM and disk": "专家住在哪里；auto 让 Strata 从显存、内存和磁盘中选择",
 "which GPU does what": "哪张 GPU 做什么",
 "which of Strata's versions these files are; Strata needs it for its prepared data": "这些文件是 Strata 的哪个版本；Strata 需要它做准备数据",
 "with a letter. Rename the file to use it.": "以字母开头。重命名该文件以使用它。",
 "with the PLE table Strata would choose.": "带 Strata 会选择的 PLE 表。",
 "yes, what fits in neither": "是，两者都装不下的",
 "· with the cards and context chosen below": "· 带下面选择的卡和上下文",
 "— Strata's choice —": "— Strata 的选择 —",
 "— choose —": "— 选择 —",
 "— no folders in /models —": "— /models 中没有文件夹 —",
 "— nothing is mounted at /models —": "— /models 处未挂载任何东西 —",
 "version": "版本",
 "unknown": "未知",
 "none": "无",
 "off": "关",
 "on": "开",
 "auto": "自动",
 "host": "宿主机",
 "container": "容器",
 "Overview": "概览",
 "idle": "空闲",
 "high": "高",
 "xhigh": "极高",
 "low": "低",
 "medium": "中",
 "The estimate follows Strata's rules with sizes measured on one card; the real values come from the engine log after a load. The file cache (model files read at load) is not counted: the system frees it when RAM is needed.": "估算遵循 Strata 的规则，大小在一张卡上测得；真实值来自加载后的引擎日志。文件缓存（加载时读取的模型文件）不计入：需要内存时系统会释放它。",
 "Asks Strata what loading this model would need: how much is still to download, and warnings such as a tight fit or a context beyond the trained length. Nothing is downloaded or started.": "询问 Strata 加载该模型需要什么：还有多少要下载，以及诸如装得紧或上下文超过训练长度的警告。不下载或启动任何东西。",
 "the n-gram table the model reads beside its weights; Strata takes q8 when the RAM holds it": "模型在权重旁读取的 n-gram 表；内存装得下时 Strata 取 q8"
};

export const ZH_CN_PATTERNS = [
 [
  "^Strata Supervisor error: nvidia-smi is not in the container\\. Start it with --gpus all; on Unraid the NVIDIA driver plugin must be installed\\.$",
  "Strata Supervisor 错误：nvidia-smi 不在容器中。用 --gpus all 启动它；在 Unraid 上必须安装 NVIDIA 驱动插件。"
 ],
 [
  "^Strata Supervisor error: (.+)$",
  "Strata Supervisor 错误：$1"
 ],
 [
  "^Strata Supervisor info: (.+)$",
  "Strata Supervisor 信息：$1"
 ],
 [
  "^Strata error: Strata's model list could not be read \\(exit code (.+?)\\)\\. Type family and version yourself\\.$",
  "Strata 错误：无法读取 Strata 的模型列表（退出码 $1）。请自行输入系列和版本。"
 ],
 [
  "^CPU load of the whole server, (\\d+) cores$",
  "整台服务器的 CPU 负载，$1 个核心"
 ],
 [
  "^e\\.g\\. (.+)$",
  "如 $1"
 ],
 [
  "^The\\ engine\\ in\\ this\\ image\\ cannot\\ run\\ on\\ this\\ computer:\\ (.*?)\\ NVIDIA:\\ start\\ the\\ container\\ with\\ \\-\\-gpus\\ all\\ and\\ install\\ the\\ NVIDIA\\ driver\\ plugin\\ on\\ Unraid\\ \\(driver\\ 580\\.65\\ or\\ newer\\ for\\ cuda13\\)\\.\\ AMD:\\ add\\ \\-\\-device\\ /dev/kfd\\ \\-\\-device\\ /dev/dri\\ \\-\\-group\\-add\\ video\\.\\ Then\\ check\\ that\\ the\\ image\\ flavor\\ matches\\ the\\ card\\.$",
  "本镜像中的引擎无法在这台电脑上运行：$1 NVIDIA：用 --gpus all 启动容器，并在 Unraid 上安装 NVIDIA 驱动插件（cuda13 需驱动 580.65 或更新）。AMD：添加 --device /dev/kfd --device /dev/dri --group-add video。然后确认镜像 flavor 与卡匹配。"
 ],
 [
  "^Removed\\ the\\ run\\ settings\\ (.*?):\\ they\\ name\\ (.*?),\\ which\\ this\\ image\\ does\\ not\\ have\\ \\(made\\ by\\ an\\ image\\ for\\ another\\ card\\ or\\ engine\\ version\\)\\.\\ Strata\\ writes\\ them\\ again;\\ the\\ model\\ files\\ are\\ kept\\.$",
  "已移除运行设置 $1：它们指向本镜像没有的 $2（由其他卡或引擎版本的镜像生成）。Strata 会重新写出；模型文件会保留。"
 ],
 [
  "^Estimates\\ include\\ the\\ conversation\\ cache\\ \\(up\\ to\\ (.*?)\\)\\ and\\ the\\ engine\\ itself,\\ not\\ the\\ file\\ cache\\ the\\ system\\ frees\\ when\\ needed\\.\\ After\\ a\\ load,\\ the\\ model\\ page\\ shows\\ what\\ Strata\\ reported\\.$",
  "估算包含会话缓存（最多 $1）和引擎本身，不含需要时系统释放的文件缓存。加载后，模型页会显示 Strata 报告的内容。"
 ],
 [
  "^Strata's\\ setup\\ cannot\\ download\\ (.*?)\\ (.*?)\\ from\\ here\\.\\ Download\\ (.*?)\\ by\\ hand\\ into\\ a\\ folder\\ under\\ (.*?),\\ then\\ choose\\ that\\ folder\\ as\\ your\\ own\\ model\\ files\\ in\\ this\\ config\\.$",
  "Strata 的 setup 无法从这里下载 $1 $2。把 $3 手动下载到 $4 下的文件夹，然后在本配置中把该文件夹选作你自己的模型文件。"
 ],
 [
  "^Strata\\ uses\\ at\\ most\\ (.*?)\\ cards\\ for\\ this\\ model\\ on\\ this\\ backend\\.\\ Set\\ the\\ others\\ to\\ Off,\\ or\\ the\\ main\\ card\\ may\\ be\\ left\\ out\\.$",
  "Strata 在此后端为该模型至多使用 $1 张卡。把其余设为关，否则主卡可能被排除。"
 ],
 [
  "^(.*?)\\ is\\ not\\ a\\ valid\\ model\\ name:\\ use\\ lowercase\\ letters,\\ digits,\\ '\\-'\\ and\\ '_',\\ start\\ with\\ a\\ letter,\\ at\\ most\\ (.*?)\\ characters\\.$",
  "$1 不是有效的模型名：使用小写字母、数字、'-' 和 '_'，以字母开头，至多 $2 个字符。"
 ],
 [
  "^What\\ Strata\\ plans\\ for\\ the\\ whole\\ build\\ on\\ this\\ computer\\ \\(weights,\\ PLE\\ table,\\ context\\ cache\\),\\ at\\ a\\ context\\ of\\ (.*?),$",
  "Strata 为本电脑上的整个构建所做的计划（权重、PLE 表、上下文缓存），上下文为 $1，"
 ],
 [
  "^Strata\\ error:\\ Unload\\ did\\ not\\ finish:\\ the\\ model\\ is\\ (.*?)\\.\\ A\\ new\\ model\\ can\\ be\\ loaded\\ only\\ after\\ it\\ is\\ stopped\\.$",
  "Strata 错误：卸载未完成：模型为 $1。停下后才能加载新模型。"
 ],
 [
  "^(.*?)\\ is\\ mounted\\ read\\-only,\\ so\\ the\\ web\\ UI\\ cannot\\ delete\\ there\\.\\ Mount\\ it\\ without\\ :ro,\\ or\\ delete\\ on\\ the\\ host\\.$",
  "$1 以只读方式挂载，因此网页界面无法在那里删除。不带 :ro 挂载，或在宿主机上删除。"
 ],
 [
  "^(.*?)\\ Cleared\\ what\\ a\\ hard\\ stop\\ left\\ of\\ the\\ model\\ config\\ (.*?)\\ \\(`strata\\ runtime\\ cleanup`\\);\\ it\\ loads\\ as\\ usual\\.$",
  "$1 已清理硬停止给模型配置 $2 留下的东西（`strata runtime cleanup`）；它照常加载。"
 ],
 [
  "^when\\ needed,\\ downloads\\ v3\\ next\\ to\\ (.*?),\\ checks\\ it\\ and\\ puts\\ it\\ in\\ place;\\ the\\ v2\\ file\\ is\\ deleted\\ last\\.$",
  "需要时，在 $1 旁下载 v3，检查并就位；v2 文件最后删除。"
 ],
 [
  "^0\\ =\\ Strata's\\ choice\\ \\(fit\\ to\\ the\\ card\\ on\\ NVIDIA,\\ 1\\ on\\ AMD\\)\\ ·\\ up\\ to\\ (.*?);\\ one\\ at\\ a\\ time\\ with\\ Loop\\ on$",
  "0 = Strata 的选择（NVIDIA 按卡适配，AMD 为 1）· 最多 $1；开 Loop 时一次一个"
 ],
 [
  "^(.*?)\\ is\\ not\\ mapped\\ to\\ a\\ host\\ folder,\\ so\\ its\\ content\\ is\\ lost\\ when\\ the\\ container\\ is\\ removed\\.\\ Add:\\ (.*?)$",
  "$1 未映射到宿主机文件夹，因此容器移除时其内容丢失。添加：$2"
 ],
 [
  "^Ignored\\ in\\ /config/models:\\ (.*?)\\.\\ Model\\ names\\ use\\ lowercase\\ letters,\\ digits,\\ '\\-'\\ and\\ '_'\\ and\\ start$",
  "/config/models 中已忽略：$1。模型名使用小写字母、数字、'-' 和 '_'，且以"
 ],
 [
  "^The\\ kernel\\ lists\\ no\\ AMD\\ compute\\ device\\ \\((.*?)\\ is\\ missing\\)\\.\\ Is\\ the\\ amdgpu\\ driver\\ loaded\\ on\\ the\\ host\\?$",
  "内核未列出 AMD 计算设备（$1 缺失）。宿主机加载了 amdgpu 驱动吗？"
 ],
 [
  "^About\\ (.*?)\\ RAM\\ needed:\\ every\\ expert\\ is\\ kept\\ in\\ RAM\\ \\((.*?)\\)\\ because\\ not\\ all\\ fit\\ on\\ the\\ main\\ card,$",
  "约需 $1 内存：每个专家都留在内存中（$2），因为主卡装不下全部，"
 ],
 [
  "^Several\\ \\.gguf\\ files\\ that\\ are\\ not\\ numbered\\ shards\\ \\(…\\-00001\\-of\\-00002\\.gguf\\):\\ one\\ model\\ per\\ folder\\.$",
  "多个不是编号分片的 .gguf 文件（…-00001-of-00002.gguf）：每个文件夹一个模型。"
 ],
 [
  "^API_KEY\\ is\\ short\\ \\((.*?)\\ characters\\)\\.\\ Use\\ (.*?)\\ or\\ more;\\ 'openssl\\ rand\\ \\-hex\\ 24'\\ makes\\ a\\ good\\ one\\.$",
  "API_KEY 太短（$1 个字符）。请用 $2 个或更多；'openssl rand -hex 24' 可生成一个不错的。"
 ],
 [
  "^Unload\\ did\\ not\\ finish:\\ the\\ model\\ is\\ (.*?)\\.\\ A\\ new\\ model\\ can\\ be\\ loaded\\ only\\ after\\ it\\ is\\ stopped\\.$",
  "卸载未完成：模型为 $1。停下后才能加载新模型。"
 ],
 [
  "^Every\\ expert\\ fits\\ on\\ the\\ main\\ card\\ \\((.*?)\\);\\ about\\ (.*?)\\ RAM\\ for\\ the\\ engine;\\ RAM\\ (.*?)\\ \\((.*?)\\)\\.$",
  "每个专家都能装进主卡（$1）；引擎约需 $2 内存；内存 $3（$4）。"
 ],
 [
  "^Strata's\\ model\\ list\\ could\\ not\\ be\\ read\\ \\(exit\\ code\\ (.*?)\\)\\.\\ Type\\ family\\ and\\ version\\ yourself\\.$",
  "无法读取 Strata 的模型列表（退出码 $1）。请自行输入系列和版本。"
 ],
 [
  "^Could\\ not\\ write\\ (.*?)\\ \\((.*?)\\)\\.\\ `docker\\ exec\\ \\.\\.\\.\\ strata\\ monitor`\\ will\\ need\\ the\\ key\\ typed\\ in\\.$",
  "无法写入 $1（$2）。`docker exec ... strata monitor` 需要手动输入密钥。"
 ],
 [
  "^(.*?)\\\n\\\n(.*?)\\\n\\\nUpdate\\ (.*?)\\ (.*?)\\ to\\ the\\ v3\\ file\\ now\\?\\ Strata\\ updates\\ its\\ Qwen4\\ engine\\ first$",
  "$1\n\n$2\n\n现在把 $3 $4 更新到 v3 文件吗？Strata 会先更新其 Qwen4 引擎"
 ],
 [
  "^No\\ API_KEY\\ was\\ set,\\ so\\ a\\ key\\ was\\ made\\ and\\ kept\\ in\\ (.*?)\\.\\ The\\ web\\ UI\\ shows\\ it\\ on\\ request\\.$",
  "未设置 API_KEY，因此生成了一个密钥并保存在 $1。网页界面可按需显示。"
 ],
 [
  "^(.*?)\\ is\\ not\\ KEY=VALUE\\ \\(no\\ spaces,\\ the\\ key\\ made\\ of\\ letters,\\ digits,\\ '_',\\ '\\.',\\ '\\-'\\)\\.$",
  "$1 不是 KEY=VALUE（无空格，键由字母、数字、'_'、'.'、'-' 组成）。"
 ],
 [
  "^Delete\\ (.*?)\\?\\\n\\\n(.*?)\\\n\\\nThe\\ files\\ the\\ builds\\ share\\ stay\\.\\ This\\ cannot\\ be\\ undone\\.(.*?)$",
  "删除 $1？\n\n$2\n\n各构建共享的文件会保留。此操作不可撤销。$3"
 ],
 [
  "^Where\\ Strata\\ places\\ this\\ build's\\ experts\\ on\\ this\\ computer,\\ at\\ a\\ context\\ of\\ (.*?)$",
  "Strata 在本电脑上把此构建的专家放在哪里，上下文为 $1"
 ],
 [
  "^The\\ RAM\\ budget\\ can\\ be\\ at\\ most\\ (.*?)\\ GiB,\\ the\\ RAM\\ plus\\ swap\\ this\\ container\\ has\\.$",
  "内存预算至多 $1 GiB，即本容器拥有的内存加交换。"
 ],
 [
  "^PORT\\ and\\ UI_PORT\\ are\\ both\\ (.*?)\\.\\ The\\ API\\ and\\ the\\ web\\ UI\\ need\\ different\\ ports\\.$",
  "PORT 与 UI_PORT 都是 $1。API 与网页界面需要不同的端口。"
 ],
 [
  "^Could\\ not\\ remove\\ (.*?),\\ which\\ names\\ (.*?)\\ that\\ this\\ image\\ does\\ not\\ have\\ \\((.*?)\\)\\.$",
  "无法移除 $1，它指向本镜像没有的 $2（$3）。"
 ],
 [
  "^(.*?)\\\n\\\n(.*?)\\\n\\\nRun\\ Strata's\\ setup\\ for\\ (.*?)\\ (.*?)\\ now\\?\\ It\\ downloads\\ the\\ newer$",
  "$1\n\n$2\n\n现在为 $3 $4 运行 Strata 的 setup 吗？它会下载较新的"
 ],
 [
  "^The\\ web\\ UI\\ cannot\\ listen\\ on\\ port\\ (.*?)\\ \\((.*?)\\)\\.\\ Set\\ UI_PORT\\ to\\ a\\ free\\ port\\.$",
  "网页界面无法监听端口 $1（$2）。把 UI_PORT 设为空闲端口。"
 ],
 [
  "^(.*?)\\ is\\ not\\ a\\ card\\ role:\\ use\\ e\\.g\\.\\ 0=main,1=helper\\ \\(main,\\ helper\\ or\\ off\\)\\.$",
  "$1 不是卡角色：如 0=main,1=helper（main、helper 或 off）。"
 ],
 [
  "^(.*?)=(.*?)\\ is\\ not\\ a\\ number\\.\\ Use\\ a\\ numeric\\ user\\ or\\ group\\ ID,\\ e\\.g\\.\\ (.*?)=(.*?)\\.$",
  "$1=$2 不是数字。使用数字用户或组 ID，如 $3=$4。"
 ],
 [
  "^Delete\\ the\\ settings\\ “(.*?)”\\?\\ The\\ model\\ files\\ in\\ /data\\ are\\ not\\ touched\\.$",
  "删除设置“$1”？/data 中的模型文件不受影响。"
 ],
 [
  "^No\\ configs\\ in\\ this\\ group\\.\\ Drag\\ one\\ here\\ or\\ use\\ “Move\\ to…”\\ in\\ its\\ row\\.$",
  "该分组中没有配置。把一个拖到这里，或用其行中的“移到…”。"
 ],
 [
  "^Running\\ Strata's\\ strata\\ models\\ update\\ for\\ (.*?)\\ (.*?)\\ to\\ get\\ the\\ v3\\ file\\.$",
  "正在为 $1 $2 运行 Strata 的 strata models update，以获取 v3 文件。"
 ],
 [
  "^Strata's\\ placement\\ at\\ (.*?):\\ (.*?)\\ of\\ experts\\ on\\ the\\ card,\\ (.*?)\\ in\\ RAM,$",
  "Strata 在 $1 的放置：$2 专家在卡上，$3 在内存中，"
 ],
 [
  "^(.*?)\\ is\\ not\\ a\\ context\\ size:\\ e\\.g\\.\\ 32k,\\ 128k,\\ 1m\\ or\\ a\\ number\\ of\\ tokens\\.$",
  "$1 不是上下文大小：如 32k、128k、1m 或 token 数。"
 ],
 [
  "^(.*?)\\ is\\ not\\ a\\ model\\ family:\\ lowercase\\ letters,\\ digits,\\ '_',\\ '\\.',\\ '\\-'\\.$",
  "$1 不是模型系列：小写字母、数字、'_'、'.'、'-'。"
 ],
 [
  "^About\\ (.*?)\\ RAM\\ needed\\ without\\ SSD\\ reads\\ \\(experts\\ (.*?),\\ engine\\ (.*?),$",
  "约需 $1 内存且不读 SSD（专家 $2，引擎 $3，"
 ],
 [
  "^`strata\\ components\\ engine`\\ gave\\ no\\ readable\\ answer\\ \\(exit\\ code\\ (.*?)\\)\\.$",
  "`strata components engine` 未给出可读应答（退出码 $1）。"
 ],
 [
  "^(.*?)(.*?)\\\n\\\nMove\\ (.*?)\\ (.*?)\\ to\\ Strata's\\ main\\ engine\\ now\\?\\ Strata\\ makes$",
  "$1$2\n\n现在把 $3 $4 移到 Strata 的主引擎吗？Strata 会"
 ],
 [
  "^Its\\ (.*?)\\ config(.*?)\\ move(.*?)\\ to\\ \"Ungrouped\";\\ no\\ config\\ is\\ deleted\\.$",
  "其 $1 个配置$2移到“未分组”；不会删除任何配置。"
 ],
 [
  "^(.*?)\\ is\\ set\\ by\\ the\\ form\\ or\\ the\\ launcher,\\ not\\ in\\ the\\ advanced\\ list\\.$",
  "$1 由表单或启动器设置，不在高级列表中。"
 ],
 [
  "^Running\\ Strata's\\ setup\\ for\\ (.*?)\\ (.*?)\\ to\\ get\\ the\\ newer\\ file\\ of\\ (.*?)\\.$",
  "正在为 $1 $2 运行 Strata 的 setup，以获取 $3 的较新文件。"
 ],
 [
  "^Strata\\ Supervisor\\ info:\\ all\\ files\\ of\\ this\\ build:\\ (.*?)\\ of\\ (.*?)\\ GB$",
  "Strata Supervisor 信息：此构建的全部文件：$1 / $2 GB"
 ],
 [
  "^Strata's\\ setup\\ finished:\\ the\\ newer\\ file\\ for\\ (.*?)\\ is\\ downloaded\\.$",
  "Strata 的 setup 完成：$1 的较新文件已下载。"
 ],
 [
  "^Strata\\ error:\\ strata\\ launch\\ \\-\\-plan\\ ended\\ with\\ exit\\ code\\ (.*?)\\.$",
  "Strata 错误：strata launch --plan 以退出码 $1 结束。"
 ],
 [
  "^Strata's\\ move\\ finished:\\ (.*?)\\ runs\\ on\\ Strata's\\ main\\ engine\\ now\\.$",
  "Strata 的移动完成：$1 现在在 Strata 的主引擎上运行。"
 ],
 [
  "^`strata\\ models\\ list`\\ gave\\ no\\ readable\\ answer\\ \\(exit\\ code\\ (.*?)\\)\\.$",
  "`strata models list` 未给出可读应答（退出码 $1）。"
 ],
 [
  "^Used\\ by:\\ (.*?)\\.\\ Strata\\ downloads\\ it\\ again\\ at\\ their\\ next\\ load\\.$",
  "被使用：$1。Strata 会在其下次加载时重新下载。"
 ],
 [
  "^Since\\ the\\ load:\\ (.*?)\\ request(.*?),\\ (.*?)\\ tokens\\ in,\\ (.*?)\\ out\\.$",
  "自加载以来：$1 个请求$2，$3 个 token 输入，$4 输出。"
 ],
 [
  "^the\\ model\\ was\\ trained\\ for\\ (.*?)\\ \\((.*?)\\ tokens\\),\\ says\\ its\\ file$",
  "模型为 $1 训练（$2 个 token），其文件这样说"
 ],
 [
  "^Could\\ not\\ start\\ Strata's\\ `strata\\ models\\ move\\-to\\-main`:\\ (.*?)$",
  "无法启动 Strata 的 `strata models move-to-main`：$1"
 ],
 [
  "^Estimates\\ include\\ the\\ conversation\\ cache\\ \\(up\\ to\\ (.*?)\\)\\ and$",
  "估算包含会话缓存（最多 $1）和"
 ],
 [
  "^Running\\ Strata's\\ strata\\ models\\ move\\-to\\-main\\ for\\ (.*?)\\ (.*?)\\.$",
  "正在为 $1 $2 运行 Strata 的 strata models move-to-main。"
 ],
 [
  "^(.*?)\\ is\\ not\\ writable\\ \\((.*?)\\)\\.\\ Map\\ a\\ host\\ folder\\ to\\ /config\\.$",
  "$1 不可写（$2）。把宿主机文件夹映射到 /config。"
 ],
 [
  "^(.*?)\\ is\\ not\\ writable\\ \\((.*?)\\)\\.\\ Map\\ a\\ host\\ folder\\ to\\ /data\\.$",
  "$1 不可写（$2）。把宿主机文件夹映射到 /data。"
 ],
 [
  "^Strata\\ Supervisor\\ info:\\ (.*?)\\ GB\\ free\\ on\\ the\\ data\\ disk$",
  "Strata Supervisor 信息：数据盘剩余 $1 GB"
 ],
 [
  "^(.*?)\\ is\\ not\\ a\\ version:\\ letters,\\ digits,\\ '_',\\ '\\.',\\ '\\-'\\.$",
  "$1 不是版本：字母、数字、'_'、'.'、'-'。"
 ],
 [
  "^1\\ to\\ (.*?)\\ GiB,\\ the\\ RAM\\ plus\\ swap\\ this\\ container\\ has\\.$",
  "1 到 $1 GiB，即本容器拥有的内存加交换。"
 ],
 [
  "^Could\\ not\\ start\\ Strata's\\ `strata\\ models\\ update`:\\ (.*?)$",
  "无法启动 Strata 的 `strata models update`：$1"
 ],
 [
  "^Strata's\\ plan\\ at\\ (.*?):\\ (.*?)\\ on\\ the\\ card,\\ (.*?)\\ in\\ RAM$",
  "Strata 在 $1 的计划：$2 在卡上，$3 在内存中"
 ],
 [
  "^(.*?)/(.*?):\\ 'group'\\ must\\ be\\ a\\ list\\ of\\ \\[\\[group\\]\\]\\ tables\\.$",
  "$1/$2：'group' 必须是 [[group]] 表的列表。"
 ],
 [
  "^Strata\\ could\\ not\\ check\\ this\\ folder\\ \\(exit\\ code\\ (.*?)\\)\\.$",
  "Strata 无法检查该文件夹（退出码 $1）。"
 ],
 [
  "^Strata's\\ /metrics\\ on\\ port\\ (.*?)\\ did\\ not\\ answer\\ \\((.*?)\\)\\.$",
  "端口 $1 上的 Strata /metrics 未应答（$2）。"
 ],
 [
  "^(.*?)\\ is\\ only\\ for\\ (.*?);\\ leave\\ it\\ empty\\ for\\ this\\ model\\.$",
  "$1 仅适用于 $2；该模型请留空。"
 ],
 [
  "^Strata's\\ /metrics\\ on\\ port\\ (.*?)\\ sent\\ no\\ JSON\\ object\\.$",
  "端口 $1 上的 Strata /metrics 未发送 JSON 对象。"
 ],
 [
  "^The\\ configs\\ of\\ (.*?)\\ must\\ be\\ a\\ list\\ of\\ config\\ names\\.$",
  "$1 的配置必须是配置名列表。"
 ],
 [
  "^The\\ group\\ name\\ (.*?)…\\ is\\ longer\\ than\\ (.*?)\\ characters\\.$",
  "分组名 $1… 长于 $2 个字符。"
 ],
 [
  "^Usable:\\ (.*?)\\ GiB\\ RAM\\ \\((.*?)\\),\\ (.*?)\\ GiB\\ swap\\ \\((.*?)\\)\\.$",
  "可用：$1 GiB 内存（$2），$3 GiB 交换（$4）。"
 ],
 [
  "^parallel\\ must\\ be\\ 0\\ \\(fit\\ to\\ the\\ cards\\)\\ or\\ 1\\ to\\ (.*?)\\.$",
  "parallel 必须是 0（按卡适配）或 1 到 $1。"
 ],
 [
  "^(.*?)\\ \\(a\\ link\\ that\\ leads\\ nowhere\\ in\\ the\\ container\\)$",
  "$1（链接在容器内无处可达）"
 ],
 [
  "^Strata's\\ update\\ finished:\\ (.*?)\\ is\\ the\\ v3\\ file\\ now\\.$",
  "Strata 的更新完成：$1 现在是 v3 文件。"
 ],
 [
  "^(.*?)\\ must\\ be\\ 0\\ \\(Strata's\\ choice\\)\\ or\\ 1\\ to\\ 4096\\ GiB\\.$",
  "$1 必须是 0（Strata 的选择）或 1 到 4096 GiB。"
 ],
 [
  "^Strata's\\ /metrics\\ on\\ port\\ (.*?)\\ answered\\ HTTP\\ (.*?)\\.$",
  "端口 $1 上的 Strata /metrics 应答 HTTP $2。"
 ],
 [
  "^The\\ group\\ name\\ (.*?)\\ contains\\ a\\ control\\ character\\.$",
  "分组名 $1 含有控制字符。"
 ],
 [
  "^engine\\ (.*?),\\ (.*?)\\ GiB\\ headroom;\\ RAM\\ (.*?)\\ \\((.*?)\\)\\.$",
  "引擎 $1，$2 GiB 余量；内存 $3（$4）。"
 ],
 [
  "^(.*?)\\ ended\\ with\\ exit\\ code\\ (.*?);\\ the\\ log\\ says\\ more\\.$",
  "$1 以退出码 $2 结束；日志里有更多信息。"
 ],
 [
  "^(.*?)\\ GiB\\ headroom\\);\\ RAM\\ (.*?)\\ \\((.*?)\\),\\ swap\\ (.*?)\\.$",
  "$1 GiB 余量）；内存 $2（$3），交换 $4。"
 ],
 [
  "^strata\\ launch\\ \\-\\-plan\\ ended\\ with\\ exit\\ code\\ (.*?)\\.$",
  "strata launch --plan 以退出码 $1 结束。"
 ],
 [
  "^(.*?)\\ The\\ API\\ port\\ placeholder\\ is\\ not\\ running\\.$",
  "$1 API 端口占位程序未运行。"
 ],
 [
  "^Empty,\\ 0\\ or\\ a\\ whole\\ number\\ up\\ to\\ (.*?)\\ (.*?)\\.$",
  "留空、0 或不超过 $1 $2 的整数。"
 ],
 [
  "^Strata\\ offers\\ up\\ to\\ (.*?)\\ for\\ this\\ model(.*?)$",
  "Strata 为该模型提供至多 $1$2"
 ],
 [
  "^Strata's\\ /metrics\\ on\\ port\\ (.*?)\\ sent\\ no\\ JSON\\.$",
  "端口 $1 上的 Strata /metrics 未发送 JSON。"
 ],
 [
  "^the\\ link\\ (.*?)\\ \\(the\\ files\\ it\\ points\\ to\\ stay\\)$",
  "链接 $1（它指向的文件保留）"
 ],
 [
  "^Asking\\ Strata\\ which\\ model\\ these\\ files\\ are…$",
  "正在询问 Strata 这些文件是哪个模型…"
 ],
 [
  "^(.*?)=(.*?)\\ is\\ not\\ a\\ port\\ number\\ \\(1\\ to\\ 65535\\)\\.$",
  "$1=$2 不是端口号（1 到 65535）。"
 ],
 [
  "^(.*?)\\ of\\ (.*?)\\ drafted\\ tokens\\ kept\\ \\((.*?)\\ %\\)$",
  "$1 / $2 个草稿 token 被保留（$3 %）"
 ],
 [
  "^Could\\ not\\ read\\ the\\ nvidia\\-smi\\ output:\\ (.*?)$",
  "无法读取 nvidia-smi 输出：$1"
 ],
 [
  "^(.*?)\\ is\\ the\\ loaded\\ model\\.\\ Unload\\ it\\ first\\.$",
  "$1 是已加载的模型。请先卸载。"
 ],
 [
  "^(.*?)\\ read\\ from\\ the\\ SSD;\\ RAM\\ (.*?)\\ \\((.*?)\\)\\.$",
  "$1 从 SSD 读取；内存 $2（$3）。"
 ],
 [
  "^Delete\\ (.*?)\\?\\\n\\\nThis\\ cannot\\ be\\ undone\\.(.*?)$",
  "删除 $1？\n\n此操作不可撤销。$2"
 ],
 [
  "^`(.*?)`\\ did\\ not\\ finish;\\ the\\ log\\ says\\ more\\.$",
  "`$1` 未完成；日志里有更多信息。"
 ],
 [
  "^`(.*?)`\\ gave\\ no\\ result;\\ the\\ log\\ says\\ more\\.$",
  "`$1` 未给出结果；日志里有更多信息。"
 ],
 [
  "^There\\ is\\ already\\ a\\ group\\ called\\ \"(.*?)\"\\.$",
  "已有名为“$1”的分组。"
 ],
 [
  "^Writing\\ now;\\ mean\\ of\\ this\\ request\\ (.*?)\\.$",
  "正在写；本请求均值 $1。"
 ],
 [
  "^web\\ UI\\ and\\ API\\ \\(/v1\\)\\ (.*?)\\ ·\\ Strata\\ (.*?)$",
  "网页界面与 API (/v1) $1 · Strata $2"
 ],
 [
  "^(.*?)\\\n\\\nOpen\\ the\\ Models\\ page\\ to\\ (.*?)\\ it\\.$",
  "$1\n\n打开「模型」页来$2它。"
 ],
 [
  "^API_KEY_FILE=(.*?)\\ cannot\\ be\\ read\\ \\((.*?)\\)\\.$",
  "API_KEY_FILE=$1 无法读取（$2）。"
 ],
 [
  "^nvidia\\-smi\\ failed\\ \\(exit\\ code\\ (.*?)\\):\\ (.*?)$",
  "nvidia-smi 失败（退出码 $1）：$2"
 ],
 [
  "^Moving\\ (.*?)\\ to\\ Strata's\\ faster\\ engine$",
  "正在把 $1 移到 Strata 更快的引擎"
 ],
 [
  "^RAM\\ from\\ the\\ (.*?),\\ swap\\ from\\ the\\ (.*?)$",
  "内存来自$1，交换来自$2"
 ],
 [
  "^file;\\ (.*?)\\ stays\\ until\\ you\\ delete\\ it\\.$",
  "文件；$1 留到你删除它为止。"
 ],
 [
  "^(.*?)x\\ with\\ drafting(.*?),\\ needs\\ (.*?)x$",
  "草稿加速 $1 倍$2，需要 $3 倍"
 ],
 [
  "^Notes\\ are\\ limited\\ to\\ (.*?)\\ characters\\.$",
  "备注上限为 $1 个字符。"
 ],
 [
  "^The\\ model\\ folder\\ must\\ be\\ inside\\ (.*?)\\.$",
  "模型文件夹必须在 $1 内。"
 ],
 [
  "^There\\ is\\ already\\ a\\ group\\ called\\ (.*?)\\.$",
  "已有名为 $1 的分组。"
 ],
 [
  "^unknown\\ value\\ type\\ (.*?)\\ in\\ the\\ header$",
  "头中未知值类型 $1"
 ],
 [
  "^(.*?)\\ must\\ be\\ a\\ whole\\ number\\ or\\ empty\\.$",
  "$1 必须是整数或留空。"
 ],
 [
  "^Could\\ not\\ start\\ Strata's\\ setup:\\ (.*?)$",
  "无法启动 Strata 的 setup：$1"
 ],
 [
  "^(.*?)\\ is\\ set\\ by\\ the\\ form,\\ not\\ here\\.$",
  "$1 由表单设置，不在这里。"
 ],
 [
  "^0\\ \\(fit\\ to\\ the\\ cards\\)\\ or\\ 1\\ to\\ (.*?)\\.$",
  "0（按卡适配）或 1 到 $1。"
 ],
 [
  "^Could\\ not\\ start\\ strata\\ launch:\\ (.*?)$",
  "无法启动 strata launch：$1"
 ],
 [
  "^Settings\\ named\\ (.*?)\\ already\\ exist\\.$",
  "名为 $1 的设置已存在。"
 ],
 [
  "^Strata\\ Supervisor\\ error:\\ HTTP\\ (.*?)$",
  "Strata Supervisor 错误：HTTP $1"
 ],
 [
  "^downloaded\\ at\\ the\\ first\\ load,\\ (.*?)$",
  "首次加载时下载，$1"
 ],
 [
  "^(.*?)\\ is\\ in\\ two\\ groups:\\ (.*?)\\ and\\ (.*?)\\.$",
  "$1 在两个分组中：$2 和 $3。"
 ],
 [
  "^0\\ =\\ fit\\ to\\ the\\ cards\\ ·\\ up\\ to\\ (.*?)$",
  "0 = 按卡适配 · 最多 $1"
 ],
 [
  "^There\\ are\\ no\\ settings\\ named\\ (.*?)\\.$",
  "没有名为 $1 的设置。"
 ],
 [
  "^and\\ its\\ prepared\\ data\\ (.*?)\\ \\((.*?)\\)$",
  "及其准备数据 $1（$2）"
 ],
 [
  "^expected\\ (.*?)\\ fields,\\ got\\ (.*?):\\ (.*?)$",
  "预期 $1 个字段，得到 $2：$3"
 ],
 [
  "^(.*?):\\ not\\ KEY=VALUE\\ \\(no\\ spaces\\)\\.$",
  "$1：不是 KEY=VALUE（不能有空格）。"
 ],
 [
  "^CPU\\ load\\ of\\ the\\ whole\\ server(.*?)$",
  "整台服务器的 CPU 负载$1"
 ],
 [
  "^(.*?)\\ \\(not\\ in\\ Strata's\\ list(.*?)\\)$",
  "$1（不在 Strata 列表中$2）"
 ],
 [
  "^Last\\ request:\\ (.*?)\\ token(.*?)\\ in$",
  "上次请求：$1 个 token$2 输入"
 ],
 [
  "^(.*?)\\ Nothing\\ was\\ created\\ in\\ (.*?)\\.$",
  "$1 未在 $2 中创建任何东西。"
 ],
 [
  "^At\\ most\\ (.*?)\\ advanced\\ settings\\.$",
  "至多 $1 项高级设置。"
 ],
 [
  "^New\\ name\\ for\\ the\\ group\\ \"(.*?)\":$",
  "分组“$1”的新名称："
 ],
 [
  "^No\\ card\\ query\\ for\\ backend\\ (.*?)\\.$",
  "后端 $1 无卡查询。"
 ],
 [
  "^There\\ are\\ no\\ settings\\ for\\ (.*?)\\.$",
  "没有 $1 的设置。"
 ],
 [
  "^\\[(.*?)\\ ended\\ with\\ exit\\ code\\ (.*?)\\]$",
  "[$1 以退出码 $2 结束]"
 ],
 [
  "^Container\\ RAM\\ limit:\\ (.*?)\\ GiB\\.$",
  "容器内存上限：$1 GiB。"
 ],
 [
  "^GGUF\\ version\\ (.*?)\\ is\\ not\\ known$",
  "GGUF 版本 $1 未知"
 ],
 [
  "^unreadable\\ status\\ output:\\ (.*?)$",
  "不可读的状态输出：$1"
 ],
 [
  "^(.*?)\\ Choose\\ Strata's\\ choice\\.$",
  "$1 请选择 Strata 的选择。"
 ],
 [
  "^(.*?):\\ (.*?)\\ of\\ (.*?)\\ (.*?)\\ used$",
  "$1：$2 / $3 $4 已用"
 ],
 [
  "^(.*?)\\ is\\ (.*?)\\.\\ Unload\\ it\\ first\\.$",
  "$1 是 $2。请先卸载。"
 ],
 [
  "^(.*?)\\ must\\ be\\ 0\\ to\\ 262144\\ MiB\\.$",
  "$1 必须是 0 到 262144 MiB。"
 ],
 [
  "^(.*?)\\ \\(a\\ file,\\ not\\ a\\ folder\\)$",
  "$1（是文件，不是文件夹）"
 ],
 [
  "^(.*?)\\ \\(not\\ in\\ Strata's\\ list\\)$",
  "$1（不在 Strata 列表中）"
 ],
 [
  "^Nothing\\ is\\ known\\ about\\ (.*?)\\.$",
  "不了解 $1。"
 ],
 [
  "^Strata's\\ setup\\ is\\ updating…$",
  "Strata 的 setup 正在更新…"
 ],
 [
  "^(.*?)\\ must\\ be\\ a\\ whole\\ number\\.$",
  "$1 必须是整数。"
 ],
 [
  "^(.*?)/(.*?)\\ cannot\\ be\\ read:\\ (.*?)$",
  "$1/$2 无法读取：$3"
 ],
 [
  "^(.*?)\\ is\\ mounted\\ read\\-only\\.$",
  "$1 以只读方式挂载。"
 ],
 [
  "^Could\\ not\\ read\\ a\\ file:\\ (.*?)$",
  "无法读取文件：$1"
 ],
 [
  "^(.*?)\\ %\\ over\\ PCIe\\ from\\ RAM$",
  "$1 % 经 PCIe 来自内存"
 ],
 [
  "^Deleted\\ (.*?),\\ (.*?)\\ freed\\.$",
  "已删除 $1，释放 $2。"
 ],
 [
  "^Reading\\ Strata’s\\ figures…$",
  "正在读取 Strata 的数据…"
 ],
 [
  "^Strata\\ image\\ flavor:\\ (.*?)$",
  "Strata 镜像 flavor：$1"
 ],
 [
  "^(.*?)\\ of\\ (.*?)\\ tokens\\ (.*?)$",
  "$1 / $2 个 token $3"
 ],
 [
  "^(.*?)\\ of\\ (.*?)\\ tokens\\ read$",
  "$1 / $2 个 token 已读取"
 ],
 [
  "^Delete\\ the\\ group\\ \"(.*?)\"\\?$",
  "删除分组“$1”？"
 ],
 [
  "^measured:\\ last\\ run,\\ (.*?)$",
  "实测：上次运行，$1"
 ],
 [
  "^(.*?)\\ \\(click\\ to\\ enlarge\\)$",
  "$1（点击放大）"
 ],
 [
  "^(.*?)(.*?)\\ tokens\\ written$",
  "$1$2 个 token 已写出"
 ],
 [
  "^Card\\ (.*?)\\ has\\ two\\ roles\\.$",
  "卡 $1 有两个角色。"
 ],
 [
  "^Port\\ (.*?)\\ is\\ busy\\ \\((.*?)\\)\\.$",
  "端口 $1 被占用（$2）。"
 ],
 [
  "^from\\ the\\ last\\ run,\\ (.*?)$",
  "来自上次运行，$1"
 ],
 [
  "^(.*?)\\ cannot\\ be\\ read:\\ (.*?)$",
  "$1 无法读取：$2"
 ],
 [
  "^(.*?)\\ must\\ be\\ one\\ of\\ (.*?)\\.$",
  "$1 必须是 $2 之一。"
 ],
 [
  "^≈\\ (.*?)\\ RAM\\ \\+\\ file\\ cache$",
  "≈ $1 内存 + 文件缓存"
 ],
 [
  "^(.*?);\\ RAM\\ (.*?)\\ \\((.*?)\\)\\.$",
  "$1；内存 $2（$3）。"
 ],
 [
  "^Hardware\\ overview:\\ (.*?)$",
  "硬件概览：$1"
 ],
 [
  "^Unknown\\ settings:\\ (.*?)\\.$",
  "未知设置：$1。"
 ],
 [
  "^(.*?)\\ \\(not\\ in\\ /models\\)$",
  "$1（不在 /models 中）"
 ],
 [
  "^(.*?)\\ of\\ (.*?)\\ \\((.*?)\\ %\\)$",
  "$1 / $2（$3 %）"
 ],
 [
  "^(.*?)(.*?)\\ experts\\ (.*?)$",
  "$1$2 个专家 $3"
 ],
 [
  "^,\\ (.*?)\\ from\\ the\\ cache$",
  "，$1 来自缓存"
 ],
 [
  "^;\\ prompt\\ read\\ at\\ (.*?)$",
  "；提示词读取速度 $1"
 ],
 [
  "^(.*?)\\ is\\ still\\ loading\\.$",
  "$1 仍在加载。"
 ],
 [
  "^(.*?)\\ %\\ found\\ in\\ VRAM$",
  "$1 % 在显存中找到"
 ],
 [
  "^Cancel\\ loading\\ (.*?)\\?$",
  "取消加载 $1？"
 ],
 [
  "^later\\ cards\\ (.*?)\\ MiB$",
  "其余卡 $1 MiB"
 ],
 [
  "^shards\\ missing:\\ (.*?)$",
  "缺少分片：$1"
 ],
 [
  "^(.*?):\\ card\\ (.*?)(.*?)$",
  "$1：卡 $2$3"
 ],
 [
  "^RAM\\ budget\\ (.*?)\\ GiB$",
  "内存预算 $1 GiB"
 ],
 [
  "^first\\ card\\ (.*?)\\ MiB$",
  "第一张卡 $1 MiB"
 ],
 [
  "^(.*?)\\ from\\ disk(.*?)$",
  "$1 来自磁盘$2"
 ],
 [
  "^Strata\\ error:\\ (.*?)$",
  "Strata 错误：$1"
 ],
 [
  "^VRAM\\ reserve,\\ (.*?)$",
  "显存预留，$1"
 ],
 [
  "^exit\\ code\\ (.*?):\\ (.*?)$",
  "退出码 $1：$2"
 ],
 [
  "^(.*?):\\ explanation$",
  "$1：说明"
 ],
 [
  "^\\((.*?)\\ GB\\ in\\ VRAM\\)$",
  "（$1 GB 在显存中）"
 ],
 [
  "^prompt\\ (.*?)\\ tok/s$",
  "提示词 $1 tok/s"
 ],
 [
  "^(.*?)\\ must\\ be\\ text\\.$",
  "$1 必须是文本。"
 ],
 [
  "^(.*?)\\ (.*?)\\ of\\ (.*?)\\ GB$",
  "$1 $2 / $3 GB"
 ],
 [
  "^(.*?)\\ %\\ from\\ VRAM$",
  "$1 % 来自显存"
 ],
 [
  "^(.*?)\\ on\\ the\\ card$",
  "$1 在卡上"
 ],
 [
  "^cannot\\ write\\ (.*?)$",
  "无法写入 $1"
 ],
 [
  "^card\\ (.*?)\\ \\((.*?)\\)$",
  "卡 $1（$2）"
 ],
 [
  "^not\\ healthy:\\ (.*?)$",
  "不健康：$1"
 ],
 [
  "^(.*?)/(.*?)\\ MiB\\ used$",
  "$1/$2 MiB 已用"
 ],
 [
  "^…\\ is\\ longer\\ than$",
  "… 长于"
 ],
 [
  "^(.*?)\\ file\\ cache$",
  "$1 文件缓存"
 ],
 [
  "^File\\ error:\\ (.*?)$",
  "文件错误：$1"
 ],
 [
  "^of\\ (.*?)\\ at\\ once$",
  "一次 $1"
 ],
 [
  "^of\\ at\\ most\\ (.*?)$",
  "至多 $1"
 ],
 [
  "^(.*?)\\ \\(offline\\)$",
  "$1（离线）"
 ],
 [
  "^(.*?)\\ tokens\\ in$",
  "$1 个 token 输入"
 ],
 [
  "^Asking\\ Strata…$",
  "正在询问 Strata…"
 ],
 [
  "^Used\\ by:\\ (.*?)\\.$",
  "被使用：$1。"
 ],
 [
  "^(.*?)\\ GiB\\ VRAM$",
  "$1 GiB 显存"
 ],
 [
  "^(.*?)\\ GiB\\ swap$",
  "$1 GiB 交换"
 ],
 [
  "^(.*?)\\ from\\ RAM$",
  "$1 来自内存"
 ],
 [
  "^:\\ (.*?)\\ %\\ busy$",
  "：$1 % 忙碌"
 ],
 [
  "^Port\\ (.*?)\\ now$",
  "当前端口 $1"
 ],
 [
  "^Updating\\ (.*?)$",
  "正在更新 $1"
 ],
 [
  "^What\\ is\\ (.*?)\\?$",
  "$1 是什么？"
 ],
 [
  "^exit\\ code\\ (.*?)$",
  "退出码 $1"
 ],
 [
  "^queued\\ \\((.*?)\\)$",
  "排队中（$1）"
 ],
 [
  "^update\\ of\\ (.*?)$",
  "$1 的更新"
 ],
 [
  "^(.*?)\\ GiB\\ RAM$",
  "$1 GiB 内存"
 ],
 [
  "^(.*?)\\ running$",
  "$1 个运行中"
 ],
 [
  "^(.*?)\\ waiting$",
  "$1 个等待中"
 ],
 [
  "^\\(up\\ to\\ (.*?)\\)$",
  "（最多 $1）"
 ],
 [
  "^,\\ (.*?)\\ cores$",
  "，$1 个核心"
 ],
 [
  "^Unload\\ (.*?)\\?$",
  "卸载 $1？"
 ],
 [
  "^experts\\ (.*?)$",
  "专家 $1"
 ],
 [
  "^used\\ by\\ (.*?)$",
  "被 $1 使用"
 ],
 [
  "^(.*?)\\ %\\ kept$",
  "$1 % 被保留"
 ],
 [
  "^(.*?)\\ failed$",
  "$1 个检查未通过"
 ],
 [
  "^(.*?)\\ in\\ RAM$",
  "$1 在内存中"
 ],
 [
  "^move\\ of\\ (.*?)$",
  "$1 的移动"
 ],
 [
  "^strata:\\ (.*?)$",
  "strata：$1"
 ],
 [
  "^(.*?)\\ found$",
  "$1 张"
 ],
 [
  "^Unloading…$",
  "卸载中…"
 ],
 [
  "^last:\\ (.*?)$",
  "上次：$1"
 ],
 [
  "^up\\ to\\ (.*?)$",
  "至多 $1"
 ],
 [
  "^≈\\ (.*?)\\ RAM$",
  "≈ $1 内存"
 ],
 [
  "^(.*?)\\ held$",
  "$1 已占用"
 ],
 [
  "^(.*?)\\ used$",
  "$1 已用"
 ],
 [
  "^Only\\ (.*?)$",
  "仅 $1"
 ],
 [
  "^Open\\ (.*?)$",
  "打开 $1"
 ],
 [
  "^Thinking…$",
  "思考中…"
 ],
 [
  "^(.*?)\\ out$",
  "$1 输出"
 ],
 [
  "^Loading…$",
  "加载中…"
 ],
 [
  "^Move\\ to…$",
  "移到…"
 ],
 [
  "^Reading…$",
  "读取中…"
 ],
 [
  "^loading…$",
  "加载中…"
 ],
 [
  "^of\\ (.*?)$",
  "/ $1"
 ]
];
