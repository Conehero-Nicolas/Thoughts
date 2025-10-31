import User from "../models/User.js";
import bcrypt from "bcryptjs";

export default class AuthController {
  static async login(req, res) {
    res.render("auth/login");
  }

  static async loginPost(req, res) {
    const { email, password } = req.body;
    const userExists = await User.findOne({ where: { email } });
    if (!userExists) {
      req.flash("message", "O email não esta cadastrado!");
      res.render("auth/login");
    } else {
      const passwordMatch = bcrypt.compareSync(password, userExists.password);

      if (!passwordMatch) {
        req.flash("message", "A senha está incorreta!");
        res.render("auth/login");
      } else {
        try {
          req.session.userid = userExists.id;
          req.flash("message", "Login realizado com sucesso!");
          req.session.save(() => {
            res.redirect("/");
          });
        } catch (error) {
          console.log(error);
        }
      }
    }
  }

  static async register(req, res) {
    res.render("auth/register");
  }

  static async registerPost(req, res) {
    const { name, email, password, confirmpassword } = req.body;

    if (password != confirmpassword) {
      req.flash("message", "As senhas não conferem tente novamente!");
      res.render("auth/register");
    } else {
      const userExists = await User.findOne({ where: { email } });

      if (userExists) {
        req.flash("message", "O email ja esta cadastrado!");
        res.render("auth/register");
      } else {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);

        const user = {
          name,
          email,
          password: hashedPassword,
        };

        try {
          const createdUser = await User.create(user);

          req.session.userid = createdUser.id;
          req.flash("message", "Cadastro realizado com sucesso!");
          req.session.save(() => {
            res.redirect("/");
          });
        } catch (error) {
          console.log(error);
        }
      }
    }
  }

  static logout(req, res) {
    req.session.destroy();
    res.redirect("/login");
  }
}
