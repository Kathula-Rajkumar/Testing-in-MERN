import {describe, expect, it} from '@jest/globals';
import {sum, multiply} from '../index';

describe('sum module', () => {
  it('should sum 1 and 3 correctly', () => {
    const finalAnswer = sum(1,2);
    expect(finalAnswer).toBe(3);
  });
  it('should sum negatives correctly', () =>{
    const finalAnswer = sum(-1,-3);
    expect(finalAnswer).toBe(-4); 
  })
});

describe('multiply module', () => {
    it('should multiply 1 and 3 correctly', () => {
      const finalAnswer = multiply(1,2);
      expect(finalAnswer).toBe(2);
    });
  });

