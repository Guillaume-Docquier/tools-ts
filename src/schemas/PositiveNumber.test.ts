import { describe, expect, it } from "vitest"
import { PositiveNumberSchema } from "./PositiveNumber.js"

describe("PositiveNumberSchema", () => {
  // Arrange
  it.each([0.5, 2])("should accept %s", (value) => {
    // Act
    const parsed = PositiveNumberSchema.parse(value)

    // Assert
    expect(parsed).toBe(value)
  })

  // Arrange
  it.each([0, -1])("should reject %s", (value) => {
    // Act
    const result = PositiveNumberSchema.safeParse(value)

    // Assert
    expect(result.success).toBe(false)
  })
})
