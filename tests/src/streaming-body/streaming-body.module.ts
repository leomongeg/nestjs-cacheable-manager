import { Module } from '@nestjs/common';
import { CacheableModule } from '../../../lib';
import { StreamingBodyController } from './streaming-body.controller';

@Module({
  imports: [CacheableModule.register()],
  controllers: [StreamingBodyController],
})
export class StreamingBodyModule {}
