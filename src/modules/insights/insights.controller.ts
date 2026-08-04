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
import { InsightsService } from "./insights.service";
import { CreateInsightDto } from "./dto/create-insight.dto";
import { UpdateInsightDto } from "./dto/update-insight.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["insights", "manage-insights"])
export class InsightsController {
  constructor(private readonly insightsService: InsightsService) {}

  @Public()
  @Get()
  async findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.insightsService.findAll(category, search);
  }

  @Get("admin/all")
  async findAllAdmin() {
    return this.insightsService.findAllAdmin();
  }

  @Public()
  @Get("slug/:slug")
  async findBySlug(@Param("slug") slug: string) {
    return this.insightsService.findBySlug(slug);
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.insightsService.findOne(id);
  }

  @Post()
  async create(@Body() createInsightDto: CreateInsightDto) {
    return this.insightsService.create(createInsightDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateInsightDto: UpdateInsightDto,
  ) {
    return this.insightsService.update(id, updateInsightDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.insightsService.remove(id);
  }

  @Public()
  @Post("seed")
  async seed() {
    return this.insightsService.seedDefaults();
  }
}
