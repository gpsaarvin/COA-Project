/**
 * Number Systems Conversion Library
 * Pure functions for various number base conversions and computer arithmetic
 */

// Base conversion utilities
export const BaseConverter = {
  /**
   * Convert from any base to decimal
   */
  toDecimal(value, fromBase) {
    if (!value || fromBase < 2 || fromBase > 36) {
      throw new Error("Invalid input or base");
    }

    const steps = [];
    const cleanValue = value
      .toString()
      .toLowerCase()
      .replace(/[^0-9a-z.-]/g, "");

    // Handle negative numbers
    const isNegative = cleanValue.startsWith("-");
    const positiveValue = isNegative ? cleanValue.slice(1) : cleanValue;

    // Split integer and fractional parts
    const [integerPart, fractionalPart = ""] = positiveValue.split(".");

    let result = 0;

    // Convert integer part
    if (integerPart) {
      steps.push(`Converting integer part: ${integerPart}`);
      for (let i = 0; i < integerPart.length; i++) {
        const digit = integerPart[integerPart.length - 1 - i];
        const digitValue = parseInt(digit, fromBase);

        if (isNaN(digitValue) || digitValue >= fromBase) {
          throw new Error(`Invalid digit '${digit}' for base ${fromBase}`);
        }

        const positionValue = Math.pow(fromBase, i);
        const contribution = digitValue * positionValue;
        result += contribution;

        steps.push(
          `Position ${i}: ${digit} × ${fromBase}^${i} = ${digitValue} × ${positionValue} = ${contribution}`,
        );
      }
    }

    // Convert fractional part
    if (fractionalPart) {
      steps.push(`Converting fractional part: 0.${fractionalPart}`);
      for (let i = 0; i < fractionalPart.length; i++) {
        const digit = fractionalPart[i];
        const digitValue = parseInt(digit, fromBase);

        if (isNaN(digitValue) || digitValue >= fromBase) {
          throw new Error(`Invalid digit '${digit}' for base ${fromBase}`);
        }

        const positionValue = Math.pow(fromBase, -(i + 1));
        const contribution = digitValue * positionValue;
        result += contribution;

        steps.push(
          `Position -${i + 1}: ${digit} × ${fromBase}^-${i + 1} = ${digitValue} × ${positionValue} = ${contribution}`,
        );
      }
    }

    if (isNegative) {
      result = -result;
    }

    steps.push(`Final result: ${result}`);

    return {
      result,
      steps,
      input: value,
      fromBase,
      toBase: 10,
    };
  },

  /**
   * Convert from decimal to any base
   */
  fromDecimal(decimalValue, toBase, precision = 10) {
    if (toBase < 2 || toBase > 36) {
      throw new Error("Invalid target base");
    }

    const steps = [];
    let value = parseFloat(decimalValue);

    if (isNaN(value)) {
      throw new Error("Invalid decimal value");
    }

    const isNegative = value < 0;
    value = Math.abs(value);

    // Split into integer and fractional parts
    const integerPart = Math.floor(value);
    const fractionalPart = value - integerPart;

    const digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";

    // Convert integer part using repeated division
    if (integerPart === 0) {
      result = "0";
      steps.push("Integer part is 0");
    } else {
      steps.push(`Converting integer part: ${integerPart}`);
      let quotient = integerPart;
      const divisionSteps = [];

      while (quotient > 0) {
        const remainder = quotient % toBase;
        quotient = Math.floor(quotient / toBase);
        divisionSteps.push({
          quotient: quotient,
          remainder: remainder,
          digit: digits[remainder],
        });
        steps.push(
          `${quotient + remainder * toBase} ÷ ${toBase} = ${quotient} remainder ${remainder} (${digits[remainder]})`,
        );
      }

      result = divisionSteps
        .map((step) => step.digit)
        .reverse()
        .join("");
      steps.push(`Reading remainders from bottom to top: ${result}`);
    }

    // Convert fractional part using repeated multiplication
    if (fractionalPart > 0 && precision > 0) {
      steps.push(
        `Converting fractional part: 0.${fractionalPart.toString().split(".")[1] || ""}`,
      );
      result += ".";
      let fraction = fractionalPart;

      for (let i = 0; i < precision && fraction > 0; i++) {
        fraction *= toBase;
        const integerDigit = Math.floor(fraction);
        result += digits[integerDigit];
        fraction -= integerDigit;

        steps.push(
          `${(fraction + integerDigit) / toBase} × ${toBase} = ${fraction + integerDigit}, integer part: ${integerDigit} (${digits[integerDigit]})`,
        );

        if (fraction < Number.EPSILON) break;
      }

      if (fraction > 0) {
        steps.push(
          `Stopped after ${precision} decimal places (precision limit)`,
        );
      }
    }

    if (isNegative) {
      result = "-" + result;
    }

    return {
      result,
      steps,
      input: decimalValue,
      fromBase: 10,
      toBase,
    };
  },

  /**
   * Convert between any two bases
   */
  convert(value, fromBase, toBase, precision = 10) {
    if (fromBase === toBase) {
      return {
        result: value,
        steps: ["No conversion needed - same base"],
        input: value,
        fromBase,
        toBase,
      };
    }

    // Convert through decimal as intermediate
    const toDecimalResult = this.toDecimal(value, fromBase);
    const fromDecimalResult = this.fromDecimal(
      toDecimalResult.result,
      toBase,
      precision,
    );

    return {
      result: fromDecimalResult.result,
      steps: [
        `Step 1: Convert from base ${fromBase} to decimal`,
        ...toDecimalResult.steps,
        `Step 2: Convert from decimal to base ${toBase}`,
        ...fromDecimalResult.steps,
      ],
      input: value,
      fromBase,
      toBase,
      intermediateDecimal: toDecimalResult.result,
    };
  },
};

