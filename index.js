import express from "express";
import { engine } from "express-handlebars";
import session from "express-session";
import flash from "express-flash";
import conn from "./db/conn.js";
import path from "path";
import os from "os";
import sessionFileStore from "session-file-store";
import User from "./models/User.js";
import Thought from "./models/Thought.js";
import thoughtRoutes from "./routes/thoughtRoutes.js";
import ThoughtController from "./controllers/ThoughtController.js";
import authRoutes from "./routes/authRoutes.js";
import AuthController from "./controllers/AuthController.js";

const app = express();

const FileStore = sessionFileStore(session);

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(express.json());

app.engine("handlebars", engine());
app.set("view engine", "handlebars");

app.use(express.static("public"));

app.use(
  session({
    name: "session",
    secret: "nosso_secret",
    resave: false,
    saveUninitialized: false,
    store: new FileStore({
      logFn: function () {},
      path: path.join(os.tmpdir(), "sessions"),
    }),
    cookie: {
      secure: false,
      maxAge: 360000,
      expires: new Date(Date.now() + 360000),
      httpOnly: true,
    },
  })
);

app.use(flash());

app.use((req, res, next) => {
  if (req.session.userid) {
    res.locals.session = req.session;
  }

  next();
});

app.use("/thoughts", thoughtRoutes);
app.use("/", authRoutes);

app.get("/", ThoughtController.showThoughts);

conn
  //   .sync({ force: true })
  .sync()
  .then(() => {
    app.listen(3000);
  })
  .catch((error) => {
    console.log(error);
  });
