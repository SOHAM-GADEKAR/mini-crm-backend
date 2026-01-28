import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
  Req,
} from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { Roles } from "../common/decorators/roles.decorator";
import { Role } from "../common/enums/role.enum";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";

@ApiTags("tasks")
@ApiBearerAuth()
@Controller("tasks")
@UseGuards(JwtAuthGuard, RolesGuard) // 🔥 THIS WAS MISSING / NOT EXECUTING
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() dto: any) {
    return this.tasksService.create(dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.EMPLOYEE)
  findAll(@Req() req: any) {
    // ✅ req.user will NOW exist
    return this.tasksService.findAll(
      req.user.userId,
      req.user.role,
    );
  }

  @Patch(":id/status")
  @Roles(Role.ADMIN, Role.EMPLOYEE)
  updateStatus(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: any,
    @Req() req: any,
  ) {
    return this.tasksService.updateStatus(
      id,
      dto.status,
      req.user.userId,
      req.user.role,
    );
  }
}
