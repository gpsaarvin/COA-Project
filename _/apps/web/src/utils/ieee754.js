/**
 * IEEE 754 Floating-Point Conversion Utilities
 * Converts decimal numbers to IEEE 754 single (32-bit) and double (64-bit) precision
 */

export const IEEE754Converter = {
  /**
   * Convert decimal to IEEE 754 Single Precision (32-bit)
   */
  decimalToSingle(decimal) {
    const steps = [];
    const value = parseFloat(decimal);

    if (isNaN(value)) {
      throw new Error("Invalid decimal number");
    }

    steps.push(`Input: ${value}`);

    // Handle special cases
    if (value === 0) {
      return {
        binary: "00000000000000000000000000000000",
        sign: "0",
        exponent: "00000000",
        mantissa: "00000000000000000000000",
        value: 0,
        classification: "Zero",
        steps: [
          ...steps,
          "Special case: Zero",
          "Result: 00000000000000000000000000000000",
        ],
        hex: "00000000",
      };
    }

    if (!isFinite(value)) {
      if (value > 0) {
        return {
          binary: "01111111100000000000000000000000",
          sign: "0",
          exponent: "11111111",
          mantissa: "00000000000000000000000",
          value: Infinity,
          classification: "Positive Infinity",
          steps: [
            ...steps,
            "Special case: Positive Infinity",
            "Result: 01111111100000000000000000000000",
          ],
          hex: "7F800000",
        };
      } else {
        return {
          binary: "11111111100000000000000000000000",
          sign: "1",
          exponent: "11111111",
          mantissa: "00000000000000000000000",
          value: -Infinity,
          classification: "Negative Infinity",
          steps: [
            ...steps,
            "Special case: Negative Infinity",
            "Result: 11111111100000000000000000000000",
          ],
          hex: "FF800000",
        };
      }
    }

    // Extract sign bit
    const signBit = value < 0 ? 1 : 0;
    steps.push(`Sign bit: ${signBit} (${value < 0 ? "negative" : "positive"})`);

    // Work with absolute value
    let absValue = Math.abs(value);

    // Normalize: find exponent such that 1 <= mantissa < 2
    let exponent = 0;
    let mantissaValue = absValue;

    if (absValue >= 1) {
      while (mantissaValue >= 2) {
        mantissaValue /= 2;
        exponent++;
      }
    } else {
      while (mantissaValue < 1 && mantissaValue > 0) {
        mantissaValue *= 2;
        exponent--;
      }
    }

    steps.push(`Normalized: ${mantissaValue} × 2^${exponent}`);

    // IEEE 754 bias for single precision is 127
    const bias = 127;
    const biasedExponent = exponent + bias;

    if (biasedExponent >= 255) {
      return {
        binary:
          signBit === 0
            ? "01111111100000000000000000000000"
            : "11111111100000000000000000000000",
        sign: signBit.toString(),
        exponent: "11111111",
        mantissa: "00000000000000000000000",
        value: signBit === 0 ? Infinity : -Infinity,
        classification:
          signBit === 0
            ? "Positive Infinity (overflow)"
            : "Negative Infinity (overflow)",
        steps: [...steps, "Exponent overflow to infinity"],
        hex: signBit === 0 ? "7F800000" : "FF800000",
      };
    }

    if (biasedExponent <= 0) {
      return {
        binary:
          signBit === 0
            ? "00000000000000000000000000000000"
            : "10000000000000000000000000000000",
        sign: signBit.toString(),
        exponent: "00000000",
        mantissa: "00000000000000000000000",
        value: 0,
        classification: "Underflow to Zero",
        steps: [...steps, "Exponent underflow to zero"],
        hex: signBit === 0 ? "00000000" : "80000000",
      };
    }

    const exponentBinary = biasedExponent.toString(2).padStart(8, "0");
    steps.push(
      `Biased exponent: ${exponent} + ${bias} = ${biasedExponent} → ${exponentBinary}`,
    );

    // Extract mantissa (23 bits for single precision)
    // The mantissa is the fractional part, with implicit leading 1
    const mantissaFraction = mantissaValue - 1; // Remove implicit leading 1
    let mantissaBinary = "";

    let fraction = mantissaFraction;
    for (let i = 0; i < 23; i++) {
      fraction *= 2;
      const bit = Math.floor(fraction);
      mantissaBinary += bit;
      fraction -= bit;
    }

    steps.push(
      `Mantissa (fractional part): ${mantissaBinary.slice(0, 8)}... (${mantissaBinary})`,
    );

    // Combine: sign (1) + exponent (8) + mantissa (23)
    const binary = signBit.toString() + exponentBinary + mantissaBinary;

    // Convert to hexadecimal
    const hex = parseInt(binary, 2).toString(16).toUpperCase().padStart(8, "0");

    return {
      binary,
      sign: signBit.toString(),
      exponent: exponentBinary,
      mantissa: mantissaBinary,
      value: value,
      classification: "Normal",
      steps,
      hex,
    };
  },

  /**
   * Convert decimal to IEEE 754 Double Precision (64-bit)
   */
  decimalToDouble(decimal) {
    const steps = [];
    const value = parseFloat(decimal);

    if (isNaN(value)) {
      throw new Error("Invalid decimal number");
    }

    steps.push(`Input: ${value}`);

    // Handle special cases
    if (value === 0) {
      return {
        binary:
          "0000000000000000000000000000000000000000000000000000000000000000",
        sign: "0",
        exponent: "00000000000",
        mantissa: "0000000000000000000000000000000000000000000000000000",
        value: 0,
        classification: "Zero",
        steps: [...steps, "Special case: Zero"],
        hex: "0000000000000000",
      };
    }

    if (!isFinite(value)) {
      if (value > 0) {
        return {
          binary:
            "0111111111110000000000000000000000000000000000000000000000000000",
          sign: "0",
          exponent: "11111111111",
          mantissa: "0000000000000000000000000000000000000000000000000000",
          value: Infinity,
          classification: "Positive Infinity",
          steps: [...steps, "Special case: Positive Infinity"],
          hex: "7FF0000000000000",
        };
      } else {
        return {
          binary:
            "1111111111110000000000000000000000000000000000000000000000000000",
          sign: "1",
          exponent: "11111111111",
          mantissa: "0000000000000000000000000000000000000000000000000000",
          value: -Infinity,
          classification: "Negative Infinity",
          steps: [...steps, "Special case: Negative Infinity"],
          hex: "FFF0000000000000",
        };
      }
    }

    // Extract sign bit
    const signBit = value < 0 ? 1 : 0;
    steps.push(`Sign bit: ${signBit} (${value < 0 ? "negative" : "positive"})`);

    let absValue = Math.abs(value);

    // Normalize
    let exponent = 0;
    let mantissaValue = absValue;

    if (absValue >= 1) {
      while (mantissaValue >= 2) {
        mantissaValue /= 2;
        exponent++;
      }
    } else {
      while (mantissaValue < 1 && mantissaValue > 0) {
        mantissaValue *= 2;
        exponent--;
      }
    }

    steps.push(`Normalized: ${mantissaValue} × 2^${exponent}`);

    // IEEE 754 bias for double precision is 1023
    const bias = 1023;
    const biasedExponent = exponent + bias;

    if (biasedExponent >= 2047) {
      return {
        binary:
          signBit === 0
            ? "0111111111110000000000000000000000000000000000000000000000000000"
            : "1111111111110000000000000000000000000000000000000000000000000000",
        sign: signBit.toString(),
        exponent: "11111111111",
        mantissa: "0000000000000000000000000000000000000000000000000000",
        value: signBit === 0 ? Infinity : -Infinity,
        classification:
          signBit === 0
            ? "Positive Infinity (overflow)"
            : "Negative Infinity (overflow)",
        steps: [...steps, "Exponent overflow to infinity"],
        hex: signBit === 0 ? "7FF0000000000000" : "FFF0000000000000",
      };
    }

    if (biasedExponent <= 0) {
      return {
        binary:
          signBit === 0
            ? "0000000000000000000000000000000000000000000000000000000000000000"
            : "1000000000000000000000000000000000000000000000000000000000000000",
        sign: signBit.toString(),
        exponent: "00000000000",
        mantissa: "0000000000000000000000000000000000000000000000000000",
        value: 0,
        classification: "Underflow to Zero",
        steps: [...steps, "Exponent underflow to zero"],
        hex: signBit === 0 ? "0000000000000000" : "8000000000000000",
      };
    }

    const exponentBinary = biasedExponent.toString(2).padStart(11, "0");
    steps.push(
      `Biased exponent: ${exponent} + ${bias} = ${biasedExponent} → ${exponentBinary}`,
    );

    // Extract mantissa (52 bits for double precision)
    const mantissaFraction = mantissaValue - 1;
    let mantissaBinary = "";

    let fraction = mantissaFraction;
    for (let i = 0; i < 52; i++) {
      fraction *= 2;
      const bit = Math.floor(fraction);
      mantissaBinary += bit;
      fraction -= bit;
    }

    steps.push(
      `Mantissa (fractional part): ${mantissaBinary.slice(0, 16)}... (${mantissaBinary.length} bits)`,
    );

    // Combine: sign (1) + exponent (11) + mantissa (52)
    const binary = signBit.toString() + exponentBinary + mantissaBinary;

    // Convert to hexadecimal - for 64-bit, we need BigInt
    const upperBits = parseInt(binary.slice(0, 32), 2)
      .toString(16)
      .toUpperCase()
      .padStart(8, "0");
    const lowerBits = parseInt(binary.slice(32, 64), 2)
      .toString(16)
      .toUpperCase()
      .padStart(8, "0");
    const hex = upperBits + lowerBits;

    return {
      binary,
      sign: signBit.toString(),
      exponent: exponentBinary,
      mantissa: mantissaBinary,
      value: value,
      classification: "Normal",
      steps,
      hex,
    };
  },

  /**
   * Convert IEEE 754 Single Precision back to decimal
   */
  singleToDecimal(binary) {
    const bits = binary.replace(/\s/g, "");

    if (bits.length !== 32) {
      throw new Error("Invalid IEEE 754 single precision: must be 32 bits");
    }

    const sign = parseInt(bits[0]);
    const exponentBits = bits.slice(1, 9);
    const mantissaBits = bits.slice(9, 32);

    const exponent = parseInt(exponentBits, 2);
    const mantissaValue = parseInt("1" + mantissaBits, 2) / Math.pow(2, 23);

    // Handle special cases
    if (exponent === 255) {
      if (mantissaBits === "00000000000000000000000") {
        return {
          value: sign === 0 ? Infinity : -Infinity,
          classification:
            sign === 0 ? "Positive Infinity" : "Negative Infinity",
        };
      } else {
        return {
          value: NaN,
          classification: "NaN",
        };
      }
    }

    if (exponent === 0) {
      if (mantissaBits === "00000000000000000000000") {
        return {
          value: sign === 0 ? 0 : -0,
          classification: "Zero",
        };
      }
    }

    const realExponent = exponent - 127;
    const value =
      Math.pow(-1, sign) * mantissaValue * Math.pow(2, realExponent);

    return {
      value,
      sign,
      exponent: realExponent,
      mantissa: mantissaBits,
      classification: "Normal",
    };
  },

  /**
   * Convert IEEE 754 Double Precision back to decimal
   */
  doubleToDecimal(binary) {
    const bits = binary.replace(/\s/g, "");

    if (bits.length !== 64) {
      throw new Error("Invalid IEEE 754 double precision: must be 64 bits");
    }

    const sign = parseInt(bits[0]);
    const exponentBits = bits.slice(1, 12);
    const mantissaBits = bits.slice(12, 64);

    const exponent = parseInt(exponentBits, 2);
    const mantissaValue = parseInt("1" + mantissaBits, 2) / Math.pow(2, 52);

    // Handle special cases
    if (exponent === 2047) {
      if (
        mantissaBits === "0000000000000000000000000000000000000000000000000000"
      ) {
        return {
          value: sign === 0 ? Infinity : -Infinity,
          classification:
            sign === 0 ? "Positive Infinity" : "Negative Infinity",
        };
      } else {
        return {
          value: NaN,
          classification: "NaN",
        };
      }
    }

    if (exponent === 0) {
      if (
        mantissaBits === "0000000000000000000000000000000000000000000000000000"
      ) {
        return {
          value: sign === 0 ? 0 : -0,
          classification: "Zero",
        };
      }
    }

    const realExponent = exponent - 1023;
    const value =
      Math.pow(-1, sign) * mantissaValue * Math.pow(2, realExponent);

    return {
      value,
      sign,
      exponent: realExponent,
      mantissa: mantissaBits,
      classification: "Normal",
    };
  },
};
