import { Sequelize } from 'sequelize';
import User from './User';
import Category from './Category';
import Post from './Post';
import Comment from './Comment';

export const initModels = (sequelize: Sequelize): void => {
  User.initModel(sequelize);
  Category.initModel(sequelize);
  Post.initModel(sequelize);
  Comment.initModel(sequelize);

  // Associations
  Post.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
  Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });
  Comment.belongsTo(Post, { foreignKey: 'postId', as: 'post' });
  Post.hasMany(Comment, { foreignKey: 'postId', as: 'comments' });
};

export { User, Category, Post, Comment };