// Binary Code utilities
export const BCDConverter = {
  /**
   * Convert decimal to Packed BCD
   */
  toPackedBCD(decimal) {
    const steps = [];
    const value = parseInt(decimal);

    if (isNaN(value) || value < 0) {
      throw new Error("Invalid decimal value for BCD conversion");
    }

    const digits = value.toString().split("");
    steps.push(`Decimal digits: ${digits.join(", ")}`);

    let result = "";
    const nibbles = [];

    digits.forEach((digit, index) => {
      const binaryNibble = parseInt(digit).toString(2).padStart(4, "0");
      nibbles.push(binaryNibble);
      result += binaryNibble;
      steps.push(`Digit ${digit} → ${binaryNibble}`);
    });

    // Group into bytes
    const bytes = [];
    for (let i = 0; i < result.length; i += 8) {
      bytes.push(result.slice(i, i + 8));
    }

    steps.push(`Packed BCD: ${bytes.join(" ")}`);

    return {
      result: result,
      bytes: bytes,
      nibbles: nibbles,
      steps,
      input: decimal,
    };
  },

  /**
   * Convert Packed BCD to decimal
   */
  fromPackedBCD(bcd) {
    const steps = [];
    const cleanBCD = bcd.replace(/\s/g, "");

    if (!/^[01]+$/.test(cleanBCD) || cleanBCD.length % 4 !== 0) {
      throw new Error("Invalid BCD format");
    }

    steps.push(`Input BCD: ${cleanBCD}`);

    let result = "";
    const nibbles = [];

    for (let i = 0; i < cleanBCD.length; i += 4) {
      const nibble = cleanBCD.slice(i, i + 4);
      const decimal = parseInt(nibble, 2);

      if (decimal > 9) {
        throw new Error(`Invalid BCD nibble: ${nibble} (decimal ${decimal})`);
      }

      nibbles.push(nibble);
      result += decimal.toString();
      steps.push(`${nibble} → ${decimal}`);
    }

    steps.push(`Result: ${result}`);

    return {
      result: parseInt(result),
      nibbles: nibbles,
      steps,
      input: bcd,
    };
  },
};

