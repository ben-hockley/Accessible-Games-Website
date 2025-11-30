# React Project



## Getting started

### Installing .NET 10.0

This project requires .NET SDK 9.0, specifically version 9.0.306 at the time of development.
You can download and install the latest version of the .NET SDK from the official Microsoft website:

🔗https://dotnet.microsoft.com/en-us/download/dotnet/10.0

🪟 Windows Installation

1. Visit the .NET download page.
2. Download the .NET SDK 10.0 (x64) installer for Windows.
3. Run the installer and follow the setup instructions.

🍎 macOS Installation

1. Go to the .NET download page.
2. Download the .NET SDK 10.0 (macOS x64 or ARM64) installer.
3. Run the installer package (.pkg) and follow the prompts.

Confirming the Installation

After installation, open Terminal, PowerShell or Command Prompt and verify your setup:

`dotnet --version`

Example output

`10.0.100`

You can view detailed environment and SDK information with:

`dotnet --info`

Example output (MacOS):

```
.NET SDK:
 Version:           9.0.306
 Commit:            cc9947ca66
 Workload version:  9.0.300-manifests.87361a52
 MSBuild version:   17.14.28+09c1be848

Runtime Environment:
 OS Name:     Mac OS X
 OS Version:  13.5
 OS Platform: Darwin
 RID:         osx-arm64
 Base Path:   /usr/local/share/dotnet/sdk/9.0.306/
 ```

 Example output (Windows)

```
.NET SDK:
 Version:           10.0.100
 Commit:            b0f34d51fc

Runtime Environment:
 OS Name:     Windows
 OS Version:  10.0.26200
 OS Platform: Windows
 RID:         win-x64
 Base Path:   C:\Program Files\dotnet\sdk\10.0.100\
```

### Installing Node.js 24.11.0

This project also requires Node.js, specifically version 24.11.0(LTS) at the time of development.
You can download and install Node.js from the official website:

🔗 https://nodejs.org/en/download

🪟 Windows Installation

1. Visit the Node.js download page.
2. Download the Windows Installer (.msi) for version 24.11.0 (LTS).
3. Run the installer and follow the prompts, ensuring the option to add Node.js to PATH is selected.

🍎 macOS Installation

1. Go to the Node.js download page.
2. Download the macOS Installer (.pkg) for version 24.11.0(LTS).
3. Run the installer and follow the on-screen steps.

Confirming the Installation

After installation, open Terminal, PowerShell or Command Prompt and verify your setup:

`node --version`

Example output:

`v24.11.0`

Verify npm as well:

`npm --version`

Example output:

`11.6.1`

## Cloning the repository

1. In the GitLab repository (on the main branch), copy the HTTPS url.

2. In an appropriate directory on your machine, open the terminal and run the following:

`git clone https://git.cardiff.ac.uk/c23003474/react-project.git`

3. Change directory into the repo to ensure the files are there

`cd react-project`

`ls -a`

You should see the following files in the output:

`.			..			.git			.vscode			AccessibleGamesWebsite	README.md`

Clone successful!

## Installing packages / dependencies

1. Navigate to the .client folder

`cd accessiblegameswebsite.client`

2. Install npm in this folder

`npm install`

3. Install Tailwind CSS

`npm install tailwindcss @tailwindcss/vite`

4. Install React Icons

`npm install react-icons --save`

5. Install Voice Navigation

`npm install react-speech-recognition`

6. Run just the frontend to make sure everythings good

`npm run dev`

This should provide you with a URL to view the project in localhost on a given port. Follow the link to view in browser. 

If everything checks out you can proceed to build the project WITH the Server.


## Building the project

1. In you IDE, open the folder /AccessibleGamesWebsite wherever you have cloned the repository. 

2. Open the terminal in your IDE and make sure you are in that folder.

`pwd`

Output ends in:

`react-project/AccessibleGamesWebsite`

3. Navigate to the server folder:

`cd AccessibleGamesWebsite.Server`

4. You may need to restore dependencies if needed to be safe:

`dotnet restore`

5. Run the project: 

`dotnet run`

Output Example:

```
> accessiblegameswebsite.client@0.0.0 dev
> vite


  VITE v7.2.2  ready in 162 ms

  ➜  Local:   https://localhost:60952/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

6. Ctrl + Click (Windows) or Cmd + Click (MacOS) on the link or copy it into your browswer

Please allow time for the project to build.


## Testing The Project.

### FrontEnd Tests

Automated tests for the Project frontend are implemented through the Jest testing Framework.

- Jest tests for the React frontend can be executed by running `npm test` from the `\AccessibleGamesWebsite\accessiblegameswebsite.client` directory.

- On VSCode, tests can be run from the IDE by installing the Jest extension by Orta.

- Test results are returned to the command line.

Example Output:

```
> accessiblegameswebsite.client@0.0.0 test
> jest

 PASS  tests/components/BrowseGames.test.jsx
 PASS  tests/components/Login.test.jsx
  ● Console

    console.log
      Login successful

      at log (src/components/Login.jsx:52:21)

 PASS  tests/components/Register.test.jsx

