import { PRODUCT_NAME } from '../config/constants/product.constants.ts'

/**
 * Used to create unified branded page titles
 */
export function createPageTitle(title: string) {
  return `${PRODUCT_NAME} | ${title}`
}
