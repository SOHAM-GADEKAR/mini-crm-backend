import { IsEnum, IsNotEmpty, IsOptional } from "class-validator";
import { TaskStatus } from "../../common/enums/task-status.enum";

export class CreateTaskDto {
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description?: string;

  @IsNotEmpty()
  assignedTo: number;

  @IsNotEmpty()
  customerId: number;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}

