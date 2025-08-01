# Project Setup Instructions

This document provides instructions for completing the project setup for services that require interactive command-line tools. I, as a non-interactive agent, was unable to complete these steps.

## 1. Convex Setup (Database and Authentication)

The Convex CLI requires you to log in via a browser to create and link a project. Please run the following command in your terminal in the `brightwealth-app` directory:

```bash
npx convex dev
```

This command will:
1.  Open a browser window for you to log in or sign up for a Convex account.
2.  Prompt you to create a new project.
3.  Create a `convex` directory in your project with the necessary configuration and link it to your account.

Once this is complete, the backend database and authentication will be ready to use.

## 2. ShadCN UI Setup (Component Library)

The ShadCN UI initializer requires you to select options from a list. Please run the following command in your terminal in the `brightwealth-app` directory:

```bash
npx shadcn@latest init
```

This command will ask you a series of questions to configure the component library, such as your preferred base color and CSS variables. You can accept the defaults or choose the options that best suit your project.

After running this, you can start adding ShadCN components to the project using the `npx shadcn@latest add [component]` command.

## 3. Sentry Configuration (Error Monitoring)

I have manually configured Sentry, but you will need to add your project-specific credentials.

1.  **`next.config.ts`**: Replace the `YOUR_SENTRY_ORG` and `YOUR_SENTRY_PROJECT` placeholders with your actual Sentry organization and project names.
2.  **`.sentryclirc`**: Replace `YOUR_SENTRY_ORG`, `YOUR_SENTRY_PROJECT`, and `YOUR_SENTRY_AUTH_TOKEN` with your actual Sentry details.
3.  **`.env.local`**: Create a `.env.local` file in the root of the `brightwealth-app` directory and add your Sentry DSN:
    ```
    NEXT_PUBLIC_SENTRY_DSN=YOUR_SENTRY_DSN
    ```

## 4. Resend Configuration (Email)

I have integrated Resend for sending welcome emails to new newsletter subscribers. To enable this functionality, you will need to add your Resend API key to your environment variables.

1.  **`.env.local`**: Add your Resend API key to the `.env.local` file:
    ```
    RESEND_API_KEY=YOUR_RESEND_API_KEY
    ```

After completing these steps, your project will be fully configured with your preferred technical stack.