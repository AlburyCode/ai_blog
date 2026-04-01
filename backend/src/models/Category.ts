import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

interface CategoryAttributes {
  id: number;
  name: string;
  slug: string;
  createdAt?: Date;
}

type CategoryCreationAttributes = Optional<CategoryAttributes, 'id'>;

class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
  public id!: number;
  public name!: string;
  public slug!: string;
  public readonly createdAt!: Date;

  static initModel(sequelize: Sequelize): typeof Category {
    Category.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        name: { type: DataTypes.STRING, allowNull: false },
        slug: { type: DataTypes.STRING, unique: true, allowNull: false },
        createdAt: { type: DataTypes.DATE },
      },
      {
        sequelize,
        tableName: 'categories',
        updatedAt: false,
      }
    );
    return Category;
  }
}

export default Category;
