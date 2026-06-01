# English → Spanish Translator

A simple web app that translates English words and phrases into Spanish. Built with vanilla HTML/CSS/JS on the frontend and Node.js + Express on the backend.

## Project Structure

```
word-bridge/
├── server.js        # Express server and /api/translate endpoint
├── package.json     # Node.js dependencies
├── index.html       # App UI
├── style.css        # Styling
└── app.js           # Frontend logic
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (v24 recommended)
- npm (comes with Node.js)

## Setup

Install dependencies (only needed once):

```bash
cd /home/amatt/projs/word-bridge
npm install
```

## Running the App

```bash
cd /home/amatt/projs/word-bridge
node server.js
```

Then open your browser and go to:

```
http://localhost:3000
```

## Using the App

1. Type an English word or phrase in the input field
2. Press **Translate** or hit **Enter**
3. The Spanish translation appears below
4. Press **Clear** to reset and translate another word

## Stopping the App

Press `Ctrl + C` in the terminal where the server is running.

Or, if running in the background:

```bash
kill $(lsof -t -i:3000)
```

## How It Works

```
Browser → GET /api/translate?q=hello → Express server → MyMemory API → Spanish result
```

The frontend calls the local Express server, which proxies the request to the [MyMemory Translation API](https://mymemory.translated.net/) (free, no API key required) and returns the result as JSON.

## Notes

- The MyMemory free tier has a daily usage limit of 5,000 words
- Translation quality may vary for uncommon words or slang
