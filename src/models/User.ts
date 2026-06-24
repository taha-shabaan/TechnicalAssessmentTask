import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

export type UserRole = 'admin' | 'member';
export type UserStatus = 'active' | 'inactive';

  export interface UserAttributes {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    status: UserStatus;
    createdAt?: Date;
    updatedAt?: Date;
  }
  
export type UserCreationAttributes = Optional<UserAttributes, 'id' | 'role'>;

export class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
    declare id: string;
    declare name: string;
    declare email: string;
    declare password: string;
    declare role: UserRole;
    declare status: UserStatus;
    declare readonly createdAt: Date;
    declare readonly updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'member'),
      allowNull: false,
      defaultValue: 'member',
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      allowNull: false,
      defaultValue: 'active',
    },
  },
  {
    sequelize,
    tableName: 'users',
    modelName: 'User',
  }
);
