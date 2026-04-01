import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

interface PostAttributes {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  published: boolean;
  categoryId: number;
  userId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type PostCreationAttributes = Optional<PostAttributes, 'id' | 'published'>;

class Post extends Model<PostAttributes, PostCreationAttributes> implements PostAttributes {
  public id!: number;
  public title!: string;
  public slug!: string;
  public content!: string;
  public excerpt!: string;
  public published!: boolean;
  public categoryId!: number;
  public userId!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  static initModel(sequelize: Sequelize): typeof Post {
    Post.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        title: { type: DataTypes.STRING, allowNull: false },
        slug: { type: DataTypes.STRING, unique: true, allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
        excerpt: { type: DataTypes.STRING, allowNull: false },
        published: { type: DataTypes.BOOLEAN, defaultValue: false },
        categoryId: { type: DataTypes.INTEGER, allowNull: false },
        userId: { type: DataTypes.INTEGER, allowNull: false },
        createdAt: { type: DataTypes.DATE },
        updatedAt: { type: DataTypes.DATE },
      },
      {
        sequelize,
        tableName: 'posts',
      }
    );
    return Post;
  }
}

export default Post;
