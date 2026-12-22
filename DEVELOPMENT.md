# Development

To get a local copy up and running follow these steps.

## Prerequisites

* [Node.js 22.19+](https://nodejs.org/en/download)
* [Yarn](https://yarnpkg.com/getting-started/install)

## Installation

### zium.app
1. Clone the repo
   ```sh
   git clone https://github.com/bibixx/zium.app.git
   ```
2. Install NPM packages
   ```sh
   yarn install
   ```
3. Duplicate `.env.example` and rename it to `.env`. Adjust values as needed

4. Run app in the development mode
   ```sh
   yarn dev
   ```

### Chrome Extension
1. Clone the repo
   ```sh
   git clone https://github.com/bibixx/zium.app.git
   ```
2. Enter the `extension` folder
   ```sh
   cd extension
   ```
2. Install NPM packages
   ```sh
   yarn install
   ```
3. Run extension in the development mode
   ```sh
   yarn dev
   ```
4. [Load the unpacked extension from the `extension/dist` folder](https://developer.chrome.com/docs/extensions/mv3/getstarted/development-basics/#load-unpacked)

> Domains that the **dev** extension considers the app to be in is: `localhost`, `*.zium.app`, `*.vercel.app`\
> Domains that the **production** (the one in Chrome store) extension considers the app to be in is: `*.zium.app`

## Deployment

The app is a static build served by a Cloudflare Worker, configured in `wrangler.jsonc`. Workers Builds deploys `main` to <https://www.zium.app> and every other branch as a preview at `<branch>.zium.app`. That makes the `dev` branch <https://dev.zium.app>.

* `public/_headers` sets the cache rules.
* `zium.app` redirects to `www.zium.app` through a redirect rule in the Cloudflare dashboard.
* `worker/index.ts` runs only when no static file matches. It returns 404 for missing images and assets, and the app for everything else.

To run the production build locally:
```sh
yarn build
yarn wrangler dev
```
