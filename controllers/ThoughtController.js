import Thought from "../models/Thought.js";
import User from "../models/User.js";

export default class ThoughtController {
  static async showThoughts(req, res) {
    try {
      const thoughtsData = await Thought.findAll({
        include: User,
      });

      const thoughts = thoughtsData.map((result) =>
        result.get({ plain: true })
      );

      res.render("thoughts/home", { thoughts });
    } catch (error) {
      console.log(error);
    }
  }

  static async dashboard(req, res) {
    const id = req.session.userid;

    const thoughts = await Thought.findAll({
      where: { UserId: id },
      raw: true,
    });

    res.render("thoughts/dashboard", { thoughts });
  }

  static createThought(req, res) {
    res.render("thoughts/create");
  }

  static async createThoughtPost(req, res) {
    const thought = {
      title: req.body.title,
      UserId: req.session.userid,
    };

    try {
      await Thought.create(thought);
      req.flash("message", "Pensamento cadastrado com sucesso!");

      req.session.save(() => {
        res.redirect("/thoughts/dashboard");
      });
    } catch (error) {
      console.log(error);
    }
  }

  static async removeThought(req, res) {
    const id = req.body.id;

    try {
      await Thought.destroy({
        where: { id },
      });
      req.flash("message", "Pensamento removido com sucesso!");

      req.session.save(() => {
        res.redirect("/thoughts/dashboard");
      });
    } catch (error) {
      console.log(error);
    }
  }

  static async editThought(req, res) {
    const id = req.params.id;

    try {
      const thought = await Thought.findByPk(id, {
        raw: true,
      });

      res.render("thoughts/edit", { thought });
    } catch (error) {
      console.log(error);
    }
  }

  static async editThoughtPost(req, res) {
    try {
      const { id, title } = req.body;

      await Thought.update(
        { title: title },
        {
          where: { id: id },
        }
      );

      req.flash("message", "Pensamento atualizado com sucesso!");

      req.session.save(() => {
        res.redirect("/thoughts/dashboard");
      });
    } catch (error) {
      console.log(error);
    }
  }
}
