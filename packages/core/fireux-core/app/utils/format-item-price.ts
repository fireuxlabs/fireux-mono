export function formatItemPrice(price: number, currencyCode?: string) {
  return currencyCode
    ? new Intl.NumberFormat('en-CH', { style: 'currency', currency: currencyCode, currencyDisplay: 'code' }).format(price)
    : `${price.toLocaleString('en-CH')} (currency unspecified)`
}
