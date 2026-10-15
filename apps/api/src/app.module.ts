import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrototypeModule } from './prototype/prototype.module';
@Module({ imports: [PrototypeModule], controllers: [AppController], providers: [AppService] })
export class AppModule {}
