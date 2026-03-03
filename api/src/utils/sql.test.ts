import { describe, it, expect } from 'vitest';
import {
  toSnakeCase,
  toCamelCase,
  objectToSnakeCase,
  objectToCamelCase,
  generatePlaceholders,
  buildInsertSQL,
  buildUpdateSQL,
  validateRequiredFields,
  SelectQueryBuilder,
} from './sql';

describe('toSnakeCase', () => {
  it('converts camelCase to snake_case', () => {
    expect(toSnakeCase('supplierId')).toBe('supplier_id');
    expect(toSnakeCase('contactPerson')).toBe('contact_person');
    expect(toSnakeCase('orderDate')).toBe('order_date');
  });

  it('leaves lowercase strings unchanged', () => {
    expect(toSnakeCase('name')).toBe('name');
    expect(toSnakeCase('email')).toBe('email');
  });
});

describe('toCamelCase', () => {
  it('converts snake_case to camelCase', () => {
    expect(toCamelCase('supplier_id')).toBe('supplierId');
    expect(toCamelCase('contact_person')).toBe('contactPerson');
    expect(toCamelCase('order_date')).toBe('orderDate');
  });

  it('leaves strings without underscores unchanged', () => {
    expect(toCamelCase('name')).toBe('name');
    expect(toCamelCase('email')).toBe('email');
  });
});

describe('objectToSnakeCase', () => {
  it('converts all keys from camelCase to snake_case', () => {
    const input = { supplierId: 1, contactPerson: 'John', email: 'john@test.com' };
    const result = objectToSnakeCase(input);
    expect(result).toEqual({ supplier_id: 1, contact_person: 'John', email: 'john@test.com' });
  });

  it('preserves values unchanged', () => {
    const input = { unitPrice: 9.99, stockLevel: 100 };
    const result = objectToSnakeCase(input);
    expect(result.unit_price).toBe(9.99);
    expect(result.stock_level).toBe(100);
  });
});

describe('objectToCamelCase', () => {
  it('converts all keys from snake_case to camelCase', () => {
    const input = { supplier_id: 1, contact_person: 'John', email: 'john@test.com' };
    const result = objectToCamelCase(input);
    expect(result).toEqual({ supplierId: 1, contactPerson: 'John', email: 'john@test.com' });
  });

  it('preserves values unchanged', () => {
    const input = { unit_price: 9.99, stock_level: 100 };
    const result = objectToCamelCase(input);
    expect(result.unitPrice).toBe(9.99);
    expect(result.stockLevel).toBe(100);
  });
});

describe('generatePlaceholders', () => {
  it('returns a single placeholder for count 1', () => {
    expect(generatePlaceholders(1)).toBe('?');
  });

  it('returns comma-separated placeholders for count > 1', () => {
    expect(generatePlaceholders(3)).toBe('?, ?, ?');
    expect(generatePlaceholders(5)).toBe('?, ?, ?, ?, ?');
  });

  it('returns an empty string for count 0', () => {
    expect(generatePlaceholders(0)).toBe('');
  });
});

describe('buildInsertSQL', () => {
  it('builds a valid INSERT statement', () => {
    const data = { name: 'Acme', contactPerson: 'Jane' };
    const { sql, values } = buildInsertSQL('suppliers', data);
    expect(sql).toBe('INSERT INTO suppliers (name, contact_person) VALUES (?, ?)');
    expect(values).toEqual(['Acme', 'Jane']);
  });

  it('converts camelCase keys to snake_case in the SQL', () => {
    const data = { supplierId: 1, orderDate: '2024-01-01' };
    const { sql, values } = buildInsertSQL('orders', data);
    expect(sql).toContain('supplier_id');
    expect(sql).toContain('order_date');
    expect(values).toEqual([1, '2024-01-01']);
  });
});

