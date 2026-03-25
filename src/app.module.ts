import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Stock } from './stock.entity';
import { StockController } from './stock.controller';
import { StockGateway } from './stock.gateway';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'stock-monitor.db',
      entities: [Stock],
      synchronize: true,
      logging: false,
    }),
    TypeOrmModule.forFeature([Stock]),
  ],
  controllers: [AppController, StockController],
  providers: [AppService, StockGateway],
})
export class AppModule {}
