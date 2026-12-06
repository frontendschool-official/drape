-- Seed products from the Figma kit (run on the DEVELOPMENT project only)
insert into products (id, name, price, category, color, stock) values
  ('linen-shirt',   'Linen Shirt',   1899, 'shirts',  '#C9B8A6', 24),
  ('wide-trousers', 'Wide Trousers', 2499, 'basics',  '#8FA3B5', 12),
  ('knit-cardigan', 'Knit Cardigan', 2999, 'basics',  '#D8A48F', 8),
  ('canvas-tote',   'Canvas Tote',    999, 'bags',    '#A8B59A', 40),
  ('silk-scarf',    'Silk Scarf',    1299, 'dresses', '#B9A0C4', 15),
  ('cotton-tee',    'Cotton Tee',     799, 'shirts',  '#E0C27A', 60)
on conflict (id) do nothing;
