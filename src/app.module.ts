// src/app.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; 

// Removed: import { AppController } from './app.controller'; 
// Removed: import { AppService } from './app.service';   

import { DatabaseModule } from './database/database.module'; 
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PositionsModule } from './positions/positions.module'; 

@Module({
    imports: [
        // Configuration Module
        ConfigModule.forRoot({
            isGlobal: true, 
        }),
        
        // Core Infrastructure
        DatabaseModule, 
        
        // Feature Modules
        UsersModule,
        AuthModule,
        PositionsModule, 
    ],
    // Removed: controllers: [AppController],
    // Removed: providers: [AppService],
})
export class AppModule {}