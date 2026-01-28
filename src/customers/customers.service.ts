import { CreateCustomerDto } from "./dto/create-customer.dto";
import { UpdateCustomerDto } from "./dto/update-customer.dto";
import { Prisma } from "@prisma/client";


import {
    ConflictException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateCustomerDto) {
        try {
            return await this.prisma.client.customer.create({
                data: dto,
            });
        } catch (error: any) {
            throw new ConflictException("Email or phone already exists");
        }
    }

    async findAll(page = 1, limit = 10, search?: string) {
  const skip = (page - 1) * limit;

  const where: Prisma.CustomerWhereInput = search
    ? {
        OR: [
          {
            name: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
          {
            email: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
          {
            phone: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
          {
            company: {
              contains: search,
              mode: Prisma.QueryMode.insensitive,
            },
          },
        ],
      }
    : {};

  const [data, totalRecords] = await Promise.all([
    this.prisma.client.customer.findMany({
      where,
      skip,
      take: limit,
    }),
    this.prisma.client.customer.count({
      where,
    }),
  ]);

  return {
    page,
    limit,
    totalRecords,
    totalPages: Math.ceil(totalRecords / limit),
    data,
  };
}



    async findById(id: number) {
        const customer = await this.prisma.client.customer.findUnique({
            where: { id },
        });

        if (!customer) {
            throw new NotFoundException("Customer not found");
        }

        return customer;
    }

    async update(id: number, dto: UpdateCustomerDto) {
        try {
            return await this.prisma.client.customer.update({
                where: { id },
                data: dto,
            });
        } catch (error) {
            throw new NotFoundException("Customer not found");
        }
    }

    async remove(id: number) {
        try {
            await this.prisma.client.customer.delete({
                where: { id },
            });
            return { message: "Customer deleted successfully" };
        } catch (error) {
            throw new NotFoundException("Customer not found");
        }
    }
}
