import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import * as zod from 'zod';

@Injectable()
export class GeneralSchemaPipe implements PipeTransform {
  constructor(private schema: zod.ZodSchema) {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  transform(value: any, metadata: ArgumentMetadata) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      const errorMessages = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      throw new BadRequestException({
        message: 'Validation Error',
        statusCode: 400,
        errors: errorMessages,
      });
    }

    return result.data;
  }
}
