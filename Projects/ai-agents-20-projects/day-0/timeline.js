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
    }
  ]
};
