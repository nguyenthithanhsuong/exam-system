import { Module } from '@nestjs/common';
import { PrototypeController } from './prototype.controller';
import { PrototypeService } from './prototype.service';
import { PrismaService } from './prisma.service';
@Module({ controllers: [PrototypeController], providers: [PrismaService, PrototypeService] })
export class PrototypeModule {}
