import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Param,
    Body,
    Query,
    ParseIntPipe,
    UseGuards,
} from "@nestjs/common";
import { CustomersService } from "./customers.service";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { Roles } from "../common/decorators/roles.decorator";
import { Role } from "../common/enums/role.enum";
import { CreateCustomerDto } from "./dto/create-customer.dto";
import { UpdateCustomerDto } from "./dto/update-customer.dto";
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger";


@ApiTags("customers")
@ApiBearerAuth()
@Controller("customers")
@UseGuards(JwtAuthGuard, RolesGuard)
export class CustomersController {
    constructor(private customersService: CustomersService) { }

    @Post()
    @Roles(Role.ADMIN)
    create(@Body() dto: CreateCustomerDto) {
        return this.customersService.create(dto);
    }

    @Get()
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    @ApiQuery({ name: "page", required: false, example: 1 })
    @ApiQuery({ name: "limit", required: false, example: 10 })
    @ApiQuery({
        name: "search",
        required: false,
        description: "Search by name, email, phone, or company",
        example: "google",
    })
    findAll(
        @Query("page") page = "1",
        @Query("limit") limit = "10",
        @Query("search") search?: string,
    ) {
        return this.customersService.findAll(
            Number(page),
            Number(limit),
            search,
        );
    }



    @Get(":id")
    @Roles(Role.ADMIN, Role.EMPLOYEE)
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.customersService.findById(id);
    }

    @Patch(":id")
    @Roles(Role.ADMIN)
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() dto: UpdateCustomerDto,
    ) {
        return this.customersService.update(id, dto);
    }

    @Delete(":id")
    @Roles(Role.ADMIN)
    remove(@Param("id", ParseIntPipe) id: number) {
        return this.customersService.remove(id);
    }
}