// Gray Code utilities
export const GrayCodeConverter = {
  /**
   * Convert binary to Gray code
   */
  binaryToGray(binary) {
    const steps = [];
    const cleanBinary = binary.replace(/\s/g, "");

    if (!/^[01]+$/.test(cleanBinary)) {
      throw new Error("Invalid binary input");
    }

    steps.push(`Input binary: ${cleanBinary}`);
    steps.push("Gray code formula: G₀ = B₀, Gᵢ = Bᵢ₋₁ ⊕ Bᵢ");

    let result = cleanBinary[0]; // First bit remains the same
    steps.push(`G₀ = B₀ = ${cleanBinary[0]}`);

    for (let i = 1; i < cleanBinary.length; i++) {
      const prevBit = cleanBinary[i - 1];
      const currBit = cleanBinary[i];
      const grayBit = (parseInt(prevBit) ^ parseInt(currBit)).toString();

      result += grayBit;
      steps.push(
        `G${i} = B${i - 1} ⊕ B${i} = ${prevBit} ⊕ ${currBit} = ${grayBit}`,
      );
    }

    return {
      result,
      steps,
      input: binary,
    };
  },

  /**
   * Convert Gray code to binary
   */
  grayToBinary(gray) {
    const steps = [];
    const cleanGray = gray.replace(/\s/g, "");

    if (!/^[01]+$/.test(cleanGray)) {
      throw new Error("Invalid Gray code input");
    }

    steps.push(`Input Gray code: ${cleanGray}`);
    steps.push("Binary formula: B₀ = G₀, Bᵢ = Bᵢ₋₁ ⊕ Gᵢ");

    let result = cleanGray[0]; // First bit remains the same
    steps.push(`B₀ = G₀ = ${cleanGray[0]}`);

    for (let i = 1; i < cleanGray.length; i++) {
      const prevBinaryBit = result[i - 1];
      const currGrayBit = cleanGray[i];
      const binaryBit = (
        parseInt(prevBinaryBit) ^ parseInt(currGrayBit)
      ).toString();

      result += binaryBit;
      steps.push(
        `B${i} = B${i - 1} ⊕ G${i} = ${prevBinaryBit} ⊕ ${currGrayBit} = ${binaryBit}`,
      );
    }

    return {
      result,
      steps,
      input: gray,
    };
  },
};

