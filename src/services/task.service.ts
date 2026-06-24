import { WhereOptions } from 'sequelize';
import { Task } from '../models/Task';
import { Project } from '../models/Project';
import { NotFoundError } from '../utils/errors';
import { JwtPayload } from '../middleware/auth.middleware';
import { projectService } from './project.service';
import {
  CreateTaskInput,
  UpdateTaskInput,
  ListTasksQuery,
} from '../validators/task.validator';
import {
  buildPaginatedResult,
  parsePagination,
} from '../utils/pagination';

export class TaskService {
  private async getAccessibleProject(user: JwtPayload, projectId: string) {
    return projectService.findById(user, projectId);
  }

  async create(user: JwtPayload, projectId: string, input: CreateTaskInput) {
    await this.getAccessibleProject(user, projectId);

    const task = await Task.create({
      ...input,
      projectId,
    });

    return task;
  }

  async findAllByProject(
    user: JwtPayload,
    projectId: string,
    query: ListTasksQuery
  ) {
    await this.getAccessibleProject(user, projectId);

    const { page, limit, sortBy, sortOrder } = parsePagination(
      query as Record<string, unknown>,
      ['title', 'status', 'priority', 'dueDate', 'createdAt', 'updatedAt']
    );

    const where: WhereOptions<Task> = { projectId };

    if (query.status) {
      where.status = query.status;
    }

    if (query.priority) {
      where.priority = query.priority;
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Task.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortBy, sortOrder]],
    });

    return buildPaginatedResult(rows, count, page, limit);
  }

  async findById(user: JwtPayload, projectId: string, taskId: string) {
    await this.getAccessibleProject(user, projectId);

    const task = await Task.findOne({
      where: { id: taskId, projectId },
      include: [{ model: Project, as: 'project', attributes: ['id', 'title'] }],
    });

    if (!task) {
      throw new NotFoundError('Task not found');
    }

    return task;
  }

  async update(
    user: JwtPayload,
    projectId: string,
    taskId: string,
    input: UpdateTaskInput
  ) {
    const task = await this.findById(user, projectId, taskId);
    await task.update(input);
    return task;
  }

  async delete(user: JwtPayload, projectId: string, taskId: string) {
    const task = await this.findById(user, projectId, taskId);
    await task.destroy();
  }
}

export const taskService = new TaskService();
