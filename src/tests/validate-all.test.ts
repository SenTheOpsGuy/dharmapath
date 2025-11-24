import { describe, it, expect } from 'vitest';
import ritualsData from '../data/rituals.json';
import productsData from '../data/products.json';
import mantrasData from '../data/mantras.json';
import type { Ritual, Product, MantraAudio } from '../types';

describe('DharmaPath Recursive Validation', () => {
  const rituals = ritualsData as Ritual[];
  const products = productsData as Product[];
  const mantras = mantrasData as MantraAudio[];

  describe('Data Structure Validation', () => {
    it('should have exactly 10 rituals', () => {
      expect(rituals).toHaveLength(10);
    });

    it('should have exactly 10 products', () => {
      expect(products).toHaveLength(10);
    });

    it('should have at least 10 mantras', () => {
      expect(mantras.length).toBeGreaterThanOrEqual(10);
    });
  });

  describe('Ritual Validation', () => {
    rituals.forEach((ritual) => {
      describe(`Ritual: ${ritual.title}`, () => {
        it('has valid structure', () => {
          expect(ritual).toHaveProperty('ritual_id');
          expect(ritual).toHaveProperty('product_id');
          expect(ritual).toHaveProperty('title');
          expect(ritual).toHaveProperty('description');
          expect(ritual).toHaveProperty('objective');
          expect(ritual).toHaveProperty('trigger');
          expect(ritual).toHaveProperty('steps');
          expect(ritual).toHaveProperty('assets');
          expect(ritual).toHaveProperty('reward_points');
          expect(ritual).toHaveProperty('completion_message');
          expect(ritual).toHaveProperty('notification_text');
        });

        it('has valid ritual_id format', () => {
          expect(ritual.ritual_id).toMatch(/^ritual_\d{3}$/);
        });

        it('has non-empty title and description', () => {
          expect(ritual.title.length).toBeGreaterThan(0);
          expect(ritual.description.length).toBeGreaterThan(0);
        });

        it('has valid reward points', () => {
          expect(ritual.reward_points).toBeGreaterThan(0);
          expect(ritual.reward_points).toBeLessThanOrEqual(200);
        });

        it('has at least one step', () => {
          expect(ritual.steps.length).toBeGreaterThan(0);
        });

        it('has valid steps', () => {
          ritual.steps.forEach((step, index) => {
            expect(step.step_number).toBe(index);
            expect(step.title).toBeTruthy();
            expect(step.description).toBeTruthy();
            expect(typeof step.required).toBe('boolean');
          });
        });

        it('has valid trigger configuration', () => {
          expect(ritual.trigger).toHaveProperty('type');
          expect(['time', 'event', 'manual']).toContain(ritual.trigger.type);
        });

        it('has audio assets that reference valid mantras', () => {
          if (ritual.assets.audio) {
            ritual.assets.audio.forEach((audioId) => {
              const mantra = mantras.find((m) => m.id === audioId);
              expect(mantra).toBeDefined();
              expect(mantra?.url).toBeTruthy();
            });
          }
        });
      });
    });
  });

  describe('Product Validation', () => {
    products.forEach((product) => {
      describe(`Product: ${product.name}`, () => {
        it('has valid structure', () => {
          expect(product).toHaveProperty('product_id');
          expect(product).toHaveProperty('name');
          expect(product).toHaveProperty('description');
          expect(product).toHaveProperty('category');
          expect(product).toHaveProperty('image');
          expect(product).toHaveProperty('ritual_ids');
          expect(product).toHaveProperty('points_value');
        });

        it('has valid product_id format', () => {
          expect(product.product_id).toMatch(/^prod_\d{3}$/);
        });

        it('has associated rituals', () => {
          expect(product.ritual_ids.length).toBeGreaterThan(0);
          product.ritual_ids.forEach((ritualId) => {
            const ritual = rituals.find((r) => r.ritual_id === ritualId);
            expect(ritual).toBeDefined();
          });
        });

        it('has valid points value', () => {
          expect(product.points_value).toBeGreaterThan(0);
        });
      });
    });
  });

  describe('Mantra Validation', () => {
    mantras.forEach((mantra) => {
      describe(`Mantra: ${mantra.name}`, () => {
        it('has valid structure', () => {
          expect(mantra).toHaveProperty('id');
          expect(mantra).toHaveProperty('name');
          expect(mantra).toHaveProperty('url');
        });

        it('has valid URL format', () => {
          expect(mantra.url).toMatch(/^https?:\/\/.+/);
        });

        it('has non-empty name', () => {
          expect(mantra.name.length).toBeGreaterThan(0);
        });
      });
    });
  });

  describe('Cross-Reference Validation', () => {
    it('all product ritual_ids reference existing rituals', () => {
      const ritualIds = new Set(rituals.map((r) => r.ritual_id));
      products.forEach((product) => {
        product.ritual_ids.forEach((ritualId) => {
          expect(ritualIds.has(ritualId)).toBe(true);
        });
      });
    });

    it('all ritual product_ids reference existing products', () => {
      const productIds = new Set(products.map((p) => p.product_id));
      rituals.forEach((ritual) => {
        expect(productIds.has(ritual.product_id)).toBe(true);
      });
    });

    it('all ritual audio assets reference existing mantras', () => {
      const mantraIds = new Set(mantras.map((m) => m.id));
      rituals.forEach((ritual) => {
        if (ritual.assets.audio) {
          ritual.assets.audio.forEach((audioId) => {
            expect(mantraIds.has(audioId)).toBe(true);
          });
        }
      });
    });
  });

  describe('Coverage Summary', () => {
    it('generates validation summary', () => {
      const summary = {
        total_rituals: rituals.length,
        total_products: products.length,
        total_mantras: mantras.length,
        rituals_with_audio: rituals.filter((r) => r.assets.audio).length,
        required_steps_per_ritual: rituals.map((r) => ({
          ritual: r.title,
          required: r.steps.filter((s) => s.required).length,
          total: r.steps.length,
        })),
      };

      console.log('Validation Summary:', JSON.stringify(summary, null, 2));

      expect(summary.total_rituals).toBe(10);
      expect(summary.total_products).toBe(10);
      expect(summary.total_mantras).toBeGreaterThanOrEqual(10);
    });
  });
});
