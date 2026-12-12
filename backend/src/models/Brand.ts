import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

export interface IBrand extends Model {
  id: number;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const Brand = sequelize.define<IBrand>(
  "Brand",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "brands",
    timestamps: true,
  }
);

export default Brand;
