# TypeScript-Node-Starter-ESM-ts-node-ESLint-Prettier
A minimal, production-ready Node.js + TypeScript starter template for building backend APIs.
It uses CommonJS (no .js import headaches), ts-node for development, and TypeScript for builds — so you can start coding instantly.

## 🚀 Quick Start

Follow these simple steps to get up and running:

---

### 1. Clone this repository

```bash
git clone https://github.com/omkute/ts-backend-template.git

cd ts-backend-template
```

### 2. Install dependencies
```pnpm install```

### 3. Start in development mode
```pnpm dev```

### 4. Build for production
``` pnpm build ```

### 5. Run the compiled output
```pnpm start```

### Commands

| Command       | Description                              |
| ------------- | ---------------------------------------- |
| `pnpm dev`    | Run in dev mode (`ts-node` + `nodemon`)  |
| `pnpm build`  | Compile TypeScript into `dist/`          |
| `pnpm start`  | Run compiled code (`node dist/index.js`) |
| `pnpm lint`   | Lint code with ESLint                    |
| `pnpm format` | Format code with Prettier                |

### Technical Specifications
| Category               | Feature                | Description                                                                                                   |
|--------------------------|------------------------|---------------------------------------------------------------------------------------------------------------|
| Language & Core          | TypeScript + Express   | Fully working backend setup with modern TypeScript and the robust Express framework.                          |
| Modules                  | CommonJS               | Uses CommonJS (require/module.exports) to eliminate potential .js extension import confusion in Node.js.       |
| Developer Experience (DX)| Hot Reloading          | Instant server restarts on file changes using nodemon and ts-node for rapid development.                       |
| Code Quality             | ESLint + Prettier      | Preconfigured tools for consistent, high-quality code. Includes linting and automatic code formatting.         |
| Build Process            | Separate Commands      | Distinct commands for development (dev) and production-ready (build) compilation.                              |
| Structure                | Clean Folder Structure | Logic organized in src and compiled output sent to a clean dist folder.                                        |
| Compatibility            | Node.js Libraries      | Compatible with any existing Node.js library and ecosystem package.                                            |



### Server.js
```
// src/server.ts
import express from "express";

const app = express();

app.get("/", (_, res) => {
  res.send("Server running fine 🚀");
});

export default app;
```

### index.js
```
// src/index.ts
import app from "./server";

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
```

### nodemon.json
```
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "commonjs",
    "target": "es6",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```
### ESLint Config (eslint.config.js)
```
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    ignores: ["dist", "node_modules"],
    files: ["src/**/*.ts"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn"],
      "no-console": "off"
    }
  }
);
```



### Linting & Formatting
```
pnpm lint
```
### Auto-format code:
```
pnpm format
```

💡 Why This Template Exists

Setting up a clean TypeScript + Express backend with all the right configs
(ESLint, Prettier, nodemon, ts-node, build scripts) can take 30–60 minutes.
This template saves you that time — so you can focus on building.

🧑‍💻 Author

Built with ❤️ by Om Santosh Kute
