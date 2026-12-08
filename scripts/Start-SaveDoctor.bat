@echo off
cd /d "%~dp0"
set "EXE="
if exist "SaveDoctor.exe" set "EXE=SaveDoctor.exe"
if not defined EXE if exist "..\dist\SaveDoctor.exe" set "EXE=..\dist\SaveDoctor.exe"
if not defined EXE if exist "..\src\bin\Release\net8.0\win-x64\SaveDoctor.exe" set "EXE=..\src\bin\Release\net8.0\win-x64\SaveDoctor.exe"
if not defined EXE (
  echo SaveDoctor.exe was not found next to this file.
  echo Build it with:  dotnet publish src\SaveDoctor.csproj -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -o dist
  pause
  exit /b 1
)
"%EXE%" %*
pause
