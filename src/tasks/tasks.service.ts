import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Role } from "../common/enums/role.enum";
import { CreateTaskDto } from "./dto/create-task.dto";
import { TaskStatus } from "../common/enums/task-status.enum";

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTaskDto) {
    const user = await this.prisma.client.user.findUnique({
      where: { id: dto.assignedTo },
    });

    if (!user || user.role !== Role.EMPLOYEE) {
      throw new NotFoundException("Assigned user must be an employee");
    }

    const customer = await this.prisma.client.customer.findUnique({
      where: { id: dto.customerId },
    });

    if (!customer) {
      throw new NotFoundException("Customer not found");
    }

    return this.prisma.client.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        assignedToId: dto.assignedTo,
        customerId: dto.customerId,
        status: dto.status || TaskStatus.PENDING,
      },
    });
  }

  async findAll(userId: number, role: Role) {
  const where =
    role === Role.ADMIN
      ? {}
      : {
          assignedToId: userId,
        };

  return this.prisma.client.task.findMany({
    where,
    include: {
      assignedTo: {
        select: { id: true, name: true, email: true },
      },
      customer: {
        select: { id: true, name: true, email: true, phone: true },
      },
    },
  });
}

  async updateStatus(
    taskId: number,
    status: TaskStatus,
    userId: number,
    role: Role,
  ) {
    const task = await this.prisma.client.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    if (role === Role.EMPLOYEE && task.assignedToId !== userId) {
      throw new ForbiddenException(
        "You can update only your assigned tasks",
      );
    }

    return this.prisma.client.task.update({
      where: { id: taskId },
      data: { status },
    });
  }
}
