/**
 * Bitwise Operations Utilities
 * Provides bitwise operations and visualizations for computer architecture education
 */

export const BitwiseOperations = {
  /**
   * Perform AND operation on two binary/decimal numbers
   */
  AND(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const result = a & b;

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(
      `AND result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "AND",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("AND", bitWidth),
    };
  },

  /**
   * Perform OR operation
   */
  OR(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const result = a | b;

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(
      `OR result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "OR",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("OR", bitWidth),
    };
  },

  /**
   * Perform XOR operation
   */
  XOR(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const result = a ^ b;

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(
      `XOR result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "XOR",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("XOR", bitWidth),
    };
  },

  /**
   * Perform NOT operation (bitwise complement)
   */
  NOT(num1, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const result = ~a & ((1 << bitWidth) - 1); // Mask to bitWidth

    const steps = [];
    steps.push(
      `Input: ${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`,
    );
    steps.push(
      `NOT result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "NOT",
      operand1: a,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("NOT", bitWidth),
    };
  },

  /**
   * Perform NAND operation (NOT AND)
   */
  NAND(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const andResult = a & b;
    const result = ~andResult & ((1 << bitWidth) - 1);

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(`AND: ${andResult.toString(2).padStart(bitWidth, "0")}`);
    steps.push(
      `NAND (NOT AND): ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "NAND",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("NAND", bitWidth),
    };
  },

  /**
   * Perform NOR operation (NOT OR)
   */
  NOR(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const orResult = a | b;
    const result = ~orResult & ((1 << bitWidth) - 1);

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(`OR: ${orResult.toString(2).padStart(bitWidth, "0")}`);
    steps.push(
      `NOR (NOT OR): ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "NOR",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("NOR", bitWidth),
    };
  },

  /**
   * Perform XNOR operation (NOT XOR / EQUIVALENCE)
   */
  XNOR(num1, num2, bitWidth = 8) {
    const a = this._normalize(num1, bitWidth);
    const b = this._normalize(num2, bitWidth);
    const xorResult = a ^ b;
    const result = ~xorResult & ((1 << bitWidth) - 1);

    const steps = [];
    steps.push(`${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`);
    steps.push(`${b.toString(2).padStart(bitWidth, "0")} (decimal: ${b})`);
    steps.push(`XOR: ${xorResult.toString(2).padStart(bitWidth, "0")}`);
    steps.push(
      `XNOR (NOT XOR): ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "XNOR",
      operand1: a,
      operand2: b,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binary2: b.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
      truthTable: this._generateTruthTable("XNOR", bitWidth),
    };
  },

  /**
   * Perform LEFT SHIFT operation
   */
  leftShift(num, shiftAmount, bitWidth = 8) {
    const a = this._normalize(num, bitWidth);
    const result = (a << shiftAmount) & ((1 << bitWidth) - 1);

    const steps = [];
    steps.push(
      `Input: ${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`,
    );
    steps.push(
      `Shift left by ${shiftAmount}: Multiply by 2^${shiftAmount} = ${Math.pow(2, shiftAmount)}`,
    );
    steps.push(
      `Result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "LEFT SHIFT",
      operand1: a,
      shiftAmount: shiftAmount,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
    };
  },

  /**
   * Perform RIGHT SHIFT operation
   */
  rightShift(num, shiftAmount, bitWidth = 8) {
    const a = this._normalize(num, bitWidth);
    const result = a >> shiftAmount;

    const steps = [];
    steps.push(
      `Input: ${a.toString(2).padStart(bitWidth, "0")} (decimal: ${a})`,
    );
    steps.push(
      `Shift right by ${shiftAmount}: Divide by 2^${shiftAmount} = ${Math.pow(2, shiftAmount)}`,
    );
    steps.push(
      `Result: ${result.toString(2).padStart(bitWidth, "0")} (decimal: ${result})`,
    );

    return {
      operation: "RIGHT SHIFT",
      operand1: a,
      shiftAmount: shiftAmount,
      result: result,
      binary1: a.toString(2).padStart(bitWidth, "0"),
      binaryResult: result.toString(2).padStart(bitWidth, "0"),
      steps,
    };
  },

  /**
   * Normalize input to proper integer
   */
  _normalize(num, bitWidth) {
    const parsed = parseInt(num);
    if (isNaN(parsed)) return 0;

    // Limit to bitWidth range
    const max = (1 << bitWidth) - 1;
    return parsed >= 0 ? parsed & max : parsed & max;
  },

  /**
   * Generate truth table for bitwise operations
   */
  _generateTruthTable(operation, bitWidth = 8) {
    if (operation === "NOT") {
      return [
        { a: "0", result: "1" },
        { a: "1", result: "0" },
      ];
    }

    // For binary operations
    const table = [];
    const operations = {
      AND: (a, b) => a & b,
      OR: (a, b) => a | b,
      XOR: (a, b) => a ^ b,
      NAND: (a, b) => ~(a & b) & 1,
      NOR: (a, b) => ~(a | b) & 1,
      XNOR: (a, b) => ~(a ^ b) & 1,
    };

    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        table.push({
          a: i.toString(),
          b: j.toString(),
          result: operations[operation](i, j).toString(),
        });
      }
    }

    return table;
  },
};
