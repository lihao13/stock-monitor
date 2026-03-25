import { WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stock } from './stock.entity';
import { Injectable } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
@Injectable()
export class StockGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(
    @InjectRepository(Stock)
    private stockRepository: Repository<Stock>,
  ) {}

  @WebSocketServer()
  server: Server;

  handleConnection(client: any) {
    console.log('Client connected:', client.id);
    // 发送当前数据给新客户端
    this.sendCurrentStocks();
  }

  handleDisconnect(client: any) {
    console.log('Client disconnected:', client.id);
  }

  async updateStockPrice(symbol: string, newPrice: number) {
    const stock = await this.stockRepository.findOne({ where: { symbol } });
    if (stock) {
      const oldPrice = stock.currentPrice;
      stock.currentPrice = newPrice;
      stock.lastUpdate = Date.now();
      await this.stockRepository.save(stock);
      this.broadcastUpdate();
    }
  }

  async sendCurrentStocks() {
    const watching = await this.stockRepository.find({ 
      where: { isWatching: true },
      order: { symbol: 'ASC' },
    });
    this.server.emit('stocks', watching);
  }

  async broadcastUpdate() {
    const watching = await this.stockRepository.find({ 
      where: { isWatching: true },
      order: { symbol: 'ASC' },
    });
    this.server.emit('stocks', watching);
  }

  async toggleWatch(symbol: string) {
    const stock = await this.stockRepository.findOne({ where: { symbol } });
    if (stock) {
      stock.isWatching = !stock.isWatching;
      await this.stockRepository.save(stock);
      this.broadcastUpdate();
    }
  }
}
