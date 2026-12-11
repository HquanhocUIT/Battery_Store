Deno.serve(() =>
  Response.json(
    { error: "not_implemented", message: "Order notification rules are not configured." },
    { status: 501 }
  )
);
