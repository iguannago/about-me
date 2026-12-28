# My React App

This project is hosted on GitHub Pages and deploys an `about-me/` application.

## About

This project is built using React.js and TypeScript.

## Deployment

In [Settings → Pages](https://github.com/iguannago/about-me/settings/pages),
set **Build and deployment → Source** to **GitHub Actions** once.

Each push to `master` triggers the [Pages workflow](.github/workflows/pages.yml).
It installs locked dependencies with `npm ci`, runs ESLint and builds the site
with TypeScript and Vite. Only a successful build can deploy `dist/` to
[the live site](https://iguannago.github.io/about-me/).

Check [Actions](https://github.com/iguannago/about-me/actions) for deployment
status. The old `npm run deploy` command publishes to the separate `gh-pages`
branch and is unnecessary with GitHub Actions.

## Running Locally
To run the project locally, use the following command:

```sh
npm run dev
```
