import { describe, it, expect } from 'vitest';
import {
  DatabaseError,
  NotFoundError,
  ValidationError,
  ConflictError,
  handleDatabaseError,
  errorHandler,
} from './errors';

describe('DatabaseError', () => {
  it('creates an error with default code and statusCode', () => {
    const err = new DatabaseError('something went wrong');
    expect(err.message).toBe('something went wrong');
    expect(err.code).toBe('DATABASE_ERROR');
    expect(err.statusCode).toBe(500);
    expect(err.name).toBe('DatabaseError');
  });

  it('creates an error with custom code and statusCode', () => {
    const err = new DatabaseError('busy', 'DATABASE_BUSY', 503);
    expect(err.code).toBe('DATABASE_BUSY');
    expect(err.statusCode).toBe(503);
  });

  it('is an instance of Error', () => {
    expect(new DatabaseError('x')).toBeInstanceOf(Error);
  });
});

describe('NotFoundError', () => {
  it('creates an error with a formatted message', () => {
    const err = new NotFoundError('Supplier', 42);
    expect(err.message).toBe('Supplier with ID 42 not found');
    expect(err.code).toBe('NOT_FOUND');
    expect(err.statusCode).toBe(404);
    expect(err.name).toBe('NotFoundError');
  });

  it('is an instance of DatabaseError', () => {
    expect(new NotFoundError('Order', 1)).toBeInstanceOf(DatabaseError);
  });
});

describe('ValidationError', () => {
  it('creates an error with a validation prefix in the message', () => {
    const err = new ValidationError('name is required');
    expect(err.message).toBe('Validation error: name is required');
    expect(err.code).toBe('VALIDATION_ERROR');
    expect(err.statusCode).toBe(400);
    expect(err.name).toBe('ValidationError');
  });

  it('is an instance of DatabaseError', () => {
    expect(new ValidationError('x')).toBeInstanceOf(DatabaseError);
  });
});

describe('ConflictError', () => {
  it('creates an error with a conflict prefix in the message', () => {
    const err = new ConflictError('resource already exists');
    expect(err.message).toBe('Conflict: resource already exists');
    expect(err.code).toBe('CONFLICT');
    expect(err.statusCode).toBe(409);
    expect(err.name).toBe('ConflictError');
  });

  it('is an instance of DatabaseError', () => {
    expect(new ConflictError('x')).toBeInstanceOf(DatabaseError);
  });
});

describe('handleDatabaseError', () => {
  it('throws ConflictError for SQLITE_CONSTRAINT UNIQUE violation', () => {
    const err = { code: 'SQLITE_CONSTRAINT', message: 'UNIQUE constraint failed' };
    expect(() => handleDatabaseError(err)).toThrow(ConflictError);
  });

  it('throws ValidationError for SQLITE_CONSTRAINT FOREIGN KEY violation', () => {
    const err = { code: 'SQLITE_CONSTRAINT', message: 'FOREIGN KEY constraint failed' };
    expect(() => handleDatabaseError(err)).toThrow(ValidationError);
  });

  it('throws ValidationError for other SQLITE_CONSTRAINT violations', () => {
    const err = { code: 'SQLITE_CONSTRAINT', message: 'CHECK constraint failed' };
    expect(() => handleDatabaseError(err)).toThrow(ValidationError);
  });

  it('throws DatabaseError with 503 for SQLITE_BUSY', () => {
    const err = { code: 'SQLITE_BUSY', message: 'database is locked' };
    expect(() => handleDatabaseError(err)).toThrow(DatabaseError);
    try {
      handleDatabaseError(err);
    } catch (e: any) {
      expect(e.statusCode).toBe(503);
      expect(e.code).toBe('DATABASE_BUSY');
    }
  });

  it('rethrows existing DatabaseError instances', () => {
    const dbError = new NotFoundError('Product', 5);
    expect(() => handleDatabaseError(dbError)).toThrow(NotFoundError);
  });

  it('throws generic DatabaseError for unknown errors', () => {
    const err = { message: 'unknown error' };
    expect(() => handleDatabaseError(err)).toThrow(DatabaseError);
    try {
      handleDatabaseError(err);
    } catch (e: any) {
      expect(e.statusCode).toBe(500);
      expect(e.code).toBe('DATABASE_ERROR');
    }
  });
});

describe('errorHandler middleware', () => {
  const mockReq = {} as any;
  const mockNext = () => {};

  it('returns the statusCode and error body for DatabaseError', () => {
    const err = new NotFoundError('Branch', 7);
    const mockRes = {
      status: (code: number) => ({ json: (body: any) => ({ code, body }) }),
    } as any;
    const result: any = errorHandler(err, mockReq, mockRes, mockNext);
    expect(result.code).toBe(404);
    expect(result.body.error.code).toBe('NOT_FOUND');
    expect(result.body.error.message).toContain('Branch with ID 7 not found');
  });

  it('returns 500 and INTERNAL_ERROR for non-DatabaseError', () => {
    const err = new Error('unexpected');
    const mockRes = {
      status: (code: number) => ({ json: (body: any) => ({ code, body }) }),
    } as any;
    const result: any = errorHandler(err, mockReq, mockRes, mockNext);
    expect(result.code).toBe(500);
    expect(result.body.error.code).toBe('INTERNAL_ERROR');
  });
});
