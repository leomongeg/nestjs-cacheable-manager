import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Server } from 'net';
import request from 'supertest';
import { CACHEABLE_MANAGER } from '../../lib';
import { StreamingBodyModule } from '../src/streaming-body/streaming-body.module';

describe('Streaming bodies', () => {
  let server: Server;
  let app: INestApplication;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [StreamingBodyModule],
    }).compile();

    app = module.createNestApplication();
    server = app.getHttpServer();
    await app.init();
  });

  it('should not cache an async iterable response', async () => {
    const set = vi.spyOn(app.get(CACHEABLE_MANAGER), 'set');

    await request(server).get('/iterable').expect('X-Cache', 'MISS');
    await request(server).get('/iterable').expect('X-Cache', 'MISS');
    expect(set).not.toHaveBeenCalled();
  });

  it('should still cache a plain response', async () => {
    await request(server).get('/plain').expect('X-Cache', 'MISS');
    await request(server).get('/plain').expect('X-Cache', 'HIT');
  });

  afterEach(async () => {
    await app.close();
  });
});
