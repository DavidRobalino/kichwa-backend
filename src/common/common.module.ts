import { Global, Module } from '@nestjs/common';

import { QueryPaginatorService } from './services/query-paginator.service';

@Global()
@Module({
  providers: [QueryPaginatorService],
  exports: [QueryPaginatorService],
})
export class CommonModule {}
