// import { Body, Controller, Post } from '@nestjs/common';
// import { UsersService } from 'src/users/users.service';

// @Controller('supabase-webhook')
// export class SupabaseWebhookController {
//   constructor(private usersService: UsersService) {}

//   @Post('user-created')
//   async handleUserCreated(@Body() body: any) {
//     const { id, email, user_metadata } = body.record;

//     // Crea User en TU DB
//     await this.usersService.createUser(
//       email,
//       'supabase_password_hash', // Opcional
//       user_metadata.name || email.split('@')[0],
//       id, // Supabase UUID
//     );
//   }
// }
