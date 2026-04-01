import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

interface CommentAttributes {
  id: number;
  postId: number;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt?: Date;
}

type CommentCreationAttributes = Optional<CommentAttributes, 'id'>;

class Comment extends Model<CommentAttributes, CommentCreationAttributes> implements CommentAttributes {
  public id!: number;
  public postId!: number;
  public authorName!: string;
  public authorEmail!: string;
  public content!: string;
  public readonly createdAt!: Date;

  static initModel(sequelize: Sequelize): typeof Comment {
    Comment.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        postId: { type: DataTypes.INTEGER, allowNull: false },
        authorName: { type: DataTypes.STRING, allowNull: false },
        authorEmail: { type: DataTypes.STRING, allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
        createdAt: { type: DataTypes.DATE },
      },
      {
        sequelize,
        tableName: 'comments',
        updatedAt: false,
      }
    );
    return Comment;
  }
}

export default Comment;
