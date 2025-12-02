# React Project



## Getting started

### Installing .NET 10.0

This project requires .NET SDK 10.0, specifically version 10.0.100 at the time of development.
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

Example Output

`10.0.100`

You can view detailed environment and SDK information with:

`dotnet --info`

Example Output (MacOS):

```
..NET SDK:
 Version:           10.0.100
 Commit:            b0f34d51fc
 Workload version:  10.0.100-manifests.4c0ca8ba
 MSBuild version:   18.0.2+b0f34d51f

Runtime Environment:
 OS Name:     Mac OS X
 OS Version:  13.5
 OS Platform: Darwin
 RID:         osx-arm64
 Base Path:   /usr/local/share/dotnet/sdk/10.0.100/
 ```

 Example Output (Windows)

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

Example Output:

`v24.11.0`

Verify npm as well:

`npm --version`

Example Output:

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

4. Restore dependencies:

`dotnet restore`

5. Run the project: 

`dotnet run`

Example Output:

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

### Backend Tests

Automated tests for the Project backend are implemented through a xUnit framework Test project, that references the Server. 
This is set up following the guide on https://code.visualstudio.com/docs/csharp/testing

The Test project uses the ASP.NET Core Testing package for writing integration tests of the server endpoints:
https://www.nuget.org/packages/Microsoft.AspNetCore.Mvc.Testing

A custom WebApplicationFactory is made for removing the actual database from context and creating a mock database for test purposes
which gets rebuilt between each test run, So that tests dont conflict with existing data from a previous test run.

Enough data is seeded into the test database for the tests to run as intended inside the custom WebApplicationFactory.

Tests tell a story through the "Arrange" -> "Act" -> "Assert" pattern making it easy to read.

- Tests for the backend are executed by running `dotnet test` in the terminal while in the `\AccessibleGamesWebsite` directory. 

- Tests can also be run from the TestExplorer in Visual Studio Code

Test results can be viewed in IDE console panel under both Terminal and Test Results.

Example Output (Terminal):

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

Example Output (TestExplorer)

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

### Backend Test Coverage

#### Install Coverlet in `.Tests`
Navigate to the `.Tests` folder:

```bash
cd AccessibleGamesWebsite.Tests
```
#### Install Coverlet:
```bash
dotnet add package coverlet.msbuild
```
#### Run tests with coverage
From .Tests, run:
```bash
dotnet test \
  /p:CollectCoverage=true \
  /p:CoverletOutput=./coverage/ \
  /p:CoverletOutputFormat=opencover \
  /p:CoverletInclude="AccessibleGamesWebsite.Server*"
```
Coverage file will be created as: AccessibleGamesWebsite.Tests/coverage/coverage.opencover.xml
CoverletInclude ensures coverage is collected from the .Server project assemblies.

#### Install ReportGenerator (if needed)
macOS / Linux:
```bash
dotnet tool install -g dotnet-reportgenerator-globaltool
export PATH="$PATH:/Users/<username>/.dotnet/tools"
```
Windows:
```bash
dotnet tool install -g dotnet-reportgenerator-globaltool
$env:PATH += ";$env:USERPROFILE\.dotnet\tools"
```
#### Check installation:
```bash
reportgenerator -version
```
#### Generate HTML report

From .Tests folder:
```bash
reportgenerator -reports:coverage/coverage.opencover.xml \
  -targetdir:coverage-report \
  -reporttypes:Html
```
#### Open report in browser:
macOS:
```bash
open coverage-report/index.html
```
Windows:
```bash
start coverage-report\index.html
```

#### Understanding Coverage:
Line coverage: Measures which lines of code were executed by your tests.
Example: 10 lines in a method, 8 executed → 80% line coverage.

Branch coverage: Measures which logical paths were executed (if/else, switch).

### One-step command:
#### From .Tests, you can run this single command to:
Run all tests

Generate coverage.opencover.xml

Generate HTML report
```bash
dotnet test \
  /p:CollectCoverage=true \
  /p:CoverletOutput=./coverage/ \
  /p:CoverletOutputFormat=opencover \
  /p:CoverletInclude="AccessibleGamesWebsite.Server*" \
  && reportgenerator -reports:coverage/coverage.opencover.xml -targetdir:coverage-report -reporttypes:Html
```
#### Then open:
```bash
open coverage-report/index.html   # macOS
start coverage-report\index.html  # Windows
```

## Built With

### Languages and Frameworks

- [C# with ASP.NET core:](https://learn.microsoft.com/en-us/aspnet/core/)
ASP.NET is a widely used, open source framework built in C#. It is well maintained and contains an ecosytem of nuGET packages that provide a small pieces of functionality, and allows the ASP.NET team to add new functionality easier and faster.

- [React JS with Node JS and Vite](https://react.dev/)
React JS is a popular front-end JS library, which allows us to build responsive SPA applications. React is high performance,flexible, well maintained framework making it a great choice for our project. Node JS is the front-end framework for react and allows us to import packages using npm. Vite allows us to setup the React Project.

### NuGET Packages (ASP.NET Core)

- [Microsoft Entity Framework Core](https://learn.microsoft.com/en-us/ef/)
Entity Framework core is an object-relation mapper that we use to map data to our database. We use a Minimal API architecture to map our data to the SQLite database and send CRUD requests to it.

- [Microsoft Identity](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity?view=aspnetcore-10.0&tabs=visual-studio)
Implements secure login and registration endpoints for user accounts.

### React Libraries

- [Tailwind.css](https://tailwindcss.com/docs)
Tailwind is a popular CSS library that gives us out the box CSS configuration.

- [React Icons](https://www.npmjs.com/package/react-icons)
Allows us to include useful contextual icons in our React project.

- [React-Dom Routing](https://reactrouter.com/home)
Allows us to route to different endpoints in our react SPA.

### Testing

- [Microsoft MVC testing](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0&pivots=xunit)
This package allows us to run tests on our Entity Framework Core backend, to check for breaking changes.

- [xUnit Testing](https://xunit.net/?tabs=cs)
Library for running Unit tests on ASP.NET Core server.

- [React Jest](https://jestjs.io/docs/getting-started)
Testing library which allows us to test the react front-end of the project.

### Accessibility

- [React speech recognition](https://webspeechrecognition.com/react-speech-recognition-api-docs) 
This library allows us to use voice commands to navigate the site, improving accessibility for users with dexterity impairments.

## Useful resources

Some Useful Resources for onboarding developers:

### Videos

- [ASP.NET Core Full Video Course including EntityFramework Core by Julio Casal](https://www.youtube.com/watch?v=AhAxLiGC7Pc)
- [Video Tutorial on Integration Testing in .NET by Julio Casal](https://www.youtube.com/watch?v=RXSPCIrrjHc)
- [C# Full Video Course by BroCode](https://www.youtube.com/watch?v=wxznTygnRfQ)
- [React Full Video Course by BroCode](https://www.youtube.com/watch?v=CgkZ7MvWUAA&t)

### Written Tutorials

- [Guide on Speech Navigation in React by Alexs Popovich](https://aleksandarpopovic.com/Build-Voice-Navigation-with-React-and-Speech-Recognition/)
- [Create a minimal API with ASP.NET core by Rick Anderson and Tom Dykstra](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0&tabs=visual-studio)
- [Enable Cross-Origin Requests (CORS) in ASP.NET Core by Rick Anderson and Kirk Larkin](https://learn.microsoft.com/en-us/aspnet/core/security/cors?view=aspnetcore-10.0)

## Assumptions we made

- The website is designed for users on landscape, desktop screens.
- The webste is only accessible to people with hearing or dexterity impairments but provides game filters for other disability types.