// Signed number representation utilities
export const SignedConverter = {
  /**
   * Convert to signed magnitude representation
   */
  toSignedMagnitude(decimal, bitWidth = 8) {
    const steps = [];
    const value = parseInt(decimal);
    const maxValue = Math.pow(2, bitWidth - 1) - 1;
    const minValue = -maxValue;

    if (value > maxValue || value < minValue) {
      throw new Error(
        `Value ${value} is out of range for ${bitWidth}-bit signed magnitude [${minValue}, ${maxValue}]`,
      );
    }

    steps.push(`Converting ${value} to ${bitWidth}-bit signed magnitude`);
    steps.push(`Range: [${minValue}, ${maxValue}]`);

    const isNegative = value < 0;
    const magnitude = Math.abs(value);
    const magnitudeBinary = magnitude.toString(2).padStart(bitWidth - 1, "0");
    const signBit = isNegative ? "1" : "0";
    const result = signBit + magnitudeBinary;

    steps.push(
      `Sign bit: ${signBit} (${isNegative ? "negative" : "positive"})`,
    );
    steps.push(`Magnitude: ${magnitude} → ${magnitudeBinary}`);
    steps.push(`Result: ${result}`);

    return {
      result,
      signBit,
      magnitude: magnitudeBinary,
      steps,
      input: decimal,
      bitWidth,
      range: [minValue, maxValue],
    };
  },

  /**
   * Convert to 1's complement representation
   */
  toOnesComplement(decimal, bitWidth = 8) {
    const steps = [];
    const value = parseInt(decimal);
    const maxValue = Math.pow(2, bitWidth - 1) - 1;
    const minValue = -(Math.pow(2, bitWidth - 1) - 1);

    if (value > maxValue || value < minValue) {
      throw new Error(
        `Value ${value} is out of range for ${bitWidth}-bit 1's complement [${minValue}, ${maxValue}]`,
      );
    }

    steps.push(`Converting ${value} to ${bitWidth}-bit 1's complement`);
    steps.push(`Range: [${minValue}, ${maxValue}]`);

    if (value >= 0) {
      const result = value.toString(2).padStart(bitWidth, "0");
      steps.push(`Positive number: ${value} → ${result}`);
      return {
        result,
        steps,
        input: decimal,
        bitWidth,
        range: [minValue, maxValue],
      };
    } else {
      const positiveValue = Math.abs(value);
      const positiveBinary = positiveValue.toString(2).padStart(bitWidth, "0");
      steps.push(
        `Step 1: Convert magnitude ${positiveValue} → ${positiveBinary}`,
      );

      const inverted = positiveBinary
        .split("")
        .map((bit) => (bit === "0" ? "1" : "0"))
        .join("");
      steps.push(`Step 2: Invert all bits → ${inverted}`);

      return {
        result: inverted,
        positiveBinary,
        steps,
        input: decimal,
        bitWidth,
        range: [minValue, maxValue],
      };
    }
  },

  /**
   * Convert to 2's complement representation
   */
  toTwosComplement(decimal, bitWidth = 8) {
    const steps = [];
    const value = parseInt(decimal);
    const maxValue = Math.pow(2, bitWidth - 1) - 1;
    const minValue = -Math.pow(2, bitWidth - 1);

    if (value > maxValue || value < minValue) {
      throw new Error(
        `Value ${value} is out of range for ${bitWidth}-bit 2's complement [${minValue}, ${maxValue}]`,
      );
    }

    steps.push(`Converting ${value} to ${bitWidth}-bit 2's complement`);
    steps.push(`Range: [${minValue}, ${maxValue}]`);

    if (value >= 0) {
      const result = value.toString(2).padStart(bitWidth, "0");
      steps.push(`Positive number: ${value} → ${result}`);
      return {
        result,
        steps,
        input: decimal,
        bitWidth,
        range: [minValue, maxValue],
      };
    } else {
      const positiveValue = Math.abs(value);
      const positiveBinary = positiveValue.toString(2).padStart(bitWidth, "0");
      steps.push(
        `Step 1: Convert magnitude ${positiveValue} → ${positiveBinary}`,
      );

      const inverted = positiveBinary
        .split("")
        .map((bit) => (bit === "0" ? "1" : "0"))
        .join("");
      steps.push(`Step 2: Invert all bits → ${inverted}`);

      // Add 1
      let result = "";
      let carry = 1;
      for (let i = inverted.length - 1; i >= 0; i--) {
        const sum = parseInt(inverted[i]) + carry;
        result = (sum % 2).toString() + result;
        carry = Math.floor(sum / 2);
      }

      steps.push(`Step 3: Add 1 → ${result}`);

      return {
        result,
        positiveBinary,
        inverted,
        steps,
        input: decimal,
        bitWidth,
        range: [minValue, maxValue],
      };
    }
  },
};

// Utility functions
export const ConversionUtils = {
  /**
   * Validate input for given base
   */
  validateInput(value, base) {
    const validChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".slice(0, base);
    const regex = new RegExp(`^-?[${validChars}]+(\\.[${validChars}]+)?$`, "i");
    return regex.test(value.replace(/\s/g, ""));
  },

  /**
   * Format binary string with grouping
   */
  formatBinary(binary, groupSize = 4) {
    return binary.replace(/(.{4})/g, "$1 ").trim();
  },

  /**
   * Format hex string with grouping
   */
  formatHex(hex, groupSize = 2) {
    return hex.replace(/(.{2})/g, "$1 ").trim();
  },

  /**
   * Get base name
   */
  getBaseName(base) {
    const names = {
      2: "Binary",
      8: "Octal",
      10: "Decimal",
      16: "Hexadecimal",
    };
    return names[base] || `Base ${base}`;
  },
};
