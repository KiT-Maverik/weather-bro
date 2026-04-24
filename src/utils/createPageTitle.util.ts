import type { PageMetaValue } from '../config/constants/pages.constants.ts'
import { PRODUCT_NAME } from '../config/constants/product.constants.ts'

/**
 * Used to create unified branded page titles
 */
export function createPageTitle(
  title: PageMetaValue,
  ...args: unknown[]
) {
  const resolvedTitle =
    typeof title === 'function' ? title(...args) : title

  return `${PRODUCT_NAME} | ${resolvedTitle}`
}
