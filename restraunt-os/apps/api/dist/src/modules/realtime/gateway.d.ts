import { OnGatewayInit } from '@nestjs/websockets';
import { Server } from 'socket.io';
export declare class RealtimeGateway implements OnGatewayInit {
    server: Server;
    afterInit(): void;
    emitOrderCreated(order: any): void;
    emitOrderUpdated(order: any): void;
}
