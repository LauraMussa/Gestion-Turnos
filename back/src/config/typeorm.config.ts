export const typeormConfig = {
  type: 'postgres',
  host: 'db.kehgzlwnqwxhanrmyjha.supabase.co',
  port: 5432,
  username: 'postgres',
  password: 'TattooStudio2025',
  database: 'postgres',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: true,
  ssl: { rejectUnauthorized: false }
};