# Git Workflow Practice – Framewell Online Store

A realistic e-commerce landing page (HTML / CSS / JS, no frameworks) for practising a team Git workflow.
Framewell is a made-up shop that sells photo prints.
The starter code is **only partly done on purpose**: each member builds one feature on their own branch.
The finished result is in `../git-workflow-demo-final/`.

## Team and branches (4 branches, 3 members)

The starter is a **simple skeleton**: a header with the logo, a hero, an empty products section and a footer.
Each member turns their empty part into the finished feature you see in `../git-workflow-demo-final/`.

| Branch             | Who             | What to build                                                           |
|--------------------|-----------------|-------------------------------------------------------------------------|
| `develop`          | **All members** | Shared base: hero, footer, product list and `cart` array in `script.js` |
| `feature/header`   | Member 1        | Nav links, search box, Cart button with item count                      |
| `feature/products` | Member 2        | Category buttons, product cards, "Add to cart"                          |
| `feature/cart`     | Member 3        | Slide-in cart drawer: items, + / − buttons, subtotal, checkout          |

`main` holds only stable, finished code. Nobody works on it directly; it is updated by merging `develop`.

Look for the `TODO (Member X)` comments in `index.html`, `style.css` and `script.js`.

## How the features connect
- Member 2's "Add to cart" puts items into the shared `cart` array.
- Member 1's Cart button shows how many items are in `cart`.
- Member 3's drawer lists what is in `cart`.
- Member 1's search box filters Member 2's product cards.

So the store only fully works once all three feature branches are merged into `develop`.

## Shared tasks on `develop` (everyone makes one small change)
- Member 1: change the hero headline
- Member 2: change the hero button text
- Member 3: add your names to the footer copyright line

These are small edits to the same files, so they are good practice for **merge conflicts**.

## Workflow steps

### 1. The leader sets up the repo (once)
```bash
git init
git add .
git commit -m "Initial store skeleton"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
git checkout -b develop
git push -u origin develop
```

### 2. Each member clones the repo and creates their branch
```bash
git clone <repo-url>
cd <repo-folder>
git checkout develop
git checkout -b feature/header      # Member 2: feature/products, Member 3: feature/cart
```

### 3. Work, commit, push
```bash
git add .
git commit -m "Add search box and cart badge to header"
git push -u origin feature/header
```

### 4. Open a pull request from `feature/xxx` into `develop`
Another member reviews it, then it is merged.

### 5. Keep your branch up to date
```bash
git checkout develop
git pull origin develop
git checkout feature/header
git merge develop
```

### 6. Release
When `develop` is complete and tested, open a pull request from `develop` into `main`.

## Good commit messages
- `Add product card grid`
- `Add quantity buttons to cart drawer`
- `Fix search not matching lowercase names`

## Run the project
Open `index.html` in a browser. An internet connection is needed for the product photos.
