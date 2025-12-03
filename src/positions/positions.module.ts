import { Module } from '@nestjs/common';
import { PositionsService } from './positions.service'; // Use the new service
import { PositionsController } from './positions.controller'; // Use the new controller
import { DatabaseModule } from '../database/database.module'; // Assuming database connection is still needed

@Module({
    imports: [DatabaseModule],
    controllers: [PositionsController], // Register the PositionsController
    providers: [PositionsService], // Register the PositionsService
    exports: [PositionsService], // Export the service if other modules need to inject it
})
export class PositionsModule {}