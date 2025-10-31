import { Sequelize } from "sequelize";
const sequelize = new Sequelize("nodethoughts2", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

try {
  sequelize.authenticate();
  console.log("Banco conectado!");
} catch (error) {
  console.log(error);
}

export default sequelize;
