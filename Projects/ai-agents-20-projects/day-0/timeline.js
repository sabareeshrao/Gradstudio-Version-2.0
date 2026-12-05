export const project = {
  "name": "ai-engineering-setup",
  "startMinute": 540,
  "plannedPhaseCount": 10,
  "plannedPhases": [
    "Workstation Inspection",
    "Python & Dependency Management",
    "Git & GitHub",
    "Development Workspace",
    "Container Infrastructure",
    "Cloud AI Services",
    "Observability & Local AI",
    "Supporting Toolchain",
    "Reusable Project Foundation",
    "Engineering & Portfolio Standards"
  ],
  "chapterStarts": {
    "1": [
      [
        1,
        "Establish the workstation baseline"
      ],
      [
        9,
        "Discover existing tools without installing anything"
      ],
      [
        14,
        "Create a private workspace and record the checks"
      ],
      [
        32,
        "Readiness review and phase handoff"
      ]
    ],
    "2": [
      [
        34,
        "Install and verify the Python toolchain"
      ],
      [
        41,
        "Create the isolated practice project"
      ],
      [
        48,
        "Manage and lock development dependencies"
      ],
      [
        58,
        "Build a minimal runtime readiness check"
      ],
      [
        78,
        "Test positive and negative cases"
      ],
      [
        92,
        "Verify reproducibility and hand off to Git"
      ]
    ],
    "3": [
      [
        96,
        "Install and verify source-control tools"
      ],
      [
        101,
        "Initialize the existing readiness lab and protect local files"
      ],
      [
        113,
        "Stage and commit the tested foundation"
      ],
      [
        119,
        "Write a run guide on a feature branch"
      ],
      [
        139,
        "Practice a remote and rebuild a clean clone"
      ],
      [
        150,
        "Prepare GitHub authentication and publication"
      ]
    ],
    "4": [
      [
        158,
        "Open the existing Git repository in VS Code"
      ],
      [
        164,
        "Install and recommend the editor extensions"
      ],
      [
        178,
        "Align the editor, terminal and test runner"
      ],
      [
        193,
        "Configure a reproducible debugging session"
      ],
      [
        212,
        "Prepare a Jupyter experiment and handle missing dependencies"
      ],
      [
        242,
        "Review and commit the portable workspace"
      ]
    ],
    "5": [
      [
        248,
        "Check virtualization and Docker prerequisites"
      ],
      [
        255,
        "Install Docker Desktop and validate the engine"
      ],
      [
        264,
        "Define precisely what may enter the image"
      ],
      [
        273,
        "Build a reusable, non-root Python runtime image"
      ],
      [
        290,
        "Describe repeatable container runs with Compose"
      ],
      [
        305,
        "Verify source and production dependencies without fabricating Docker results"
      ],
      [
        314,
        "Commit the container foundation and hand off to cloud services"
      ]
    ],
    "6": [
      [
        319,
        "Choose providers and configure spending boundaries"
      ],
      [
        326,
        "Create the public configuration contract and protect real secrets"
      ],
      [
        337,
        "Build a validation-first cloud readiness command"
      ],
      [
        409,
        "Prove the request policy with offline tests"
      ],
      [
        456,
        "Run offline validation and document optional live checks"
      ],
      [
        461,
        "Commit the public contract and preserve the local security boundary"
      ]
    ],
    "7": [
      [
        466,
        "Choose an observability boundary and prepare tracing configuration"
      ],
      [
        486,
        "Prepare Ollama and the two distinct local model roles"
      ],
      [
        494,
        "Build a traced local AI readiness command"
      ],
      [
        578,
        "Test the local trace and embedding contracts"
      ],
      [
        623,
        "Run the fixture and prepare the optional real local smoke check"
      ],
      [
        628,
        "Commit the observability and local AI foundation"
      ]
    ],
    "8": [
      [
        633,
        "Prepare a supported Node.js toolchain"
      ],
      [
        639,
        "Review and pin the MCP Inspector package before Day 14"
      ],
      [
        643,
        "Install and verify the native media toolchain"
      ],
      [
        647,
        "Build a reproducible toolchain and media smoke command"
      ],
      [
        697,
        "Test the media acceptance contract"
      ],
      [
        720,
        "Clone and inspect the original 500 AI Agents source once"
      ],
      [
        727,
        "Record baseline provenance without inventing benchmark results"
      ],
      [
        741,
        "Commit the supporting toolchain and prepare the reusable foundation"
      ]
    ]
  },
  "stages": [
    {
      "id": 1,
      "title": "Workstation Inspection",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location",
          "label": "Identify the current working directory",
          "output": "Path\n----\nC:\\Users\\Learner (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture",
          "label": "Identify the operating system and architecture",
          "output": "Caption                    Version       OSArchitecture\nMicrosoft Windows 11       10.0.x        64-bit (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "$PSVersionTable.PSVersion",
          "label": "Confirm the PowerShell version",
          "output": "Major  Minor  Patch\n7      4      0 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors",
          "label": "Inspect CPU resources",
          "output": "Name                   NumberOfCores  NumberOfLogicalProcessors\nExample CPU            8              16 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_ComputerSystem | Select-Object @{N='RAM_GiB';E={[math]::Round($_.TotalPhysicalMemory / 1GB,1)}}",
          "label": "Measure installed memory",
          "output": "RAM_GiB\n-------\n16.0 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-PSDrive -PSProvider FileSystem | Select-Object Name, @{N='Free_GiB';E={[math]::Round($_.Free / 1GB,1)}}",
          "label": "Inspect free disk space",
          "output": "Name   Free_GiB\nC      120.5 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-ComputerInfo -Property HyperVisorPresent,HyperVRequirementVirtualizationFirmwareEnabled",
          "label": "Inspect virtualization signals",
          "output": "HyperVisorPresent                         : True\nHyperVRequirementVirtualizationFirmwareEnabled : (not reported; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "wsl --status",
          "label": "Check Windows Subsystem for Linux status",
          "output": "Default Version: 2 (illustrative; installations vary)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command python,py,uv -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover Python and uv commands",
          "output": "Name        CommandType\npython.exe  Application\npy.exe      Application\n(uv not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "python --version",
          "label": "Check the resolved Python version",
          "output": "Python 3.11.x (illustrative; existing installation)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command git,gh,code -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover source-control and editor tools",
          "output": "Name     CommandType\ngit.exe  Application\ncode.cmd Application\n(gh not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker,ollama -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover container and local-model clients",
          "output": "(No matching commands in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command node,ffmpeg -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover supporting toolchain commands",
          "output": "Name     CommandType\nnode.exe Application\n(ffmpeg not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path \"$HOME\\ai-agents-workspace\" -Force | Out-Null",
          "label": "Create the shared workspace root",
          "output": "(No output; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Enter the shared workspace",
          "output": "(No output; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-Location",
          "label": "Verify the workspace location",
          "output": "C:\\Users\\Learner\\ai-agents-workspace (illustrative)"
        },
        {
          "kind": "create",
          "file": "workstation-checklist.md",
          "language": "markdown",
          "command": "if (-not (Test-Path .\\workstation-checklist.md)) { New-Item -ItemType File -Path .\\workstation-checklist.md }",
          "label": "Create the workstation checklist",
          "output": "workstation-checklist.md (illustrative)"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 0,
          "text": "# Day 0 — Workstation inspection",
          "label": "Write checklist: Day 0 — Workstation inspection"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 1,
          "text": "Purpose: prepare a private workspace for 20 independent AI agent projects.",
          "label": "Write checklist: Purpose: prepare a private workspace for 20 independent AI agent projects."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 2,
          "text": "Primary path: Windows PowerShell; use platform-specific terminals on macOS/Linux.",
          "label": "Write checklist: Primary path: Windows PowerShell; use platform-specific terminals on macOS/Linux."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 3,
          "text": "- [ ] Record OS, architecture and shell version locally.",
          "label": "Write checklist: [ ] Record OS, architecture and shell version locally."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 4,
          "text": "- [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly.",
          "label": "Write checklist: [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 5,
          "text": "- [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5.",
          "label": "Write checklist: [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 6,
          "text": "- [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are pending setup.",
          "label": "Write checklist: [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 7,
          "text": "- [ ] Verify the workspace root; keep each project in its own subdirectory.",
          "label": "Write checklist: [ ] Verify the workspace root; keep each project in its own subdirectory."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 8,
          "text": "- macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`.",
          "label": "Write checklist: macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 9,
          "text": "- Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`.",
          "label": "Write checklist: Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 10,
          "text": "- Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace.",
          "label": "Write checklist: Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 11,
          "text": "- Never commit personal machine inventory, API keys, tokens, or a populated `.env`.",
          "label": "Write checklist: Never commit personal machine inventory, API keys, tokens, or a populated `.env`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 12,
          "text": "- Record unresolved items privately and revisit them during their corresponding phase.",
          "label": "Write checklist: Record unresolved items privately and revisit them during their corresponding phase."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 13,
          "text": "Next: install or reuse uv and establish the managed Python 3.12 environment in Phase 2.",
          "label": "Write checklist: Next: install or reuse uv and establish the managed Python 3.12 environment in Phase 2."
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\workstation-checklist.md",
          "label": "Review the complete checklist",
          "output": "# Day 0 — Workstation inspection\nPurpose: prepare a private workspace for 20 independent AI agent projects.\nPrimary path: Windows PowerShell; use platform-specific terminals on macOS/Linux.\n- [ ] Record OS, architecture and shell version locally.\n- [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly.\n- [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5.\n- [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are pending setup.\n- [ ] Verify the workspace root; keep each project in its own subdirectory.\n- macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`.\n- Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`.\n- Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace.\n- Never commit personal machine inventory, API keys, tokens, or a populated `.env`.\n- Record unresolved items privately and revisit them during their corresponding phase.\nNext: install or reuse uv and establish the managed Python 3.12 environment in Phase 2.\n(illustrative readback)"
        },
        {
          "kind": "terminal",
          "command": "Test-Path .\\workstation-checklist.md -PathType Leaf",
          "label": "Confirm the checklist file exists",
          "output": "True (illustrative; verify on your machine)"
        }
      ]
    },
    {
      "id": 2,
      "title": "Python & Dependency Management",
      "actions": [
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Resume the workspace from Phase 1",
          "output": "(Illustrative: current directory set)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command uv -ErrorAction SilentlyContinue",
          "label": "Check whether uv is already available",
          "output": "(Illustrative: no uv command found)"
        },
        {
          "kind": "terminal",
          "command": "winget show --id astral-sh.uv -e",
          "label": "Inspect the exact uv package in WinGet",
          "output": "(Illustrative: uv package details; verify publisher and source)"
        },
        {
          "kind": "terminal",
          "command": "winget install --id astral-sh.uv -e",
          "label": "Install uv if it is missing",
          "output": "(Illustrative: WinGet installs uv; user reviews prompts and reopens shell if needed)"
        },
        {
          "kind": "terminal",
          "command": "uv --version",
          "label": "Verify the uv executable runs",
          "output": "uv 0.13.9 (authoring environment; actual learner version may differ)"
        },
        {
          "kind": "terminal",
          "command": "uv python install 3.12",
          "label": "Provision Python 3.12 with uv",
          "output": "(Illustrative: uv downloads or reports an installed Python 3.12 interpreter)"
        },
        {
          "kind": "terminal",
          "command": "uv python find 3.12",
          "label": "Locate a compatible Python interpreter",
          "output": "(Illustrative: path to a compatible Python 3.12 executable)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Return to the shared workspace before creating the lab",
          "output": "(Illustrative: workspace selected)"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path python-readiness -Force | Out-Null",
          "label": "Create a dedicated Python readiness lab",
          "output": "(Illustrative: directory created)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location .\\python-readiness",
          "label": "Enter the readiness project",
          "output": "(Illustrative: entered python-readiness)"
        },
        {
          "kind": "create",
          "file": "python-readiness/pyproject.toml",
          "language": "toml",
          "command": "uv init --bare --vcs none --python 3.12 --no-workspace --name python-readiness",
          "label": "Initialize the project metadata",
          "output": "Initialized project `python-readiness` (observed in authoring environment)",
          "generatedLines": [
            "[project]",
            "name = \"python-readiness\"",
            "version = \"0.1.0\"",
            "requires-python = \">=3.12\"",
            "dependencies = []"
          ]
        },
        {
          "kind": "create",
          "file": "python-readiness/.python-version",
          "language": "text",
          "command": "uv python pin 3.12",
          "label": "Pin the project interpreter to Python 3.12",
          "output": "Pinned `.python-version` to `3.12` (observed in authoring environment)",
          "generatedLines": [
            "3.12"
          ]
        },
        {
          "kind": "terminal",
          "command": "uv venv --python 3.12",
          "label": "Create the project-local virtual environment",
          "output": "(Illustrative: Creating virtual environment at .venv)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe -c \"import sys; print(sys.version.split()[0]); print(sys.prefix != sys.base_prefix)\"",
          "label": "Verify the isolated Windows interpreter directly",
          "output": "(Illustrative: 3.12.x\nTrue; authoring Linux environment verified Python 3.12.16 and isolation)"
        },
        {
          "kind": "create",
          "file": "python-readiness/uv.lock",
          "language": "toml",
          "command": "uv add --dev pytest",
          "label": "Add pytest and capture the generated lockfile",
          "output": "Resolved 7 packages; installed 5 on Linux (authoring verification). Platform-specific packages may differ.",
          "generatedLines": [
            "version = 1",
            "revision = 5",
            "requires-python = \">=3.12\"",
            "",
            "[[package]]",
            "name = \"colorama\"",
            "version = \"0.4.6\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/d8/53/6f443c9a4a8358a93a6792e2acffb9d9d5cb0a5cfd8802644b7b1c9a02e4/colorama-0.4.6.tar.gz\", hash = \"sha256:08695f5cb7ed6e0531a20572697297273c47b8cae5a63ffc6d6ed5c201be6e44\", size = 27697, upload-time = \"2022-10-25T02:36:22.414Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/d1/d6/3965ed04c63042e047cb6a3e6ed1a63a35087b6a609aa3a15ed8ac56c221/colorama-0.4.6-py2.py3-none-any.whl\", hash = \"sha256:4f1d9991f5acc0ca119f9d443620b77f9d6b33703e51011c16baf57afb285fc6\", size = 25335, upload-time = \"2022-10-25T02:36:20.889Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"iniconfig\"",
            "version = \"2.3.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/01/e1/2069291243c926a2ff1cd706c7f3eeb9b62144bf60f77c9fb9ff2fb26bd3/iniconfig-2.3.1.tar.gz\", hash = \"sha256:67f4b9c50da0dedf52af349e7749a80a9057a5031199791b906c3bb3ae878960\", size = 21209, upload-time = \"2026-10-06T22:48:38.076Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/56/43/4ca9e49d27a1fcf6bece6f6aec0ea46bb9112489b93d4b688fb415457bdb/iniconfig-2.3.1-py3-none-any.whl\", hash = \"sha256:9121e2c1fdb355232495be3194c8dfe87ccc2d5dee45947b78e68f499790d7a7\", size = 7552, upload-time = \"2026-10-06T22:48:36.959Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"packaging\"",
            "version = \"26.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/c3/75/ffb1dc0ed12352139fb4ca0e3fde4325a23e3d0f3f40efe89717bc4f557b/packaging-26.4.tar.gz\", hash = \"sha256:c4b671c41ddb9bf26e543c37723610d28fb6bf7affc4da17cf048d419d2c062a\", size = 355877, upload-time = \"2026-11-23T21:44:11.152Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/ba/7b/5504f91c9c2733f693d7759e50ede5d27119d4da7e5836c46d3b5ff81d56/packaging-26.4-py3-none-any.whl\", hash = \"sha256:81383611a09c1bc0b08b76e0fd5829d7c6824c65b27a6aee339da133f4233ea2\", size = 140049, upload-time = \"2026-11-23T21:44:09.531Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pluggy\"",
            "version = \"1.7.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/bf/db/7fc19e6f2dc92a966727031389fc2e08b558f0f25eb7403c1119ad4713cd/pluggy-1.7.0.tar.gz\", hash = \"sha256:d1eaa46ebb595891b860ab086b4d09c8588af65ebd4361b8e8f4bb8920b90ba8\", size = 123304, upload-time = \"2026-10-15T09:50:58.343Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/40/9e/2b38731e0fc536806f16490e1a12d7f0dc2a1235aa8cc07bcc75416a7daa/pluggy-1.7.0-py3-none-any.whl\", hash = \"sha256:7dd7b0d8832ba3cb632c306926ded123429211b83641b35dc5c41ad2d34f9bec\", size = 27082, upload-time = \"2026-10-15T09:50:56.808Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pygments\"",
            "version = \"2.21.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/49/2e/ced460408999b33da6b31b0021b0f37d329e202d4169aeb164493778f25b/pygments-2.21.0.tar.gz\", hash = \"sha256:610ca751c9bc2492b38eb9a38a7fbc93edbbb2d7182edaf34e66ae493dee5c8c\", size = 5005329, upload-time = \"2026-08-17T08:02:48.824Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/71/46/17f022dd3e953bf20a04a028a21ec746d942f8d2af30fa0f124fa0e6a684/pygments-2.21.0-py3-none-any.whl\", hash = \"sha256:2363c69b61c4a97c838da3b130dcd6468f4848992b21a82f2a63ec34377137d9\", size = 1250147, upload-time = \"2026-08-17T08:02:44.912Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pytest\"",
            "version = \"9.2.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"colorama\", marker = \"sys_platform == 'win32'\" },",
            "    { name = \"iniconfig\" },",
            "    { name = \"packaging\" },",
            "    { name = \"pluggy\" },",
            "    { name = \"pygments\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/79/42/bb4641652e58dedeac2ec51abc1f8cae4fee4ec63899a0999016229a0f2a/pytest-9.2.0.tar.gz\", hash = \"sha256:97c4f3b1f3c7414aa36465e09b8220f1d03627993bd51b1282e193753c80557b\", size = 1797555, upload-time = \"2026-10-27T21:30:20.728Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/51/39/1f5d8c8877a0fa327db959c19341d4be61660de1ab6b7391f9eb805bcd67/pytest-9.2.0-py3-none-any.whl\", hash = \"sha256:07acdcf88ec174f907dc01af70bf52d49b014bbab03faeeade31c96b18c2e588\", size = 411776, upload-time = \"2026-10-27T21:30:19.131Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"python-readiness\"",
            "version = \"0.1.0\"",
            "source = { virtual = \".\" }",
            "",
            "[package.dev-dependencies]",
            "dev = [",
            "    { name = \"pytest\" },",
            "]",
            "",
            "[package.metadata]",
            "",
            "[package.metadata.requires-dev]",
            "dev = [{ name = \"pytest\", specifier = \">=9.2.0\" }]"
          ],
          "generatedAppend": {
            "file": "python-readiness/pyproject.toml",
            "lines": [
              "",
              "[dependency-groups]",
              "dev = [",
              "    \"pytest>=9.2.0\",",
              "]"
            ]
          }
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\pyproject.toml",
          "label": "Review the declared development dependency",
          "output": "[project]\nname = \"python-readiness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12\"\ndependencies = []\n\n[dependency-groups]\ndev = [\n    \"pytest>=9.2.0\",\n]\n(authoring snapshot)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\uv.lock -TotalCount 12",
          "label": "Inspect the lockfile structure",
          "output": "(Illustrative: lock format version, requires-python and the first package record)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Verify that the lockfile is current",
          "output": "Resolved 7 packages; exit 0 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Synchronize the environment using the existing resolution",
          "output": "Resolved 7 packages; checked 5 installed packages (authoring environment)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.gitignore",
          "language": "text",
          "command": "if (-not (Test-Path .\\.gitignore)) { New-Item -ItemType File -Path .\\.gitignore }",
          "label": "Create local-artifact exclusion rules",
          "output": "(Illustrative: new .gitignore file)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 0,
          "text": ".venv/",
          "label": "Write .gitignore: .venv/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 1,
          "text": "__pycache__/",
          "label": "Write .gitignore: __pycache__/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 2,
          "text": ".pytest_cache/",
          "label": "Write .gitignore: .pytest_cache/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 3,
          "text": ".env",
          "label": "Write .gitignore: .env"
        },
        {
          "kind": "create",
          "file": "python-readiness/main.py",
          "language": "python",
          "command": "if (-not (Test-Path .\\main.py)) { New-Item -ItemType File -Path .\\main.py }",
          "label": "Create a runtime check program",
          "output": "(Illustrative: main.py created)"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 0,
          "text": "import sys",
          "label": "Write main.py: import sys"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 1,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 2,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 3,
          "text": "def is_ready(version: tuple[int, int], isolated: bool) -> bool:",
          "label": "Write main.py: def is_ready(version: tuple[int, int], isolated: bool) -> bool:"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 4,
          "text": "    return version == (3, 12) and isolated",
          "label": "Write main.py: return version == (3, 12) and isolated"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 5,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 6,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 7,
          "text": "def main() -> int:",
          "label": "Write main.py: def main() -> int:"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 8,
          "text": "    version = sys.version_info[:2]",
          "label": "Write main.py: version = sys.version_info[:2]"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 9,
          "text": "    isolated = sys.prefix != sys.base_prefix",
          "label": "Write main.py: isolated = sys.prefix != sys.base_prefix"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 10,
          "text": "    print(f\"Python {version[0]}.{version[1]}\")",
          "label": "Write main.py: print(f\"Python {version[0]}.{version[1]}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 11,
          "text": "    print(f\"Virtual environment: {isolated}\")",
          "label": "Write main.py: print(f\"Virtual environment: {isolated}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 12,
          "text": "    ready = is_ready(version, isolated)",
          "label": "Write main.py: ready = is_ready(version, isolated)"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 13,
          "text": "    print(f\"Ready: {ready}\")",
          "label": "Write main.py: print(f\"Ready: {ready}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 14,
          "text": "    return 0 if ready else 1",
          "label": "Write main.py: return 0 if ready else 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 15,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 16,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 17,
          "text": "if __name__ == \"__main__\":",
          "label": "Write main.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 18,
          "text": "    raise SystemExit(main())",
          "label": "Write main.py: raise SystemExit(main())"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path tests -Force | Out-Null",
          "label": "Create a dedicated test directory",
          "output": "(Illustrative: tests directory created)"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_main.py",
          "language": "python",
          "command": "if (-not (Test-Path .\\tests\\test_main.py)) { New-Item -ItemType File -Path .\\tests\\test_main.py }",
          "label": "Create readiness regression tests",
          "output": "(Illustrative: test_main.py created)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 0,
          "text": "import pytest",
          "label": "Write tests/test_main.py: import pytest"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 1,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 2,
          "text": "from main import is_ready",
          "label": "Write tests/test_main.py: from main import is_ready"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 3,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 4,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 5,
          "text": "@pytest.mark.parametrize(",
          "label": "Write tests/test_main.py: @pytest.mark.parametrize("
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 6,
          "text": "    \"version, isolated, expected\",",
          "label": "Write tests/test_main.py: \"version, isolated, expected\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 7,
          "text": "    [((3, 12), True, True), ((3, 12), False, False),",
          "label": "Write tests/test_main.py: [((3, 12), True, True), ((3, 12), False, False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 8,
          "text": "     ((3, 11), True, False), ((3, 13), True, False)],",
          "label": "Write tests/test_main.py: ((3, 11), True, False), ((3, 13), True, False)],"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 9,
          "text": ")",
          "label": "Write tests/test_main.py: )"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 10,
          "text": "def test_is_ready(version, isolated, expected):",
          "label": "Write tests/test_main.py: def test_is_ready(version, isolated, expected):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 11,
          "text": "    assert is_ready(version, isolated) is expected",
          "label": "Write tests/test_main.py: assert is_ready(version, isolated) is expected"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Run the readiness checker from the locked environment",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(exit 0; observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the four readiness tests",
          "output": "....                                                                     [100%]\n4 passed (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Recheck that source edits did not change the locked dependency contract",
          "output": "Resolved 7 packages in 1ms (authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "Get-ChildItem -Force -Name",
          "label": "Review the lab before Phase 3",
          "output": "(Illustrative: .gitignore, .python-version, .venv, main.py, pyproject.toml, tests, uv.lock and generated caches)"
        }
      ]
    },
    {
      "id": 3,
      "title": "Git & GitHub",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Command git, gh -ErrorAction SilentlyContinue",
          "label": "Locate Git and GitHub CLI",
          "output": "(Illustrative: git.exe and gh.exe found, or a missing command is omitted.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Git.Git",
          "label": "Install Git only if the command is missing",
          "output": "(Illustrative, conditional: install succeeds; restart terminal if needed.)"
        },
        {
          "kind": "terminal",
          "command": "git --version",
          "label": "Confirm Git is usable",
          "output": "git version 2.56.1 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id GitHub.cli",
          "label": "Install GitHub CLI if missing",
          "output": "(Illustrative, conditional: install succeeds.)"
        },
        {
          "kind": "terminal",
          "command": "gh --version",
          "label": "Verify the GitHub CLI executable",
          "output": "(Illustrative: gh version information.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Location; Get-ChildItem -Force -Name",
          "label": "Confirm the current Python readiness directory",
          "output": "(Illustrative: the python-readiness folder and its Phase 2 files.)"
        },
        {
          "kind": "terminal",
          "command": "git rev-parse --show-toplevel",
          "label": "Check whether the folder is already inside a repository",
          "output": "fatal: not a git repository (expected for the disposable lab before initialization)"
        },
        {
          "kind": "terminal",
          "command": "git init -b main",
          "label": "Initialize the lab repository with main",
          "output": "Initialized empty Git repository in python-readiness/.git/ (illustrative path)"
        },
        {
          "kind": "terminal",
          "command": "git config --local user.name \"Your Name\"",
          "label": "Set the repository-local commit author",
          "output": "(Illustrative: no output; replace Your Name.)"
        },
        {
          "kind": "terminal",
          "command": "git config --local user.email \"YOUR_VERIFIED_NOREPLY_EMAIL\"",
          "label": "Set the repository-local author email",
          "output": "(Illustrative: no output; replace with your GitHub no-reply email or appropriate verified email.)"
        },
        {
          "kind": "terminal",
          "command": "git config --local --get user.name; git config --local --get user.email",
          "label": "Check the author configuration",
          "output": "(Illustrative: your configured name and email.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the untracked files",
          "output": "?? .gitignore\n?? .python-version\n?? main.py\n?? pyproject.toml\n?? tests/test_main.py\n?? uv.lock"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 4,
          "text": ".env.*",
          "label": "Write .gitignore: .env.*"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 5,
          "text": "!.env.example",
          "label": "Write .gitignore: !.env.example"
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .env.local)) { Set-Content -Path .env.local -Value 'DEMO_PLACEHOLDER=not-a-secret' }",
          "label": "Create an inert local override to test the rule",
          "output": "(Illustrative: a local ignored file containing only a fake value; not included in the replay source.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .venv/ .env .env.local",
          "label": "Verify ignore rules before staging",
          "output": " .gitignore:1:.venv/    .venv/\n.gitignore:4:.env    .env\n.gitignore:5:.env.*    .env.local (illustrative paths)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Recheck exactly what Git can see",
          "output": "?? .gitignore\n?? .python-version\n?? main.py\n?? pyproject.toml\n?? tests/test_main.py\n?? uv.lock"
        },
        {
          "kind": "terminal",
          "command": "git add -- .gitignore .python-version pyproject.toml uv.lock main.py tests/test_main.py",
          "label": "Stage the six intended files",
          "output": "(Illustrative: no output.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only",
          "label": "Review the names of staged files",
          "output": ".gitignore\n.python-version\nmain.py\npyproject.toml\ntests/test_main.py\nuv.lock"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Review the size of the proposed commit",
          "output": "6 files changed (illustrative summary)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached",
          "label": "Inspect the actual staged content",
          "output": "(Illustrative: unified diff for the six intended files; no secrets.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Set up reproducible Python readiness lab\"",
          "label": "Record the initial baseline commit",
          "output": "[main (root-commit) 4f3cc60] Set up reproducible Python readiness lab\n6 files changed (authoring lab; your hash differs)"
        },
        {
          "kind": "terminal",
          "command": "git status --short; git log -1 --oneline",
          "label": "Verify the commit and clean working tree",
          "output": "4f3cc60 Set up reproducible Python readiness lab (authoring lab)"
        },
        {
          "kind": "terminal",
          "command": "git switch -c docs/run-guide",
          "label": "Create and enter the documentation branch",
          "output": "Switched to a new branch 'docs/run-guide'"
        },
        {
          "kind": "create",
          "file": "python-readiness/README.md",
          "command": "if (-not (Test-Path .\\README.md)) { New-Item -ItemType File -Path .\\README.md }",
          "label": "Create README.md in the lab",
          "output": "(Illustrative: empty README.md created.)",
          "language": "markdown"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 0,
          "text": "# Python readiness lab",
          "label": "Write README.md: # Python readiness lab"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 1,
          "text": "This disposable lab verifies the Python 3.12 runtime and virtual environment before agent development.",
          "label": "Write README.md: This disposable lab verifies the Python 3.12 runtime and virtual environment before agent development."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 2,
          "text": "## Run locally",
          "label": "Write README.md: ## Run locally"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 3,
          "text": "1. Install uv from https://docs.astral.sh/uv/getting-started/installation/.",
          "label": "Write README.md: 1. Install uv from https://docs.astral.sh/uv/getting-started/installation/."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 4,
          "text": "2. Run `uv python install 3.12`.",
          "label": "Write README.md: 2. Run `uv python install 3.12`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 5,
          "text": "3. Run `uv sync --locked` from this directory.",
          "label": "Write README.md: 3. Run `uv sync --locked` from this directory."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 6,
          "text": "4. Run `uv run --locked python main.py`.",
          "label": "Write README.md: 4. Run `uv run --locked python main.py`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 7,
          "text": "5. Run `uv run --locked python -m pytest -q`.",
          "label": "Write README.md: 5. Run `uv run --locked python -m pytest -q`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 8,
          "text": "## Expected behavior",
          "label": "Write README.md: ## Expected behavior"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 9,
          "text": "A ready environment prints Python 3.12, an isolated environment and Ready: True; the test suite checks four decisions.",
          "label": "Write README.md: A ready environment prints Python 3.12, an isolated environment and Ready: True; the test suite checks four decisions."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 10,
          "text": "Keep .venv and real environment files local. Review staged files before publishing.",
          "label": "Write README.md: Keep .venv and real environment files local. Review staged files before publishing."
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Review the new documentation file",
          "output": "?? README.md"
        },
        {
          "kind": "terminal",
          "command": "git add -- README.md; git diff --cached --stat",
          "label": "Stage and review the documentation change",
          "output": "README.md | 11 +++++++++++\n1 file changed, 11 insertions (+)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Document reproducible readiness checks\"",
          "label": "Commit the guide on the documentation branch",
          "output": "[docs/run-guide 3c74a1d] Document reproducible readiness checks (authoring lab)"
        },
        {
          "kind": "terminal",
          "command": "git switch main",
          "label": "Return to the main branch",
          "output": "Switched to branch 'main'"
        },
        {
          "kind": "terminal",
          "command": "git diff main...docs/run-guide --stat",
          "label": "Inspect the branch change before integration",
          "output": "README.md | 11 +++++++++++\n1 file changed, 11 insertions (+)"
        },
        {
          "kind": "terminal",
          "command": "git merge --no-ff docs/run-guide -m \"Merge readiness run guide\"",
          "label": "Merge the reviewed branch into main",
          "output": "Merge made by the 'ort' strategy.\nREADME.md | 11 +++++++++++"
        },
        {
          "kind": "terminal",
          "command": "git log --oneline --graph --all -3",
          "label": "Inspect the three-commit history",
          "output": "*   00193e5 Merge readiness run guide\n|\\  \n| * 3c74a1d Document reproducible readiness checks\n|/  \n* 4f3cc60 Set up reproducible Python readiness lab"
        },
        {
          "kind": "terminal",
          "command": "git init --bare --initial-branch=main ../readiness-remote.git",
          "label": "Create a disposable local remote",
          "output": "Initialized empty Git repository in readiness-remote.git/"
        },
        {
          "kind": "terminal",
          "command": "git remote add origin ../readiness-remote.git",
          "label": "Associate the lab with the local remote",
          "output": "(Illustrative: no output.)"
        },
        {
          "kind": "terminal",
          "command": "git remote -v",
          "label": "Verify the remote destination",
          "output": "origin  ../readiness-remote.git (fetch)\norigin  ../readiness-remote.git (push)"
        },
        {
          "kind": "terminal",
          "command": "git push -u origin main",
          "label": "Push the integrated main branch locally",
          "output": "To ../readiness-remote.git\n * [new branch] main -> main\nbranch 'main' set up to track 'origin/main'."
        },
        {
          "kind": "terminal",
          "command": "git fetch origin; git status -sb",
          "label": "Fetch and inspect upstream tracking",
          "output": "## main...origin/main"
        },
        {
          "kind": "terminal",
          "command": "git ls-remote --heads origin",
          "label": "Confirm the branch exists at the destination",
          "output": "00193e5…    refs/heads/main (illustrative abbreviated hash)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; git clone .\\readiness-remote.git readiness-clone",
          "label": "Clone into a new sibling directory",
          "output": "Cloning into 'readiness-clone'...\ndone."
        },
        {
          "kind": "terminal",
          "command": "Set-Location .\\readiness-clone; git ls-files",
          "label": "Inspect the committed files in the clone",
          "output": ".gitignore\n.python-version\nREADME.md\nmain.py\npyproject.toml\ntests/test_main.py\nuv.lock"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Recreate the dependency environment in the clone",
          "output": "(Observed in authoring clone: locked synchronization succeeded.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Run the checker inside the clean clone",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed in authoring clone)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Repeat the four tests in the clean clone",
          "output": ".... [100%]\n4 passed (observed in authoring clone)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..\\python-readiness; git status -sb",
          "label": "Return to the original lab and inspect status",
          "output": "## main...origin/main"
        },
        {
          "kind": "terminal",
          "command": "gh auth status --hostname github.com",
          "label": "Inspect GitHub authentication status",
          "output": "(Illustrative: signed in, or no authenticated account.)"
        },
        {
          "kind": "terminal",
          "command": "gh auth login --hostname github.com --git-protocol https --web",
          "label": "Authenticate in a browser only if needed",
          "output": "(Illustrative, optional learner action: complete browser authorization yourself; no account accessed by the replay.)"
        },
        {
          "kind": "terminal",
          "command": "gh auth setup-git; gh auth status --hostname github.com",
          "label": "Configure Git credential integration and recheck",
          "output": "(Illustrative, optional after successful login; confirm the intended account.)"
        },
        {
          "kind": "terminal",
          "command": "git log -p --all; git ls-files",
          "label": "Review complete committed history and paths before publishing",
          "output": "(Illustrative: three commits and seven expected files.)"
        },
        {
          "kind": "terminal",
          "command": "gh repo create python-readiness --private --source . --remote github --push",
          "label": "Optional: publish the verified lab privately",
          "output": "(Illustrative, conditional: creates a new private GitHub repository and pushes main; not executed during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "git remote -v; gh repo view OWNER/python-readiness --web",
          "label": "Optional: inspect the remote and repository in GitHub",
          "output": "(Illustrative: local origin and GitHub remote only if the preceding publication succeeded; website opens for the selected repository.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb",
          "label": "Close the source-control milestone",
          "output": "(Observed locally: clean main tracking origin/main; optional GitHub publishing not performed.)"
        }
      ]
    },
    {
      "id": 4,
      "title": "Development Workspace",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Confirm we are in the original readiness lab",
          "output": "(Illustrative: python-readiness; clean main tracking origin/main.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command code -ErrorAction SilentlyContinue",
          "label": "Discover the VS Code launcher",
          "output": "(Illustrative: code.cmd when installed; no output if absent.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Microsoft.VisualStudioCode",
          "label": "Install VS Code only if missing",
          "output": "(Illustrative conditional installation; not performed in authoring environment.)"
        },
        {
          "kind": "terminal",
          "command": "code --version",
          "label": "Confirm the editor launcher is available",
          "output": "(Illustrative: version, commit and architecture.)"
        },
        {
          "kind": "terminal",
          "command": "code .",
          "label": "Open the current project folder",
          "output": "(Illustrative: VS Code opens python-readiness.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Explorer → inspect project tree",
          "label": "Recognize the existing files",
          "output": "Illustrative editor interaction: main.py, pyproject.toml, uv.lock, tests/, README.md and .venv/ visible depending on settings."
        },
        {
          "kind": "terminal",
          "command": "code --list-extensions",
          "label": "Inspect the installed extension IDs",
          "output": "(Illustrative: installed extension IDs, if any.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-python.python",
          "label": "Install Python language and test integration if missing",
          "output": "(Illustrative: Microsoft Python extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-python.debugpy",
          "label": "Install the Python Debugger extension if missing",
          "output": "(Illustrative: Python Debugger extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-toolsai.jupyter",
          "label": "Install Jupyter notebook support if missing",
          "output": "(Illustrative: Microsoft Jupyter extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --list-extensions | Select-String 'ms-python.python|ms-python.debugpy|ms-toolsai.jupyter'",
          "label": "Verify the three required extension IDs",
          "output": "(Illustrative: the three extension IDs are listed.)"
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .vscode)) { New-Item -ItemType Directory -Path .vscode }",
          "label": "Create a workspace configuration directory",
          "output": "(Illustrative: .vscode directory created.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/extensions.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/extensions.json')) { New-Item -ItemType File -Path '.vscode/extensions.json' }",
          "label": "Create extensions.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 0,
          "text": "{",
          "label": "Write extensions.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 1,
          "text": "  \"recommendations\": [",
          "label": "Write extensions.json:   \"recommendations\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 2,
          "text": "    \"ms-python.python\",",
          "label": "Write extensions.json:     \"ms-python.python\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 3,
          "text": "    \"ms-python.debugpy\",",
          "label": "Write extensions.json:     \"ms-python.debugpy\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 4,
          "text": "    \"ms-toolsai.jupyter\"",
          "label": "Write extensions.json:     \"ms-toolsai.jupyter\""
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 5,
          "text": "  ]",
          "label": "Write extensions.json:   ]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 6,
          "text": "}",
          "label": "Write extensions.json: }"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Reconfirm the existing locked Python environment",
          "output": "(Observed in authoring environment: sync succeeded.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import sys; print(sys.executable); print(sys.version_info[:2]); print(sys.prefix != sys.base_prefix)\"",
          "label": "Identify the exact interpreter to select",
          "output": "(Illustrative Windows path: python-readiness\\.venv\\Scripts\\python.exe; observed Python (3, 12) and True.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Ctrl+Shift+P → Python: Select Interpreter → select the project .venv",
          "label": "Select the uv-managed interpreter",
          "output": "Illustrative editor interaction: Python 3.12 (.venv) selected; choose Enter interpreter path if needed."
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/settings.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/settings.json')) { New-Item -ItemType File -Path '.vscode/settings.json' }",
          "label": "Create settings.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 0,
          "text": "{",
          "label": "Write settings.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 1,
          "text": "  \"python.defaultInterpreterPath\": \"${workspaceFolder}/.venv\",",
          "label": "Write settings.json:   \"python.defaultInterpreterPath\": \"${workspaceFolder}/.venv\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 2,
          "text": "  \"python.testing.pytestEnabled\": true,",
          "label": "Write settings.json:   \"python.testing.pytestEnabled\": true,"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 3,
          "text": "  \"python.testing.unittestEnabled\": false,",
          "label": "Write settings.json:   \"python.testing.unittestEnabled\": false,"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 4,
          "text": "  \"python.testing.pytestArgs\": [\"tests\"]",
          "label": "Write settings.json:   \"python.testing.pytestArgs\": [\"tests\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 5,
          "text": "}",
          "label": "Write settings.json: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Terminal → New Terminal",
          "label": "Open a terminal inside the project",
          "output": "Illustrative editor interaction: A new integrated PowerShell terminal starts in the project root."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Execute the readiness lab in the integrated terminal",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed in authoring shell, editor action illustrative)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest --collect-only -q",
          "label": "Check test discovery independently of the editor",
          "output": "(Observed: 4 test cases collected.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Testing → Refresh Tests",
          "label": "Discover the same pytest cases visually",
          "output": "Illustrative editor interaction: test_main.py → four parameterized tests (illustrative)."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Testing → Run All Tests",
          "label": "Run the existing tests through the editor",
          "output": "Illustrative editor interaction: Expected four passed; visual execution not verified here."
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/launch.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/launch.json')) { New-Item -ItemType File -Path '.vscode/launch.json' }",
          "label": "Create launch.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 0,
          "text": "{",
          "label": "Write launch.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 1,
          "text": "  \"version\": \"0.2.0\",",
          "label": "Write launch.json:   \"version\": \"0.2.0\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 2,
          "text": "  \"configurations\": [",
          "label": "Write launch.json:   \"configurations\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 3,
          "text": "    {",
          "label": "Write launch.json:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 4,
          "text": "      \"name\": \"Python: Readiness check\",",
          "label": "Write launch.json:       \"name\": \"Python: Readiness check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 5,
          "text": "      \"type\": \"debugpy\",",
          "label": "Write launch.json:       \"type\": \"debugpy\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 6,
          "text": "      \"request\": \"launch\",",
          "label": "Write launch.json:       \"request\": \"launch\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 7,
          "text": "      \"program\": \"${workspaceFolder}/main.py\",",
          "label": "Write launch.json:       \"program\": \"${workspaceFolder}/main.py\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 8,
          "text": "      \"cwd\": \"${workspaceFolder}\",",
          "label": "Write launch.json:       \"cwd\": \"${workspaceFolder}\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 9,
          "text": "      \"console\": \"integratedTerminal\"",
          "label": "Write launch.json:       \"console\": \"integratedTerminal\""
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 10,
          "text": "    }",
          "label": "Write launch.json:     }"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 11,
          "text": "  ]",
          "label": "Write launch.json:   ]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 12,
          "text": "}",
          "label": "Write launch.json: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Open main.py → click left gutter beside ready = is_ready(version, isolated)",
          "label": "Set a breakpoint before the readiness decision",
          "output": "Illustrative editor interaction: A breakpoint appears on line 13 of the existing file."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Run and Debug → Python: Readiness check → F5",
          "label": "Start debugging the readiness checker",
          "output": "Illustrative editor interaction: Expected: stops at ready = is_ready(version, isolated)."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Variables panel → inspect version and isolated",
          "label": "Inspect the inputs to the decision",
          "output": "Illustrative editor interaction: Expected version = (3, 12), isolated = True."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] F11 → step into is_ready; F10 → step over the return",
          "label": "Trace the function's boolean expression",
          "output": "Illustrative editor interaction: Expected: function receives (3, 12) and True; result True."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Shift+F11 if still inside is_ready → F5 to continue; remove breakpoint",
          "label": "Finish the debugging session",
          "output": "Illustrative editor interaction: Expected terminal: Ready: True; process exits successfully."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev ipykernel",
          "label": "Attempt to add the notebook kernel as a locked development dependency",
          "output": "Observed in authoring environment: Failed to fetch https://pypi.org/simple/ipykernel/ (operation timed out)."
        },
        {
          "kind": "terminal",
          "command": "git status --short; git diff -- pyproject.toml uv.lock",
          "label": "Check whether the failed dependency operation changed tracked metadata",
          "output": "(Observed after failed operation completed: no changes to pyproject.toml or uv.lock.)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check; uv sync --locked",
          "label": "Verify the prior lock and recover the stable environment",
          "output": "Observed: original lock remains valid; sync succeeded."
        },
        {
          "kind": "create",
          "file": "python-readiness/readiness.ipynb",
          "language": "json",
          "command": "if (-not (Test-Path 'readiness.ipynb')) { New-Item -ItemType File -Path 'readiness.ipynb' }",
          "label": "Create readiness.ipynb",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 0,
          "text": "{",
          "label": "Write readiness.ipynb: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 1,
          "text": "  \"cells\": [",
          "label": "Write readiness.ipynb:   \"cells\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 2,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 3,
          "text": "      \"cell_type\": \"markdown\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"markdown\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 4,
          "text": "      \"id\": \"readiness-intro\",",
          "label": "Write readiness.ipynb:       \"id\": \"readiness-intro\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 5,
          "text": "      \"metadata\": {},",
          "label": "Write readiness.ipynb:       \"metadata\": {},"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 6,
          "text": "      \"source\": [\"# Readiness experiment\\n\", \"Select the project Python 3.12 kernel, then run the cells in order.\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"# Readiness experiment\\n\", \"Select the project Python 3.12 kernel, then run the cells in order.\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 7,
          "text": "    },",
          "label": "Write readiness.ipynb:     },"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 8,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 9,
          "text": "      \"cell_type\": \"code\", \"id\": \"runtime-check\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"code\", \"id\": \"runtime-check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 10,
          "text": "      \"execution_count\": null, \"metadata\": {}, \"outputs\": [],",
          "label": "Write readiness.ipynb:       \"execution_count\": null, \"metadata\": {}, \"outputs\": [],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 11,
          "text": "      \"source\": [\"import sys\\n\", \"from main import is_ready\\n\", \"version = sys.version_info[:2]\\n\", \"isolated = sys.prefix != sys.base_prefix\\n\", \"print(version, isolated)\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"import sys\\n\", \"from main import is_ready\\n\", \"version = sys.version_info[:2]\\n\", \"isolated = sys.prefix != sys.base_prefix\\n\", \"print(version, isolated)\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 12,
          "text": "    },",
          "label": "Write readiness.ipynb:     },"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 13,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 14,
          "text": "      \"cell_type\": \"code\", \"id\": \"decision-check\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"code\", \"id\": \"decision-check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 15,
          "text": "      \"execution_count\": null, \"metadata\": {}, \"outputs\": [],",
          "label": "Write readiness.ipynb:       \"execution_count\": null, \"metadata\": {}, \"outputs\": [],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 16,
          "text": "      \"source\": [\"ready = is_ready(version, isolated)\\n\", \"print(f\\\"Ready: {ready}\\\")\\n\", \"assert ready, \\\"Select the isolated Python 3.12 kernel\\\"\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"ready = is_ready(version, isolated)\\n\", \"print(f\\\"Ready: {ready}\\\")\\n\", \"assert ready, \\\"Select the isolated Python 3.12 kernel\\\"\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 17,
          "text": "    }",
          "label": "Write readiness.ipynb:     }"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 18,
          "text": "  ],",
          "label": "Write readiness.ipynb:   ],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 19,
          "text": "  \"metadata\": {\"kernelspec\": {\"display_name\": \"Python 3\", \"language\": \"python\", \"name\": \"python3\"}, \"language_info\": {\"name\": \"python\"}},",
          "label": "Write readiness.ipynb:   \"metadata\": {\"kernelspec\": {\"display_name\": \"Python 3\", \"language\": \"python\", \"name\": \"python3\"}, \"language_info\": {\"name\": \"python\"}},"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 20,
          "text": "  \"nbformat\": 4, \"nbformat_minor\": 5",
          "label": "Write readiness.ipynb:   \"nbformat\": 4, \"nbformat_minor\": 5"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 21,
          "text": "}",
          "label": "Write readiness.ipynb: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Open readiness.ipynb → Select Kernel → Python Environments → project .venv",
          "label": "Inspect the notebook and select a kernel when available",
          "output": "Illustrative editor interaction: Expected notebook renders three cells; execution requires IPyKernel."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev ipykernel",
          "label": "Retry kernel setup only on a connected learner workstation",
          "output": "Conditional learner action: successful resolution should update pyproject.toml and uv.lock; not executed successfully here."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] After a successful kernel install: Select Kernel → .venv → Restart Kernel → Run All",
          "label": "Run the experiment from a clean kernel",
          "output": "Illustrative editor interaction: Expected (3, 12) True; Ready: True. Conditional; not kernel-verified in authoring."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import json; from pathlib import Path; ns = {}; cells = json.loads(Path('readiness.ipynb').read_text(encoding='utf-8'))['cells']; [exec(''.join(c['source']), ns) for c in cells if c['cell_type'] == 'code']\"",
          "label": "Validate the authored notebook's code cells using plain Python",
          "output": "(Observed without Jupyter: (3, 12) True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Re-run all four regression tests",
          "output": ".... [100%]\n4 passed (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the new files before staging",
          "output": "?? .vscode/extensions.json\n?? .vscode/launch.json\n?? .vscode/settings.json\n?? readiness.ipynb"
        },
        {
          "kind": "terminal",
          "command": "git add -- .vscode/extensions.json .vscode/settings.json .vscode/launch.json readiness.ipynb",
          "label": "Stage the four portable workspace artifacts",
          "output": "(Observed in authoring lab: staged four files.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Inspect the complete staged configuration and notebook",
          "output": "(Illustrative: four paths and their JSON diffs; no notebook output or secrets.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Configure Python development workspace\"",
          "label": "Record the portable editor milestone",
          "output": "(Observed in authoring lab: commit created, four new source files.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the milestone and hand off to Docker",
          "output": "(Observed in authoring lab: clean working tree; workspace configuration commit.)"
        }
      ]
    },
    {
      "id": 5,
      "title": "Container Infrastructure",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Return to the existing readiness lab",
          "output": "(Illustrative: python-readiness; clean main with the workspace commit.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker -ErrorAction SilentlyContinue",
          "label": "Check whether the Docker client is installed",
          "output": "No Docker CLI found in the authoring environment; Windows output is illustrative."
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_Processor | Select-Object Name,VirtualizationFirmwareEnabled,SecondLevelAddressTranslationExtensions",
          "label": "Review hardware virtualization support",
          "output": "(Illustrative: inspect the actual processor capability and firmware settings.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --status; wsl --version",
          "label": "Inspect the Windows Subsystem for Linux",
          "output": "(Illustrative: WSL state and version when installed.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --list --verbose",
          "label": "Check installed distributions and WSL versions",
          "output": "(Illustrative: any installed distributions and their WSL versions.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --install --no-distribution",
          "label": "Conditionally enable missing WSL prerequisites",
          "output": "(Illustrative, learner-only: run in an elevated terminal if needed; restart when prompted.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --update",
          "label": "Conditionally update an outdated WSL installation",
          "output": "(Illustrative: run only when needed according to Docker requirements.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Docker.DockerDesktop",
          "label": "Conditionally install Docker Desktop",
          "output": "(Illustrative: run only if absent, after reviewing Docker Desktop requirements and licensing terms.)"
        },
        {
          "kind": "terminal",
          "command": "[Docker Desktop UI] Start Docker Desktop; choose supported Linux/WSL 2 backend",
          "label": "Start the Docker engine",
          "output": "(Illustrative editor-style UI guidance: wait for the engine to report ready.)"
        },
        {
          "kind": "terminal",
          "command": "docker --version",
          "label": "Check the client executable",
          "output": "Authoring environment: Docker executable unavailable; on a configured workstation, expect client version information."
        },
        {
          "kind": "terminal",
          "command": "docker context ls; docker context show",
          "label": "Inspect the selected Docker context",
          "output": "(Illustrative: review the current context and its endpoint.)"
        },
        {
          "kind": "terminal",
          "command": "docker version",
          "label": "Check client and server connectivity",
          "output": "(Illustrative: both Client and Server sections when the local engine is ready.)"
        },
        {
          "kind": "terminal",
          "command": "docker info --format \"{{.OSType}}/{{.Architecture}}\"",
          "label": "Confirm Linux container mode and architecture",
          "output": "(Illustrative: linux/x86_64 or linux/aarch64, depending on the engine.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose version",
          "label": "Verify the Compose plugin",
          "output": "(Illustrative: Docker Compose version.)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm hello-world",
          "label": "Run the official smoke container",
          "output": "(Illustrative expected behavior: image downloaded if missing, container prints the welcome message and exits successfully.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Docker smoke test did not pass\" }",
          "label": "Gate container work on the smoke test",
          "output": "(Illustrative: proceed only following successful hello-world execution.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the repository before adding container files",
          "output": "(Illustrative: no pending source changes.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.dockerignore",
          "language": "text",
          "command": "if (-not (Test-Path '.dockerignore')) { New-Item -ItemType File -Path '.dockerignore' }",
          "label": "Create .dockerignore",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 0,
          "text": "**",
          "label": "Write .dockerignore: **"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 1,
          "text": "!Dockerfile",
          "label": "Write .dockerignore: !Dockerfile"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 2,
          "text": "!.dockerignore",
          "label": "Write .dockerignore: !.dockerignore"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 3,
          "text": "!pyproject.toml",
          "label": "Write .dockerignore: !pyproject.toml"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 4,
          "text": "!uv.lock",
          "label": "Write .dockerignore: !uv.lock"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 5,
          "text": "!.python-version",
          "label": "Write .dockerignore: !.python-version"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 6,
          "text": "!main.py",
          "label": "Write .dockerignore: !main.py"
        },
        {
          "kind": "create",
          "file": "python-readiness/Dockerfile",
          "language": "dockerfile",
          "command": "if (-not (Test-Path 'Dockerfile')) { New-Item -ItemType File -Path 'Dockerfile' }",
          "label": "Create Dockerfile",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 0,
          "text": "FROM python:3.12-slim",
          "label": "Write Dockerfile: FROM python:3.12-slim"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 1,
          "text": "COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/",
          "label": "Write Dockerfile: COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 2,
          "text": "WORKDIR /app",
          "label": "Write Dockerfile: WORKDIR /app"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 3,
          "text": "ENV UV_PYTHON_DOWNLOADS=never",
          "label": "Write Dockerfile: ENV UV_PYTHON_DOWNLOADS=never"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 4,
          "text": "ENV UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1",
          "label": "Write Dockerfile: ENV UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 5,
          "text": "COPY pyproject.toml uv.lock .python-version ./",
          "label": "Write Dockerfile: COPY pyproject.toml uv.lock .python-version ./"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 6,
          "text": "RUN uv sync --locked --no-dev --no-cache",
          "label": "Write Dockerfile: RUN uv sync --locked --no-dev --no-cache"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 7,
          "text": "COPY main.py ./",
          "label": "Write Dockerfile: COPY main.py ./"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 8,
          "text": "RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser",
          "label": "Write Dockerfile: RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 9,
          "text": "USER 10001:10001",
          "label": "Write Dockerfile: USER 10001:10001"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 10,
          "text": "CMD [\"/app/.venv/bin/python\", \"main.py\"]",
          "label": "Write Dockerfile: CMD [\"/app/.venv/bin/python\", \"main.py\"]"
        },
        {
          "kind": "terminal",
          "command": "docker build --tag gradstudio-readiness:day0 .",
          "label": "Build and tag the lab image on a configured workstation",
          "output": "(Conditional illustrative operation: layers build; tag gradstudio-readiness:day0 created. Not executed in authoring.)"
        },
        {
          "kind": "terminal",
          "command": "docker image inspect gradstudio-readiness:day0 --format \"{{.Config.User}} {{json .Config.Cmd}}\"",
          "label": "Inspect the image's runtime contract",
          "output": "(Expected after successful build: 10001:10001 and [\"/app/.venv/bin/python\",\"main.py\"].)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm --network none --read-only gradstudio-readiness:day0",
          "label": "Run the readiness check in the isolated runtime",
          "output": "(Expected only after successful build: Python 3.12; Virtual environment: True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Container readiness check did not pass\" }",
          "label": "Check the actual container exit result",
          "output": "(Conditional: run immediately after the preceding Docker command.)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm --network none --read-only --entrypoint /app/.venv/bin/python gradstudio-readiness:day0 -c \"import os, importlib.util; print(os.getuid()); print(importlib.util.find_spec('pytest') is None)\"",
          "label": "Inspect the runtime identity and development-package exclusion",
          "output": "(Expected after successful build: 10001; True. Not container-verified here.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/compose.yaml",
          "language": "yaml",
          "command": "if (-not (Test-Path 'compose.yaml')) { New-Item -ItemType File -Path 'compose.yaml' }",
          "label": "Create compose.yaml",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 0,
          "text": "services:",
          "label": "Write compose.yaml: services:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 1,
          "text": "  readiness:",
          "label": "Write compose.yaml:   readiness:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 2,
          "text": "    build:",
          "label": "Write compose.yaml:     build:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 3,
          "text": "      context: .",
          "label": "Write compose.yaml:       context: ."
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 4,
          "text": "      dockerfile: Dockerfile",
          "label": "Write compose.yaml:       dockerfile: Dockerfile"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 5,
          "text": "    image: gradstudio-readiness:day0",
          "label": "Write compose.yaml:     image: gradstudio-readiness:day0"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 6,
          "text": "    network_mode: none",
          "label": "Write compose.yaml:     network_mode: none"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 7,
          "text": "    read_only: true",
          "label": "Write compose.yaml:     read_only: true"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness config",
          "label": "Render and validate the Compose model",
          "output": "(Expected with Compose installed: normalized configuration for the readiness service.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness build readiness",
          "label": "Build the image through Compose",
          "output": "(Conditional expected result: readiness image built or cached.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness run --rm --no-deps readiness",
          "label": "Run the one-shot readiness service",
          "output": "(Conditional expected result: Python 3.12; Virtual environment: True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Compose readiness service did not pass\" }",
          "label": "Gate the Compose smoke check on its exit result",
          "output": "(Conditional: run immediately after Compose run.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness ps -a",
          "label": "Inspect only this Compose project's containers",
          "output": "(Illustrative: no persistent readiness container after --rm.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness down",
          "label": "Clean up only this lab's Compose resources",
          "output": "(Conditional: only after confirming no unrelated containers use this project name; no volume or image removal flags.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker -ErrorAction SilentlyContinue",
          "label": "Record the authoring environment's actual limitation",
          "output": "Observed: Docker CLI and local Docker daemon socket unavailable in authoring environment."
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Reconfirm the original lock remains valid",
          "output": "(Observed: original lock resolved successfully.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Verify the full development environment",
          "output": ".... [100%]\n4 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "if (Test-Path ../readiness-runtime-check) { throw \"Choose a new unused runtime-check folder\" } else { New-Item -ItemType Directory -Path ../readiness-runtime-check }",
          "label": "Create a fresh isolated runtime-check folder",
          "output": "(Illustrative Windows command; authoring used a fresh separate Linux scratch directory.)"
        },
        {
          "kind": "terminal",
          "command": "Copy-Item pyproject.toml,uv.lock,.python-version,main.py -Destination ../readiness-runtime-check",
          "label": "Copy exactly the four runtime inputs",
          "output": "(Observed in authoring fallback: four explicit source files copied.)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ../readiness-runtime-check; uv sync --locked --no-dev --offline",
          "label": "Create a fresh runtime-only virtual environment",
          "output": "(Observed: Python 3.12 virtual environment created; resolved seven locked packages, no development group installed.)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe main.py",
          "label": "Execute the fallback using the runtime interpreter directly",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed using .venv/bin/python on Linux)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe -c \"import importlib.util; print(importlib.util.find_spec('pytest') is None)\"",
          "label": "Verify pytest is absent from runtime-only dependencies",
          "output": "True (observed using the runtime-only Linux interpreter)."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ../python-readiness; Get-Content .dockerignore; Get-Content compose.yaml",
          "label": "Review build-context and service definitions",
          "output": "(Observed: source allowlist and Compose YAML checked locally; Compose engine validation remains pending.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect only the intended new files",
          "output": "?? .dockerignore\n?? Dockerfile\n?? compose.yaml"
        },
        {
          "kind": "terminal",
          "command": "git add -- .dockerignore Dockerfile compose.yaml",
          "label": "Stage the three container configuration files",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Review the proposed container configuration commit",
          "output": "(Illustrative: three intended paths and their reviewed diffs.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add portable container readiness recipe\"",
          "label": "Record the container infrastructure milestone",
          "output": "(Observed: local commit created with three new configuration files.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the repository and prepare the next phase",
          "output": "(Observed: clean working tree with the new container recipe commit.)"
        }
      ]
    },
    {
      "id": 6,
      "title": "Cloud AI Services",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume our existing Python readiness repository",
          "output": "(Illustrative: python-readiness; clean working tree with container recipe.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Open the official API platform and choose or create a dedicated development project",
          "label": "Choose a development-only OpenAI API project",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Settings → project Limits → choose a monthly budget and enable Enforce a hard limit where available",
          "label": "Configure a provider-side spending boundary before using keys",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Review usage dashboard, spend alerts, current pricing and permitted models",
          "label": "Review price and usage controls",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Project API Keys → create a dedicated restricted key if needed",
          "label": "Create a least-privilege development API key",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Open Tavily dashboard and review available plan, credits, usage and limits",
          "label": "Plan search API usage",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Tavily API keys → use or create a development key",
          "label": "Prepare a dedicated search credential",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content .gitignore; Get-Content .dockerignore",
          "label": "Review previously established secret boundaries",
          "output": "(Observed: .env and .env.* ignored by Git; .env.example re-included; Docker context has strict allowlist.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.env.example",
          "language": "text",
          "command": "if (-not (Test-Path '.env.example')) { New-Item -ItemType File -Path '.env.example' }",
          "label": "Create .env.example",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 0,
          "text": "# Copy to .env locally. Never commit real credentials.",
          "label": "Write .env.example: # Copy to .env locally. Never commit real credentials."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 1,
          "text": "OPENAI_API_KEY=",
          "label": "Write .env.example: OPENAI_API_KEY="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 2,
          "text": "LLM_MODEL=",
          "label": "Write .env.example: LLM_MODEL="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 3,
          "text": "FAST_MODEL=",
          "label": "Write .env.example: FAST_MODEL="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 4,
          "text": "TAVILY_API_KEY=",
          "label": "Write .env.example: TAVILY_API_KEY="
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .env)) { Copy-Item .env.example .env } else { Write-Output \"Existing .env preserved\" }",
          "label": "Create a private local configuration only if absent",
          "output": "(Illustrative: .env created from blank template or an existing file preserved.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .env; git check-ignore -v .env.local",
          "label": "Verify that private environment files are excluded",
          "output": "(Observed in authoring: .env and .env.local match ignore rules.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Confirm the public example is visible but the private file is not",
          "output": "?? .env.example (observed for the authored example; real .env never created here except a blank template in isolated lab.)"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Open .env and fill credentials and openai:<actual model ID> values",
          "label": "Configure real values only on the learner's workstation",
          "output": "(Illustrative learner-only step; values never displayed.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/cloud_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'cloud_readiness.py')) { New-Item -ItemType File -Path 'cloud_readiness.py' }",
          "label": "Create cloud_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 0,
          "text": "import argparse",
          "label": "Write cloud_readiness.py: import argparse"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 1,
          "text": "import json",
          "label": "Write cloud_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 2,
          "text": "import os",
          "label": "Write cloud_readiness.py: import os"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 3,
          "text": "import re",
          "label": "Write cloud_readiness.py: import re"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 4,
          "text": "from urllib.error import HTTPError, URLError",
          "label": "Write cloud_readiness.py: from urllib.error import HTTPError, URLError"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 5,
          "text": "from urllib.parse import quote",
          "label": "Write cloud_readiness.py: from urllib.parse import quote"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 6,
          "text": "from urllib.request import HTTPRedirectHandler, Request, build_opener",
          "label": "Write cloud_readiness.py: from urllib.request import HTTPRedirectHandler, Request, build_opener"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 7,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 8,
          "text": "FIELDS = (\"OPENAI_API_KEY\", \"LLM_MODEL\", \"FAST_MODEL\", \"TAVILY_API_KEY\")",
          "label": "Write cloud_readiness.py: FIELDS = (\"OPENAI_API_KEY\", \"LLM_MODEL\", \"FAST_MODEL\", \"TAVILY_API_KEY\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 9,
          "text": "MODEL = re.compile(r\"openai:[A-Za-z0-9][A-Za-z0-9_.:-]*\")",
          "label": "Write cloud_readiness.py: MODEL = re.compile(r\"openai:[A-Za-z0-9][A-Za-z0-9_.:-]*\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 10,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 11,
          "text": "def invalid_fields(env):",
          "label": "Write cloud_readiness.py: def invalid_fields(env):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 12,
          "text": "    invalid = []",
          "label": "Write cloud_readiness.py:     invalid = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 13,
          "text": "    for name in FIELDS:",
          "label": "Write cloud_readiness.py:     for name in FIELDS:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 14,
          "text": "        value = env.get(name, \"\").strip()",
          "label": "Write cloud_readiness.py:         value = env.get(name, \"\").strip()"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 15,
          "text": "        if not value or any(c.isspace() for c in value):",
          "label": "Write cloud_readiness.py:         if not value or any(c.isspace() for c in value):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 16,
          "text": "            invalid.append(name)",
          "label": "Write cloud_readiness.py:             invalid.append(name)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 17,
          "text": "        elif name in (\"LLM_MODEL\", \"FAST_MODEL\") and not MODEL.fullmatch(value):",
          "label": "Write cloud_readiness.py:         elif name in (\"LLM_MODEL\", \"FAST_MODEL\") and not MODEL.fullmatch(value):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 18,
          "text": "            invalid.append(name)",
          "label": "Write cloud_readiness.py:             invalid.append(name)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 19,
          "text": "    return invalid",
          "label": "Write cloud_readiness.py:     return invalid"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 20,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 21,
          "text": "class NoRedirect(HTTPRedirectHandler):",
          "label": "Write cloud_readiness.py: class NoRedirect(HTTPRedirectHandler):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 22,
          "text": "    def redirect_request(self, req, fp, code, msg, headers, newurl):",
          "label": "Write cloud_readiness.py:     def redirect_request(self, req, fp, code, msg, headers, newurl):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 23,
          "text": "        return None",
          "label": "Write cloud_readiness.py:         return None"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 24,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 25,
          "text": "def request_status(request):",
          "label": "Write cloud_readiness.py: def request_status(request):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 26,
          "text": "    try:",
          "label": "Write cloud_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 27,
          "text": "        with build_opener(NoRedirect()).open(request, timeout=10) as response:",
          "label": "Write cloud_readiness.py:         with build_opener(NoRedirect()).open(request, timeout=10) as response:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 28,
          "text": "            return str(response.status)",
          "label": "Write cloud_readiness.py:             return str(response.status)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 29,
          "text": "    except HTTPError as exc:",
          "label": "Write cloud_readiness.py:     except HTTPError as exc:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 30,
          "text": "        return str(exc.code)",
          "label": "Write cloud_readiness.py:         return str(exc.code)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 31,
          "text": "    except (URLError, TimeoutError, OSError, ValueError):",
          "label": "Write cloud_readiness.py:     except (URLError, TimeoutError, OSError, ValueError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 32,
          "text": "        return \"transport error\"",
          "label": "Write cloud_readiness.py:         return \"transport error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 33,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 34,
          "text": "def authorized(url, key, data=None):",
          "label": "Write cloud_readiness.py: def authorized(url, key, data=None):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 35,
          "text": "    headers = {\"Authorization\": f\"Bearer {key.strip()}\"}",
          "label": "Write cloud_readiness.py:     headers = {\"Authorization\": f\"Bearer {key.strip()}\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 36,
          "text": "    body = None",
          "label": "Write cloud_readiness.py:     body = None"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 37,
          "text": "    if data is not None:",
          "label": "Write cloud_readiness.py:     if data is not None:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 38,
          "text": "        headers[\"Content-Type\"] = \"application/json\"",
          "label": "Write cloud_readiness.py:         headers[\"Content-Type\"] = \"application/json\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 39,
          "text": "        body = json.dumps(data).encode(\"utf-8\")",
          "label": "Write cloud_readiness.py:         body = json.dumps(data).encode(\"utf-8\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 40,
          "text": "    return Request(url, data=body, headers=headers)",
          "label": "Write cloud_readiness.py:     return Request(url, data=body, headers=headers)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 41,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 42,
          "text": "def live_probe(env, send=request_status):",
          "label": "Write cloud_readiness.py: def live_probe(env, send=request_status):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 43,
          "text": "    for field in (\"LLM_MODEL\", \"FAST_MODEL\"):",
          "label": "Write cloud_readiness.py:     for field in (\"LLM_MODEL\", \"FAST_MODEL\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 44,
          "text": "        model_id = quote(env[field].strip().removeprefix(\"openai:\"), safe=\"\")",
          "label": "Write cloud_readiness.py:         model_id = quote(env[field].strip().removeprefix(\"openai:\"), safe=\"\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 45,
          "text": "        url = f\"https://api.openai.com/v1/models/{model_id}\"",
          "label": "Write cloud_readiness.py:         url = f\"https://api.openai.com/v1/models/{model_id}\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 46,
          "text": "        status = send(authorized(url, env[\"OPENAI_API_KEY\"]))",
          "label": "Write cloud_readiness.py:         status = send(authorized(url, env[\"OPENAI_API_KEY\"]))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 47,
          "text": "        print(f\"{field}: {status}\")",
          "label": "Write cloud_readiness.py:         print(f\"{field}: {status}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 48,
          "text": "        if not status.startswith(\"2\"):",
          "label": "Write cloud_readiness.py:         if not status.startswith(\"2\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 49,
          "text": "            return 1",
          "label": "Write cloud_readiness.py:             return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 50,
          "text": "    payload = {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}",
          "label": "Write cloud_readiness.py:     payload = {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 51,
          "text": "    status = send(authorized(\"https://api.tavily.com/search\", env[\"TAVILY_API_KEY\"], payload))",
          "label": "Write cloud_readiness.py:     status = send(authorized(\"https://api.tavily.com/search\", env[\"TAVILY_API_KEY\"], payload))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 52,
          "text": "    print(f\"TAVILY_SEARCH: {status}\")",
          "label": "Write cloud_readiness.py:     print(f\"TAVILY_SEARCH: {status}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 53,
          "text": "    return 0 if status.startswith(\"2\") else 1",
          "label": "Write cloud_readiness.py:     return 0 if status.startswith(\"2\") else 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 54,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 55,
          "text": "def main(argv=None, env=None, send=request_status):",
          "label": "Write cloud_readiness.py: def main(argv=None, env=None, send=request_status):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 56,
          "text": "    parser = argparse.ArgumentParser(description=\"Validate cloud configuration without network by default.\")",
          "label": "Write cloud_readiness.py:     parser = argparse.ArgumentParser(description=\"Validate cloud configuration without network by default.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 57,
          "text": "    parser.add_argument(\"--live\", action=\"store_true\", help=\"Allow up to three provider requests; Tavily may consume credits.\")",
          "label": "Write cloud_readiness.py:     parser.add_argument(\"--live\", action=\"store_true\", help=\"Allow up to three provider requests; Tavily may consume credits.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 58,
          "text": "    args = parser.parse_args(argv)",
          "label": "Write cloud_readiness.py:     args = parser.parse_args(argv)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 59,
          "text": "    env = os.environ if env is None else env",
          "label": "Write cloud_readiness.py:     env = os.environ if env is None else env"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 60,
          "text": "    invalid = invalid_fields(env)",
          "label": "Write cloud_readiness.py:     invalid = invalid_fields(env)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 61,
          "text": "    if invalid:",
          "label": "Write cloud_readiness.py:     if invalid:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 62,
          "text": "        print(\"Missing or invalid fields: \" + \", \".join(invalid))",
          "label": "Write cloud_readiness.py:         print(\"Missing or invalid fields: \" + \", \".join(invalid))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 63,
          "text": "        return 2",
          "label": "Write cloud_readiness.py:         return 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 64,
          "text": "    if not args.live:",
          "label": "Write cloud_readiness.py:     if not args.live:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 65,
          "text": "        print(\"Configuration shape valid; no network requests made.\")",
          "label": "Write cloud_readiness.py:         print(\"Configuration shape valid; no network requests made.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 66,
          "text": "        return 0",
          "label": "Write cloud_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 67,
          "text": "    return live_probe(env, send)",
          "label": "Write cloud_readiness.py:     return live_probe(env, send)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 68,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 69,
          "text": "if __name__ == \"__main__\":",
          "label": "Write cloud_readiness.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 70,
          "text": "    raise SystemExit(main())",
          "label": "Write cloud_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_cloud_readiness.py')) { New-Item -ItemType File -Path 'tests/test_cloud_readiness.py' }",
          "label": "Create tests/test_cloud_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write tests/test_cloud_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 1,
          "text": "from cloud_readiness import main",
          "label": "Write tests/test_cloud_readiness.py: from cloud_readiness import main"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 3,
          "text": "ENV = {\"OPENAI_API_KEY\": \"inert-test-key\", \"LLM_MODEL\": \"openai:example-strong\",",
          "label": "Write tests/test_cloud_readiness.py: ENV = {\"OPENAI_API_KEY\": \"inert-test-key\", \"LLM_MODEL\": \"openai:example-strong\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 4,
          "text": "       \"FAST_MODEL\": \"openai:example-fast\", \"TAVILY_API_KEY\": \"inert-search-key\"}",
          "label": "Write tests/test_cloud_readiness.py:        \"FAST_MODEL\": \"openai:example-fast\", \"TAVILY_API_KEY\": \"inert-search-key\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 5,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 6,
          "text": "def no_send(request):",
          "label": "Write tests/test_cloud_readiness.py: def no_send(request):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 7,
          "text": "    raise AssertionError(\"network transport must not be called\")",
          "label": "Write tests/test_cloud_readiness.py:     raise AssertionError(\"network transport must not be called\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 8,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 9,
          "text": "def test_missing_fields_block_live(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_missing_fields_block_live(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 10,
          "text": "    assert main([\"--live\"], {}, no_send) == 2",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], {}, no_send) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 11,
          "text": "    assert \"OPENAI_API_KEY\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"OPENAI_API_KEY\" in capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 12,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 13,
          "text": "def test_wrong_provider_blocks_live(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_wrong_provider_blocks_live(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 14,
          "text": "    env = ENV | {\"LLM_MODEL\": \"unsupported:example\"}",
          "label": "Write tests/test_cloud_readiness.py:     env = ENV | {\"LLM_MODEL\": \"unsupported:example\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 15,
          "text": "    assert main([\"--live\"], env, no_send) == 2",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], env, no_send) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 16,
          "text": "    assert \"LLM_MODEL\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"LLM_MODEL\" in capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 17,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 18,
          "text": "def test_offline_default_hides_values(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_offline_default_hides_values(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 19,
          "text": "    assert main([], ENV, no_send) == 0",
          "label": "Write tests/test_cloud_readiness.py:     assert main([], ENV, no_send) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 20,
          "text": "    out = capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     out = capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 21,
          "text": "    assert \"no network requests\" in out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"no network requests\" in out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 22,
          "text": "    assert all(value not in out for value in ENV.values())",
          "label": "Write tests/test_cloud_readiness.py:     assert all(value not in out for value in ENV.values())"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 23,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 24,
          "text": "def test_live_requests_are_bounded_and_separated(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_live_requests_are_bounded_and_separated(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 25,
          "text": "    requests = []",
          "label": "Write tests/test_cloud_readiness.py:     requests = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 26,
          "text": "    def fake_send(request): requests.append(request); return \"200\"",
          "label": "Write tests/test_cloud_readiness.py:     def fake_send(request): requests.append(request); return \"200\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 27,
          "text": "    assert main([\"--live\"], ENV, fake_send) == 0",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], ENV, fake_send) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 28,
          "text": "    assert [r.get_method() for r in requests] == [\"GET\", \"GET\", \"POST\"]",
          "label": "Write tests/test_cloud_readiness.py:     assert [r.get_method() for r in requests] == [\"GET\", \"GET\", \"POST\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 29,
          "text": "    assert [r.full_url for r in requests] == [\"https://api.openai.com/v1/models/example-strong\",",
          "label": "Write tests/test_cloud_readiness.py:     assert [r.full_url for r in requests] == [\"https://api.openai.com/v1/models/example-strong\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 30,
          "text": "                                              \"https://api.openai.com/v1/models/example-fast\", \"https://api.tavily.com/search\"]",
          "label": "Write tests/test_cloud_readiness.py:                                               \"https://api.openai.com/v1/models/example-fast\", \"https://api.tavily.com/search\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 31,
          "text": "    assert all(r.get_header(\"Authorization\") == \"Bearer inert-test-key\" for r in requests[:2])",
          "label": "Write tests/test_cloud_readiness.py:     assert all(r.get_header(\"Authorization\") == \"Bearer inert-test-key\" for r in requests[:2])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 32,
          "text": "    assert requests[2].get_header(\"Authorization\") == \"Bearer inert-search-key\"",
          "label": "Write tests/test_cloud_readiness.py:     assert requests[2].get_header(\"Authorization\") == \"Bearer inert-search-key\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 33,
          "text": "    assert json.loads(requests[2].data) == {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}",
          "label": "Write tests/test_cloud_readiness.py:     assert json.loads(requests[2].data) == {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "text": "    assert all(value not in capsys.readouterr().out for value in ENV.values())",
          "label": "Write tests/test_cloud_readiness.py:     assert all(value not in capsys.readouterr().out for value in ENV.values())"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 35,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 36,
          "text": "def test_live_failure_stops_without_retries(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_live_failure_stops_without_retries(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 37,
          "text": "    requests = []",
          "label": "Write tests/test_cloud_readiness.py:     requests = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 38,
          "text": "    def fake_send(request): requests.append(request); return \"429\"",
          "label": "Write tests/test_cloud_readiness.py:     def fake_send(request): requests.append(request); return \"429\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 39,
          "text": "    assert main([\"--live\"], ENV, fake_send) == 1",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], ENV, fake_send) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 40,
          "text": "    assert len(requests) == 1",
          "label": "Write tests/test_cloud_readiness.py:     assert len(requests) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 41,
          "text": "    assert \"LLM_MODEL: 429\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"LLM_MODEL: 429\" in capsys.readouterr().out"
        },
        {
          "kind": "strike",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "label": "Flag repeated read of captured stdout"
        },
        {
          "kind": "remove",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "label": "Retire the weak repeated-capture assertion"
        },
        {
          "kind": "insert",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "text": "    out = capsys.readouterr().out",
          "label": "Capture stdout once"
        },
        {
          "kind": "insert",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 35,
          "text": "    assert all(value not in out for value in ENV.values())",
          "label": "Check every fixture value against the complete output"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env.example python cloud_readiness.py",
          "label": "Demonstrate local validation with the blank public template",
          "output": "Missing or invalid fields: OPENAI_API_KEY, LLM_MODEL, FAST_MODEL, TAVILY_API_KEY (exit 2; authoring used a sanitized environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the original and new offline test suite",
          "output": "......... [100%]\n9 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python cloud_readiness.py",
          "label": "Validate your local configuration before any live call",
          "output": "(Conditional learner result: configuration shape valid; no network requests made.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python cloud_readiness.py --live",
          "label": "Optional: explicitly authorize the bounded provider smoke check",
          "output": "(Not executed in authoring. Expected on successful live access: LLM_MODEL: 200; FAST_MODEL: 200; TAVILY_SEARCH: 200. May consume search credits.)"
        },
        {
          "kind": "terminal",
          "command": "[Review status] 401/403 → credentials/permission; 404 → model or endpoint; 429 → rate, quota or spend settings",
          "label": "Understand failures without automatic retries",
          "output": "(Illustrative diagnostic guidance; no requests made.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "List changes intended for version control",
          "output": "?? .env.example\n?? cloud_readiness.py\n?? tests/test_cloud_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- .env.example cloud_readiness.py tests/test_cloud_readiness.py",
          "label": "Stage only the reviewed public files",
          "output": "(Observed in authoring lab: three files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Inspect the staged content before committing",
          "output": "(Illustrative: three reviewed paths; template has empty values, tests use inert strings.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add opt-in cloud readiness and offline tests\"",
          "label": "Commit the cloud service configuration foundation",
          "output": "(Observed in authoring lab: a local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the clean working tree and hand off",
          "output": "(Observed: clean working tree with cloud readiness commit.)"
        }
      ]
    },
    {
      "id": 7,
      "title": "Observability & Local AI",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume the existing cloud-ready lab",
          "output": "(Illustrative: python-readiness; clean main with cloud readiness commit.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Open LangSmith → review workspace, tracing usage, retention and privacy settings",
          "label": "Choose LangSmith for hosted tracing",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Create one development agent/environment and a restricted API key",
          "label": "Prepare the hosted trace destination",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 5,
          "text": "# Optional tracing: enable only after reviewing data and usage.",
          "label": "Extend .env.example: # Optional tracing: enable only after reviewing data and usage."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 6,
          "text": "LANGSMITH_TRACING=false",
          "label": "Extend .env.example: LANGSMITH_TRACING=false"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 7,
          "text": "LANGSMITH_API_KEY=",
          "label": "Extend .env.example: LANGSMITH_API_KEY="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 8,
          "text": "LANGSMITH_AGENT_ID=",
          "label": "Extend .env.example: LANGSMITH_AGENT_ID="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 9,
          "text": "LANGSMITH_AGENT_ENVIRONMENT=local",
          "label": "Extend .env.example: LANGSMITH_AGENT_ENVIRONMENT=local"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 10,
          "text": "LANGSMITH_HIDE_INPUTS=true",
          "label": "Extend .env.example: LANGSMITH_HIDE_INPUTS=true"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 11,
          "text": "LANGSMITH_HIDE_OUTPUTS=true",
          "label": "Extend .env.example: LANGSMITH_HIDE_OUTPUTS=true"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 12,
          "text": "# Ollama is reached only through the local loopback interface.",
          "label": "Extend .env.example: # Ollama is reached only through the local loopback interface."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 13,
          "text": "OLLAMA_MODEL=llama3.1:8b",
          "label": "Extend .env.example: OLLAMA_MODEL=llama3.1:8b"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 14,
          "text": "OLLAMA_EMBED_MODEL=nomic-embed-text",
          "label": "Extend .env.example: OLLAMA_EMBED_MODEL=nomic-embed-text"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Merge the new template fields into your existing ignored .env without replacing its contents",
          "label": "Preserve existing provider configuration",
          "output": "(Illustrative: add missing fields locally; never display keys.)"
        },
        {
          "kind": "terminal",
          "command": "uv add --dev langsmith --offline",
          "label": "Attempt the optional tracing SDK offline",
          "output": "Observed: langsmith was not found in the offline cache; dependency resolution failed."
        },
        {
          "kind": "terminal",
          "command": "git diff -- pyproject.toml uv.lock; uv lock --check",
          "label": "Check that the failed SDK operation preserved the lock",
          "output": "Observed: no dependency-file changes; locked dependency resolution succeeded."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev \"langsmith>=0.14.9\"",
          "label": "Optional: install a compatible hosted-tracing SDK on a connected workstation",
          "output": "(Conditional learner action; review actual dependency resolution and commit metadata/lock together.)"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Set LANGSMITH_TRACING=true and fill the private key and agent ID only after review",
          "label": "Enable hosted tracing explicitly when ready",
          "output": "(Illustrative; do not print configuration values.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python -c \"from langsmith import Client, traceable; client = Client(); traceable(name='day0-safe-smoke', client=client)(lambda: {'status': 'ok'})(); client.flush()\"",
          "label": "Optional: emit one synthetic hosted trace",
          "output": "(Conditional learner-only call; no real SDK or hosted transmission verified.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] LangSmith → selected agent/environment → inspect the synthetic trace; mask identifiers before screenshots",
          "label": "Verify the optional hosted test and plan Day 1",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command ollama -ErrorAction SilentlyContinue",
          "label": "Discover whether Ollama is already installed",
          "output": "Observed: Ollama CLI unavailable in the authoring environment."
        },
        {
          "kind": "terminal",
          "command": "Get-PSDrive -PSProvider FileSystem; Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory",
          "label": "Review disk and memory capacity before model downloads",
          "output": "(Illustrative workstation inventory; actual model sizes and memory needs vary.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Install Ollama from its official Windows download page if absent; start the app",
          "label": "Install and start the local service conditionally",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "ollama --version; ollama list",
          "label": "Verify the client and discover installed models",
          "output": "(Conditional illustrative: version and locally installed tags.)"
        },
        {
          "kind": "terminal",
          "command": "Test-NetConnection 127.0.0.1 -Port 11434",
          "label": "Check the local server port",
          "output": "(Illustrative: TcpTestSucceeded True when the expected local service is listening.)"
        },
        {
          "kind": "terminal",
          "command": "ollama pull llama3.1:8b",
          "label": "Conditionally download the generation model",
          "output": "(Illustrative learner-only download; size and time depend on model and machine.)"
        },
        {
          "kind": "terminal",
          "command": "ollama pull nomic-embed-text",
          "label": "Conditionally download the embedding model",
          "output": "(Illustrative learner-only download; no model weights downloaded during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "ollama list",
          "label": "Verify that both configured model tags are installed",
          "output": "(Conditional expected: llama3.1:8b and nomic-embed-text, or the alternatives selected locally.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/local_ai_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'local_ai_readiness.py')) { New-Item -ItemType File -Path 'local_ai_readiness.py' }",
          "label": "Create local_ai_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 0,
          "text": "import argparse",
          "label": "Write local_ai_readiness.py: import argparse"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 1,
          "text": "import json",
          "label": "Write local_ai_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 2,
          "text": "import math",
          "label": "Write local_ai_readiness.py: import math"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 3,
          "text": "import os",
          "label": "Write local_ai_readiness.py: import os"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 4,
          "text": "from time import perf_counter",
          "label": "Write local_ai_readiness.py: from time import perf_counter"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 5,
          "text": "from urllib.error import URLError",
          "label": "Write local_ai_readiness.py: from urllib.error import URLError"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 6,
          "text": "from urllib.request import ProxyHandler, Request, build_opener",
          "label": "Write local_ai_readiness.py: from urllib.request import ProxyHandler, Request, build_opener"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 7,
          "text": "from uuid import uuid4",
          "label": "Write local_ai_readiness.py: from uuid import uuid4"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 8,
          "text": "from cloud_readiness import NoRedirect",
          "label": "Write local_ai_readiness.py: from cloud_readiness import NoRedirect"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 9,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 10,
          "text": "def local_request(endpoint, payload):",
          "label": "Write local_ai_readiness.py: def local_request(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 11,
          "text": "    if endpoint not in (\"/api/generate\", \"/api/embed\"):",
          "label": "Write local_ai_readiness.py:     if endpoint not in (\"/api/generate\", \"/api/embed\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 12,
          "text": "        raise ValueError(\"unsupported local endpoint\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"unsupported local endpoint\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 13,
          "text": "    request = Request(\"http://127.0.0.1:11434\" + endpoint,",
          "label": "Write local_ai_readiness.py:     request = Request(\"http://127.0.0.1:11434\" + endpoint,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 14,
          "text": "                      data=json.dumps(payload).encode(\"utf-8\"),",
          "label": "Write local_ai_readiness.py:                       data=json.dumps(payload).encode(\"utf-8\"),"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 15,
          "text": "                      headers={\"Content-Type\": \"application/json\"})",
          "label": "Write local_ai_readiness.py:                       headers={\"Content-Type\": \"application/json\"})"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 16,
          "text": "    with build_opener(ProxyHandler({}), NoRedirect()).open(request, timeout=60) as response:",
          "label": "Write local_ai_readiness.py:     with build_opener(ProxyHandler({}), NoRedirect()).open(request, timeout=60) as response:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 17,
          "text": "        raw = response.read(1_048_577)",
          "label": "Write local_ai_readiness.py:         raw = response.read(1_048_577)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 18,
          "text": "        if len(raw) > 1_048_576:",
          "label": "Write local_ai_readiness.py:         if len(raw) > 1_048_576:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 19,
          "text": "            raise ValueError(\"local response too large\")",
          "label": "Write local_ai_readiness.py:             raise ValueError(\"local response too large\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 20,
          "text": "        return json.loads(raw)",
          "label": "Write local_ai_readiness.py:         return json.loads(raw)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 21,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 22,
          "text": "def fixture_request(endpoint, payload):",
          "label": "Write local_ai_readiness.py: def fixture_request(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 23,
          "text": "    if endpoint == \"/api/generate\":",
          "label": "Write local_ai_readiness.py:     if endpoint == \"/api/generate\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 24,
          "text": "        return {\"done\": True, \"response\": \"fixture answer\"}",
          "label": "Write local_ai_readiness.py:         return {\"done\": True, \"response\": \"fixture answer\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 25,
          "text": "    if endpoint == \"/api/embed\":",
          "label": "Write local_ai_readiness.py:     if endpoint == \"/api/embed\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 26,
          "text": "        return {\"embeddings\": [[0.1, 0.2, 0.3], [0.2, 0.1, 0.4]]}",
          "label": "Write local_ai_readiness.py:         return {\"embeddings\": [[0.1, 0.2, 0.3], [0.2, 0.1, 0.4]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 27,
          "text": "    raise ValueError(\"unsupported fixture endpoint\")",
          "label": "Write local_ai_readiness.py:     raise ValueError(\"unsupported fixture endpoint\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 28,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 29,
          "text": "def traced_step(run_id, mode, stage, action, emit):",
          "label": "Write local_ai_readiness.py: def traced_step(run_id, mode, stage, action, emit):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 30,
          "text": "    started = perf_counter()",
          "label": "Write local_ai_readiness.py:     started = perf_counter()"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 31,
          "text": "    status = \"error\"",
          "label": "Write local_ai_readiness.py:     status = \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 32,
          "text": "    try:",
          "label": "Write local_ai_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 33,
          "text": "        result = action()",
          "label": "Write local_ai_readiness.py:         result = action()"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 34,
          "text": "        status = \"ok\"",
          "label": "Write local_ai_readiness.py:         status = \"ok\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 35,
          "text": "        return result",
          "label": "Write local_ai_readiness.py:         return result"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 36,
          "text": "    finally:",
          "label": "Write local_ai_readiness.py:     finally:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 37,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"stage\": stage,",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"stage\": stage,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 38,
          "text": "                         \"status\": status, \"duration_ms\": round((perf_counter() - started) * 1000, 3)}))",
          "label": "Write local_ai_readiness.py:                          \"status\": status, \"duration_ms\": round((perf_counter() - started) * 1000, 3)}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 39,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 40,
          "text": "def validate_generation(data):",
          "label": "Write local_ai_readiness.py: def validate_generation(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 41,
          "text": "    if not isinstance(data, dict) or data.get(\"done\") is not True:",
          "label": "Write local_ai_readiness.py:     if not isinstance(data, dict) or data.get(\"done\") is not True:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 42,
          "text": "        raise ValueError(\"incomplete generation\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"incomplete generation\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 43,
          "text": "    text = data.get(\"response\")",
          "label": "Write local_ai_readiness.py:     text = data.get(\"response\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 44,
          "text": "    if not isinstance(text, str) or not text.strip():",
          "label": "Write local_ai_readiness.py:     if not isinstance(text, str) or not text.strip():"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 45,
          "text": "        raise ValueError(\"empty generation\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"empty generation\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 46,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 47,
          "text": "def embedding_dimensions(data):",
          "label": "Write local_ai_readiness.py: def embedding_dimensions(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 48,
          "text": "    vectors = data.get(\"embeddings\") if isinstance(data, dict) else None",
          "label": "Write local_ai_readiness.py:     vectors = data.get(\"embeddings\") if isinstance(data, dict) else None"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 49,
          "text": "    if not isinstance(vectors, list) or len(vectors) != 2:",
          "label": "Write local_ai_readiness.py:     if not isinstance(vectors, list) or len(vectors) != 2:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 50,
          "text": "        raise ValueError(\"unexpected embedding count\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"unexpected embedding count\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 51,
          "text": "    if not all(isinstance(v, list) and v for v in vectors):",
          "label": "Write local_ai_readiness.py:     if not all(isinstance(v, list) and v for v in vectors):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 52,
          "text": "        raise ValueError(\"empty embedding\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"empty embedding\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 53,
          "text": "    if len(vectors[0]) != len(vectors[1]):",
          "label": "Write local_ai_readiness.py:     if len(vectors[0]) != len(vectors[1]):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 54,
          "text": "        raise ValueError(\"inconsistent embedding dimensions\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"inconsistent embedding dimensions\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 55,
          "text": "    if not all(type(x) in (int, float) and math.isfinite(x) for v in vectors for x in v):",
          "label": "Write local_ai_readiness.py:     if not all(type(x) in (int, float) and math.isfinite(x) for v in vectors for x in v):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 56,
          "text": "        raise ValueError(\"nonfinite or invalid embedding\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"nonfinite or invalid embedding\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 57,
          "text": "    return len(vectors[0])",
          "label": "Write local_ai_readiness.py:     return len(vectors[0])"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 58,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 59,
          "text": "def main(argv=None, send=None, emit=print, env=None):",
          "label": "Write local_ai_readiness.py: def main(argv=None, send=None, emit=print, env=None):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 60,
          "text": "    parser = argparse.ArgumentParser(description=\"Trace a fixture or an explicitly requested local Ollama smoke check.\")",
          "label": "Write local_ai_readiness.py:     parser = argparse.ArgumentParser(description=\"Trace a fixture or an explicitly requested local Ollama smoke check.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 61,
          "text": "    parser.add_argument(\"--live\", action=\"store_true\")",
          "label": "Write local_ai_readiness.py:     parser.add_argument(\"--live\", action=\"store_true\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 62,
          "text": "    args = parser.parse_args(argv)",
          "label": "Write local_ai_readiness.py:     args = parser.parse_args(argv)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 63,
          "text": "    env = os.environ if env is None else env",
          "label": "Write local_ai_readiness.py:     env = os.environ if env is None else env"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 64,
          "text": "    mode = \"local\" if args.live else \"fixture\"",
          "label": "Write local_ai_readiness.py:     mode = \"local\" if args.live else \"fixture\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 65,
          "text": "    send = send if send is not None else (local_request if args.live else fixture_request)",
          "label": "Write local_ai_readiness.py:     send = send if send is not None else (local_request if args.live else fixture_request)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 66,
          "text": "    run_id = str(uuid4())",
          "label": "Write local_ai_readiness.py:     run_id = str(uuid4())"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 67,
          "text": "    generator = env.get(\"OLLAMA_MODEL\") or \"llama3.1:8b\"",
          "label": "Write local_ai_readiness.py:     generator = env.get(\"OLLAMA_MODEL\") or \"llama3.1:8b\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 68,
          "text": "    embedder = env.get(\"OLLAMA_EMBED_MODEL\") or \"nomic-embed-text\"",
          "label": "Write local_ai_readiness.py:     embedder = env.get(\"OLLAMA_EMBED_MODEL\") or \"nomic-embed-text\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 69,
          "text": "    try:",
          "label": "Write local_ai_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 70,
          "text": "        traced_step(run_id, mode, \"generate\", lambda: validate_generation(send(\"/api/generate\",",
          "label": "Write local_ai_readiness.py:         traced_step(run_id, mode, \"generate\", lambda: validate_generation(send(\"/api/generate\","
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 71,
          "text": "            {\"model\": generator, \"prompt\": \"Reply with a short greeting.\", \"stream\": False,",
          "label": "Write local_ai_readiness.py:             {\"model\": generator, \"prompt\": \"Reply with a short greeting.\", \"stream\": False,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 72,
          "text": "             \"options\": {\"num_predict\": 32}})), emit)",
          "label": "Write local_ai_readiness.py:              \"options\": {\"num_predict\": 32}})), emit)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 73,
          "text": "        dimensions = traced_step(run_id, mode, \"embed\", lambda: embedding_dimensions(send(\"/api/embed\",",
          "label": "Write local_ai_readiness.py:         dimensions = traced_step(run_id, mode, \"embed\", lambda: embedding_dimensions(send(\"/api/embed\","
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 74,
          "text": "            {\"model\": embedder, \"input\": [\"Python functions\", \"Python modules\"]})), emit)",
          "label": "Write local_ai_readiness.py:             {\"model\": embedder, \"input\": [\"Python functions\", \"Python modules\"]})), emit)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 75,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"embedding_dimensions\": dimensions}))",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"embedding_dimensions\": dimensions}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 76,
          "text": "        return 0",
          "label": "Write local_ai_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 77,
          "text": "    except (URLError, TimeoutError, OSError, ValueError, TypeError, OverflowError):",
          "label": "Write local_ai_readiness.py:     except (URLError, TimeoutError, OSError, ValueError, TypeError, OverflowError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 78,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"status\": \"failed\"}))",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"status\": \"failed\"}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 79,
          "text": "        return 1",
          "label": "Write local_ai_readiness.py:         return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 80,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 81,
          "text": "if __name__ == \"__main__\":",
          "label": "Write local_ai_readiness.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 82,
          "text": "    raise SystemExit(main())",
          "label": "Write local_ai_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_local_ai_readiness.py')) { New-Item -ItemType File -Path 'tests/test_local_ai_readiness.py' }",
          "label": "Create tests/test_local_ai_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write tests/test_local_ai_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 1,
          "text": "from local_ai_readiness import main",
          "label": "Write tests/test_local_ai_readiness.py: from local_ai_readiness import main"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 3,
          "text": "def test_fixture_trace_is_correlated_and_redacted():",
          "label": "Write tests/test_local_ai_readiness.py: def test_fixture_trace_is_correlated_and_redacted():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 4,
          "text": "    lines = []",
          "label": "Write tests/test_local_ai_readiness.py:     lines = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 5,
          "text": "    assert main([], emit=lines.append, env={}) == 0",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([], emit=lines.append, env={}) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 6,
          "text": "    records = [json.loads(line) for line in lines]",
          "label": "Write tests/test_local_ai_readiness.py:     records = [json.loads(line) for line in lines]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 7,
          "text": "    assert [r[\"stage\"] for r in records[:2]] == [\"generate\", \"embed\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert [r[\"stage\"] for r in records[:2]] == [\"generate\", \"embed\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 8,
          "text": "    assert all(r[\"mode\"] == \"fixture\" for r in records)",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(r[\"mode\"] == \"fixture\" for r in records)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 9,
          "text": "    assert len({r[\"trace_id\"] for r in records}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert len({r[\"trace_id\"] for r in records}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 10,
          "text": "    assert all(r[\"status\"] == \"ok\" and r[\"duration_ms\"] >= 0 for r in records[:2])",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(r[\"status\"] == \"ok\" and r[\"duration_ms\"] >= 0 for r in records[:2])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 11,
          "text": "    assert records[2][\"embedding_dimensions\"] == 3",
          "label": "Write tests/test_local_ai_readiness.py:     assert records[2][\"embedding_dimensions\"] == 3"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 12,
          "text": "    assert set(records[0]) == {\"trace_id\", \"mode\", \"stage\", \"status\", \"duration_ms\"}",
          "label": "Write tests/test_local_ai_readiness.py:     assert set(records[0]) == {\"trace_id\", \"mode\", \"stage\", \"status\", \"duration_ms\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 13,
          "text": "    assert \"fixture answer\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"fixture answer\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 14,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 15,
          "text": "def test_live_mode_sends_bounded_requests_to_injected_transport():",
          "label": "Write tests/test_local_ai_readiness.py: def test_live_mode_sends_bounded_requests_to_injected_transport():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 16,
          "text": "    calls, lines = [], []",
          "label": "Write tests/test_local_ai_readiness.py:     calls, lines = [], []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 17,
          "text": "    def fake(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def fake(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 18,
          "text": "        calls.append((endpoint, payload))",
          "label": "Write tests/test_local_ai_readiness.py:         calls.append((endpoint, payload))"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 19,
          "text": "        return {\"done\": True, \"response\": \"inert\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0]]}",
          "label": "Write tests/test_local_ai_readiness.py:         return {\"done\": True, \"response\": \"inert\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 20,
          "text": "    assert main([\"--live\"], fake, lines.append, {\"OLLAMA_MODEL\": \"test-gen\", \"OLLAMA_EMBED_MODEL\": \"test-embed\"}) == 0",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], fake, lines.append, {\"OLLAMA_MODEL\": \"test-gen\", \"OLLAMA_EMBED_MODEL\": \"test-embed\"}) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 21,
          "text": "    assert [path for path, _ in calls] == [\"/api/generate\", \"/api/embed\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert [path for path, _ in calls] == [\"/api/generate\", \"/api/embed\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 22,
          "text": "    assert calls[0][1][\"model\"] == \"test-gen\" and calls[0][1][\"options\"][\"num_predict\"] == 32",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls[0][1][\"model\"] == \"test-gen\" and calls[0][1][\"options\"][\"num_predict\"] == 32"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 23,
          "text": "    assert calls[1][1][\"model\"] == \"test-embed\" and len(calls[1][1][\"input\"]) == 2",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls[1][1][\"model\"] == \"test-embed\" and len(calls[1][1][\"input\"]) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 24,
          "text": "    assert all(json.loads(line)[\"mode\"] == \"local\" for line in lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(json.loads(line)[\"mode\"] == \"local\" for line in lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 25,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 26,
          "text": "def test_invalid_embedding_records_failure_without_payload():",
          "label": "Write tests/test_local_ai_readiness.py: def test_invalid_embedding_records_failure_without_payload():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 27,
          "text": "    lines = []",
          "label": "Write tests/test_local_ai_readiness.py:     lines = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 28,
          "text": "    def bad_embed(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def bad_embed(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 29,
          "text": "        return {\"done\": True, \"response\": \"private-fixture\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0, 3.0]]}",
          "label": "Write tests/test_local_ai_readiness.py:         return {\"done\": True, \"response\": \"private-fixture\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0, 3.0]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 30,
          "text": "    assert main([\"--live\"], bad_embed, lines.append, {}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], bad_embed, lines.append, {}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 31,
          "text": "    assert json.loads(lines[1])[\"status\"] == \"error\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[1])[\"status\"] == \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 32,
          "text": "    assert json.loads(lines[-1])[\"status\"] == \"failed\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[-1])[\"status\"] == \"failed\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 33,
          "text": "    assert \"private-fixture\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"private-fixture\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 34,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 35,
          "text": "def test_generation_failure_stops_before_embedding():",
          "label": "Write tests/test_local_ai_readiness.py: def test_generation_failure_stops_before_embedding():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 36,
          "text": "    calls, lines = [], []",
          "label": "Write tests/test_local_ai_readiness.py:     calls, lines = [], []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 37,
          "text": "    def broken(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def broken(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 38,
          "text": "        calls.append(endpoint)",
          "label": "Write tests/test_local_ai_readiness.py:         calls.append(endpoint)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 39,
          "text": "        raise OSError(\"inert-private-error\")",
          "label": "Write tests/test_local_ai_readiness.py:         raise OSError(\"inert-private-error\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 40,
          "text": "    assert main([\"--live\"], broken, lines.append, {}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], broken, lines.append, {}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 41,
          "text": "    assert calls == [\"/api/generate\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls == [\"/api/generate\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 42,
          "text": "    assert json.loads(lines[0])[\"status\"] == \"error\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[0])[\"status\"] == \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 43,
          "text": "    assert \"inert-private-error\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"inert-private-error\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python local_ai_readiness.py",
          "label": "Execute the deterministic, no-network trace fixture",
          "output": "Observed: two successful fixture stage events with one trace ID and a summary reporting embedding_dimensions: 3."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the original and new offline tests",
          "output": "............. [100%]\n13 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python local_ai_readiness.py --live",
          "label": "Optional: run real generation and embeddings against Ollama",
          "output": "(Conditional learner-only; expected two local stage records and an observed dimension. Not executed during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "ollama ps",
          "label": "Inspect model processes after the optional smoke check",
          "output": "(Illustrative: actual loaded models and resource information, if any.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .env",
          "label": "Verify private settings remain excluded",
          "output": "Observed: .env matches the existing Git ignore rule."
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Review the exact source changes",
          "output": " M .env.example\n?? local_ai_readiness.py\n?? tests/test_local_ai_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- .env.example local_ai_readiness.py tests/test_local_ai_readiness.py",
          "label": "Stage the three reviewed paths",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached --check",
          "label": "Verify the staged scope and basic whitespace checks",
          "output": "(Observed: three intended paths; diff check passed.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add traced local AI readiness and offline fixtures\"",
          "label": "Record the observability milestone",
          "output": "(Observed: local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the working tree and hand off",
          "output": "(Observed: clean working tree with local AI readiness commit.)"
        }
      ]
    },
    {
      "id": 8,
      "title": "Supporting Toolchain",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume the existing lab after local AI setup",
          "output": "(Illustrative: python-readiness; clean main with local AI readiness commit.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command node,npm,npx -ErrorAction SilentlyContinue",
          "label": "Locate the Node.js executable and package tools",
          "output": "Node, npm and npx available in authoring environment; Windows paths illustrative."
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id OpenJS.NodeJS.LTS",
          "label": "Conditionally install a compatible LTS release",
          "output": "(Illustrative learner-only installation; use official requirements and current patched LTS release.)"
        },
        {
          "kind": "terminal",
          "command": "node --version",
          "label": "Verify Node.js version",
          "output": "v24.22.3 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "npm --version; npx --version",
          "label": "Verify the JavaScript package tooling",
          "output": "11.19.1\n11.19.1 (observed)"
        },
        {
          "kind": "terminal",
          "command": "node -e \"console.log(JSON.stringify({node:process.versions.node,platform:process.platform}))\"",
          "label": "Run a tiny JavaScript runtime smoke check",
          "output": "{\"node\":\"24.22.3\",\"platform\":\"linux\"} (observed; learner platform may be win32)"
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector version engines --offline --json",
          "label": "Check cached package metadata first",
          "output": "Observed: ENOTCACHED; no cached registry response."
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector version engines --json --fetch-retries=0 --fetch-timeout=5000",
          "label": "Retrieve current version and runtime requirements",
          "output": "{\"version\":\"2.18.0\",\"engines\":{\"node\":\"^22.23.4 || ^24.22.1 || >=26.12.1\"}} (observed registry metadata)"
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector@2.18.0 dist.integrity --json",
          "label": "Inspect the selected package integrity metadata",
          "output": "\"sha512-LUjXAQ+lzHUEYakbs8gYwKHbo8DiEO/gkT0yZxtC1LVDPX/3KgprBQpPvyneyZVflYDhAy+dX6/1A/UX3xDB/w==\" (observed registry metadata; tarball not installed or executed)"
        },
        {
          "kind": "terminal",
          "command": "npx @modelcontextprotocol/inspector@2.18.0",
          "label": "Conditional learner-only: launch the reviewed Inspector later",
          "output": "(Not executed in authoring; may download and execute npm package code, start local UI/server.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command ffmpeg,ffprobe -ErrorAction SilentlyContinue",
          "label": "Discover both media executables",
          "output": "FFmpeg and FFprobe available in authoring environment; Windows paths illustrative."
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Gyan.FFmpeg",
          "label": "Conditionally install a trusted Windows FFmpeg build",
          "output": "(Illustrative: review the selected package source and install only if absent.)"
        },
        {
          "kind": "terminal",
          "command": "ffmpeg -version; ffprobe -version",
          "label": "Verify the media tool versions",
          "output": "ffmpeg / ffprobe 7.1.5 (observed Linux build; workstation versions may differ)."
        },
        {
          "kind": "terminal",
          "command": "ffmpeg -hide_banner -filters | Select-String ' sine '; ffmpeg -hide_banner -encoders | Select-String 'pcm_s16le'",
          "label": "Inspect the required filter and encoder",
          "output": "Observed: sine audio source and pcm_s16le encoder available."
        },
        {
          "kind": "create",
          "file": "python-readiness/toolchain_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'toolchain_readiness.py')) { New-Item -ItemType File -Path 'toolchain_readiness.py' }",
          "label": "Create toolchain_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write toolchain_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 1,
          "text": "import subprocess",
          "label": "Write toolchain_readiness.py: import subprocess"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 2,
          "text": "from pathlib import Path",
          "label": "Write toolchain_readiness.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 3,
          "text": "from tempfile import TemporaryDirectory",
          "label": "Write toolchain_readiness.py: from tempfile import TemporaryDirectory"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 4,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 5,
          "text": "def run_command(args):",
          "label": "Write toolchain_readiness.py: def run_command(args):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 6,
          "text": "    return subprocess.run(args, check=True, capture_output=True, text=True, timeout=30).stdout",
          "label": "Write toolchain_readiness.py:     return subprocess.run(args, check=True, capture_output=True, text=True, timeout=30).stdout"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 7,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 8,
          "text": "def valid_media(data):",
          "label": "Write toolchain_readiness.py: def valid_media(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 9,
          "text": "    streams = data.get('streams', [])",
          "label": "Write toolchain_readiness.py:     streams = data.get('streams', [])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 10,
          "text": "    if len(streams) != 1:",
          "label": "Write toolchain_readiness.py:     if len(streams) != 1:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 11,
          "text": "        return False",
          "label": "Write toolchain_readiness.py:         return False"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 12,
          "text": "    audio = streams[0]",
          "label": "Write toolchain_readiness.py:     audio = streams[0]"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 13,
          "text": "    duration = float(data.get('format', {}).get('duration', 0))",
          "label": "Write toolchain_readiness.py:     duration = float(data.get('format', {}).get('duration', 0))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 14,
          "text": "    return (audio.get('codec_name') == 'pcm_s16le'",
          "label": "Write toolchain_readiness.py:     return (audio.get('codec_name') == 'pcm_s16le'"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 15,
          "text": "            and audio.get('sample_rate') == '16000'",
          "label": "Write toolchain_readiness.py:             and audio.get('sample_rate') == '16000'"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 16,
          "text": "            and audio.get('channels') == 1",
          "label": "Write toolchain_readiness.py:             and audio.get('channels') == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 17,
          "text": "            and 0.95 <= duration <= 1.05)",
          "label": "Write toolchain_readiness.py:             and 0.95 <= duration <= 1.05)"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 18,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 19,
          "text": "def main(run=run_command):",
          "label": "Write toolchain_readiness.py: def main(run=run_command):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 20,
          "text": "    try:",
          "label": "Write toolchain_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 21,
          "text": "        node = json.loads(run(['node', '-e', 'console.log(JSON.stringify({node:process.versions.node}))']))",
          "label": "Write toolchain_readiness.py:         node = json.loads(run(['node', '-e', 'console.log(JSON.stringify({node:process.versions.node}))']))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 22,
          "text": "        if not isinstance(node.get('node'), str) or not node['node']:",
          "label": "Write toolchain_readiness.py:         if not isinstance(node.get('node'), str) or not node['node']:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 23,
          "text": "            raise ValueError('missing Node version')",
          "label": "Write toolchain_readiness.py:             raise ValueError('missing Node version')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 24,
          "text": "        with TemporaryDirectory(prefix='day0-media-') as folder:",
          "label": "Write toolchain_readiness.py:         with TemporaryDirectory(prefix='day0-media-') as folder:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 25,
          "text": "            source = str(Path(folder) / 'source.wav')",
          "label": "Write toolchain_readiness.py:             source = str(Path(folder) / 'source.wav')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 26,
          "text": "            output = str(Path(folder) / 'normalized.wav')",
          "label": "Write toolchain_readiness.py:             output = str(Path(folder) / 'normalized.wav')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 27,
          "text": "            run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi',",
          "label": "Write toolchain_readiness.py:             run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 28,
          "text": "                 '-i', 'sine=frequency=440:duration=1:sample_rate=48000',",
          "label": "Write toolchain_readiness.py:                  '-i', 'sine=frequency=440:duration=1:sample_rate=48000',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 29,
          "text": "                 '-ac', '2', '-c:a', 'pcm_s16le', source])",
          "label": "Write toolchain_readiness.py:                  '-ac', '2', '-c:a', 'pcm_s16le', source])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 30,
          "text": "            run(['ffmpeg', '-nostdin', '-v', 'error', '-i', source,",
          "label": "Write toolchain_readiness.py:             run(['ffmpeg', '-nostdin', '-v', 'error', '-i', source,"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 31,
          "text": "                 '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output])",
          "label": "Write toolchain_readiness.py:                  '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 32,
          "text": "            media = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'a:0',",
          "label": "Write toolchain_readiness.py:             media = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'a:0',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 33,
          "text": "                '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration',",
          "label": "Write toolchain_readiness.py:                 '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 34,
          "text": "                '-of', 'json', output]))",
          "label": "Write toolchain_readiness.py:                 '-of', 'json', output]))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 35,
          "text": "            if not valid_media(media):",
          "label": "Write toolchain_readiness.py:             if not valid_media(media):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 36,
          "text": "                raise ValueError('unexpected normalized media')",
          "label": "Write toolchain_readiness.py:                 raise ValueError('unexpected normalized media')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 37,
          "text": "        print(json.dumps({'status': 'ok', 'node': node['node'], 'codec': 'pcm_s16le',",
          "label": "Write toolchain_readiness.py:         print(json.dumps({'status': 'ok', 'node': node['node'], 'codec': 'pcm_s16le',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 38,
          "text": "                          'sample_rate': 16000, 'channels': 1, 'duration_seconds': duration_value(media)}))",
          "label": "Write toolchain_readiness.py:                           'sample_rate': 16000, 'channels': 1, 'duration_seconds': duration_value(media)}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 39,
          "text": "        return 0",
          "label": "Write toolchain_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 40,
          "text": "    except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError):",
          "label": "Write toolchain_readiness.py:     except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 41,
          "text": "        print(json.dumps({'status': 'failed'}))",
          "label": "Write toolchain_readiness.py:         print(json.dumps({'status': 'failed'}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 42,
          "text": "        return 1",
          "label": "Write toolchain_readiness.py:         return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 43,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 44,
          "text": "def duration_value(media):",
          "label": "Write toolchain_readiness.py: def duration_value(media):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 45,
          "text": "    return float(media['format']['duration'])",
          "label": "Write toolchain_readiness.py:     return float(media['format']['duration'])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 46,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 47,
          "text": "if __name__ == '__main__':",
          "label": "Write toolchain_readiness.py: if __name__ == '__main__':"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 48,
          "text": "    raise SystemExit(main())",
          "label": "Write toolchain_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_toolchain_readiness.py')) { New-Item -ItemType File -Path 'tests/test_toolchain_readiness.py' }",
          "label": "Create tests/test_toolchain_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 0,
          "text": "import pytest",
          "label": "Write tests/test_toolchain_readiness.py: import pytest"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 1,
          "text": "from toolchain_readiness import main, valid_media",
          "label": "Write tests/test_toolchain_readiness.py: from toolchain_readiness import main, valid_media"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 3,
          "text": "def metadata(codec='pcm_s16le', rate='16000', channels=1, duration='1.0'):",
          "label": "Write tests/test_toolchain_readiness.py: def metadata(codec='pcm_s16le', rate='16000', channels=1, duration='1.0'):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 4,
          "text": "    return {'streams': [{'codec_name': codec, 'sample_rate': rate, 'channels': channels}],",
          "label": "Write tests/test_toolchain_readiness.py:     return {'streams': [{'codec_name': codec, 'sample_rate': rate, 'channels': channels}],"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 5,
          "text": "            'format': {'duration': duration}}",
          "label": "Write tests/test_toolchain_readiness.py:             'format': {'duration': duration}}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 6,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 7,
          "text": "@pytest.mark.parametrize('data,expected', [",
          "label": "Write tests/test_toolchain_readiness.py: @pytest.mark.parametrize('data,expected', ["
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 8,
          "text": "    (metadata(), True), (metadata(rate='48000'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(), True), (metadata(rate='48000'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 9,
          "text": "    (metadata(channels=2), False), (metadata(duration='2.0'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(channels=2), False), (metadata(duration='2.0'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 10,
          "text": "    (metadata(codec='mp3'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(codec='mp3'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 11,
          "text": "])",
          "label": "Write tests/test_toolchain_readiness.py: ])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 12,
          "text": "def test_media_contract(data, expected):",
          "label": "Write tests/test_toolchain_readiness.py: def test_media_contract(data, expected):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 13,
          "text": "    assert valid_media(data) is expected",
          "label": "Write tests/test_toolchain_readiness.py:     assert valid_media(data) is expected"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 14,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 15,
          "text": "def test_missing_tool_returns_failure(capsys):",
          "label": "Write tests/test_toolchain_readiness.py: def test_missing_tool_returns_failure(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 16,
          "text": "    def unavailable(args):",
          "label": "Write tests/test_toolchain_readiness.py:     def unavailable(args):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 17,
          "text": "        raise FileNotFoundError('inert-local-path')",
          "label": "Write tests/test_toolchain_readiness.py:         raise FileNotFoundError('inert-local-path')"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 18,
          "text": "    assert main(unavailable) == 1",
          "label": "Write tests/test_toolchain_readiness.py:     assert main(unavailable) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 19,
          "text": "    assert capsys.readouterr().out.strip() == '{\"status\": \"failed\"}'",
          "label": "Write tests/test_toolchain_readiness.py:     assert capsys.readouterr().out.strip() == '{\"status\": \"failed\"}'"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python toolchain_readiness.py",
          "label": "Run the real JavaScript and FFmpeg smoke check",
          "output": "(Observed: {\"status\":\"ok\",\"node\":\"24.22.3\",\"codec\":\"pcm_s16le\",\"sample_rate\":16000,\"channels\":1,\"duration_seconds\":1.0})"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the complete regression suite",
          "output": "................... [100%]\n19 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; Get-ChildItem -Name",
          "label": "Return to the private parent workspace",
          "output": "(Illustrative: source lab and sibling directories.)"
        },
        {
          "kind": "terminal",
          "command": "if (Test-Path source-500-agents) { throw \"Inspect existing clone instead\" } else { git clone --no-recurse-submodules https://github.com/ashishpatel26/500-AI-Agents-Projects.git source-500-agents }",
          "label": "Clone the original repository once, without running its code",
          "output": "Observed: clone succeeded in a separate authoring directory."
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents remote get-url origin",
          "label": "Verify the upstream identity",
          "output": "https://github.com/ashishpatel26/500-AI-Agents-Projects.git (observed)"
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents rev-parse HEAD",
          "label": "Record the exact checked-out commit",
          "output": "e48f78ccf182746d4f01e2093fe2ccd884269656 (observed)"
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents status --short",
          "label": "Confirm the upstream working tree is unmodified",
          "output": "(Observed: no output; clean working tree.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content source-500-agents\\LICENSE -TotalCount 4",
          "label": "Review the upstream repository license",
          "output": "Observed: MIT License; Copyright (c) 2025 ashishpatel26."
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents ls-files agents/01-web-research-agent",
          "label": "Inspect one candidate's tracked file layout",
          "output": "Observed: .env.example, README.md, agent.py, metadata.yaml and requirements.txt under agents/01-web-research-agent."
        },
        {
          "kind": "terminal",
          "command": "Set-Location python-readiness; if (-not (Test-Path baseline)) { New-Item -ItemType Directory -Path baseline }",
          "label": "Create a small baseline provenance directory",
          "output": "(Illustrative: baseline directory created inside the readiness lab.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/baseline/source-record.json",
          "language": "json",
          "command": "if (-not (Test-Path 'baseline/source-record.json')) { New-Item -ItemType File -Path 'baseline/source-record.json' }",
          "label": "Create baseline/source-record.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 0,
          "text": "{",
          "label": "Write baseline/source-record.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 1,
          "text": "  \"repository\": \"https://github.com/ashishpatel26/500-AI-Agents-Projects.git\",",
          "label": "Write baseline/source-record.json:   \"repository\": \"https://github.com/ashishpatel26/500-AI-Agents-Projects.git\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 2,
          "text": "  \"revision\": \"e48f78ccf182746d4f01e2093fe2ccd884269656\",",
          "label": "Write baseline/source-record.json:   \"revision\": \"e48f78ccf182746d4f01e2093fe2ccd884269656\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 3,
          "text": "  \"root_license\": \"MIT\",",
          "label": "Write baseline/source-record.json:   \"root_license\": \"MIT\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 4,
          "text": "  \"inspected_example\": \"agents/01-web-research-agent\",",
          "label": "Write baseline/source-record.json:   \"inspected_example\": \"agents/01-web-research-agent\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 5,
          "text": "  \"baseline_path\": null,",
          "label": "Write baseline/source-record.json:   \"baseline_path\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 6,
          "text": "  \"run_command\": null,",
          "label": "Write baseline/source-record.json:   \"run_command\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 7,
          "text": "  \"dataset_revision\": null,",
          "label": "Write baseline/source-record.json:   \"dataset_revision\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 8,
          "text": "  \"baseline_status\": \"not-run\",",
          "label": "Write baseline/source-record.json:   \"baseline_status\": \"not-run\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 9,
          "text": "  \"metrics\": null",
          "label": "Write baseline/source-record.json:   \"metrics\": null"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 10,
          "text": "}",
          "label": "Write baseline/source-record.json: }"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import json; from pathlib import Path; d = json.loads(Path('baseline/source-record.json').read_text()); assert d['baseline_status'] == 'not-run' and d['metrics'] is None; print('Source record valid; no baseline metrics measured')\"",
          "label": "Validate the baseline record without pretending to run a benchmark",
          "output": "Source record valid; no baseline metrics measured (observed)."
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Review new files and confirm upstream clone is outside the repository",
          "output": "?? baseline/source-record.json\n?? tests/test_toolchain_readiness.py\n?? toolchain_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- toolchain_readiness.py tests/test_toolchain_readiness.py baseline/source-record.json",
          "label": "Stage the three intended files",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached --check",
          "label": "Review the staged scope and whitespace",
          "output": "(Observed: three intended paths; diff check passed.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Verify supporting toolchain and record baseline provenance\"",
          "label": "Commit the supporting-toolchain milestone",
          "output": "(Observed: local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the clean repository and hand off to Phase 9",
          "output": "(Observed: clean working tree with supporting-toolchain commit.)"
        }
      ]
    }
  ]
};
