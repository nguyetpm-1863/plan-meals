const GroceryListService = require('../src/services/GroceryListService');

describe('GroceryListService', () => {
  describe('_mergeIngredients', () => {
    test('should merge ingredients with same name and unit', () => {
      const ingredients = [
        { name: 'Chicken', quantity: 200, unit: 'g' },
        { name: 'Chicken', quantity: 300, unit: 'g' }
      ];

      const result = GroceryListService._mergeIngredients(ingredients);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        name: 'Chicken',
        quantity: 500,
        unit: 'g'
      });
    });

    test('should not merge ingredients with different units', () => {
      const ingredients = [
        { name: 'Chicken', quantity: 200, unit: 'g' },
        { name: 'Chicken', quantity: 1, unit: 'kg' }
      ];

      const result = GroceryListService._mergeIngredients(ingredients);

      expect(result).toHaveLength(2);
    });

    test('should handle case-insensitive matching', () => {
      const ingredients = [
        { name: 'Chicken', quantity: 200, unit: 'g' },
        { name: 'chicken', quantity: 300, unit: 'G' }
      ];

      const result = GroceryListService._mergeIngredients(ingredients);

      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(500);
    });

    test('should handle empty ingredient list', () => {
      const result = GroceryListService._mergeIngredients([]);
      expect(result).toHaveLength(0);
    });
  });
});
