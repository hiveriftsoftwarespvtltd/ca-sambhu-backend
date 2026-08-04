import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ComplianceService } from "./compliance.service";
import { CreateComplianceDto } from "./dto/create-compliance.dto";
import { UpdateComplianceDto } from "./dto/update-compliance.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["compliance", "compliance-calendar"])
export class ComplianceController {
  constructor(private readonly complianceService: ComplianceService) {}

  @Public()
  @Get()
  async findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.complianceService.findAll(category, search);
  }

  @Get("admin/all")
  async findAllAdmin() {
    return this.complianceService.findAllAdmin();
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.complianceService.findOne(id);
  }

  @Post()
  async create(@Body() createComplianceDto: CreateComplianceDto) {
    return this.complianceService.create(createComplianceDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateComplianceDto: UpdateComplianceDto,
  ) {
    return this.complianceService.update(id, updateComplianceDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.complianceService.remove(id);
  }

  @Public()
  @Post("seed")
  async seed() {
    return this.complianceService.seedDefaults();
  }
}
