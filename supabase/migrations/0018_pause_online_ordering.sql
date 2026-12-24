-- Temporarily switch the storefront to product information and quote enquiries.
-- Block direct calls from old browser clients as well as the current website.
-- Keep existing orders, products, prices and inventory intact.
revoke execute on function public.create_order(jsonb, jsonb, text, text)
  from public, anon, authenticated;

-- To reopen checkout, ship a new migration restoring EXECUTE to anon and
-- authenticated, then enable onlineOrderingEnabled in storefront-config.ts.
