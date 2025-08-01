# Instructions for Project Setup

## 1. Install Prerequisites

*   **Node.js:** Make sure you have Node.js version 18 or higher installed. You can download it from [https://nodejs.org/](https://nodejs.org/).
*   **pnpm:** We will use pnpm as our package manager. You can install it by running the following command:

    ```bash
    npm install -g pnpm
    ```

## 2. Set Up the Project

1.  **Navigate to the `brightwealth-app` directory:**

    ```bash
    cd brightwealth-app
    ```

2.  **Create the monorepo structure:**

    ```bash
    mkdir -p apps/web apps/api packages/shared packages/ui
    ```

3.  **Move the existing Next.js application into `apps/web`:**

    ```bash
    mv ./* ./apps/web
    ```

4.  **Create a `package.json` file in the root of the project with the following content:**

    ```json
    {
      "name": "brightwealth-monorepo",
      "private": true,
      "scripts": {
        "dev": "pnpm --filter ./apps/* --parallel dev",
        "build": "pnpm --filter ./apps/* --parallel build",
        "lint": "pnpm --filter ./apps/* --parallel lint"
      },
      "devDependencies": {
        "pnpm": "^9.1.0",
        "typescript": "^5",
        "eslint": "^9",
        "prettier": "^3.2.5"
      },
      "packageManager": "pnpm@9.1.0"
    }
    ```

5.  **Create a `pnpm-workspace.yaml` file in the root of the project with the following content:**

    ```yaml
    packages:
      - 'apps/*'
      - 'packages/*'
    ```

5.  **Create a `package.json` file in the `apps/api` directory with the following content:**

    ```json
    {
      "name": "api",
      "version": "0.1.0",
      "private": true,
      "dependencies": {
        "convex": "^1.25.4"
      }
    }
    ```

6.  **Initialize a new Convex project in the `apps/api` directory:**

    ```bash
    cd apps/api
    npx convex dev --once --configure=new
    ```

    **Note:** This command is interactive and will prompt you for a project name.

7.  **Install dependencies:**

    ```bash
    cd ../..
    pnpm install
    ```

## 3. Run the Development Server

To start the development server, run the following command from the root of the project:

```bash
pnpm dev
```
