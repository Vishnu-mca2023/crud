import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { ProductModule } from './modules/product/product.module';
@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://vishnu:vishnu2531@cluster0.5iwwd.mongodb.net/nest-auth'), // your DB
    AuthModule,
    ProductModule,
  ],
})
export class AppModule {}
