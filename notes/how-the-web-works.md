# How the web works

## Client and server 
A client is a program on your laptop or phone, such as a browser (Chrome, Edge), that asks for web pages or data. A server is a program that listens for requests from the client and sends back responses. It often runs on another computer; during development it can run on your own laptop. For example, when I opened the Bengaluru page on Wikipedia, Chrome was the client and Wikipedia's computer was the server.

## Request and response
When I open a web page, the client sends a request to the server. The request has a method, like GET, and a URL. The server sends back a response with a status code, like 200, and a body, which is the actual web page. For example, when I opened the Bengaluru page on Wikipedia, the method was GET, the status was 200 OK, and the body was an HTML page.

## Status codes
A status code is a 3-digit number the server sends back to say how the request went. 200 means "OK, it worked." 404 means "not found": I asked for something that doesn't exist, so the problem is in the asking. 500 means the server itself broke, so the problem is in the answering.

## API
An API is like a menu in a restaurant: a list of addresses a program can call to get or send data. It usually sends back data in JSON instead of a web page. For example, api.github.com/repos/maplibre/maplibre-gl-js sent me data about the maplibre project.

## JSON
JSON is a simple way to write data as text so any program can read it. It uses { } for a box with labels like "name": "Majestic", and [ ] for a list. Labels and text must use double quotes, and there can't be a comma at the end.

## The terminal
The terminal is a window where I type commands instead of clicking. I used Command Prompt to make folders (mkdir), move into them (cd), and run Git and Node.

## Node and npm
Node.js lets JavaScript run on my computer, outside the browser. I used it to run node test.js. npm comes with Node: it downloads ready-made code (packages) and runs the project's scripts, like npm run dev.

## Vite
Vite is a tool that runs my project on my own laptop while I work, at an address like localhost:5173, and updates the page when I save. It also builds the final files for real users.

## Git commit
A commit is a saved snapshot of my project with a short message about what changed. My first commit was "Add README". Commits let me see the history and go back if something breaks.

## A real request I looked at
I opened the Bengaluru page on Wikipedia and looked at the first request in the Network tab. URL: https://en.wikipedia.org/wiki/Bengaluru, method: GET, status: 200 OK. It asked Wikipedia's server for the HTML page of the Bengaluru article.

## The GitHub API answer
From the GitHub API answer for maplibre-gl-js, I picked three fields:

-visibility is "public". It's text, because it's in double quotes.
-watchers is 12240. It's a number, because it has no quotes.
-organization.login is "maplibre". It's nested, because it's inside the organization object.

## What went wrong and how I fixed it

- When I ran `node test.js`, the terminal said `node` was "not recognized". This meant Node.js was not installed. I installed the LTS version from nodejs.org, restarted VS Code, and checked it with `node -v`.
- When I ran `npm create vite@latest`, PowerShell said "running scripts is disabled on this system". I switched the VS Code terminal to Command Prompt, where npm worked.
- When I ran `git --version`, it said `git` was "not recognized". I installed Git for Windows from git-scm.com, reopened Command Prompt, and set my name and email with `git config`.
- GitHub showed "Access is temporarily restricted" when I tried to sign in. I waited for some time and tried again, and it worked.
- In VS Code, the terminal would not open because the folder was in Restricted Mode. I clicked Trust to allow it.