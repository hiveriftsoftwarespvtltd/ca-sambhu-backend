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
import { FaqsService } from "./faqs.service";
import { CreateFaqDto } from "./dto/create-faq.dto";
import { UpdateFaqDto } from "./dto/update-faq.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["faqs", "manage-faqs"])
export class FaqsController {
  constructor(private readonly faqsService: FaqsService) {}

  @Public()
  @Get()
  async findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.faqsService.findAll(category, search);
  }

  @Get("admin/all")
  async findAllAdmin() {
    return this.faqsService.findAllAdmin();
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.faqsService.findOne(id);
  }

  @Post()
  async create(@Body() createFaqDto: CreateFaqDto) {
    return this.faqsService.create(createFaqDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateFaqDto: UpdateFaqDto,
  ) {
    return this.faqsService.update(id, updateFaqDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.faqsService.remove(id);
  }

  @Public()
  @Post("seed")
  async seed() {
    return this.faqsService.seedDefaults();
  }
}
