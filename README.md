Here’s a clean and properly formatted `README.md` just for the **CLI script repo** (`create-angular-starter`), focusing **only on the script functionality**:

---

````md
# create-angular-starter

🛠️ A simple CLI tool to scaffold a new Angular project from a pre-configured [angular-starter-template](https://github.com/your-username/angular-starter-template) repository — using a single command.

---

## 🚀 Quick Start

Create a new Angular project in one step:

```bash
npx create-angular-starter my-app
```
````

This will:

- Clone the [`angular-starter-template`](https://github.com/your-username/angular-starter-template) repository
- Rename the folder to `my-app`
- Install all dependencies

---

## 📦 Features

This CLI tool provides:

- A clean project setup without Git history
- Quick scaffolding using `degit`
- Automatic `npm install` after cloning

---

## 🧰 Requirements

- [Node.js](https://nodejs.org/) v16 or higher
- [npm](https://www.npmjs.com/) v8 or higher

---

## 🛠 Local Development

To test the CLI script locally:

```bash
npm link
create-angular-starter test-project
```

To unlink:

```bash
npm unlink
```

---

## 📤 Publishing

To publish to npm:

```bash
npm login              # if not already logged in
npm version patch      # or 'minor' / 'major'
npm publish --access public
```

---

## 📝 License

[MIT](LICENSE)

```

---
```
