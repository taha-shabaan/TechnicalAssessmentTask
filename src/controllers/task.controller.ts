import { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { asString } from '../utils/params';

export class TaskController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.create(
        req.user!,
        asString(req.params.projectId, 'project id'),
        req.body
      );
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async findAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await taskService.findAllByProject(
        req.user!,
        asString(req.params.projectId, 'project id'),
        req.query
      );
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.findById(
        req.user!,
        asString(req.params.projectId, 'project id'),
        asString(req.params.taskId, 'task id')
      );
      res.status(200).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.update(
        req.user!,
        asString(req.params.projectId, 'project id'),
        asString(req.params.taskId, 'task id'),
        req.body
      );
      res.status(200).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await taskService.delete(
        req.user!,
        asString(req.params.projectId, 'project id'),
        asString(req.params.taskId, 'task id')
      );
      res.status(200).json({ success: true, message: 'Task deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export const taskController = new TaskController();
