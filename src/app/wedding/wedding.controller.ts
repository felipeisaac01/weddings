import { Controller, Get } from '@nestjs/common';
import { CreateWeddingService } from "./services/create-wedding"

@Controller()
export class WeddingController {
  constructor(private readonly createWeddingService: CreateWeddingService) {}

  @Get()
  getHello() {
    return this.createWeddingService.execute();
  }
}
