# skybound-nz

A React + Vite + Tailwind CSS app.

## Requirements

- Node.js 20+
- npm 10+

## Run Locally (Development)

1. Install dependencies:

	```bash
	npm install
	```

2. Start the dev server:

	```bash
	npm run dev
	```

3. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

The output is generated in `dist/`.

## Preview Production Build Locally

```bash
npm run preview
```

## Deploy to Cloudflare Pages

### Option 1: Connect Git Repository (Recommended)

1. Push this repo to GitHub.
2. In Cloudflare, go to **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
3. Select this repository.
4. Use the following build settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/` (leave default unless your app is in a subfolder)

5. Add environment variable (if needed):

- `NODE_VERSION=20`

6. Click **Save and Deploy**.

### Option 2: Direct Upload

1. Build locally:

	```bash
	npm install
	npm run build
	```

2. In Cloudflare Pages, create a new project using **Direct Upload**.
3. Upload the `dist/` folder.

## Useful Commands

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run preview` - preview production build
- `npm run format` - run formatter
