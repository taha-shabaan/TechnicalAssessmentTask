import { WhereOptions } from 'sequelize';
import { Project } from '../models/Project';
import { User } from '../models/User';
import { ForbiddenError, NotFoundError } from '../utils/errors';
import { JwtPayload } from '../middleware/auth.middleware';
import {
  CreateProjectInput,
  UpdateProjectInput,
  ListProjectsQuery,
} from '../validators/project.validator';
import {
  buildPaginatedResult,
  parsePagination,
} from '../utils/pagination';

function canAccessProject(user: JwtPayload, project: Project): boolean {
  return user.role === 'admin' || project.userId === user.userId;
}

export class ProjectService {
  async create(user: JwtPayload, input: CreateProjectInput) {
    const project = await Project.create({
      ...input,
      userId: user.userId,
    });

    return project;
  }

  async findAll(user: JwtPayload, query: ListProjectsQuery) {
    const { page, limit, sortBy, sortOrder } = parsePagination(
      query as Record<string, unknown>,
      ['title', 'status', 'createdAt', 'updatedAt']
    );

    const where: WhereOptions<Project> = {};

    if (user.role !== 'admin') {
      where.userId = user.userId;
    }

    if (query.status) {
      where.status = query.status;
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Project.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortBy, sortOrder]],
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
    });

    return buildPaginatedResult(rows, count, page, limit);
  }

  async findById(user: JwtPayload, projectId: string) {
    const project = await Project.findByPk(projectId, {
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
    });

    if (!project) {
      throw new NotFoundError('Project not found');
    }

    if (!canAccessProject(user, project)) {
      throw new ForbiddenError('You do not have access to this project');
    }

    return project;
  }

  async update(user: JwtPayload, projectId: string, input: UpdateProjectInput) {
    const project = await this.findById(user, projectId);
    await project.update(input);
    return project;
  }

  async delete(user: JwtPayload, projectId: string) {
    const project = await this.findById(user, projectId);
    await project.destroy();
  }
}

export const projectService = new ProjectService();
