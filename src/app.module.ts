import { Module } from '@nestjs/common';
import { QuotationsModule } from './quotations/quotations.module';
import { StockModule } from './stock/stock.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [QuotationsModule, StockModule, UsersModule],
})
export class AppModule {}
