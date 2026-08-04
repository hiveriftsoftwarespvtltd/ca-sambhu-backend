import { Controller, Get } from "@nestjs/common";
import { Public } from "./common/decorators/public.decorator";

@Controller()
export class AppController {
  @Public()
  @Get()
  getHealth() {
    return {
      name: "CA Shambhu Backend API",
      version: "1.0.0",
      status: "online",
      timestamp: new Date().toISOString(),
      documentation: "/api",
    };
  }
}
