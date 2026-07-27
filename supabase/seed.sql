-- Demo seed. Create Auth users from Supabase Auth first, then replace the UUIDs below.
-- Never commit real passwords or service keys.

insert into public.categories(name, slug, description) values
('Oficios', 'oficios', 'Arreglos, instalaciones y mantenimiento.'),
('Alimentos', 'alimentos', 'Producciones caseras y comercios locales.'),
('Educacion', 'educacion', 'Clases, tutorias y talleres.'),
('Diseno', 'diseno', 'Imagen, fotografia, redes y comunicacion.')
on conflict (slug) do nothing;

insert into public.app_settings(key, value) values
('legal_terms_status', '{"status":"provisorio","requires_legal_review":true}'),
('mvp_limitations', '{"escrow":"pendiente","offline_operations":false}')
on conflict (key) do update set value = excluded.value;
