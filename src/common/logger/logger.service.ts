import { Injectable, LoggerService } from '@nestjs/common';
import { createLogger, format, Logger, transports } from 'winston';
import { join } from 'path';

@Injectable()
export class AppLoggerService implements LoggerService {
  private logger: Logger;

  constructor() {
    this.logger = createLogger({
      level: 'info',
      format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.splat(),
        format.json(),
      ),
      transports: [
        new transports.Console({
          format: format.combine(
            format.colorize(),
            format.printf(({ timestamp, level, message, context, stack }) => {
              const contextStr = context ? `[${context}]` : '';
              return `${timestamp} ${level} ${contextStr} ${message}${stack ? '\n' + stack : ''}`;
            }),
          ),
        }),
        new transports.File({
          filename: join(process.cwd(), 'logs', 'error.log'),
          level: 'error',
          format: format.combine(format.uncolorize(), format.json()),
        }),
        new transports.File({
          filename: join(process.cwd(), 'logs', 'combined.log'),
          format: format.combine(format.uncolorize(), format.json()),
        }),
      ],
    });
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { context, stack: trace });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }
}
