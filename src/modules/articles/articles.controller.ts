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
import { ArticlesService } from "./articles.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { UpdateArticleDto } from "./dto/update-article.dto";
import { Public } from "../../common/decorators/public.decorator";

@Controller(["articles", "manage-articles"])
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Public()
  @Get()
  async findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.articlesService.findAll(category, search);
  }

  @Get("admin/all")
  async findAllAdmin() {
    return this.articlesService.findAllAdmin();
  }

  @Public()
  @Get("slug/:slug")
  async findBySlug(@Param("slug") slug: string) {
    return this.articlesService.findBySlug(slug);
  }

  @Public()
  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.articlesService.findOne(id);
  }

  @Post()
  async create(@Body() createArticleDto: CreateArticleDto) {
    return this.articlesService.create(createArticleDto);
  }

  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() updateArticleDto: UpdateArticleDto,
  ) {
    return this.articlesService.update(id, updateArticleDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.articlesService.remove(id);
  }

  @Public()
  @Post("seed")
  async seed() {
    return this.articlesService.seedDefaults();
  }
}
