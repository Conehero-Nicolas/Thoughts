import { DataTypes, Sequelize } from "sequelize";
import db from "../db/conn.js";
import User from "./User.js";

const Thought = db.define("Thought", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    required: true,
  },
});

Thought.belongsTo(User);
User.hasMany(Thought);

export default Thought;
