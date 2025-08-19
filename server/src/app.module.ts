import { Module } from '@nestjs/common';
import { LocationGateway } from './location/location.gateway';
import { NotifyModule } from './notify/notify.module';

@Module({
  imports: [NotifyModule],
  providers: [LocationGateway],
})
export class AppModule {}
