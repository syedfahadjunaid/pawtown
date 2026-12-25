# Pawtown

A cute pet animals web app: pet profiles, care guides, a group chat where the pets talk to each
other, a "which pet suits you" quiz, and a form to add your own pet.

It is a front-end only app (React + Vite + TypeScript). There is no server and no database:
everything you add is saved in the browser you use.

## Set up on a new computer

You need [Node.js](https://nodejs.org) 20 or newer (it was built with Node 24). Then, in this folder:

```
npm install
npm run dev
```

Open http://localhost:5210 in a browser.

`npm install` downloads the libraries into a `node_modules` folder. That folder is not in the zip
because it is large and is rebuilt by this command.

## Other commands

| Command           | What it does                                                      |
| ----------------- | ----------------------------------------------------------------- |
| `npm run dev`     | Starts the app for development, with live reload                  |
| `npm test`        | Runs the logic tests (chat engine, care meters, quiz, storage)    |
| `npm run build`   | Type-checks and makes a production copy in `dist`                 |
| `npm run preview` | Serves the production copy from `dist`                            |

## Good to know

- The port is fixed at 5210 in `vite.config.ts`. If something else uses that port, change it there.
- Your own pets, favourites, care meters and the theme are stored in the browser under keys that
  start with `pawtown:v1:`. They do not move with this folder; a new computer starts fresh.
- Pet chats are scripted (no AI), so the app works offline once it is installed.

## Where things are

| Path                     | What is in it                                             |
| ------------------------ | --------------------------------------------------------- |
| `src/data/pets.ts`       | The 12 resident pets                                      |
| `src/data/species.ts`    | Care guide text for each kind of pet                      |
| `src/data/chatScripts.ts`| The scripted conversations                                |
| `src/data/chatReplies.ts`| What pets say when you type in the chat                   |
| `src/lib/`               | Chat engine, care meters, quiz scoring, storage, and tests|
| `src/components/avatars/`| The SVG drawings of the pets                              |
| `src/pages/`             | One file per page                                         |
| `src/styles/`            | Colours, layout and animations                            |
