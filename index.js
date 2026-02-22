const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const i18next = require("i18next");
const backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");
i18next.use(backend).use(middleware.LanguageDetector).init({
  fallbackLng: "en",
  backend: {
    loadPath: "locales/{{lng}}.json"
  }
});
const app = express();
app.use(middleware.handle(i18next))

const port = process.env.PORT;
const api = process.env.API;

app.get(`${api}/health`, (req, res) => {
  res.send(req.t("validationFailed"));
});

mongoose
  .connect(process.env.CONNECT_STRING)
  .then(() => console.log("DB Running"))
  .catch((error) => console.error(error));
app.listen(port, () => {
  console.log(`Server running on Localhost ${port}`);
});
