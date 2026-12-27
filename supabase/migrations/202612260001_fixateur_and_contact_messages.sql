-- Contact messages are stored in analytics_events, but the original constraint
-- rejected their type, so every message was lost.
alter table public.analytics_events drop constraint if exists analytics_events_event_type_check;
alter table public.analytics_events add constraint analytics_events_event_type_check
check (event_type in ('page_view', 'product_view', 'add_to_cart', 'order_complete', 'contact_message'));

-- These sprays were saved as "Teint" because the shop rewrote "Fixateur" when
-- reading products. "Teint" is no longer offered, so no category listed them.
update public.products
set category = 'Fixateur'
where category = 'Teint' and slug in (
  'fixateur-infaillible',
  'the-face-glue-setting-spray',
  'airbrush-flawless-setting-spray',
  'setting-sprays-collection',
  'easy-bake-setting-spray',
  'on-til-dawn-waterproof-setting-spray'
);
