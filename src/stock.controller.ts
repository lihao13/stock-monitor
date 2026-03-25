import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stock } from './stock.entity';
import { StockGateway } from './stock.gateway';

@Controller('api/stock')
export class StockController {
  constructor(
    @InjectRepository(Stock)
    private stockRepository: Repository<Stock>,
    private stockGateway: StockGateway,
  ) {}

  @Get('list')
  async getStocks() {
    return this.stockRepository.find({
      where: { isActive: true },
      order: { symbol: 'ASC' },
    });
  }

  @Get('watching')
  async getWatching() {
    return this.stockRepository.find({
      where: { isWatching: true, isActive: true },
      order: { symbol: 'ASC' },
    });
  }

  @Post('toggle/:symbol')
  async toggleWatch(@Param('symbol') symbol: string) {
    await this.stockGateway.toggleWatch(symbol);
    return { success: true };
  }

  @Get('search')
  async search(@Query('q') q: string) {
    if (!q) return [];
    return this.stockRepository
      .createQueryBuilder('stock')
      .where('stock.symbol LIKE :query OR stock.name LIKE :query', {
        query: `%${q}%`,
      })
      .take(20)
      .getMany();
  }

  @Post('update/:symbol/:price')
  async updatePrice(@Param('symbol') symbol: string, @Param('price') price: string) {
    await this.stockGateway.updateStockPrice(symbol, parseFloat(price));
    return { success: true };
  }
}
