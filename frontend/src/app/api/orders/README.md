# Orders API area

The `POST` route passes validated checkout input to the Supabase `create_order` transaction. Product price, stock, payment-method availability, and order snapshots are enforced server-side.