Test Suites: 3 passed, 3 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        4.42 s
Ran all test suites.

```

Jest Testing is currently implemented for the following components:
- Login Form.
- Registration Form.
- Browse Games Page.

### Backend Tests

Automated tests for the Project backend are implemented through a xUnit framework Test project, that references the Server. 
This is set up following the guide on https://code.visualstudio.com/docs/csharp/testing

The Test project uses the ASP.NET Core Testing package for writing integration tests of the server endpoints:
https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.Testing

A custom WebApplicationFactory is made particualry for removing the actual database from context and creating a new one for test purposes
which gets rebuild between each test run. This means tests dont conflict with existing data from a previous test run.

Enough data is seeded into the test database for the tests to run as intended inside the custom WebApplicationFactory.

Tests tell a story through the "Arrange" -> "Act" -> "Assert" pattern making it easy to read.

- Tests for the backend are executed by running `dotnet test` in the terminal while in the `\AccessibleGamesWebsite` directory. 

- Tests can also be run from the TestExplorer in Visual Studio Code

Test results can be viewed in IDE consol panel under both Terminal and Test Results.

Terminal Outputs will look like the following:

```
Restore complete (0.2s)
  AccessibleGamesWebsite.Server net10.0 succeeded (0.1s) → AccessibleGamesWebsite.Server/bin/Debug/net10.0/AccessibleGamesWebsite.Server.dll
  AccessibleGamesWebsite.Tests net10.0 succeeded (0.3s) → AccessibleGamesWebsite.Tests/bin/Debug/net10.0/AccessibleGamesWebsite.Tests.dll
[xUnit.net 00:00:00.00] xUnit.net VSTest Adapter v3.1.4+50e68bbb8b (64-bit .NET 10.0.0)
[xUnit.net 00:00:00.05]   Discovering: AccessibleGamesWebsite.Tests
[xUnit.net 00:00:00.06]   Discovered:  AccessibleGamesWebsite.Tests
[xUnit.net 00:00:00.07]   Starting:    AccessibleGamesWebsite.Tests
StatusCode: 200, ReasonPhrase: 'OK', Version: 1.1, Content: System.Net.Http.StreamContent, Headers:
{
  Content-Type: application/json; charset=utf-8
}
[xUnit.net 00:00:01.67]   Finished:    AccessibleGamesWebsite.Tests
  AccessibleGamesWebsite.Tests test net10.0 succeeded (2.1s)

Test summary: total: 17, failed: 0, succeeded: 17, skipped: 0, duration: 2.1s
Build succeeded in 2.8s
```

Test Results Output will look like the following:

```
Running tests...

✅ PASSED: RegisterUser_WithValidData_ReturnsSuccess (1179ms)
✅ PASSED: RegisterUser_WithInvalidData_ReturnsBadRequest (18ms)
✅ PASSED: PostReview_UnauthorizedUser_ReturnsUnauthorized (1184ms)
✅ PASSED: PutReview_UnauthorizedUser_ReturnsUnauthorized (1204ms)
✅ PASSED: LogoutUser_AfterLogin_ReturnsSuccess (1206ms)
✅ PASSED: GetReviews_ByCurrentUser_ReturnsOk (1208ms)
✅ PASSED: GetReviews_ByGameId_ReturnsOk (1229ms)
✅ PASSED: RegisterUser_WithExistingEmail_ReturnsConflict (1228ms)
✅ PASSED: LoginUser_WithValidCredentials_ReturnsSuccess (1242ms)
✅ PASSED: LoginUser_WithInvalidCredentials_ReturnsUnauthorized (52ms)
✅ PASSED: PostReview_InvalidData_ReturnsBadRequest (56ms)
✅ PASSED: GetReviews_ByCurrentUser_Unauthorized_ReturnsUnauthorized (48ms)
✅ PASSED: PostReview_ForGame1_ReturnsCreated (51ms)
✅ PASSED: GetAllReviews_ReturnsOk (46ms)
✅ PASSED: DeleteReview_RemovesReview_ReturnsNoContent (236ms)
✅ PASSED: PutReview_UpdateExistingReview_ReturnsOk (251ms)
✅ PASSED: GetReviews_ByInvalidGameId_ReturnsNotFound (272ms)

========================================
Test Run Summary
========================================
Total Tests: 17
Passed: 17
Failed: 0
Skipped: 0
Result: ✅ SUCCEEDED
Test Execution Time: 1.55s (1554ms)
Total Time (including build): 6.53s (6527ms)
========================================
```
