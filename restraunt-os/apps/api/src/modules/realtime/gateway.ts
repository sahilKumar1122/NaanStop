import { OnGatewayInit, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: process.env.WEB_BASE_URL } })
export class RealtimeGateway implements OnGatewayInit {
  @WebSocketServer() server: Server;
  afterInit() { /* attach adapters if needed */ }

  emitOrderCreated(order: any) { this.server.emit('order.created', order); }
  emitOrderUpdated(order: any) { 
    this.server.emit('order.updated', order);
    this.server.to(`order:${order.id}`).emit(`order.updated:${order.id}`, order);
  }
}
