-- Seed products from the Figma kit (run on the DEVELOPMENT project only). Prices in cents.
insert into products (id, name, price, category, image, description, stock) values
  ('cozy-knit-sweater',   'Cozy Knit Sweater',   4999, 'women',       '/products/cozy-knit-sweater.png',   'A relaxed, chunky rib-knit sweater with dropped shoulders. Soft enough for every day, warm enough for winter evenings.', 24),
  ('classic-denim-jeans', 'Classic Denim Jeans', 5999, 'men',         '/products/classic-denim-jeans.png', 'Mid-wash denim with a classic five-pocket cut. Sturdy cotton that softens and fades beautifully with wear.', 18),
  ('leather-ankle-boots', 'Leather Ankle Boots', 8999, 'shoes',       '/products/leather-ankle-boots.png', 'Chelsea-style ankle boots in tan leather with elastic side panels and a durable stacked sole.', 10),
  ('cotton-crewneck-tee', 'Cotton Crewneck Tee', 2499, 'men',         '/products/cotton-crewneck-tee.png', 'An everyday crewneck in heavyweight cotton jersey. Holds its shape wash after wash.', 60),
  ('wool-blend-scarf',    'Wool Blend Scarf',    3499, 'accessories', '/products/wool-blend-scarf.png',    'An indispensable addition to your cold-weather collection, this scarf effortlessly blends superior comfort with sophisticated style.', 15),
  ('canvas-tote-bag',     'Canvas Tote Bag',     1999, 'accessories', '/products/canvas-tote-bag.png',     'A roomy natural-canvas tote with long handles. Fits a laptop, groceries or a day at the beach.', 40)
on conflict (id) do nothing;
