import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { TasksService, TaskCreateDto } from './tasks.service';

@Controller('api/v1/tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    create(@Body() payload: TaskCreateDto) {
        return this.tasksService.create(payload);
    }

    @Post(':id/fund')
    fund(@Param('id') id: string) {
        return this.tasksService.fund(id);
    }

    @Post(':id/assign')
    assign(@Param('id') id: string, @Body('contributorId') contributorId: string) {
        return this.tasksService.assign(id, contributorId);
    }

    @Post(':id/submit')
    submit(@Param('id') id: string) {
        return this.tasksService.submit(id);
    }

    @Post(':id/review')
    review(
        @Param('id') id: string,
        @Body('approved') approved: boolean,
    ) {
        return this.tasksService.review(id, approved);
    }
}
