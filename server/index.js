import express from "express";
import React from "react";
import ReactDOMServer from "react-dom/server";

import App from "../src/App.jsx";

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
  console.log("SERVER REQUEST RECEIVED");

  const appHTML = ReactDOMServer.renderToString(
    React.createElement(App)
  );

  console.log("SERVER GENERATED HTML:");
  console.log(appHTML);

  res.send(`
    <html>
      <head>
        <title>React SSR Learning</title>
      </head>

      <body>
        <div id="root">${appHTML}</div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`SSR SERVER RUNNING ON http://localhost:${PORT}`);
});