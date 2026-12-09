import { Module } from '@nestjs/common';
import { ExtendModule } from '@licheng99/lcel-framework/nest';
import { ProductController, ProductEnumController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [ExtendModule],
  controllers: [ProductController, ProductEnumController],
  providers: [ProductService],
})
export class ProductModule {}
