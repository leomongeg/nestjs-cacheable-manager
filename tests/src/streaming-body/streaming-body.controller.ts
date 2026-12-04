import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { CacheableInterceptor } from '../../../lib';

@Controller()
@UseInterceptors(CacheableInterceptor)
export class StreamingBodyController {
  @Get('/iterable')
  async *getIterable() {
    yield 'chunk';
  }

  @Get('/plain')
  getPlain() {
    return 'plain';
  }
}