describe('buildUpdateSQL', () => {
  it('builds a valid UPDATE statement', () => {
    const data = { name: 'Updated' };
    const { sql, values } = buildUpdateSQL('suppliers', data, 'supplier_id = ?');
    expect(sql).toBe('UPDATE suppliers SET name = ? WHERE supplier_id = ?');
    expect(values).toEqual(['Updated']);
  });

  it('converts camelCase keys to snake_case', () => {
    const data = { contactPerson: 'Bob', email: 'bob@test.com' };
    const { sql, values } = buildUpdateSQL('suppliers', data, 'supplier_id = ?');
    expect(sql).toContain('contact_person = ?');
    expect(sql).toContain('email = ?');
    expect(values).toEqual(['Bob', 'bob@test.com']);
  });
});

describe('validateRequiredFields', () => {
  it('does not throw when all required fields are present', () => {
    expect(() => validateRequiredFields({ name: 'Test', email: 'test@test.com' }, ['name', 'email'])).not.toThrow();
  });

  it('throws when a required field is missing', () => {
    expect(() => validateRequiredFields({ name: 'Test' }, ['name', 'email'])).toThrow(
      "Required field 'email' is missing or empty",
    );
  });

  it('throws when a required field is null', () => {
    expect(() => validateRequiredFields({ name: null }, ['name'])).toThrow(
      "Required field 'name' is missing or empty",
    );
  });

  it('throws when a required field is an empty string', () => {
    expect(() => validateRequiredFields({ name: '' }, ['name'])).toThrow(
      "Required field 'name' is missing or empty",
    );
  });
});

describe('SelectQueryBuilder', () => {
  it('builds a basic SELECT * query', () => {
    const sql = new SelectQueryBuilder('suppliers').build();
    expect(sql).toBe('SELECT * FROM suppliers');
  });

  it('builds a query with specific columns', () => {
    const sql = new SelectQueryBuilder('suppliers').select(['name', 'email']).build();
    expect(sql).toBe('SELECT name, email FROM suppliers');
  });

  it('builds a query with WHERE clause', () => {
    const sql = new SelectQueryBuilder('suppliers').where('supplier_id = 1').build();
    expect(sql).toBe('SELECT * FROM suppliers WHERE supplier_id = 1');
  });

  it('builds a query with multiple WHERE conditions (AND)', () => {
    const sql = new SelectQueryBuilder('suppliers')
      .where('name = "Acme"')
      .where('email IS NOT NULL')
      .build();
    expect(sql).toBe('SELECT * FROM suppliers WHERE name = "Acme" AND email IS NOT NULL');
  });

  it('builds a query with ORDER BY', () => {
    const sql = new SelectQueryBuilder('suppliers').orderBy('name').build();
    expect(sql).toBe('SELECT * FROM suppliers ORDER BY name ASC');
  });

  it('builds a query with ORDER BY DESC', () => {
    const sql = new SelectQueryBuilder('orders').orderBy('order_date', 'DESC').build();
    expect(sql).toBe('SELECT * FROM orders ORDER BY order_date DESC');
  });

  it('builds a query with LIMIT and OFFSET', () => {
    const sql = new SelectQueryBuilder('products').limit(10).offset(20).build();
    expect(sql).toBe('SELECT * FROM products LIMIT 10 OFFSET 20');
  });

  it('builds a query with JOIN', () => {
    const sql = new SelectQueryBuilder('orders')
      .join('branches', 'orders.branch_id = branches.branch_id')
      .build();
    expect(sql).toBe(
      'SELECT * FROM orders INNER JOIN branches ON orders.branch_id = branches.branch_id',
    );
  });

  it('builds a query with LEFT JOIN', () => {
    const sql = new SelectQueryBuilder('products')
      .join('suppliers', 'products.supplier_id = suppliers.supplier_id', 'LEFT')
      .build();
    expect(sql).toContain('LEFT JOIN suppliers');
  });

  it('supports method chaining', () => {
    const sql = new SelectQueryBuilder('products')
      .select(['name', 'price'])
      .where('price > 10')
      .orderBy('price', 'DESC')
      .limit(5)
      .build();
    expect(sql).toBe(
      'SELECT name, price FROM products WHERE price > 10 ORDER BY price DESC LIMIT 5',
    );
  });
});
