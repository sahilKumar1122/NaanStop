"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("./common/services/prisma.service");
const auth_module_1 = require("./modules/auth/auth.module");
const restaurants_module_1 = require("./modules/restaurants/restaurants.module");
const tables_module_1 = require("./modules/tables/tables.module");
const menus_module_1 = require("./modules/menus/menus.module");
const orders_module_1 = require("./modules/orders/orders.module");
const payments_module_1 = require("./modules/payments/payments.module");
const qrcode_module_1 = require("./modules/qrcode/qrcode.module");
const realtime_module_1 = require("./modules/realtime/realtime.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            auth_module_1.AuthModule,
            restaurants_module_1.RestaurantsModule,
            tables_module_1.TablesModule,
            menus_module_1.MenusModule,
            orders_module_1.OrdersModule,
            payments_module_1.PaymentsModule,
            qrcode_module_1.QrcodeModule,
            realtime_module_1.RealtimeModule,
        ],
        providers: [prisma_service_1.PrismaService],
        exports: [prisma_service_1.PrismaService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map