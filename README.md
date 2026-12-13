<h1 align="center">michaelwesterby.com 👨‍💻</h1>

![Production Deployment Status](https://img.shields.io/github/deployments/mwesterby/michaelwesterby.com/production?label=vercel&logo=vercel&logoColor=white)

My personal website, built on top of the Chakra UI and Next.js [Quickstart Tutorial](https://www.youtube.com/watch?v=lhOvI9s5gQY) by Benjamin Carlson. The `master` branch is deployed to https://michaelwesterby.com.

## Setup

1. Clone the repo:

```sh
git clone git@github.com:mwesterby/michaelwesterby.com.git
```

2. Install the Node.js version from `.nvmrc` using [nvm](https://github.com/nvm-sh/nvm):

```sh
nvm install
nvm use
```

3. Then install the node packages:

```sh
npm install
```

## Run Locally

1. Start the server with:

```sh
npm run dev
```

> Once running, you'll be able to access the server on http://localhost:3000.

## Other Commands

| Command                       | Description                        |
| ----------------------------- | ---------------------------------- |
| `npm run build` / `npm start` | Build and serve a production build |
| `npm run lint`                | Lint the code with ESLint          |
| `npm run format`              | Format the code with Prettier      |
