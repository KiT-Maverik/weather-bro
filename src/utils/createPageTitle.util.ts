import type {PageMeta} from "../config/constants/pages.constants.ts";
import {PRODUCT_NAME} from "../config/constants/product.constants.ts";

/**
 * Used to create unified branded page titles
 */
export const createPageTitle =
    ({title}: PageMeta) => `${PRODUCT_NAME} | ${title}`;
