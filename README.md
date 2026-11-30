# Parts Collection Place

INFR3120 Assignment 3

A simple website for keeping track of PC parts. Each part has a name, category, brand, price in CAD, and description.

## Features

- View all parts in the collection.
- Add a new part.
- Edit an existing part.
- Delete a part with a confirmation message.
- Shared navigation and footer.
- Store parts in MongoDB Atlas.

## Technologies

Node.js, Express, EJS, MongoDB Atlas, Mongoose, Bootstrap, and custom CSS.

## Run locally

1. Install Node.js and download or clone this repository.
2. Open a terminal in the project folder and run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
4. Replace the placeholder `MONGODB_URI` with your Atlas connection string. Make sure your IP address is allowed in Atlas.
5. Run `npm start`.
6. Open http://localhost:3000 in your browser.

The `.env` file contains private database credentials and must not be uploaded. It and `node_modules` are excluded through `.gitignore`.

## Sources and styling

Bootstrap is used for responsive containers, forms, buttons, and spacing: https://getbootstrap.com/

Custom styling is in `public/css/style.css`. The pages use EJS partials for the shared header and footer.

## Submission links

- GitHub: https://github.com/kyrunnbl-web/pc-parts-directory
- Live website: To be added after deployment.
- Word project plan: To be added before submission.
