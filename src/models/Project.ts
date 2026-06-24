import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

export type ProjectStatus = 'active' | 'on_hold' | 'completed' | 'archived';

export interface ProjectAttributes {
  id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ProjectCreationAttributes = Optional<
  ProjectAttributes,
  'id' | 'description' | 'status'
>;

export class Project
  extends Model<ProjectAttributes, ProjectCreationAttributes>
  implements ProjectAttributes
{
  declare id: string;
  declare title: string;
  declare description: string | null;
  declare status: ProjectStatus;
  declare userId: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Project.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('active', 'on_hold', 'completed', 'archived'),
      allowNull: false,
      defaultValue: 'active',
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'users', key: 'id' },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    tableName: 'projects',
    modelName: 'Project',
  }
);
