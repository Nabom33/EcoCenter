# Prerequisites for Beginners

This guide explains what needs to be installed before running Eco Center locally.

The project was tested on Windows. The commands in the docs use PowerShell.

## What You Need Installed

Install these tools first:

| Tool | Why this project needs it |
| --- | --- |
| Python | Runs the FastAPI backend and the simple frontend static server. |
| Node.js and npm | Installs and runs TypeScript compilation. |
| Docker Desktop | Runs SQL Server locally in a container. |
| PyCharm | Recommended editor for trainees working on Python projects. |
| Git | Helps clone, version, and inspect project changes. |

## Install Python

Official download:

- [Python downloads](https://www.python.org/downloads/)
- [Python on Windows documentation](https://docs.python.org/3/using/windows.html)

Recommended trainee steps:

1. Open the Python downloads page.
2. Download the latest stable Python 3 installer for Windows.
3. Run the installer.
4. On the first installer screen, enable:

```text
Add python.exe to PATH
```

5. Click "Install Now".
6. After installation, open PowerShell and check:

```powershell
python --version
pip --version
```

If `python` is not recognized, restart your terminal. If it still does not work, Python was probably not added to PATH during installation.

## Install Node.js and npm

Official download:

- [Node.js downloads](https://nodejs.org/en/download/)

Recommended trainee steps:

1. Open the Node.js downloads page.
2. Download the Windows installer.
3. Use the LTS version unless a senior developer tells you otherwise.
4. Run the installer with the default options.
5. Open PowerShell and check:

```powershell
node --version
npm --version
```

`npm` is installed together with Node.js.

## Install Docker Desktop

Official documentation:

- [Install Docker Desktop on Windows](https://docs.docker.com/desktop/setup/install/windows-install/)

Recommended trainee steps:

1. Open the Docker Desktop Windows install guide.
2. Download Docker Desktop for Windows.
3. Run the installer.
4. If Docker asks to enable WSL 2, allow it.
5. Restart the computer if Docker asks.
6. Open Docker Desktop and wait until it says the engine is running.
7. Open PowerShell and check:

```powershell
docker --version
docker ps
```

If `docker ps` works, Docker is ready.

## Install PyCharm

Official documentation:

- [PyCharm installation guide](https://www.jetbrains.com/help/pycharm/installation-guide.html)

Recommended version:

- PyCharm Community Edition is enough for this project.
- PyCharm Professional also works if you already have it.

Recommended trainee steps:

1. Download PyCharm from JetBrains.
2. Install it using the default options.
3. Open PyCharm.
4. Choose "Open" and select the `EcoCenter` project folder.
5. When PyCharm asks for a Python interpreter, choose the project virtual environment:

```text
EcoCenter\.venv\Scripts\python.exe
```

If `.venv` does not exist yet, create it first from the setup guide.

## Install Git

Official download:

- [Git for Windows](https://git-scm.com/install/windows.html)

Recommended trainee steps:

1. Download Git for Windows.
2. Run the installer.
3. Use the default options unless your team has a different standard.
4. Open PowerShell and check:

```powershell
git --version
```

## How to Open a Terminal

You can use either Windows PowerShell or the PyCharm terminal.

### Option A: Open PowerShell from Windows

1. Press the Windows key.
2. Type `PowerShell`.
3. Open "Windows PowerShell" or "Terminal".
4. Move into the project folder:

```powershell
cd C:\dev\EcoCenter
```

### Option B: Open Terminal in PyCharm

1. Open the project in PyCharm.
2. Look at the bottom tool window bar.
3. Click "Terminal".
4. Confirm the terminal path is the project root:

```text
C:\dev\EcoCenter
```

If it opens somewhere else, run:

```powershell
cd C:\dev\EcoCenter
```

## How to Know You Are Ready

Run these commands from PowerShell:

```powershell
python --version
node --version
npm --version
docker --version
git --version
```

If all commands print a version number, you are ready to follow [Setup and Running](setup-and-running.md).
