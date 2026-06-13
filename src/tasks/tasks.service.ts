import { Injectable } from '@nestjs/common';

export interface TaskCreateDto {
    title: string;
    description?: string;
}

@Injectable()
export class TasksService {
    private tasks = [] as Array<{ id: string; title: string; description?: string; state: string }>;

    create(task: TaskCreateDto) {
        const newTask = {
            id: `${Date.now()}`,
            title: task.title,
            description: task.description,
            state: 'CREATED',
        };
        this.tasks.push(newTask);
        return newTask;
    }

    fund(id: string) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task) {
            return null;
        }
        task.state = 'FUNDED';
        return task;
    }

    assign(id: string, contributorId: string) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task) {
            return null;
        }
        task.state = 'ASSIGNED';
        return { ...task, contributorId };
    }

    submit(id: string) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task) {
            return null;
        }
        task.state = 'IN_PROGRESS';
        return task;
    }

    review(id: string, approved: boolean) {
        const task = this.tasks.find((item) => item.id === id);
        if (!task) {
            return null;
        }
        task.state = approved ? 'COMPLETED' : 'DISPUTED';
        return task;
    }
}
