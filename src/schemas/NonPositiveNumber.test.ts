import { describe, expect, it } from "vitest"
import { NonPositiveNumberSchema } from "./NonPositiveNumber.js"

describe("NonPositiveNumberSchema", () => {
  // Arrange
  it.each([-2, -0.5, 0])("should accept %s", (value) => {
    // Act
    const parsed = NonPositiveNumberSchema.parse(value)

    // Assert
    expect(parsed).toBe(value)
  })

  // Arrange
  it.each([0.5])("should reject %s", (value) => {
    // Act
    const result = NonPositiveNumberSchema.safeParse(value)

    // Assert
    expect(result.success).toBe(false)
  })
})
