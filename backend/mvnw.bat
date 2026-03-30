@REM Maven Wrapper Script
@REM Copyright 2007-present the original author or authors.

@echo off
setlocal enabledelayedexpansion

for %%i in ("%~dp0") do set "BASE_DIR=%%~fi"
set MAVEN_PROJECTBASEDIR=%BASE_DIR%

set WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

set MAVEN_JAVA_EXE=%JAVA_HOME%\bin\java.exe

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo.
    echo Error: JAVA_HOME is not set and no 'java' command could be found in your PATH.
    echo.
    echo Please set the JAVA_HOME variable in your environment to match the
    echo location of your Java installation.
    goto error
)

"%MAVEN_JAVA_EXE%" %MAVEN_OPTS% "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" "-Dorg.slf4j.simpleLogger.defaultLogLevel=info" "-cp" "%WRAPPER_JAR%" "%WRAPPER_LAUNCHER%" %*

if %errorlevel% neq 0 (
    goto error
)

goto end

:error
exit /b 1

:end
