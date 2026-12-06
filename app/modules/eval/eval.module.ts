import { Module } from '@nestjs/common';
import { RagModule } from '@licheng99/lcel-framework/nest';
import { EvalController } from './eval.controller';
import { EvalService } from './eval.service';

@Module({
  imports: [RagModule],
  controllers: [EvalController],
  providers: [EvalService],
})
export class EvalModule {}
