# Stock Monitor - 实时股票监控

> 实时股票价格监控 - AngularJS + NestJS + WebSocket

## 功能

- ✅ WebSocket 实时价格推送
- ✅ 搜索添加股票
- ✅ 添加/移除监控列表
- ✅ 实时显示涨跌
- ✅ 查看高/低/涨跌幅度

## 技术栈

- 后端: NestJS + WebSocket (Socket.io) + TypeORM + SQLite
- 前端: AngularJS 1.8 + Socket.io client
- 数据库: SQLite

## 快速开始

```bash
# 安装依赖
npm install

# 开发运行
npm run start:dev

# 生产构建
npm run build
npm run start:prod
```

## WebSocket 消息

- 服务器推送 `stocks` 事件，包含当前所有监控股票数据
- 客户端连接后自动接收完整监控列表

## API

- `GET /api/stock/list` - 获取所有股票
- `GET /api/stock/watching` - 获取监控列表
- `POST /api/stock/toggle/{symbol}` - 切换监控状态
- `GET /api/stock/search?q=` - 搜索股票

## 访问

前端: 打开 `public/index.html`
后端 API: http://localhost:3002
WebSocket: ws://localhost:3002

## 许可证

MIT
