import { Module } from '@nestjs/common';
import { WeddingController } from './wedding.controller';
import { CreateWeddingService } from './services/create-wedding';

@Module({
  imports: [],
  controllers: [WeddingController],
  providers: [CreateWeddingService],
})
export class AppModule {}
