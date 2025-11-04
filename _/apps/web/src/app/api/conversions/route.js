import sql from "../utils/sql";
import {
  BaseConverter,
  BCDConverter,
  GrayCodeConverter,
  SignedConverter,
} from "../../../utils/conversions";

/**
 * POST /api/conversions - Save a conversion for future reference
 * Body: { userId?, toolName, inputValue, inputBase?, outputValue, outputBase?, steps? }
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      userId = null,
      toolName,
      inputValue,
      inputBase = null,
      outputValue,
      outputBase = null,
      steps = [],
    } = body;

    // Validate required fields
    if (!toolName || !inputValue || !outputValue) {
      return Response.json(
        { error: "Missing required fields: toolName, inputValue, outputValue" },
        { status: 400 },
      );
    }

    // Save conversion
    const savedConversion = await sql`
      INSERT INTO saved_conversions (
        user_id, tool_name, input_value, input_base, output_value, output_base, steps
      ) VALUES (
        ${userId}, ${toolName}, ${inputValue}, ${inputBase}, ${outputValue}, ${outputBase}, ${steps}
      )
      RETURNING id, created_at
    `;

    return Response.json({
      success: true,
      conversionId: savedConversion[0].id,
      createdAt: savedConversion[0].created_at,
      message: "Conversion saved successfully",
    });
  } catch (error) {
    console.error("Conversion save error:", error);
    return Response.json(
      { error: "Failed to save conversion" },
      { status: 500 },
    );
  }
}

/**
 * GET /api/conversions - Get saved conversions for a user
 * Query params: userId, toolName?, limit?
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const toolName = searchParams.get("toolName");
    const limit = parseInt(searchParams.get("limit") || "50");

    if (!userId) {
      return Response.json(
        { error: "userId parameter is required" },
        { status: 400 },
      );
    }

    let query = sql`
      SELECT id, tool_name, input_value, input_base, output_value, output_base, steps, created_at
      FROM saved_conversions 
      WHERE user_id = ${userId}
    `;

    if (toolName) {
      query = sql`
        SELECT id, tool_name, input_value, input_base, output_value, output_base, steps, created_at
        FROM saved_conversions 
        WHERE user_id = ${userId} AND tool_name = ${toolName}
      `;
    }

    const conversions = await sql`
      ${query}
      ORDER BY created_at DESC 
      LIMIT ${limit}
    `;

    return Response.json({
      conversions,
      total: conversions.length,
    });
  } catch (error) {
    console.error("Conversion fetch error:", error);
    return Response.json(
      { error: "Failed to fetch saved conversions" },
      { status: 500 },
    );
  }
}

/**
 * DELETE /api/conversions?id=123 - Delete a saved conversion
 */
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const conversionId = searchParams.get("id");

    if (!conversionId) {
      return Response.json(
        { error: "Conversion ID is required" },
        { status: 400 },
      );
    }

    const result = await sql`
      DELETE FROM saved_conversions 
      WHERE id = ${conversionId}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: "Conversion not found" }, { status: 404 });
    }

    return Response.json({
      success: true,
      message: "Conversion deleted successfully",
    });
  } catch (error) {
    console.error("Conversion delete error:", error);
    return Response.json(
      { error: "Failed to delete conversion" },
      { status: 500 },
    );
  }
}
