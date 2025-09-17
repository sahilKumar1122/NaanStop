import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './common/services/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { RestaurantsModule } from './modules/restaurants/restaurants.module';
import { TablesModule } from './modules/tables/tables.module';
import { MenusModule } from './modules/menus/menus.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { QrcodeModule } from './modules/qrcode/qrcode.module';
import { RealtimeModule } from './modules/realtime/realtime.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    RestaurantsModule,
    TablesModule,
    MenusModule,
    OrdersModule,
    PaymentsModule,
    QrcodeModule,
    RealtimeModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
