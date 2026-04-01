import { Sequelize } from 'sequelize';
import { initModels } from './models';

let sequelize: Sequelize;

export const connectDB = async (): Promise<void> => {
  sequelize = new Sequelize({
    dialect: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    logging: false,
  });

  initModels(sequelize);
  await sequelize.authenticate();
  await sequelize.sync();
  console.log('Database connected and synced');
};

export const getSequelize = (): Sequelize => sequelize;

export default () => sequelize;
